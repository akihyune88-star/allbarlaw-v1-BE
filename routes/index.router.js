const express = require('express')

const router = express.Router()

const adminRouter = require('./admin/admins.router')
const usersRouter = require('./user/users.router')

const logger = require('../middleware/logger.middleware')

const { BlogCase } = require('../models')

router.get('/', async (req, res) => {
  const urls = await BlogCase.findAll({ attributes: ['source'], raw: true })
  return res.send(urls.map(url => url.source))
  // return res.sendStatus(200)
})

router.post('/abc/cba', async (req, res) => {
  const result = '123'
  return res.status(200).json(result)
})

router.use('/admin', logger.adminLogger, adminRouter)
router.use('/', logger.userLogger, usersRouter)

module.exports = router
