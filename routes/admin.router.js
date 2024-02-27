const express = require('express')

const router = express.Router()

const authRouter = require('./auth.router')
const usersRouter = require('./user.router')

router.use('/auth', authRouter)
router.use('/users', usersRouter)

module.exports = router
