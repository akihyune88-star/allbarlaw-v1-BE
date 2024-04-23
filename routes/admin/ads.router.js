const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const ADsController = require('../../controllers/ad.controller')

const adsController = new ADsController()

router.get('/', wrapAsync(adsController.getADs))
router.post('/', wrapAsync(adsController.createAD))
router.patch('/:adId', wrapAsync(adsController.updateAD))
router.delete('/:adId', wrapAsync(adsController.deleteAD))

module.exports = router
