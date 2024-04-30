const _ = require('lodash')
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
const {
  processingBlogCases,
  processingVideoCases,
  processingBlogCase,
  processingVideoCase,
} = require('../helper/cases.helper')
const { getSortBy, getWhereClause } = require('../helper/categories.helper')
const { Conflict, UnprocessableEntity } = require('../helper/http.exception')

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

  //* User Page
  getCases = async casesRequestDto => {
    const casesFinder = {
      blog: dto => this.categoriesRepository.getBlogCasesByCursor(dto),
      video: dto => this.categoriesRepository.getVideoCasesByCursor(dto),
      blogAndCount: dto => this.categoriesRepository.getBlogCasesAndCount(dto),
      videoAndCount: dto => this.categoriesRepository.getVideoCasesAndCount(dto),
      blogTag: dto => this.categoriesRepository.getSubcategoryBlogCaseTags(dto),
      videoTag: dto => this.categoriesRepository.getSubcategoryVideoCaseTags(dto),
      pickBlog: ip => this.categoriesRepository.getPickBlogCases(ip),
      pickVideo: ip => this.categoriesRepository.getPickVideoCases(ip),
    }

    const casesProcesser = {
      blog: cases => processingBlogCases(cases),
      video: cases => processingVideoCases(cases),
    }

    const caseProcesser = {
      blog: caseData => processingBlogCase(caseData),
      video: caseData => processingVideoCase(caseData),
    }

    const sortMap = {
      likesCount: ['likesCount', 'DESC'],
      viewCount: ['viewCount', 'DESC'],
      latest: ['publishedAt', 'DESC'],
      recommended: ['orderIndex', 'ASC'],
      newest: ['createdAt', 'DESC'],
    }

    const sortedBy = getSortBy(casesRequestDto.sort)

    casesRequestDto.order = [sortMap[casesRequestDto.sort], ['id', 'DESC']]
    // casesRequestDto.sort = getSortBy(casesRequestDto.sort)
    casesRequestDto.whereClause = getWhereClause(
      sortedBy,
      casesRequestDto.cursor,
      casesRequestDto.cursorId,
      casesRequestDto.subcategoryId,
    )

    const isFirst = !casesRequestDto.cursor || !casesRequestDto.cursorId
    const isBlog = casesRequestDto.type === 'blog'

    const cases = {}

    if (isFirst) {
      const casesDatas = await casesFinder[`${casesRequestDto.type}AndCount`](casesRequestDto)
      const pickCasesData = await casesFinder[`pick${isBlog ? 'Blog' : 'Video'}`](casesRequestDto.ip)
      const pickCases = casesProcesser[casesRequestDto.type](
        pickCasesData.map(pickCase => pickCase[isBlog ? 'BlogCase' : 'VideoCase']),
      )
      const tagsData = await casesFinder[`${casesRequestDto.type}Tag`](casesRequestDto)
      const tags = _.uniq(
        tagsData[`${isBlog ? 'Blog' : 'Video'}Cases`]
          .map(caseData => caseData[`${isBlog ? 'Blog' : 'Video'}CaseTags`].map(tag => tag.Tag.name))
          .flat(),
      )

      Object.assign(cases, {
        subcategoryId: tagsData.id,
        subcategoryName: tagsData.subcategoryName,
        categoryId: tagsData.categoryId,
        sortedBy: casesRequestDto.sort,
        [`${casesRequestDto.type}CaseCount`]: casesDatas.count,
        tags,
        pickCases,
        [`${casesRequestDto.type}Cases`]: casesProcesser[casesRequestDto.type](casesDatas.rows),
      })
    }

    if (!isFirst) {
      const casesDatas = await casesFinder[casesRequestDto.type](casesRequestDto)
      Object.assign(cases, {
        [`${casesRequestDto.type}Cases`]: casesProcesser[casesRequestDto.type](casesDatas),
      })
    }

    const nextCursor =
      cases[`${casesRequestDto.type}Cases`].length !== 0
        ? cases[`${casesRequestDto.type}Cases`][cases[`${casesRequestDto.type}Cases`].length - 1][sortedBy]
        : null

    const nextCursorId =
      cases[`${casesRequestDto.type}Cases`].length !== 0
        ? cases[`${casesRequestDto.type}Cases`][cases[`${casesRequestDto.type}Cases`].length - 1].id
        : null

    Object.assign(cases, {
      nextCursor,
      nextCursorId,
    })

    return cases
  }
}

module.exports = CategoriesService
