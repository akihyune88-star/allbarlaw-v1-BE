const _ = require('lodash')

const { Op, or } = require('sequelize')

const CategoriesRepository = require('../repositories/categories.repository')

const { Category, Subcategory, BlogCase, BlogCaseLike, VideoCase, VideoCaseLike, Tag } = require('../models')
const { processingBlogCases } = require('../helper/cases.helper')

class CategoriesService {
  constructor() {
    this.categoriesRepository = new CategoriesRepository(
      Category,
      Subcategory,
      BlogCase,
      BlogCaseLike,
      VideoCase,
      VideoCaseLike,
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
    // const getPosts = async (cursor, limit = 10, sortBy = 'createdAt') => {
    //   const whereClause = cursor ? { [sortBy]: { [Sequelize.Op.lt]: cursor } } : undefined;
    //   const order = sortBy === 'likes' ? [[Sequelize.literal('likesCount'), 'DESC']] : [[sortBy, 'DESC']];

    //   const posts = await Post.findAll({
    //     where: whereClause,
    //     limit,
    //     order,
    //     include: [
    //       // 좋아요 수를 계산하기 위한 가상 컬럼을 여기에 포함할 수 있습니다.
    //     ]
    //   });

    //   return posts;
    // };

    // whereCondition = Sequelize.or(
    //   {likesCount: { [Sequelize.Op.lt]: cursor }},
    //   {likesCount: cursor, id: { [Sequelize.Op.lt]: cursorId }}
    // );

    getBlogCasesRequestDto.sort = getBlogCasesRequestDto.sort === 'latest' ? 'publishedAt' : getBlogCasesRequestDto.sort

    const sortMap = {
      likesCount: ['likesCount', 'DESC'],
      viewCount: ['viewCount', 'DESC'],
      publishedAt: ['publishedAt', 'DESC'],
    }

    const order = [sortMap[getBlogCasesRequestDto.sort], ['id', 'DESC']]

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
      const getSubcategoryTagsData = await this.categoriesRepository.getSubcategoryTags(getBlogCasesRequestDto)
      const getPickBlogCasesData = await this.categoriesRepository.getPickBlogCases(getBlogCasesRequestDto.ip)
      const getBlogCasesData = await this.categoriesRepository.getBlogCasesByCursor(getBlogCasesRequestDto)
      const blogCaseCount = await this.categoriesRepository.getBlogCasesCount()

      const tags = _.uniq(
        getSubcategoryTagsData.BlogCases.map(blogCase => blogCase.Tags.map(tag => tag.tagName)).flat(),
      )

      const pickCases = processingBlogCases(getPickBlogCasesData)

      const blogCases = processingBlogCases(getBlogCasesData)

      delete getSubcategoryTagsData.dataValues.BlogCases

      getSubcategoryTagsData.dataValues.sortedBy =
        getBlogCasesRequestDto.sort === 'publishedAt' ? 'latest' : getBlogCasesRequestDto.sort

      getSubcategoryTagsData.dataValues.blogCaseCount = blogCaseCount
      getSubcategoryTagsData.dataValues.tags = tags
      getSubcategoryTagsData.dataValues.pickCases = pickCases
      getSubcategoryTagsData.dataValues.blogCases = blogCases

      return getSubcategoryTagsData
    }

    getBlogCasesRequestDto.whereClause = whereClause
    getBlogCasesRequestDto.order = order

    const getBlogCasesData = await this.categoriesRepository.getBlogCasesByCursor(getBlogCasesRequestDto)

    const blogCases = processingBlogCases(getBlogCasesData)

    return blogCases
  }
}

module.exports = CategoriesService
