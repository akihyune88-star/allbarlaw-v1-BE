const express = require('express')

const router = express.Router()

const adminRouter = require('./admin.router')

router.get('/', async (req, res) => {
  res.status(200).send('maze')
})

router.use('/admin', adminRouter)

module.exports = router
