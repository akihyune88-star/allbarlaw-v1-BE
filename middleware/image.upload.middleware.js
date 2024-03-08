require('dotenv').config()
const multer = require('multer')
const multerS3 = require('multer-s3')
const AWS = require('aws-sdk')

const { S3_ACCESS_KEY, S3_SECRET_KEY, S3_BUCKET_NAME, S3_REGION, S3_ICON_PATH } = process.env

AWS.config.update({
  region: S3_REGION,
  accessKeyId: S3_ACCESS_KEY,
  secretAccessKey: S3_SECRET_KEY,
})

const s3 = new AWS.S3()

const iconUploadStorage = multerS3({
  s3,
  bucket: S3_BUCKET_NAME,
  contentType: multerS3.AUTO_CONTENT_TYPE,
  acl: 'public-read', //* FIXME: Cloud Front 도임후 삭제
  //   metadata(req, file, cb) {
  //     cb(null, { fieldName: file.fieldName })
  //   },
  key(req, file, cb) {
    cb(null, `${S3_ICON_PATH}${Date.now()}_${file.originalname}`)
  },
})

const iconUpload = multer({
  storage: iconUploadStorage,
})

module.exports = { iconUpload }
