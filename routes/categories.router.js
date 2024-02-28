const express = require('express')

const router = express.Router()

const CategoriesController = require('../controllers/categories.controller')
const wrapAsync = require('../helper/wrapAsync')

const tokenValidateMiddleware = require('../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../middleware/permission.validate.middleware')

const categoriesController = new CategoriesController()

router.post('/', tokenValidateMiddleware, permissionValidateMiddleware, wrapAsync(categoriesController.createCategory))
router.post(
  '/:categoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.createSubcategory),
)

router.patch(
  '/:categoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.updateCategory),
)
router.patch(
  '/:categoryId/:subcategoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.updateSubcategory),
)

router.delete(
  '/:categoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.deleteCategory),
)
router.delete(
  '/:categoryId/:subcategoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.deleteSubcategory),
)

router.get('/', tokenValidateMiddleware, permissionValidateMiddleware, wrapAsync(categoriesController.getCategories))

module.exports = router
