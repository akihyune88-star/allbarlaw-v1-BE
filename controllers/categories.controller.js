const _ = require('lodash')

const {
  categorySchema,
  categoryParamsSchema,
  subcategorySchema,
  subcategoryParamsSchema,
} = require('../helper/joi.schema')
const CategoriesService = require('../services/categories.service')

class CategoriesController {
  constructor() {
    this.categoriesService = new CategoriesService()
  }

  getCategories = async (req, res) => {
    const result = await this.categoriesService.getCategories()

    res.status(200).json(result)
  }

  createCategory = async (req, res) => {
    const createCategoryRequestDto = await categorySchema.validateAsync(req.body)

    if (!_.isEmpty(req.file)) createCategoryRequestDto.imageUrl = req.file.location

    const result = await this.categoriesService.createCategory(createCategoryRequestDto)

    res.status(201).json(result)
  }

  updateCategory = async (req, res) => {
    const { categoryId } = await categoryParamsSchema.validateAsync(req.params)
    const updateCategoryRequestDto = {}
    updateCategoryRequestDto.body = await categorySchema.validateAsync(req.body)

    if (!_.isEmpty(req.file)) updateCategoryRequestDto.body.imageUrl = req.file.location

    updateCategoryRequestDto.id = categoryId

    const result = await this.categoriesService.updateCategory(updateCategoryRequestDto)

    res.status(200).json(result)
  }

  deleteCategory = async (req, res) => {
    const { categoryId } = await categoryParamsSchema.validateAsync(req.params)
    const deleteCategoryRequestDto = { id: categoryId }

    const result = await this.categoriesService.deleteCategory(deleteCategoryRequestDto)

    res.status(200).json(result)
  }

  createSubcategory = async (req, res) => {
    const { categoryId } = await categoryParamsSchema.validateAsync(req.params)
    const createSubcategoryRequestDto = await subcategorySchema.validateAsync(req.body)
    createSubcategoryRequestDto.categoryId = categoryId

    const result = await this.categoriesService.createSubcategory(createSubcategoryRequestDto)

    res.status(201).json(result)
  }

  updateSubcategory = async (req, res) => {
    const { categoryId, subcategoryId } = await subcategoryParamsSchema.validateAsync(req.params)
    const updateSubcategoryRequestDto = await subcategorySchema.validateAsync(req.body)

    updateSubcategoryRequestDto.id = subcategoryId
    updateSubcategoryRequestDto.categoryId = categoryId

    const result = await this.categoriesService.updateSubcategory(updateSubcategoryRequestDto)

    res.status(200).json(result)
  }

  deleteSubcategory = async (req, res) => {
    const deleteSubcategoryRequestDto = await subcategoryParamsSchema.validateAsync(req.params)

    const result = await this.categoriesService.deleteSubcategory(deleteSubcategoryRequestDto)

    res.status(200).json(result)
  }
}

module.exports = CategoriesController
