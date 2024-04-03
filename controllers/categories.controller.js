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

class CategoriesController {
  constructor() {
    this.categoriesService = new CategoriesService()
  }

  getCategories = async (req, res) => {
    const result = await this.categoriesService.getCategories()

    return res.status(200).json(result)
  }

  createCategory = async (req, res) => {
    const createCategoryRequestDto = await categorySchema.validateAsync(req.body)

    req.files.forEach(file => {
      const isClicked = file.key.indexOf('clicked') !== -1
      if (isClicked) createCategoryRequestDto.clickedImageUrl = process.env.CLOUD_FRONT_URL + file.key
      else createCategoryRequestDto.imageUrl = process.env.CLOUD_FRONT_URL + file.key
    })

    const result = await this.categoriesService.createCategory(createCategoryRequestDto)

    return res.status(201).json(result)
  }

  updateCategory = async (req, res) => {
    const { categoryId } = await categoryParamsSchema.validateAsync(req.params)
    const { categoryName } = await categorySchema.validateAsync(req.body)
    const updateCategoryRequestDto = {}

    // if (!_.isEmpty(req.file)) updateCategoryRequestDto.body.imageUrl = req.file.location
    req.files.forEach(file => {
      const isClicked = file.key.indexOf('clicked') !== -1
      if (isClicked) updateCategoryRequestDto.clickedImageUrl = process.env.CLOUD_FRONT_URL + file.key
      else updateCategoryRequestDto.imageUrl = process.env.CLOUD_FRONT_URL + file.key
    })

    updateCategoryRequestDto.id = categoryId
    updateCategoryRequestDto.categoryName = categoryName

    const result = await this.categoriesService.updateCategory(updateCategoryRequestDto)

    return res.status(200).json(result)
  }

  deleteCategory = async (req, res) => {
    const { categoryId } = await categoryParamsSchema.validateAsync(req.params)
    const deleteCategoryRequestDto = { id: categoryId }

    const result = await this.categoriesService.deleteCategory(deleteCategoryRequestDto)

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

    const result = await this.categoriesService.deleteSubcategory(deleteSubcategoryRequestDto)

    return res.sendStatus(204)
  }

  //* UserPage
  getBlogCases = async (req, res) => {
    const { subcategoryId } = await getCasesParmasSchema.validateAsync(req.params)
    const { sort, cursor, cursorId } = await getCasesSchema.validateAsync(req.query)
    const ip = requestIp.getClientIp(req)

    const getBlogCasesRequestDto = {
      subcategoryId,
      sort,
      ip,
      cursor,
      cursorId,
    }

    const result = await this.categoriesService.getBlogCases(getBlogCasesRequestDto)

    return res.status(200).json(result)
  }

  getVideoCases = async (req, res) => {
    const { subcategoryId } = await getCasesParmasSchema.validateAsync(req.params)
    const { sort, cursor, cursorId } = await getCasesSchema.validateAsync(req.query)
    const ip = requestIp.getClientIp(req)

    const getVideoCasesRequestDto = {
      subcategoryId,
      sort,
      ip,
      cursor,
      cursorId,
    }

    const result = await this.categoriesService.getVideoCases(getVideoCasesRequestDto)

    return res.status(200).json(result)
  }
}

module.exports = CategoriesController
