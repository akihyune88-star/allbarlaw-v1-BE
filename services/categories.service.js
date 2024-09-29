const fs = require('fs')
const { Op } = require('sequelize')
const CategoriesRepository = require('../repositories/categories.repository')

const {
  Category,
  Subcategory,
  BlogCase,
  BlogCaseLike,
  VideoCase,
  VideoCaseLike,
  BlogCaseTag,
  VideoCaseTag,
  Tag,
  PickBlogCase,
  PickVideoCase,
} = require('../models')
const { processingBlogCases, processingVideoCases, getLimit } = require('../helper/cases.helper')
const { getSortBy, getWhereClause, getTotalWhereClause } = require('../helper/categories.helper')
const { Conflict, UnprocessableEntity } = require('../helper/http.exception')
const { sequelize } = require('../models')
const { getCategoriesFromExcel } = require('../helper/excel.helper')

class CategoriesService {
  constructor() {
    this.categoriesRepository = new CategoriesRepository(
      Category,
      Subcategory,
      BlogCase,
      BlogCaseLike,
      VideoCase,
      VideoCaseLike,
      BlogCaseTag,
      VideoCaseTag,
      Tag,
      PickBlogCase,
      PickVideoCase,
    )
  }

  getCategories = async () => {
    const getCategoriesData = await this.categoriesRepository.getCategories()
    return getCategoriesData
  }

  getAllCategories = async () => {
    const getCategoriesData = await this.categoriesRepository.getAllCategories()
    return getCategoriesData
  }

  createCategory = async createCategoryRequestDto => {
    const isExistCategory = await this.categoriesRepository.findCategoryByName(createCategoryRequestDto.categoryName)

    if (isExistCategory) throw new Conflict('이미 존재하는 카테고리입니다.')

    const createdCategoryData = await this.categoriesRepository.createCategory(createCategoryRequestDto)
    return createdCategoryData
  }

  updateCategory = async updateCategoryRequestDto => {
    await this.categoriesRepository.updateCategory(updateCategoryRequestDto)
    const updatedCategoryData = await this.categoriesRepository.findCategoryById(updateCategoryRequestDto.id)
    return updatedCategoryData
  }

  deleteCategory = async deleteCategoryRequestDto => {
    const getUncategorizedCategory = await this.categoriesRepository.getUncategorizedCategory()

    if (deleteCategoryRequestDto.id === getUncategorizedCategory.id) {
      throw new UnprocessableEntity('미분류 카테고리는 삭제할 수 없습니다.')
    }

    const categoryData = await this.categoriesRepository.getCategory(deleteCategoryRequestDto.id)

    if (categoryData.Subcategories.length !== 0) throw new Conflict('해당 카테고리에 속한 서브카테고리가 존재합니다.')

    const deletedCategoryData = await this.categoriesRepository.deleteCategory(deleteCategoryRequestDto)

    return deletedCategoryData
  }

  createSubcategory = async createSubcategoryRequestDto => {
    const createdSubcategoryData = await this.categoriesRepository.createSubcategory(createSubcategoryRequestDto)
    return createdSubcategoryData
  }

  updateSubcategory = async updateSubcategoryRequestDto => {
    await this.categoriesRepository.updateSubcategory(updateSubcategoryRequestDto)
    const updatedSubcategoryData = this.categoriesRepository.findSubcategoryById(updateSubcategoryRequestDto.id)
    return updatedSubcategoryData
  }

  deleteSubcategory = async deleteSubcategoryRequestDto => {
    const uncategorizedSubcategory = await this.categoriesRepository.getUncategorizedSubcategory()

    if (deleteSubcategoryRequestDto.categoryId === uncategorizedSubcategory.id) {
      throw new UnprocessableEntity('미분류 카테고리는 삭제할 수 없습니다.')
    }

    await Promise.all([
      this.categoriesRepository.setBlogCasesSubcategoryId(
        uncategorizedSubcategory.id,
        deleteSubcategoryRequestDto.subcategoryId,
      ),
      this.categoriesRepository.setVideoCasesSubcategoryId(
        uncategorizedSubcategory.id,
        deleteSubcategoryRequestDto.subcategoryId,
      ),
    ])
    const deletedSubcategoryData = await this.categoriesRepository.deleteSubcategory(deleteSubcategoryRequestDto)

    return deletedSubcategoryData
  }

  createCategories = async createCategoriesRequestDto => {
    const { page, filePath } = createCategoriesRequestDto
    const { DEFAULT_IMAGE_URL, DEFAULT_CLICKED_IMAGE_URL } = process.env
    const categoriesFromExcel = await getCategoriesFromExcel(page, filePath)

    const categories = categoriesFromExcel.map(category => category[1])
    const categoriesWithSubcategories = categoriesFromExcel.map(category => {
      return { [category[1]]: category[2].split(',').map(v => v.trim()) }
    })

    const findOrCreateCategoriesPromise = []

    categories.forEach(category => {
      findOrCreateCategoriesPromise.push(
        this.categoriesRepository.findOrCreateCategory(category, DEFAULT_IMAGE_URL, DEFAULT_CLICKED_IMAGE_URL),
      )
    })

    const fetchCategories = (await Promise.all(findOrCreateCategoriesPromise))
      .flat()
      .filter(v => typeof v !== 'boolean')

    const findOrCreateSubcategoriesPromise = []

    fetchCategories.forEach(category => {
      const subcategories = categoriesWithSubcategories.find(v => Object.keys(v)[0] === category.categoryName)[
        category.categoryName
      ]

      subcategories.forEach(subcategory => {
        findOrCreateSubcategoriesPromise.push(
          this.categoriesRepository.findOrCreateSubcategory(category.id, subcategory),
        )
      })
    })

    await Promise.all(findOrCreateSubcategoriesPromise)

    fs.unlink(createCategoriesRequestDto.filePath, err => {
      // console.error(err)
    })

    return { categoriesWithSubcategories }
  }

  //* User Page
  getCases = async casesRequestDto => {
    const { type, subcategoryId, ip, cursor, cursorId, sort, order } = casesRequestDto
    const isBlog = type === 'blog'
    const isFirst = !cursor && !cursorId
    const isASC = order === 'ASC'

    const getCasesFinder = (type, withCount = false) => {
      const baseName = isBlog ? 'Blog' : 'Video'
      const methodName = `get${baseName}Cases${withCount ? 'AndCount' : 'ByCursor'}`
      return dto => this.categoriesRepository[methodName](dto)
    }

    const processCases = cases => (isBlog ? processingBlogCases(cases) : processingVideoCases(cases))

    const sortMap = {
      likesCount: ['likesCount', order],
      viewCount: ['viewCount', order],
      latest: ['publishedAt', order],
      recommended: ['orderIndex', order],
      newest: ['createdAt', order],
      isCertified: ['isCertified', order],
    }

    const updatedDto = {
      ...casesRequestDto,
      order: [sortMap[sort], ['id', 'DESC']],
      sort: getSortBy(sort),
      whereClause: getWhereClause(getSortBy(sort), isASC, cursor, cursorId, subcategoryId),
    }

    const [categoryData, casesData] = await Promise.all([
      this.categoriesRepository.getSubcategoryWithCategory(subcategoryId),
      getCasesFinder(type, isFirst)(updatedDto),
    ])

    const processedCases = processCases(isFirst ? casesData.rows : casesData)
    const tags = this.extractTags(isFirst ? casesData.rows : casesData, isBlog)

    const result = {
      subcategoryId: categoryData.id,
      subcategoryName: categoryData.subcategoryName,
      categoryId: categoryData.categoryId,
      sortedBy: sort,
      expand: casesRequestDto.expand,
      aiCases: casesRequestDto.aiCases,
      aiTags: casesRequestDto.aiTags,
      tags,
      [`${type}Cases`]: processedCases,
      nextCursor: this.getNextCursor(processedCases, updatedDto.sort),
      nextCursorId: this.getNextCursorId(processedCases),
    }

    if (isFirst) {
      result[`${type}CaseCount`] = casesData.count
      //* TODO: Frontend 에서 PickCase 를 사용하지 않는다면 PickCase 를 제거.
      result.pickCases = null
    }

    return result
  }

  extractTags = (cases, isBlog) => {
    const tagKey = isBlog ? 'BlogCaseTags' : 'VideoCaseTags'
    const tags = cases.flatMap(caseData => caseData[tagKey]?.map(tag => tag.Tag.name))
    return [...new Set(tags)]
  }

  getNextCursor = (cases, sortField) => (cases.length > 0 ? cases[cases.length - 1][sortField] : null)

  getNextCursorId = cases => (cases.length > 0 ? cases[cases.length - 1].id : null)

  getTotalCategoryCases = async casesRequestDto => {
    const { type, ip, cursor, cursorId, sort, order } = casesRequestDto
    const isBlog = type === 'blog'
    const isFirst = !cursor && !cursorId
    const isASC = order === 'ASC'

    const baseName = isBlog ? 'Blog' : 'Video'
    const methodName = `getTotalCategory${baseName}Cases${isFirst ? 'AndCount' : 'ByCursor'}`

    const casesFinder = dto => this.categoriesRepository[methodName](dto)
    const processCases = cases => (isBlog ? processingBlogCases(cases) : processingVideoCases(cases))

    const sortMap = {
      likesCount: ['likesCount', order],
      viewCount: ['viewCount', order],
      latest: ['publishedAt', order],
      recommended: ['orderIndex', order],
      newest: ['createdAt', order],
      isCertified: ['isCertified', order],
    }

    const updatedDto = {
      ...casesRequestDto,
      order: [sortMap[sort], ['id', 'DESC']],
      sort: getSortBy(sort),
      whereClause: getTotalWhereClause(getSortBy(sort), isASC, cursor, cursorId),
    }

    const casesData = await casesFinder(updatedDto)
    const processedCases = processCases(isFirst ? casesData.rows : casesData)
    const tags = this.extractTags(isFirst ? casesData.rows : casesData, isBlog)

    const result = {
      sortedBy: sort,
      expand: casesRequestDto.expand,
      aiCases: casesRequestDto.aiCases,
      aiTags: casesRequestDto.aiTags,
      tags,
      [`${type}Cases`]: processedCases,
      nextCursor: this.getNextCursor(processedCases, updatedDto.sort),
      nextCursorId: this.getNextCursorId(processedCases),
    }

    if (isFirst) result[`${type}CaseCount`] = casesData.count

    return result
  }

  getRandomCases = async getRandmonCasesDto => {
    const { type, seed, page, subcategoryId, ip, endPage } = getRandmonCasesDto
    const limit = 15
    const isBlog = type === 'blog'
    const isFirst = page === 1

    const caseCount = isFirst ? await this.getCategoryCasesCount(subcategoryId, type) : null

    const totalPages = endPage || Math.ceil(caseCount / limit)

    const offset = (page - 1) * limit

    const getRandomCasesDto = { limit, offset, ip, seed, whereClause: {} }

    if (subcategoryId !== 'total') getRandomCasesDto.whereClause = { subcategoryId: +subcategoryId }
    else {
      getRandomCasesDto.whereClause = { subcategoryId: { [Op.ne]: 1 } }
    }

    const casesFinder = {
      blog: this.categoriesRepository.getRandomBlogCases,
      video: this.categoriesRepository.getRandomVideoCases,
    }

    const categoryFinder = {
      total: subcategoryId => {
        return null
      },
      default: this.categoriesRepository.getSubcategoryWithCategory,
    }

    const categoryData = await categoryFinder[subcategoryId === 'total' ? 'total' : 'default'](subcategoryId)

    const casesData = await casesFinder[type](getRandomCasesDto)
    const processedCases = isBlog ? processingBlogCases(casesData) : processingVideoCases(casesData)
    const tags = this.extractTags(casesData, isBlog)

    const result = {
      expand: getRandmonCasesDto.expand,
      aiCases: getRandmonCasesDto.aiCases,
      aiTags: getRandmonCasesDto.aiTags,
      [`${type}Cases`]: processedCases,
      tags,
      page,
      endPage: totalPages,
      seed,
    }

    if (isFirst) result[`${type}CaseCount`] = caseCount
    if (categoryData) {
      result.subcategoryId = categoryData.id
      result.subcategoryName = categoryData.subcategoryName
      result.categoryId = categoryData.categoryId
    }

    return result
  }

  getCategoryCasesCount = async (subcategoryId, type) => {
    const isTotal = subcategoryId === 'total'

    const caseCounter = {
      blog: {
        total: this.categoriesRepository.getBlogCasesTotalCount,
        default: this.categoriesRepository.getBlogCasesCount,
      },
      video: {
        total: this.categoriesRepository.getVideoCasesTotalCount,
        default: this.categoriesRepository.getVideoCasesCount,
      },
    }

    const count = isTotal ? await caseCounter[type].total() : await caseCounter[type].default(subcategoryId)

    return count
  }
}

module.exports = CategoriesService
