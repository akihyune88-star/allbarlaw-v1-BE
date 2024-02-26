const joi = require('joi')

const account = joi.string().required()
const password = joi.string().required()
const email = joi.string().required()
const name = joi.string().required()
const roleId = joi.number().required()
const enabled = joi.boolean().required()
const identifiers = joi.array().items(joi.string())

const signupSchema = joi.object({ account, password, email, name, roleId, enabled, identifiers })
const loginSchema = joi.object({ account, password })
const updateAdminSchema = joi.object({
  account: joi.string(),
  password: joi.string(),
  email: joi.string(),
  name: joi.string(),
  roleId: joi.number(),
  enabled: joi.boolean(),
  identifiers,
})

module.exports = { signupSchema, loginSchema, updateAdminSchema }
