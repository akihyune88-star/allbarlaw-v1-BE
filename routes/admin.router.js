const express = require('express')

const router = express.Router()
const wrapAsync = require('../helper/wrapAsync')

const tokenValidateMiddleware = require('../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../middleware/permission.validate.middleware')

const { iconUpload, excelUpload } = require('../middleware/file.upload.middleware')

const AdminsController = require('../controllers/admins.controller')
const AuthController = require('../controllers/auth.controller')
const CategoriesController = require('../controllers/categories.controller')
const CasesController = require('../controllers/cases.controller')

const authController = new AuthController()
const categoriesController = new CategoriesController()
const adminsController = new AdminsController()
const casesController = new CasesController()

router.patch(
  '/users/:adminId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(adminsController.updateAdmin),
)

router.patch(
  '/users/:adminId/password',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(adminsController.changePassword),
)

router.post('/users/password/reset', wrapAsync(adminsController.resetPassword))

router.get('/users', tokenValidateMiddleware, permissionValidateMiddleware, wrapAsync(adminsController.getAdmins))
router.delete(
  '/users/:adminId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(adminsController.deleteAdmin),
)

router.post(
  '/categories',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  iconUpload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'clickedImage', maxCount: 1 },
  ]),
  wrapAsync(categoriesController.createCategory),
)
router.post(
  '/categories/:categoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.createSubcategory),
)

router.patch(
  '/categories/:categoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  iconUpload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'clickedImage', maxCount: 1 },
  ]),
  wrapAsync(categoriesController.updateCategory),
)
router.patch(
  '/categories/:categoryId/:subcategoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.updateSubcategory),
)

router.delete(
  '/categories/:categoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.deleteCategory),
)
router.delete(
  '/categories/:categoryId/:subcategoryId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.deleteSubcategory),
)

router.get(
  '/categories',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(categoriesController.getCategories),
)

router.post('/auth/login', wrapAsync(authController.login))
router.post('/auth/signup', wrapAsync(authController.signup))
router.get(
  '/auth/initialize',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(authController.initialize),
)

router.post(
  '/cases/video',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.createVideoCase),
)

router.get(
  '/cases/video/channel',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.getChannelData),
)

router.get(
  '/cases/blog/ai/:blogCaseId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.getAISummaryData),
)

router.post(
  '/cases/blog',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.createBlogCase),
)

router.post(
  '/cases/blog/pick',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.createPickBlogCases),
)

router.post(
  '/cases/video/pick',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.createPickVideoCases),
)

router.patch(
  '/cases/blog/pick/:blogCaseId/order',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.updatePickBlogCaseOrderIndex),
)

router.patch(
  '/cases/video/pick/:videoCaseId/order',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.updatePickVideoCaseOrderIndex),
)

router.delete(
  '/cases/blog',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.deleteBlogCases),
)

router.delete(
  '/cases/video',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.deleteVideoCases),
)

router.get(
  '/cases/:subcategoryId/blog',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.getAllBlogCases),
)

router.get(
  '/cases/:subcategoryId/video',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.getAllVideoCases),
)

router.get(
  '/cases/blog/:blogCaseId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.getBlogCaseDetail),
)

router.get(
  '/cases/video/:videoCaseId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.getVideoCaseDetail),
)

router.delete(
  '/cases/blog/pick',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.deletePickBlogCases),
)

router.delete(
  '/cases/video/pick',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.deletePickVideoCases),
)

router.patch(
  '/cases/blog/:blogCaseId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.updateBlogCase),
)

router.patch(
  '/cases/video/:videoCaseId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.updateVideoCase),
)

router.patch(
  '/cases/blog/:blogCaseId/order',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.updateBlogCaseOrderIndex),
)

router.patch(
  '/cases/video/:videoCaseId/order',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(casesController.updateVideoCaseOrderIndex),
)

router.post('/cases/blog/bulk', excelUpload.single('file'), wrapAsync(casesController.createBlogCases))
router.post('/cases/video/bulk', excelUpload.single('file'), wrapAsync(casesController.createVideoCases))

module.exports = router
