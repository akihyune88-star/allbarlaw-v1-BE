const express = require('express')

const router = express.Router()
const wrapAsync = require('../helper/wrapAsync')

const MainController = require('../controllers/main.controller')
const CategoriesController = require('../controllers/categories.controller')

const mainController = new MainController()
const categoriesController = new CategoriesController()

router.get('/initialize', wrapAsync(mainController.getInitializeData))
router.get('/categories/:subcategoryId/blog', wrapAsync(categoriesController.getBlogCases))

module.exports = router
