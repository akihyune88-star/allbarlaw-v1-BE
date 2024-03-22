const joi = require('joi')

//* Auth, User
const emailRegExp = /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*\.[a-zA-Z]{2,3}$/

const adminId = joi.number().required().messages({
  'number.base': 'adminId 는 number 이어야 합니다.',
  'any.required': 'adminId 를 입력해 주세요.',
})

const account = joi.string().required().messages({
  'string.base': 'account 는 string 이어야 합니다.',
  'any.required': 'account 를 입력해 주세요.',
})
// eslint-disable-next-line newline-per-chained-call
const password = joi.string().min(8).max(16).required().messages({
  'string.base': 'password 는 string 이어야 합니다.',
  'any.required': 'password 를 입력해 주세요.',
  'string.min': 'password 는 최소 8글자 이상이어야 합니다.',
  'string.max': 'password 는 최대 16글자 이하여야 합니다.',
})
const email = joi.string().required().regex(emailRegExp).messages({
  'string.base': 'email 는 string 이어야 합니다.',
  'any.required': 'email 를 입력해 주세요.',
  'string.pattern.base': 'email 의 형식이 아닙니다.',
})
const name = joi.string().required().messages({
  'string.base': 'name 는 string 이어야 합니다.',
  'any.required': 'name 를 입력해 주세요.',
})
const roleId = joi.number().required().messages({
  'number.base': 'roleId 는 number 이어야 합니다.',
  'any.required': 'roleId 를 입력해 주세요.',
})
const enabled = joi.boolean().required().messages({
  'string.base': 'account 는 string 이어야 합니다.',
  'any.required': 'account 를 입력해 주세요.',
})
const permissions = joi.array().items(joi.number()).messages({
  'array.base': 'permissions 는 array 이어야 합니다.',
  'any.required': 'permissions 를 입력해 주세요.',
})

const signupSchema = joi.object({ account, password, email, name, roleId, enabled, permissions })
const loginSchema = joi.object({ account, password })
const updateAdminSchema = joi.object({
  account: joi.string().messages({
    'string.base': 'account 는 string 이어야 합니다.',
    'any.required': 'account 를 입력해 주세요.',
  }),
  password: joi.string().min(8).max(16).messages({
    'string.base': 'password 는 string 이어야 합니다.',
    'any.required': 'password 를 입력해 주세요.',
    'string.min': 'password 는 최소 8글자 이상이어야 합니다.',
    'string.max': 'password 는 최대 16글자 이하여야 합니다.',
  }),
  email: joi.string().messages({
    'string.base': 'email 는 string 이어야 합니다.',
    'any.required': 'email 를 입력해 주세요.',
    'string.pattern.base': 'email 의 형식이 아닙니다.',
  }),
  name: joi.string().messages({
    'string.base': 'name 는 string 이어야 합니다.',
    'any.required': 'name 를 입력해 주세요.',
  }),
  roleId: joi.number().messages({
    'number.base': 'account 는 number 이어야 합니다.',
    'any.required': 'account 를 입력해 주세요.',
  }),
  enabled: joi.boolean().messages({
    'boolean.base': 'account 는 boolean 이어야 합니다.',
    'any.required': 'account 를 입력해 주세요.',
  }),
  permissions,
})

const adminParamsSchema = joi.object({ adminId })

//* Category
const categoryName = joi.string().required().messages({
  'string.base': 'categoryName 은 string 이어야 합니다.',
  'any.required': 'categryName 을 입력해 주세요.',
})
const categoryId = joi.number().required().messages({
  'number.base': 'categoryId 는 number 이어야 합니다.',
  'any.required': 'categryId 를 입력해 주세요.',
})

const categorySchema = joi.object({ categoryName })
const categoryParamsSchema = joi.object({ categoryId })

//* Subcategory
const subcategoryName = joi.string().required().messages({
  'string.base': 'subcategoryName 은 string 이어야 합니다.',
  'any.required': 'subcategoryName 을 입력해 주세요.',
})
const subcategoryId = joi.number().required().messages({
  'number.base': 'subcategoryId 는 number 이어야 합니다.',
  'any.required': 'subcategryId 를 입력해 주세요.',
})

const subcategorySchema = joi.object({ subcategoryName })

const subcategoryParamsSchema = joi.object({ categoryId, subcategoryId })

//* 영상 사례
//* subcategoryId, isCertified, title, source, channelName, subscriberCount, handleName, channelDescription

const isCertified = joi.boolean().required().messages({
  'boolean.base': 'isCertified 는 boolean 이어야 합니다.',
  'any.required': 'isCertified 를 입력해 주세요.',
})

const title = joi.string().required().messages({
  'string.base': 'title 은 string 이어야 합니다.',
  'any.required': 'title 를 입력해 주세요.',
})

const source = joi.string().required().messages({
  'string.base': 'source 는 string 이어야 합니다.',
  'any.required': 'source 를 입력해 주세요.',
})

const channelName = joi.string().required().messages({
  'string.base': 'channelName 은 string 이어야 합니다.',
  'any.required': 'channelName 를 입력해 주세요.',
})

const subscriberCount = joi.number().required().messages({
  'number.base': 'subscriberCount 는 number 이어야 합니다.',
  'any.required': 'subscriberCount 를 입력해 주세요.',
})

const handleName = joi.string().required().messages({
  'string.base': 'handleName 은 stirng 이어야 합니다.',
  'any.required': 'handleName 를 입력해 주세요.',
})

const channelDescription = joi.string().required().messages({
  'string.base': 'channelDescription 은 string 이어야 합니다.',
  'any.required': 'channelDescription 를 입력해 주세요.',
})

const recommendedVideoCaseIds = joi.array().messages({
  'array.base': 'recommendVideoCaseIds 는 arrat 이어야 합니다.',
})

const tags = joi.array().messages({
  'array.base': 'tags 는 array 이어야 합니다.',
})

const videoCaseSchema = joi.object({
  subcategoryId,
  isCertified,
  title,
  source,
  channelName,
  subscriberCount,
  handleName,
  channelDescription,
  recommendedVideoCaseIds,
  tags,
})

//* User

//* Cases

//* searchCases
const keyword = joi.string().required()
const cursor = joi.alternatives().try(joi.string(), joi.number()).allow('')
const cursorId = joi.number().allow('')
const type = joi.string().allow('')

const searchCasesSchema = joi.object({
  keyword,
  cursor,
  cursorId,
  type,
})

//* getBlogCase | getVideoCase
const blogCaseId = joi.number().required()
const videoCaseId = joi.number().required()

const getBlogCaseSchema = joi.object({ blogCaseId })
const getVideoCaseSchema = joi.object({ videoCaseId })
//* Categories
const sort = joi.string().required()

const getCasesParmasSchema = joi.object({ subcategoryId })
const getCasesSchema = joi.object({ sort, cursor, cursorId })

module.exports = {
  signupSchema,
  loginSchema,
  updateAdminSchema,
  categorySchema,
  categoryParamsSchema,
  subcategorySchema,
  subcategoryParamsSchema,
  adminParamsSchema,
  videoCaseSchema,
  searchCasesSchema,
  getCasesParmasSchema,
  getCasesSchema,
  getBlogCaseSchema,
  getVideoCaseSchema,
}
