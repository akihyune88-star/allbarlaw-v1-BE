const express = require('express')

const router = express.Router()

const AdminController = require('../controllers/admin.controller')
const wrapAsync = require('../helper/wrapAsync')

const adminController = new AdminController()

router.post('/login', wrapAsync(adminController.login))
router.post('/signup', wrapAsync(adminController.signup))

module.exports = router
