const express = require('express')

const router = express.Router()
const wrapAsync = require('../../helper/wrapAsync')

const tokenValidateMiddleware = require('../../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../../middleware/permission.validate.middleware')

const AdminsController = require('../../controllers/admins.controller')

const adminsController = new AdminsController()

router.patch(
  '/:adminId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(adminsController.updateAdmin),
)

router.patch(
  '/:adminId/password',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(adminsController.changePassword),
)

router.post('/password/reset', wrapAsync(adminsController.resetPassword))

router.get('/', tokenValidateMiddleware, permissionValidateMiddleware, wrapAsync(adminsController.getAdmins))
router.delete(
  '/:adminId',
  tokenValidateMiddleware,
  permissionValidateMiddleware,
  wrapAsync(adminsController.deleteAdmin),
)

module.exports = router
