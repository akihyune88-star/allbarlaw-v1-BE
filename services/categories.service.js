const _ = require('lodash')

const { Op, or } = require('sequelize')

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
} = require('../models')
const { processingBlogCases, processingVideoCases } = require('../helper/cases.helper')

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
    )
  }

  getCategories = async () => {
    const getCategoriesData = await this.categoriesRepository.getCategories()
    return getCategoriesData
  }

  createCategory = async createCategoryRequestDto => {
    const createdCategoryData = await this.categoriesRepository.createCategory(createCategoryRequestDto)
    return createdCategoryData
  }

  updateCategory = async updateCategoryRequestDto => {
    await this.categoriesRepository.updateCategory(updateCategoryRequestDto)
    const updatedCategoryData = await this.categoriesRepository.findCategoryById(updateCategoryRequestDto.id)
    return updatedCategoryData
  }

  deleteCategory = async deleteCategoryRequestDto => {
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
    const deletedSubcategoryData = await this.categoriesRepository.deleteSubcategory(deleteSubcategoryRequestDto)
    return deletedSubcategoryData
  }

  //* User Page

  getBlogCases = async getBlogCasesRequestDto => {
    getBlogCasesRequestDto.sort = getBlogCasesRequestDto.sort === 'latest' ? 'publishedAt' : getBlogCasesRequestDto.sort

    const sortMap = {
      likesCount: ['likesCount', 'DESC'],
      viewCount: ['viewCount', 'DESC'],
      publishedAt: ['publishedAt', 'DESC'],
    }

    const order = [sortMap[getBlogCasesRequestDto.sort], ['id', 'DESC']]

    getBlogCasesRequestDto.order = order

    let whereClause

    if (getBlogCasesRequestDto.sort && getBlogCasesRequestDto.cursor && getBlogCasesRequestDto.cursorId) {
      whereClause = or(
        {
          [getBlogCasesRequestDto.sort]: { [Op.lt]: getBlogCasesRequestDto.cursor },
          subcategoryId: getBlogCasesRequestDto.subcategoryId,
        },
        {
          [getBlogCasesRequestDto.sort]: getBlogCasesRequestDto.cursor,
          id: { [Op.lt]: getBlogCasesRequestDto.cursorId },
          subcategoryId: getBlogCasesRequestDto.subcategoryId,
        },
      )
    } else if (getBlogCasesRequestDto.sort && getBlogCasesRequestDto.cursor) {
      whereClause = {
        [getBlogCasesRequestDto.sort]: { [Op.lt]: getBlogCasesRequestDto.cursor },
        subcategoryId: getBlogCasesRequestDto.subcategoryId,
      }
    } else if (getBlogCasesRequestDto.sort && !getBlogCasesRequestDto.cursor && !getBlogCasesRequestDto.cursorId) {
      whereClause = { subcategoryId: getBlogCasesRequestDto.subcategoryId }
      getBlogCasesRequestDto.whereClause = whereClause

      const getSubcategoryTagsData = await this.categoriesRepository.getSubcategoryBlogCaseTags(getBlogCasesRequestDto)
      const getPickBlogCasesData = await this.categoriesRepository.getPickBlogCases(getBlogCasesRequestDto.ip)
      const getBlogCasesData = await this.categoriesRepository.getBlogCasesByCursor(getBlogCasesRequestDto)
      const blogCaseCount = await this.categoriesRepository.getBlogCasesCount(getBlogCasesRequestDto.subcategoryId)

      const nextCursor = getBlogCasesData[getBlogCasesData.length - 1][getBlogCasesRequestDto.sort]
      const nextCursorId = getBlogCasesData[getBlogCasesData.length - 1].id

      const tags = _.uniq(
        getSubcategoryTagsData.BlogCases.map(blogCase =>
          blogCase.BlogCaseTags.map(blogCaseTag => blogCaseTag.Tag.tagName),
        ).flat(),
      )

      const pickCases = processingBlogCases(getPickBlogCasesData)

      const blogCases = processingBlogCases(getBlogCasesData)

      delete getSubcategoryTagsData.dataValues.BlogCases

      getSubcategoryTagsData.dataValues.sortedBy =
        getBlogCasesRequestDto.sort === 'publishedAt' ? 'latest' : getBlogCasesRequestDto.sort

      getSubcategoryTagsData.dataValues.blogCaseCount = blogCaseCount
      getSubcategoryTagsData.dataValues.nextCursor = nextCursor
      getSubcategoryTagsData.dataValues.nextCursorId = nextCursorId
      getSubcategoryTagsData.dataValues.tags = tags
      getSubcategoryTagsData.dataValues.pickCases = pickCases
      getSubcategoryTagsData.dataValues.blogCases = blogCases

      return getSubcategoryTagsData
    }

    getBlogCasesRequestDto.whereClause = whereClause

    const getBlogCasesData = await this.categoriesRepository.getBlogCasesByCursor(getBlogCasesRequestDto)

    const nextCursor =
      getBlogCasesData.length !== 0 ? getBlogCasesData[getBlogCasesData.length - 1][getBlogCasesRequestDto.sort] : null
    const nextCursorId = getBlogCasesData.length !== 0 ? getBlogCasesData[getBlogCasesData.length - 1].id : null

    const blogCases = processingBlogCases(getBlogCasesData)

    return { nextCursor, nextCursorId, blogCases }
  }

  getVideoCases = async getVideoCasesRequestDto => {
    getVideoCasesRequestDto.sort =
      getVideoCasesRequestDto.sort === 'latest' ? 'publishedAt' : getVideoCasesRequestDto.sort

    const sortMap = {
      likesCount: ['likesCount', 'DESC'],
      viewCount: ['viewCount', 'DESC'],
      publishedAt: ['publishedAt', 'DESC'],
    }

    const order = [sortMap[getVideoCasesRequestDto.sort], ['id', 'DESC']]

    getVideoCasesRequestDto.order = order

    let whereClause
    if (getVideoCasesRequestDto.sort && getVideoCasesRequestDto.cursor && getVideoCasesRequestDto.cursorId) {
      whereClause = or(
        {
          [getVideoCasesRequestDto.sort]: { [Op.lt]: getVideoCasesRequestDto.cursor },
          subcategoryId: getVideoCasesRequestDto.subcategoryId,
        },
        {
          [getVideoCasesRequestDto.sort]: getVideoCasesRequestDto.cursor,
          id: { [Op.lt]: getVideoCasesRequestDto.cursorId },
          subcategoryId: getVideoCasesRequestDto.subcategoryId,
        },
      )
    } else if (getVideoCasesRequestDto.sort && getVideoCasesRequestDto.cursor) {
      whereClause = {
        [getVideoCasesRequestDto.sort]: { [Op.lt]: getVideoCasesRequestDto.cursor },
        subcategoryId: getVideoCasesRequestDto.subcategoryId,
      }
    } else if (getVideoCasesRequestDto.sort && !getVideoCasesRequestDto.cursor && !getVideoCasesRequestDto.cursorId) {
      //* VideoCases 첫 조회
      whereClause = { subcategoryId: getVideoCasesRequestDto.subcategoryId }
      getVideoCasesRequestDto.whereClause = whereClause

      const getSubcategoryTagsData =
        await this.categoriesRepository.getSubcategoryVideoCaseTags(getVideoCasesRequestDto)
      const getPickVideoCasesData = await this.categoriesRepository.getPickVideoCases(getVideoCasesRequestDto.ip)
      const getVideoCasesData = await this.categoriesRepository.getVideoCasesByCursor(getVideoCasesRequestDto)
      const videoCaseCount = await this.categoriesRepository.getVideoCasesCount(getVideoCasesRequestDto.subcategoryId)

      const nextCursor = getVideoCasesData[getVideoCasesData.length - 1][getVideoCasesRequestDto.sort]
      const nextCursorId = getVideoCasesData[getVideoCasesData.length - 1].id

      const tags = _.uniq(
        getSubcategoryTagsData.VideoCases.map(videoCase =>
          videoCase.VideoCaseTags.map(videoCaseTag => videoCaseTag.Tag.tagName),
        ).flat(),
      )

      const pickCases = processingVideoCases(getPickVideoCasesData)
      const videoCases = processingVideoCases(getVideoCasesData)

      delete getSubcategoryTagsData.dataValues.VideoCases

      getSubcategoryTagsData.dataValues = {
        ...getSubcategoryTagsData.dataValues,
        sortedBy: getVideoCasesRequestDto.sort === 'publishedAt' ? 'latest' : getVideoCasesRequestDto.sort,
        videoCaseCount,
        nextCursor,
        nextCursorId,
        tags,
        pickCases,
        videoCases,
      }

      return getSubcategoryTagsData
    }

    getVideoCasesRequestDto.whereClause = whereClause

    const getVideoCasesData = await this.categoriesRepository.getVideoCasesByCursor(getVideoCasesRequestDto)

    const nextCursor =
      getVideoCasesData.length !== 0 ? getVideoCasesData[getVideoCasesData.length - 1][getVideoCasesData.sort] : null
    const nextCursorId = getVideoCasesData.length !== 0 ? getVideoCasesData[getVideoCasesData.length - 1].id : null

    const videoCases = processingVideoCases(getVideoCasesData)

    return { nextCursor, nextCursorId, videoCases }
  }
}

module.exports = CategoriesService
