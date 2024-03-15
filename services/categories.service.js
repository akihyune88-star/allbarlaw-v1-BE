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

    getBlogCasesRequestDto.whereClause =
      getBlogCasesRequestDto.sort && getBlogCasesRequestDto.cursor
        ? { id: { [Op.lt]: getBlogCasesRequestDto.cursor }, subcategoryId: getBlogCasesRequestDto.subcategoryId }
        : { subcategoryId: getBlogCasesRequestDto.subcategoryId }

    if (getBlogCasesRequestDto.cursor) {
      const getBlogCasesData = await this.categoriesRepository.getBlogCasesByCursor(getBlogCasesRequestDto)
      const nextCursor = getBlogCasesData.length !== 0 ? getBlogCasesData[getBlogCasesData.length - 1].id : null

      const blogCases = processingBlogCases(getBlogCasesData)
      return { nextCursor, blogCases }
    }

    const getSubcategoryBlogTagsData =
      await this.categoriesRepository.getSubcategoryBlogCaseTags(getBlogCasesRequestDto)
    const getPickBlogCasesData = await this.categoriesRepository.getPickBlogCases(getBlogCasesRequestDto.ip)
    const getBlogCasesData = await this.categoriesRepository.getBlogCasesByCursor(getBlogCasesRequestDto)
    const blogCaseCount = await this.categoriesRepository.getBlogCasesCount(getBlogCasesRequestDto.subcategoryId)

    const nextCursor = getBlogCasesData[getBlogCasesData.length - 1].id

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
    getSubcategoryBlogTagsData.dataValues.tags = tags
    getSubcategoryBlogTagsData.dataValues.pickCases = pickCases
    getSubcategoryBlogTagsData.dataValues.blogCases = blogCases

    return getSubcategoryBlogTagsData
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

      const getSubcategoryBlogTagsData =
        await this.categoriesRepository.getSubcategoryVideoCaseTags(getVideoCasesRequestDto)
      const getPickVideoCasesData = await this.categoriesRepository.getPickVideoCases(getVideoCasesRequestDto.ip)
      const getVideoCasesData = await this.categoriesRepository.getVideoCasesByCursor(getVideoCasesRequestDto)
      const videoCaseCount = await this.categoriesRepository.getVideoCasesCount(getVideoCasesRequestDto.subcategoryId)

      const nextCursor = getVideoCasesData[getVideoCasesData.length - 1][getVideoCasesRequestDto.sort]
      const nextCursorId = getVideoCasesData[getVideoCasesData.length - 1].id

      const tags = _.uniq(
        getSubcategoryBlogTagsData.VideoCases.map(videoCase =>
          videoCase.VideoCaseTags.map(videoCaseTag => videoCaseTag.Tag.tagName),
        ).flat(),
      )

      const pickCases = processingVideoCases(getPickVideoCasesData)
      const videoCases = processingVideoCases(getVideoCasesData)

      delete getSubcategoryBlogTagsData.dataValues.VideoCases

      getSubcategoryBlogTagsData.dataValues = {
        ...getSubcategoryBlogTagsData.dataValues,
        sortedBy: getVideoCasesRequestDto.sort === 'publishedAt' ? 'latest' : getVideoCasesRequestDto.sort,
        videoCaseCount,
        nextCursor,
        nextCursorId,
        tags,
        pickCases,
        videoCases,
      }

      return getSubcategoryBlogTagsData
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
