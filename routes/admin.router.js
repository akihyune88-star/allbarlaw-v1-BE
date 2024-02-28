const express = require('express')

const router = express.Router()

const authRouter = require('./auth.router')
const usersRouter = require('./users.router')
const categoriesRouter = require('./categories.router')

router.use('/auth', authRouter)
router.use('/users', usersRouter)
router.use('/categories', categoriesRouter)

module.exports = router
