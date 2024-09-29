const _ = require('lodash')
const requestIp = require('request-ip')

const {
  categorySchema,
  categoryParamsSchema,
  subcategorySchema,
  subcategoryParamsSchema,
  getCasesParmasSchema,
  getCasesSchema,
} = require('../helper/joi.schema')
const CategoriesService = require('../services/categories.service')
const { getRandmonSeed } = require('../helper/get.random')

class CategoriesController {
  constructor() {
    this.categoriesService = new CategoriesService()
  }

  getCategories = async (req, res) => {
    const result = await this.categoriesService.getAllCategories()

    return res.status(200).json(result)
  }

  createCategory = async (req, res) => {
    const createCategoryRequestDto = await categorySchema.validateAsync(req.body)

    Object.assign(createCategoryRequestDto, {
      ...(req.files.image && { imageUrl: process.env.CLOUD_FRONT_URL + req.files.image[0].key }),
      ...(req.files.clickedImage && { clickedImageUrl: process.env.CLOUD_FRONT_URL + req.files.clickedImage[0].key }),
    })

    const result = await this.categoriesService.createCategory(createCategoryRequestDto)

    return res.status(201).json(result)
  }

  updateCategory = async (req, res) => {
    const { categoryId } = await categoryParamsSchema.validateAsync(req.params)
    const { categoryName } = await categorySchema.validateAsync(req.body)

    const updateCategoryRequestDto = {
      id: categoryId,
      ...(categoryName && { categoryName }),
    }

    Object.assign(updateCategoryRequestDto, {
      ...(req.files.image && { imageUrl: process.env.CLOUD_FRONT_URL + req.files.image[0].key }),
      ...(req.files.clickedImage && { clickedImageUrl: process.env.CLOUD_FRONT_URL + req.files.clickedImage[0].key }),
    })

    const result = await this.categoriesService.updateCategory(updateCategoryRequestDto)

    return res.status(200).json(result)
  }

  deleteCategory = async (req, res) => {
    const { categoryId } = await categoryParamsSchema.validateAsync(req.params)
    const deleteCategoryRequestDto = { id: categoryId }

    await this.categoriesService.deleteCategory(deleteCategoryRequestDto)

    return res.sendStatus(204)
  }

  createSubcategory = async (req, res) => {
    const { categoryId } = await categoryParamsSchema.validateAsync(req.params)
    const createSubcategoryRequestDto = await subcategorySchema.validateAsync(req.body)
    createSubcategoryRequestDto.categoryId = categoryId

    const result = await this.categoriesService.createSubcategory(createSubcategoryRequestDto)

    return res.status(201).json(result)
  }

  updateSubcategory = async (req, res) => {
    const { categoryId, subcategoryId } = await subcategoryParamsSchema.validateAsync(req.params)
    const updateSubcategoryRequestDto = await subcategorySchema.validateAsync(req.body)

    updateSubcategoryRequestDto.id = subcategoryId
    updateSubcategoryRequestDto.categoryId = categoryId

    const result = await this.categoriesService.updateSubcategory(updateSubcategoryRequestDto)

    return res.status(200).json(result)
  }

  deleteSubcategory = async (req, res) => {
    const deleteSubcategoryRequestDto = await subcategoryParamsSchema.validateAsync(req.params)

    await this.categoriesService.deleteSubcategory(deleteSubcategoryRequestDto)

    return res.sendStatus(204)
  }

  //* UserPage
  getBlogCases = async (req, res) => {
    const { subcategoryId } = await getCasesParmasSchema.validateAsync(req.params)
    const { sort, order, cursor, cursorId } = await getCasesSchema.validateAsync(req.query)
    const ip = requestIp.getClientIp(req)

    const { aiCases, aiTags, expand } = req

    const getBlogCasesRequestDto = {
      subcategoryId,
      sort,
      order: order || 'DESC',
      ip,
      cursor,
      cursorId,
      type: 'blog',
      aiCases,
      aiTags,
      expand,
    }

    const result = await this.categoriesService.getCases(getBlogCasesRequestDto)

    return res.status(200).json(result)
  }

  getVideoCases = async (req, res) => {
    const { subcategoryId } = await getCasesParmasSchema.validateAsync(req.params)
    const { sort, order, cursor, cursorId } = await getCasesSchema.validateAsync(req.query)
    const ip = requestIp.getClientIp(req)

    const { aiCases, aiTags, expand } = req

    const getVideoCasesRequestDto = {
      subcategoryId,
      sort,
      order: order || 'DESC',
      ip,
      cursor,
      cursorId,
      type: 'video',
      aiCases,
      aiTags,
      expand,
    }

    const result = await this.categoriesService.getCases(getVideoCasesRequestDto)

    return res.status(200).json(result)
  }

  getTotalCategoryBlogCases = async (req, res) => {
    const { sort, order, cursor, cursorId } = await getCasesSchema.validateAsync(req.query)
    const ip = requestIp.getClientIp(req)

    const { aiCases, aiTags, expand } = req

    const getBlogCasesRequestDto = {
      sort,
      order: order || 'DESC',
      ip,
      cursor,
      cursorId,
      type: 'blog',
      aiCases,
      aiTags,
      expand,
    }

    const result = await this.categoriesService.getTotalCategoryCases(getBlogCasesRequestDto)

    return res.status(200).json(result)
  }

  getTotalCategoryVideoCases = async (req, res) => {
    const { sort, order, cursor, cursorId } = await getCasesSchema.validateAsync(req.query)
    const ip = requestIp.getClientIp(req)

    const { aiCases, aiTags, expand } = req

    const getVideoCasesRequestDto = {
      sort,
      order: order || 'DESC',
      ip,
      cursor,
      cursorId,
      type: 'video',
      aiCases,
      aiTags,
      expand,
    }

    const result = await this.categoriesService.getTotalCategoryCases(getVideoCasesRequestDto)

    return res.status(200).json(result)
  }

  getRandmonBlogCases = async (req, res) => {
    const { subcategoryId, page, seed, endPage } = req.query
    const ip = requestIp.getClientIp(req)

    const { aiCases, aiTags, expand } = req

    const getRandmonBlogCasesDto = {
      subcategoryId: subcategoryId || 'total',
      page: page ? +page : 1,
      seed: seed || getRandmonSeed(),
      ip,
      type: 'blog',
      endPage,
      aiCases,
      aiTags,
      expand,
    }

    const result = await this.categoriesService.getRandomCases(getRandmonBlogCasesDto)

    return res.status(200).json(result)
  }

  getRandmonVideoCases = async (req, res) => {
    const { subcategoryId, page, seed, endPage } = req.query
    const ip = requestIp.getClientIp(req)

    const { aiCases, aiTags, expand } = req

    const getRandmonVideoCasesDto = {
      subcategoryId: subcategoryId || 'total',
      page: page ? +page : 1,
      seed: seed || getRandmonSeed(),
      ip,
      type: 'video',
      endPage,
      aiCases,
      aiTags,
      expand,
    }

    const result = await this.categoriesService.getRandomCases(getRandmonVideoCasesDto)

    return res.status(200).json(result)
  }

  createCategories = async (req, res) => {
    const createCategoriesRequestDto = req.body
    createCategoriesRequestDto.filePath = req.file.path
    createCategoriesRequestDto.page = +req.query.page
    const result = await this.categoriesService.createCategories(createCategoriesRequestDto)
    return res.status(201).json(result)
  }

  // createCases = async (req, res, type) => {
  //   const createCasesRequestDto = req.body
  //   createCasesRequestDto.filePath = req.file.path
  //   createCasesRequestDto.type = type
  //   createCasesRequestDto.page = req.query.page
  //   const result = await this.casesService.createCases(createCasesRequestDto)
  //   return res.status(201).json(result)
  // }
}

module.exports = CategoriesController
