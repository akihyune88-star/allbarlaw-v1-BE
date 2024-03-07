const CategoriesRepository = require('../repositories/categories.repository')

const { Category, Subcategory } = require('../models')

class CategoriesService {
  constructor() {
    this.categoriesRepository = new CategoriesRepository(Category, Subcategory)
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
}

module.exports = CategoriesService
