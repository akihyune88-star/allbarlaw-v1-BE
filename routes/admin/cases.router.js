const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const { excelUpload } = require('../../middleware/file.upload.middleware')

const CasesController = require('../../controllers/cases.controller')

const casesController = new CasesController()

router.post('/video', wrapAsync(casesController.createVideoCase))

router.get('/video/channel', wrapAsync(casesController.getChannelData))

router.get('/blog/ai/:blogCaseId', wrapAsync(casesController.getAISummaryData))

router.post('/blog', wrapAsync(casesController.createBlogCase))

router.post('/blog/pick', wrapAsync(casesController.createPickBlogCases))

router.post('/video/pick', wrapAsync(casesController.createPickVideoCases))

router.patch('/blog/pick/:blogCaseId/order', wrapAsync(casesController.updatePickBlogCaseOrderIndex))

router.patch('/video/pick/:videoCaseId/order', wrapAsync(casesController.updatePickVideoCaseOrderIndex))

router.delete('/blog', wrapAsync(casesController.deleteBlogCases))

router.delete('/video', wrapAsync(casesController.deleteVideoCases))

router.get('/:subcategoryId/blog', wrapAsync(casesController.getAllBlogCases))

router.get('/:subcategoryId/video', wrapAsync(casesController.getAllVideoCases))

router.get('/blog/:blogCaseId', wrapAsync(casesController.getBlogCaseDetail))

router.get('/video/:videoCaseId', wrapAsync(casesController.getVideoCaseDetail))

router.delete('/blog/pick', wrapAsync(casesController.deletePickBlogCases))

router.delete('/video/pick', wrapAsync(casesController.deletePickVideoCases))

router.patch('/blog/:blogCaseId', wrapAsync(casesController.updateBlogCase))

router.patch('/video/:videoCaseId', wrapAsync(casesController.updateVideoCase))

router.patch('/blog/:blogCaseId/order', wrapAsync(casesController.updateBlogCaseOrderIndex))

router.patch('/video/:videoCaseId/order', wrapAsync(casesController.updateVideoCaseOrderIndex))

router.post('/blog/bulk', excelUpload.single('file'), wrapAsync(casesController.createBlogCases))
router.post('/video/bulk', excelUpload.single('file'), wrapAsync(casesController.createVideoCases))

module.exports = router
