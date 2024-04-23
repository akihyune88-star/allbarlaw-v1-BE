const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const tokenValidateMiddleware = require('../../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../../middleware/permission.validate.middleware')

const AuthController = require('../../controllers/auth.controller')

const authController = new AuthController()

router.post('/login', wrapAsync(authController.login))
router.post('/signup', wrapAsync(authController.signup))
router.get('/initialize', tokenValidateMiddleware, permissionValidateMiddleware, wrapAsync(authController.initialize))

module.exports = router
