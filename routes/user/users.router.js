const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const aiPickCases = require('../../middleware/ai.pick.cases.middleware')
const aiPick = require('../../middleware/ai.pick.middleware')
const aiPickCategories = require('../../middleware/ai.pick.categories.middleware')
const logger = require('../../middleware/logger.middleware')

const MainController = require('../../controllers/main.controller')
const CategoriesController = require('../../controllers/categories.controller')
const CasesController = require('../../controllers/cases.controller')

const mainController = new MainController()
const categoriesController = new CategoriesController()
const casesController = new CasesController()

router.get('/initialize', wrapAsync(mainController.getInitializeData))
router.get('/categories/:subcategoryId/blog', aiPickCategories, wrapAsync(categoriesController.getBlogCases))
router.get('/categories/:subcategoryId/video', aiPickCategories, wrapAsync(categoriesController.getVideoCases))
router.get('/categories/blog', aiPickCategories, wrapAsync(categoriesController.getTotalCategoryBlogCases))
router.get('/categories/video', aiPickCategories, wrapAsync(categoriesController.getTotalCategoryVideoCases))
router.get('/categories/blog/recommended', aiPickCategories, wrapAsync(categoriesController.getRandmonBlogCases))
router.get('/categories/video/recommended', aiPickCategories, wrapAsync(categoriesController.getRandmonVideoCases))
router.get('/cases/blog/:blogCaseId', logger.viewLogger, aiPick, wrapAsync(casesController.getBlogCase))
router.get('/cases/video/:videoCaseId', logger.viewLogger, aiPick, wrapAsync(casesController.getVideoCase))
router.put('/cases/blog/:blogCaseId/like', wrapAsync(casesController.toggleBlogCaseLike))
router.put('/cases/video/:videoCaseId/like', wrapAsync(casesController.toggleVideoCaseLike))
router.get('/cases/search', wrapAsync(casesController.searchCases))

module.exports = router
