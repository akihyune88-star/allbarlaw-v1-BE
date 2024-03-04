const express = require('express')

const router = express.Router()

const adminRouter = require('./admin.router')
const tokenValidateMiddleware = require('../middleware/token.validate.middleware')
const permissionValidateMiddleware = require('../middleware/permission.validate.middleware')

const { fetchBlogContent } = require('../helper/get.blog.content')

const ApiDocs = require('../swagger/index')

function getSwaggerOption() {
  const apiDocs = new ApiDocs()
  apiDocs.init()

  return apiDocs.getSwaggerOption()
}

const { swaggerUI, specs, setUpoption } = getSwaggerOption()

router.use('/api-docs', swaggerUI.serve, swaggerUI.setup(specs, setUpoption))

router.get('/', async (req, res) => {
  const content = await fetchBlogContent('https://blog.naver.com/sejun_870327/223368670082')
  res.status(200).send(content)
})

router.get('/abc/cba', tokenValidateMiddleware, permissionValidateMiddleware, async (req, res) => {
  res.status(200).send('maze')
})

router.use('/admin', adminRouter)

module.exports = router
