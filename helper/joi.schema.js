const joi = require('joi')

const account = joi.string().required()
const password = joi.string().required()
const email = joi.string().required()
const name = joi.string().required()
const classId = joi.number().required()
const enabled = joi.boolean().required()

const signupSchema = joi.object({ account, password, email, name, classId, enabled })
const loginSchema = joi.object({ account, password })
const updateAdminSchema = joi.object({
  account: joi.string(),
  password: joi.string(),
  email: joi.string(),
  name: joi.string(),
  classId: joi.number(),
  enabled: joi.boolean(),
})

module.exports = { signupSchema, loginSchema, updateAdminSchema }
