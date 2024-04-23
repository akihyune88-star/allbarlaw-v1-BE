const express = require('express')

const router = express.Router()

const authRouter = require('./auth.router')
const casesRouter = require('./cases.router')
const categoriesRouter = require('./categories.router')
const adsRouter = require('./ads.router')
const usersRouter = require('./users.router')

const tokenValidateMiddleware = require('../../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../../middleware/permission.validate.middleware')

router.use('/auth', authRouter)
router.use('/cases', tokenValidateMiddleware, permissionValidateMiddleware, casesRouter)
router.use('/categories', tokenValidateMiddleware, permissionValidateMiddleware, categoriesRouter)
router.use('/ads', tokenValidateMiddleware, permissionValidateMiddleware, adsRouter)
router.use('/users', usersRouter)

module.exports = router
