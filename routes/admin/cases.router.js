const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const { excelUpload } = require('../../middleware/file.upload.middleware')

const permissionValidateMiddleware = require('../../middleware/permission.validate.middleware')

const CasesController = require('../../controllers/cases.controller')

const casesController = new CasesController()

router.post('/video', permissionValidateMiddleware, wrapAsync(casesController.createVideoCase))

router.get('/video/channel', permissionValidateMiddleware, wrapAsync(casesController.getChannelData))

router.get('/blog/ai/:blogCaseId', permissionValidateMiddleware, wrapAsync(casesController.getAISummaryData))

router.post('/blog', permissionValidateMiddleware, wrapAsync(casesController.createBlogCase))

router.post('/blog/pick', permissionValidateMiddleware, wrapAsync(casesController.createPickBlogCases))

router.post('/video/pick', permissionValidateMiddleware, wrapAsync(casesController.createPickVideoCases))

router.patch(
  '/blog/pick/:blogCaseId/order',
  permissionValidateMiddleware,
  wrapAsync(casesController.updatePickBlogCaseOrderIndex),
)

router.patch(
  '/video/pick/:videoCaseId/order',
  permissionValidateMiddleware,
  wrapAsync(casesController.updatePickVideoCaseOrderIndex),
)

router.delete('/blog', permissionValidateMiddleware, wrapAsync(casesController.deleteBlogCases))

router.delete('/video', permissionValidateMiddleware, wrapAsync(casesController.deleteVideoCases))

router.delete('/blog/remove', permissionValidateMiddleware, wrapAsync(casesController.deleteBlogCases))

router.delete('/video/remove', permissionValidateMiddleware, wrapAsync(casesController.deleteVideoCases))

router.get('/blog/:blogCaseId', permissionValidateMiddleware, wrapAsync(casesController.getBlogCaseDetail))

router.get('/video/:videoCaseId', permissionValidateMiddleware, wrapAsync(casesController.getVideoCaseDetail))

router.get('/blog/list/:blogCaseId', permissionValidateMiddleware, wrapAsync(casesController.getBlogCaseDetail))

router.get('/video/list/:videoCaseId', permissionValidateMiddleware, wrapAsync(casesController.getVideoCaseDetail))

router.delete('/blog/pick', permissionValidateMiddleware, wrapAsync(casesController.deletePickBlogCases))

router.delete('/video/pick', permissionValidateMiddleware, wrapAsync(casesController.deletePickVideoCases))

router.patch('/blog/:blogCaseId', permissionValidateMiddleware, wrapAsync(casesController.updateBlogCase))

router.patch('/video/:videoCaseId', permissionValidateMiddleware, wrapAsync(casesController.updateVideoCase))

router.patch(
  '/blog/:blogCaseId/order',
  permissionValidateMiddleware,
  wrapAsync(casesController.updateBlogCaseOrderIndex),
)

router.patch(
  '/video/:videoCaseId/order',
  permissionValidateMiddleware,
  wrapAsync(casesController.updateVideoCaseOrderIndex),
)

router.post(
  '/blog/bulk',
  permissionValidateMiddleware,
  excelUpload.single('file'),
  wrapAsync(casesController.createBlogCases),
)
router.post(
  '/video/bulk',
  permissionValidateMiddleware,
  excelUpload.single('file'),
  wrapAsync(casesController.createVideoCases),
)

router.patch('/blog/summarize/:blogCaseId', permissionValidateMiddleware, wrapAsync(casesController.summarizeBlogCase))

router.post('/main/legal', permissionValidateMiddleware, wrapAsync(casesController.createMainLegalCases))
router.post('/main/blog', permissionValidateMiddleware, wrapAsync(casesController.createMainBlogCases))
router.post('/main/video', permissionValidateMiddleware, wrapAsync(casesController.createMainVideoCases))

router.delete('/main/legal', permissionValidateMiddleware, wrapAsync(casesController.deleteMainLegalCases))
router.delete('/main/blog', permissionValidateMiddleware, wrapAsync(casesController.deleteMainBlogCases))
router.delete('/main/video', permissionValidateMiddleware, wrapAsync(casesController.deleteMainVideoCases))

router.get('/main/legal', permissionValidateMiddleware, wrapAsync(casesController.getMainLegalCases))
router.get('/main/blog', permissionValidateMiddleware, wrapAsync(casesController.getMainBlogCases))
router.get('/main/video', permissionValidateMiddleware, wrapAsync(casesController.getMainVideoCases))

router.get('/:subcategoryId/blog', permissionValidateMiddleware, wrapAsync(casesController.getAllBlogCases))

router.get('/:subcategoryId/video', permissionValidateMiddleware, wrapAsync(casesController.getAllVideoCases))

router.get('/:subcategoryId/blog/list', permissionValidateMiddleware, wrapAsync(casesController.getAllBlogCases))

router.get('/:subcategoryId/video/list', permissionValidateMiddleware, wrapAsync(casesController.getAllVideoCases))

module.exports = router
