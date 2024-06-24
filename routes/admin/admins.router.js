const express = require('express')

const router = express.Router()

const authRouter = require('./auth.router')
const casesRouter = require('./cases.router')
const categoriesRouter = require('./categories.router')
const adsRouter = require('./ads.router')
const usersRouter = require('./users.router')

const AdminsController = require('../../controllers/admins.controller')

const adminsController = new AdminsController()

const tokenValidateMiddleware = require('../../middleware/token.validate.middleware')

router.use('/auth', authRouter)
router.use('/cases', tokenValidateMiddleware, casesRouter)
router.use('/categories', tokenValidateMiddleware, categoriesRouter)
router.use('/ads', tokenValidateMiddleware, adsRouter)
router.use('/users', usersRouter)

router.get('/analytics', adminsController.analytics)

module.exports = router
