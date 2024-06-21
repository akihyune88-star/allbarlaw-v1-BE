const express = require('express')

const router = express.Router()

const adminRouter = require('./admin/admins.router')
const usersRouter = require('./user/users.router')
// const casesService = require('../services/cases.service')

const logger = require('../middleware/logger.middleware')

// const cs = new casesService()
router.get('/', (req, res) => {
  // const urls = await cs.findAllUrls()
  // return res.status(200).json(urls.map(v => v.source))
  return res.sendStatus(200)
})

router.post('/abc/cba', async (req, res) => {
  const result = '123'
  return res.status(200).json(result)
})

router.use('/admin', logger.adminLogger, adminRouter)
router.use('/', logger.userLogger, usersRouter)

module.exports = router
