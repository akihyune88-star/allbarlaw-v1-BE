const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const permissionValidateMiddleware = require('../../middleware/permission.validate.middleware')

const ADsController = require('../../controllers/ad.controller')

const adsController = new ADsController()

router.get('/', permissionValidateMiddleware, wrapAsync(adsController.getADs))
// router.post('/', wrapAsync(adsController.createAD))
router.put('/', permissionValidateMiddleware, wrapAsync(adsController.updateAD))
// router.delete('/:adId', wrapAsync(adsController.deleteAD))

module.exports = router
