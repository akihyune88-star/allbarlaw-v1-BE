const express = require('express')

const router = express.Router()

const adminRouter = require('./admin.router')
const tokenValidateMiddleware = require('../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../middleware/permission.validate.middleware')

router.get('/', tokenValidateMiddleware, permissionValidateMiddleware, async (req, res) => {
  res.status(200).send('maze')
})

router.get('/abc/cba', tokenValidateMiddleware, permissionValidateMiddleware, async (req, res) => {
  res.status(200).send('maze')
})

router.use('/admin', adminRouter)

module.exports = router
