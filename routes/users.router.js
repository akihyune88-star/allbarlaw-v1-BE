const express = require('express')

const router = express.Router()

const UsersController = require('../controllers/users.controller')
const wrapAsync = require('../helper/wrapAsync')

const tokenValidateMiddleware = require('../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../middleware/permission.validate.middleware')

const usersController = new UsersController()

router.patch('/:adminId', tokenValidateMiddleware, permissionValidateMiddleware, wrapAsync(usersController.updateAdmin))

module.exports = router
