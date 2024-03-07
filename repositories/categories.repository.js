class CategoriesRepository {
  constructor(CategoryModel, SubcategoryModel) {
    this.categoryModel = CategoryModel
    this.subcategoryModel = SubcategoryModel
  }

  getCategories = () => {
    return this.categoryModel.findAll({
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      include: [{ model: this.subcategoryModel, attributes: { exclude: ['createdAt', 'updatedAt'] } }],
    })
  }

  findCategoryById = id => {
    return this.categoryModel.findOne({ where: { id }, attributes: { exclude: ['createdAt', 'updatedAt'] } })
  }

  createCategory = createCategoryRequestDto => {
    return this.categoryModel.create(createCategoryRequestDto)
  }

  updateCategory = updateCategoryRequestDto => {
    return this.categoryModel.update(
      { ...updateCategoryRequestDto.body },
      { where: { id: updateCategoryRequestDto.id } },
    )
  }

  deleteCategory = deleteCategoryRequestDto => {
    return this.categoryModel.destroy({ where: { id: deleteCategoryRequestDto.id } })
  }

  findSubcategoryById = id => {
    return this.subcategoryModel.findOne({ where: { id }, attributes: { exclude: ['createdAt', 'updatedAt'] } })
  }

  createSubcategory = createSubcategoryRequestDto => {
    return this.subcategoryModel.create(createSubcategoryRequestDto)
  }

  updateSubcategory = updateSubcategoryRequestDto => {
    return this.subcategoryModel.update(
      { subcategoryName: updateSubcategoryRequestDto.subcategoryName },
      { where: { id: updateSubcategoryRequestDto.id, categoryId: updateSubcategoryRequestDto.categoryId } },
    )
  }

  deleteSubcategory = deleteSubcategoryRequestDto => {
    return this.subcategoryModel.destroy({
      where: { id: deleteSubcategoryRequestDto.subcategoryId, categoryId: deleteSubcategoryRequestDto.categoryId },
    })
  }
}

module.exports = CategoriesRepository
