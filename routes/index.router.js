const express = require('express')

const router = express.Router()

const adminRouter = require('./admin/admins.router')
const usersRouter = require('./user/users.router')

const logger = require('../middleware/logger.middleware')

router.get('/', (req, res) => {
  return res.sendStatus(200)
})

router.post('/abc/cba', async (req, res) => {
  const result = '123'
  return res.status(200).json(result)
})

router.use('/admin', adminRouter)
router.use('/', logger, usersRouter)

module.exports = router
