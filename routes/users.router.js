const express = require('express')

const router = express.Router()

const wrapAsync = require('../helper/wrapAsync')

const tokenValidateMiddleware = require('../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../middleware/permission.validate.middleware')
const AdminsController = require('../controllers/admins.controller')

const adminsController = new AdminsController()

router.patch(
  '/:adminId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(adminsController.updateAdmin),
)

router.get('/', tokenValidateMiddleware, permissionValidateMiddleware, wrapAsync(adminsController.getAdmins))
router.delete(
  '/:adminId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(adminsController.deleteAdmin),
)

module.exports = router
