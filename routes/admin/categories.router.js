const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const { iconUpload } = require('../../middleware/file.upload.middleware')

const CategoriesController = require('../../controllers/categories.controller')

const categoriesController = new CategoriesController()

router.post(
  '/',
  iconUpload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'clickedImage', maxCount: 1 },
  ]),
  wrapAsync(categoriesController.createCategory),
)
router.post('/:categoryId', wrapAsync(categoriesController.createSubcategory))

router.patch(
  '/:categoryId',
  iconUpload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'clickedImage', maxCount: 1 },
  ]),
  wrapAsync(categoriesController.updateCategory),
)
router.patch('/:categoryId/:subcategoryId', wrapAsync(categoriesController.updateSubcategory))

router.delete('/:categoryId', wrapAsync(categoriesController.deleteCategory))
router.delete('/:categoryId/:subcategoryId', wrapAsync(categoriesController.deleteSubcategory))

router.get('/', wrapAsync(categoriesController.getCategories))

module.exports = router
