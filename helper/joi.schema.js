const joi = require('joi')

const emailRegExp = /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*\.[a-zA-Z]{2,3}$/

const account = joi.string().required().messages({
  'string.base': 'account 는 문자열이어야 합니다.',
  'any.required': 'account 를 입력해 주세요.',
})
const password = joi.string().min(8).max(16).required().messages({
  'string.base': 'password 는 문자열이어야 합니다.',
  'any.required': 'password 를 입력해 주세요.',
  'string.min': 'password 는 최소 8글자 이상이어야 합니다.',
  'string.max': 'password 는 최대 16글자 이하여야 합니다.',
})
const email = joi.string().required().regex(emailRegExp).messages({
  'string.base': 'email 는 문자열이어야 합니다.',
  'any.required': 'email 를 입력해 주세요.',
  'string.pattern.base': 'email 의 형식이 아닙니다.',
})
const name = joi.string().required().messages({
  'string.base': 'name 는 문자열이어야 합니다.',
  'any.required': 'name 를 입력해 주세요.',
})
const roleId = joi.number().required().messages({
  'number.base': 'account 는 문자열이어야 합니다.',
  'any.required': 'account 를 입력해 주세요.',
})
const enabled = joi.boolean().required().messages({
  'string.base': 'account 는 문자열이어야 합니다.',
  'any.required': 'account 를 입력해 주세요.',
})
const identifiers = joi.array().items(joi.string()).messages({
  'array.base': 'identifiers 는 배열이어야 합니다.',
  'any.required': 'identifiers 를 입력해 주세요.',
})

const signupSchema = joi.object({ account, password, email, name, roleId, enabled, identifiers })
const loginSchema = joi.object({ account, password })
const updateAdminSchema = joi.object({
  account: joi.string().messages({
    'string.base': 'account 는 문자열이어야 합니다.',
    'any.required': 'account 를 입력해 주세요.',
  }),
  password: joi.string().min(8).max(16).messages({
    'string.base': 'password 는 문자열이어야 합니다.',
    'any.required': 'password 를 입력해 주세요.',
    'string.min': 'password 는 최소 8글자 이상이어야 합니다.',
    'string.max': 'password 는 최대 16글자 이하여야 합니다.',
  }),
  email: joi.string().messages({
    'string.base': 'email 는 문자열이어야 합니다.',
    'any.required': 'email 를 입력해 주세요.',
    'string.pattern.base': 'email 의 형식이 아닙니다.',
  }),
  name: joi.string().messages({
    'string.base': 'name 는 문자열이어야 합니다.',
    'any.required': 'name 를 입력해 주세요.',
  }),
  roleId: joi.number().messages({
    'number.base': 'account 는 문자열이어야 합니다.',
    'any.required': 'account 를 입력해 주세요.',
  }),
  enabled: joi.boolean().messages({
    'string.base': 'account 는 문자열이어야 합니다.',
    'any.required': 'account 를 입력해 주세요.',
  }),
  identifiers,
})

module.exports = { signupSchema, loginSchema, updateAdminSchema }
