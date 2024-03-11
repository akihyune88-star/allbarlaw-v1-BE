const express = require('express')

const router = express.Router()
const wrapAsync = require('../helper/wrapAsync')

const MainController = require('../controllers/main.controller')

const mainController = new MainController()

router.get('/initialize', wrapAsync(mainController.getInitializeData))

module.exports = router
