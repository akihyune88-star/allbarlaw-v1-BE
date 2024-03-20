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
    const sortMap = {
      likesCount: ['likesCount', 'DESC'],
      viewCount: ['viewCount', 'DESC'],
      latest: ['publishedAt', 'DESC'],
    }

    getBlogCasesRequestDto.order = [sortMap[getBlogCasesRequestDto.sort], ['id', 'DESC']]

    getBlogCasesRequestDto.sort = getBlogCasesRequestDto.sort === 'latest' ? 'publishedAt' : getBlogCasesRequestDto.sort

    getBlogCasesRequestDto.whereClause =
      getBlogCasesRequestDto.sort && getBlogCasesRequestDto.cursor && getBlogCasesRequestDto.cursorId
        ? or(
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
        : getBlogCasesRequestDto.sort && getBlogCasesRequestDto.cursor
          ? {
              [getBlogCasesRequestDto.sort]: { [Op.lt]: getBlogCasesRequestDto.cursor },
              subcategoryId: getBlogCasesRequestDto.subcategoryId,
            }
          : { subcategoryId: getBlogCasesRequestDto.subcategoryId }

    if (getBlogCasesRequestDto.cursorId) {
      const getBlogCasesData = await this.categoriesRepository.getBlogCasesByCursor(getBlogCasesRequestDto)

      const nextCursor =
        getBlogCasesData.length !== 0
          ? getBlogCasesData[getBlogCasesData.length - 1][getBlogCasesRequestDto.sort]
          : null
      const nextCursorId = getBlogCasesData.length !== 0 ? getBlogCasesData[getBlogCasesData.length - 1].id : null

      const blogCases = processingBlogCases(getBlogCasesData)
      return { nextCursor, nextCursorId, blogCases }
    }

    const getSubcategoryBlogTagsData =
      await this.categoriesRepository.getSubcategoryBlogCaseTags(getBlogCasesRequestDto)
    const getPickBlogCasesData = await this.categoriesRepository.getPickBlogCases(getBlogCasesRequestDto.ip)
    const getBlogCasesData = await this.categoriesRepository.getBlogCasesByCursor(getBlogCasesRequestDto)
    const blogCaseCount = await this.categoriesRepository.getBlogCasesCount(getBlogCasesRequestDto.subcategoryId)

    const nextCursor = getBlogCasesData[getBlogCasesData.length - 1][getBlogCasesRequestDto.sort]
    const nextCursorId = getBlogCasesData[getBlogCasesData.length - 1].id

    const tags = _.uniq(
      getSubcategoryBlogTagsData.BlogCases.map(blogCase =>
        blogCase.BlogCaseTags.map(blogCaseTag => blogCaseTag.Tag.tagName),
      ).flat(),
    )

    const pickCases = processingBlogCases(getPickBlogCasesData)

    const blogCases = processingBlogCases(getBlogCasesData)

    delete getSubcategoryBlogTagsData.dataValues.BlogCases

    getSubcategoryBlogTagsData.dataValues.sortedBy =
      getBlogCasesRequestDto.sort === 'publishedAt' ? 'latest' : getBlogCasesRequestDto.sort

    getSubcategoryBlogTagsData.dataValues.blogCaseCount = blogCaseCount
    getSubcategoryBlogTagsData.dataValues.nextCursor = nextCursor
    getSubcategoryBlogTagsData.dataValues.nextCursorId = nextCursorId
    getSubcategoryBlogTagsData.dataValues.tags = tags
    getSubcategoryBlogTagsData.dataValues.pickCases = pickCases
    getSubcategoryBlogTagsData.dataValues.blogCases = blogCases

    return getSubcategoryBlogTagsData
  }

  getVideoCases = async getVideoCasesRequestDto => {
    const sortMap = {
      likesCount: ['likesCount', 'DESC'],
      viewCount: ['viewCount', 'DESC'],
      latest: ['publishedAt', 'DESC'],
    }

    getVideoCasesRequestDto.order = [sortMap[getVideoCasesRequestDto.sort], ['id', 'DESC']]

    getVideoCasesRequestDto.sort =
      getVideoCasesRequestDto.sort === 'latest' ? 'publishedAt' : getVideoCasesRequestDto.sort

    getVideoCasesRequestDto.whereClause =
      getVideoCasesRequestDto.sort && getVideoCasesRequestDto.cursor && getVideoCasesRequestDto.cursorId
        ? or(
            {
              [getVideoCasesRequestDto.sort]: { [Op.lt]: getVideoCasesRequestDto.cursor },
              subcategortId: getVideoCasesRequestDto.subcategortId,
            },
            {
              [getVideoCasesRequestDto.sort]: getVideoCasesRequestDto.cursor,
              id: { [Op.lt]: getVideoCasesRequestDto.cursorId },
              subcategoryId: getVideoCasesRequestDto.subcategoryId,
            },
          )
        : getVideoCasesRequestDto.sort && getVideoCasesRequestDto.cursor
          ? { id: { [Op.lt]: getVideoCasesRequestDto.cursorId }, subcategoryId: getVideoCasesRequestDto.subcategoryId }
          : { subcategoryId: getVideoCasesRequestDto.subcategoryId }

    if (getVideoCasesRequestDto.cursorId) {
      const getVideoCasesData = await this.categoriesRepository.getVideoCasesByCursor(getVideoCasesRequestDto)
      const nextCursorId = getVideoCasesData.length !== 0 ? getVideoCasesData[getVideoCasesData.length - 1].id : null

      const nextCursor =
        getVideoCasesData.length !== 0
          ? getVideoCasesData[getVideoCasesData.length - 1][getVideoCasesRequestDto.sort]
          : null

      const videoCases = processingVideoCases(getVideoCasesData)
      return { nextCursor, nextCursorId, videoCases }
    }

    const getSubcategoryVideoTagsData =
      await this.categoriesRepository.getSubcategoryVideoCaseTags(getVideoCasesRequestDto)
    const getPickVideoCasesData = await this.categoriesRepository.getPickVideoCases(getVideoCasesRequestDto.ip)
    const getVideoCasesData = await this.categoriesRepository.getVideoCasesByCursor(getVideoCasesRequestDto)
    const videoCaseCount = await this.categoriesRepository.getVideoCasesCount(getVideoCasesRequestDto.subcategoryId)

    const nextCursor =
      getVideoCasesData.length !== 0
        ? getVideoCasesData[getVideoCasesData.length - 1][getVideoCasesRequestDto.sort]
        : null
    const nextCursorId = getVideoCasesData[getVideoCasesData.length - 1].id

    const tags = _.uniq(
      getSubcategoryVideoTagsData.VideoCases.map(videoCase =>
        videoCase.VideoCaseTags.map(videoCaseTag => videoCaseTag.Tag.tagName),
      ).flat(),
    )

    const pickCases = processingVideoCases(getPickVideoCasesData)

    const videoCases = processingVideoCases(getVideoCasesData)

    delete getSubcategoryVideoTagsData.dataValues.VideoCases

    getSubcategoryVideoTagsData.dataValues.sortedBy =
      getVideoCasesRequestDto.sort === 'publishedAt' ? 'latest' : getVideoCasesRequestDto.sort

    getSubcategoryVideoTagsData.dataValues.videoCaseCount = videoCaseCount
    getSubcategoryVideoTagsData.dataValues.nextCursor = nextCursor
    getSubcategoryVideoTagsData.dataValues.nextCursorId = nextCursorId
    getSubcategoryVideoTagsData.dataValues.tags = tags
    getSubcategoryVideoTagsData.dataValues.pickCases = pickCases
    getSubcategoryVideoTagsData.dataValues.videoCases = videoCases

    return getSubcategoryVideoTagsData
  }
}

module.exports = CategoriesService
