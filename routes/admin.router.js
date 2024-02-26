const express = require('express')

const router = express.Router()

const AdminController = require('../controllers/admin.controller')
const wrapAsync = require('../helper/wrapAsync')

const tokenValidateMiddleware = require('../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../middleware/permission.validate.middleware')

const adminController = new AdminController()

router.post('/login', wrapAsync(adminController.login))
router.post('/signup', wrapAsync(adminController.signup))
router.patch('/', tokenValidateMiddleware, permissionValidateMiddleware, wrapAsync(adminController.updateAdmin))

module.exports = router
