class CategoriesRepository {
  constructor(CategoryModel, SubcategoryModel) {
    this.categoryModel = CategoryModel
    this.subcategoryModel = SubcategoryModel
  }

  getCategories = async () => {
    return this.categoryModel.findAll({
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      include: [{ model: this.subcategoryModel, attributes: { exclude: ['createdAt', 'updatedAt'] } }],
    })
  }

  createCategory = async createCategoryRequestDto => {
    return this.categoryModel.create(createCategoryRequestDto)
  }

  updateCategory = async updateCategoryRequestDto => {
    return this.categoryModel.update(
      { categoryName: updateCategoryRequestDto.categoryName },
      { where: { id: updateCategoryRequestDto.id } },
    )
  }

  deleteCategory = async deleteCategoryRequestDto => {
    return this.categoryModel.destroy({ where: { id: deleteCategoryRequestDto.id } })
  }

  createSubcategory = async createSubcategoryRequestDto => {
    return this.subcategoryModel.create(createSubcategoryRequestDto)
  }

  updateSubcategory = async updateSubcategoryRequestDto => {
    return this.subcategoryModel.update(
      { subcategoryName: updateSubcategoryRequestDto.subcategoryName },
      { where: { id: updateSubcategoryRequestDto.id, categoryId: updateSubcategoryRequestDto.categoryId } },
    )
  }

  deleteSubcategory = async deleteSubcategoryRequestDto => {
    return this.subcategoryModel.destroy({
      where: { id: deleteSubcategoryRequestDto.subcategoryId, categoryId: deleteSubcategoryRequestDto.categoryId },
    })
  }
}

module.exports = CategoriesRepository
