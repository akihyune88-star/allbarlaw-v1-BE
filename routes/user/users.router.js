const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const MainController = require('../../controllers/main.controller')
const CategoriesController = require('../../controllers/categories.controller')
const CasesController = require('../../controllers/cases.controller')

const mainController = new MainController()
const categoriesController = new CategoriesController()
const casesController = new CasesController()

router.get('/initialize', wrapAsync(mainController.getInitializeData))
router.get('/categories/:subcategoryId/blog', wrapAsync(categoriesController.getBlogCases))
router.get('/categories/:subcategoryId/video', wrapAsync(categoriesController.getVideoCases))
router.get('/categories/blog', wrapAsync(categoriesController.getTotalCategoryBlogCases))
router.get('/categories/video', wrapAsync(categoriesController.getTotalCategoryVideoCases))
router.get('/categories/blog/recommended', wrapAsync(categoriesController.getRandmonBlogCases))
router.get('/categories/video/recommended', wrapAsync(categoriesController.getRandmonVideoCases))
router.get('/cases/blog/:blogCaseId', wrapAsync(casesController.getBlogCase))
router.get('/cases/video/:videoCaseId', wrapAsync(casesController.getVideoCase))
router.put('/cases/blog/:blogCaseId/like', wrapAsync(casesController.toggleBlogCaseLike))
router.put('/cases/video/:videoCaseId/like', wrapAsync(casesController.toggleVideoCaseLike))
router.get('/cases/search', wrapAsync(casesController.searchCases))

module.exports = router
