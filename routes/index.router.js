const express = require('express')

const router = express.Router()

const adminRouter = require('./admin.router')
const tokenValidateMiddleware = require('../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../middleware/permission.validate.middleware')

const ApiDocs = require('../swagger/index')
const { fetchBlogContent } = require('../helper/get.blog.content')

function getSwaggerOption() {
  const apiDocs = new ApiDocs()
  apiDocs.init()

  return apiDocs.getSwaggerOption()
}

const { swaggerUI, specs, setUpoption } = getSwaggerOption()

router.use('/api-docs', swaggerUI.serve, swaggerUI.setup(specs, setUpoption))

router.get('/', (req, res) => {
  return res.sendStatus(200)
})

router.post('/abc/cba', async (req, res) => {
  const result = await fetchBlogContent(req.body.blogUrl)
  return res.status(200).json(result)
})

router.use('/admin', adminRouter)

module.exports = router
