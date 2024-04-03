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
const repeatPassword = joi.string().required().valid(joi.ref('password')).messages({
  'string.base': 'repeatPassword 는 string 이어야 합니다.',
  'any.required': 'repeatPassword 를 입력해 주세요.',
  'any.only': 'password 와 일치하지 않습니다.',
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

//* 영상 사례
//* subcategoryId, isCertified, title, source, channelName, subscriberCount, handleName, channelDescription

const isCertified = joi.boolean().required().messages({
  'boolean.base': 'isCertified 는 boolean 이어야 합니다.',
  'any.required': 'isCertified 를 입력해 주세요.',
})

const title = joi.string().max(50).required().messages({
  'string.base': 'title 은 string 이어야 합니다.',
  'any.required': 'title 를 입력해 주세요.',
  'string.max': 'title 은 50글자 이하여야 합니다.',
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

//* Blog 사례
//* title, source, originalContentLength, aiContent, lawfirmName, lawyerName, lawyerContact, isCertified, publishedAt, subcategoryId

const lawfirmName = joi.string().max(30).required().messages({
  'string.base': 'lawfirmName 는 string 이어야 합니다.',
  'any.required': 'lawfirmName 를 입력해 주세요.',
  'string.max': 'lawfirmName 은 30글자 이하여야 합니다.',
})

const lawyerName = joi.string().max(10).required().messages({
  'string.base': 'lawyerName 는 string 이어야 합니다.',
  'any.required': 'lawyerName 를 입력해 주세요.',
  'string.max': 'lawyerName 은 10글자 이하여야 합니다.',
})

const lawyerEmail = joi.string().email().required().messages({
  'string.base': 'lawyerEmail 는 string 이어야 합니다.',
  'any.required': 'lawyerEmail 를 입력해 주세요.',
  'string.email': 'lawyerEmail 의 형식이 아닙니다.',
})

const lawyerContact = joi.string().required().messages({
  'string.base': 'lawyerContact 는 string 이어야 합니다.',
  'any.required': 'lawyerContact 를 입력해 주세요.',
})

const blogCaseIds = joi.array().items(joi.number()).required().messages({
  'array.base': 'blogCaseIds 는 array 이어야 합니다.',
  'any.required': 'blogCaseIds 를 입력해 주세요.',
})

const videoCaseIds = joi.array().items(joi.number()).required().messages({
  'array.base': 'videoCaseIds 는 array 이어야 합니다.',
  'any.required': 'videoCaseIds 를 입력해 주세요.',
})

//* Youtube 채널 정보 받아오기
const url = joi.string().required().messages({
  'string.base': 'url 는 string 이어야 합니다.',
  'any.required': 'url 를 입력해 주세요.',
})

//* searchCases
const keyword = joi.string().required().messages({
  'string.base': 'keyword 는 string 이어야 합니다.',
  'any.required': 'keyword 를 입력해 주세요.',
})
const cursor = joi.alternatives().try(joi.string(), joi.number()).allow('')
const cursorId = joi.number().allow('').messages({
  'number.base': 'cursorId 는 number 이어야 합니다.',
})
const type = joi.string().allow('').messages({
  'string.base': 'type 는 string 이어야 합니다.',
})

//* getBlogCase | getVideoCase
const blogCaseId = joi.number().required().messages({
  'number.base': 'blogCaseId 는 number 이어야 합니다.',
  'any.required': 'blogCaseId 를 입력해 주세요.',
})
const videoCaseId = joi.number().required().messages({
  'number.base': 'videoCaseId 는 number 이어야 합니다.',
  'any.required': 'videoCaseId 를 입력해 주세요.',
})

//* Categories
const sort = joi.string().required().messages({
  'string.base': 'sort 는 string 이어야 합니다.',
  'any.required': 'sort 를 입력해 주세요.',
})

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

const newPassword = joi.string().min(8).max(16).required().messages({
  'string.base': 'newPassword 는 string 이어야 합니다.',
  'any.required': 'newPassword 를 입력해 주세요.',
  'string.min': 'newPassword 는 최소 8글자 이상이어야 합니다.',
  'string.max': 'newPassword 는 최대 16글자 이하여야 합니다.',
})
const repeatNewPassword = joi.string().min(8).max(16).required().messages({
  'string.base': 'repeatNewPassword 는 string 이어야 합니다.',
  'any.required': 'repeatNewPassword 를 입력해 주세요.',
  'string.min': 'repeatNewPassword 는 최소 8글자 이상이어야 합니다.',
  'string.max': 'repeatNewPassword 는 최대 16글자 이하여야 합니다.',
})
// const repeatNewPassword = joi.string().required().valid(joi.ref('newPassword')).messages({
//   'string.base': 'repeatNewPassword 는 string 이어야 합니다.',
//   'any.required': 'repeatNewPassword 를 입력해 주세요.',
//   'any.only': 'newPassword 와 일치하지 않습니다.',
// })

const getCasesParmasSchema = joi.object({ subcategoryId })
const getCasesSchema = joi.object({ sort, cursor, cursorId })

const signupSchema = joi.object({
  account,
  password,
  repeatPassword,
  email,
  name,
  roleId,
  enabled,
  permissions,
})
const loginSchema = joi.object({ account, password })
const subcategorySchema = joi.object({ subcategoryName })
const subcategoryParamsSchema = joi.object({ categoryId, subcategoryId })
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
const blogCaseSchema = joi.object({
  subcategoryId,
  title,
  source,
  lawfirmName,
  lawyerName,
  lawyerEmail,
  lawyerContact,
  isCertified,
})

const deleteBlogCasesSchema = joi.object({ blogCaseIds })

const youtubeChannelUrlSchema = joi.object({ url })
const searchCasesSchema = joi.object({
  keyword,
  cursor,
  cursorId,
  type,
})
const getBlogCaseSchema = joi.object({ blogCaseId })
const getVideoCaseSchema = joi.object({ videoCaseId })

const adminParamsSchema = joi.object({ adminId })
const changePasswordSchema = joi.object({ password, newPassword, repeatNewPassword })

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
  youtubeChannelUrlSchema,
  blogCaseSchema,
  deleteBlogCasesSchema,
  changePasswordSchema,
}
