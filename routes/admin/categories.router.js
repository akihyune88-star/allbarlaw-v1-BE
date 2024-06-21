const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const { iconUpload, excelUpload } = require('../../middleware/file.upload.middleware')
const permissionValidateMiddleware = require('../../middleware/permission.validate.middleware')

const CategoriesController = require('../../controllers/categories.controller')

const categoriesController = new CategoriesController()

router.post(
  '/',
  permissionValidateMiddleware,
  iconUpload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'clickedImage', maxCount: 1 },
  ]),
  wrapAsync(categoriesController.createCategory),
)

router.post(
  '/bulk',
  permissionValidateMiddleware,
  excelUpload.single('file'),
  wrapAsync(categoriesController.createCategories),
)
router.post('/:categoryId', permissionValidateMiddleware, wrapAsync(categoriesController.createSubcategory))

router.patch(
  '/:categoryId',
  permissionValidateMiddleware,
  iconUpload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'clickedImage', maxCount: 1 },
  ]),
  wrapAsync(categoriesController.updateCategory),
)
router.patch(
  '/:categoryId/:subcategoryId',
  permissionValidateMiddleware,
  wrapAsync(categoriesController.updateSubcategory),
)

router.delete('/:categoryId', permissionValidateMiddleware, wrapAsync(categoriesController.deleteCategory))
router.delete(
  '/:categoryId/:subcategoryId',
  permissionValidateMiddleware,
  wrapAsync(categoriesController.deleteSubcategory),
)

router.get('/', permissionValidateMiddleware, wrapAsync(categoriesController.getCategories))

router.get('/list', permissionValidateMiddleware, wrapAsync(categoriesController.getCategories))

module.exports = router
