//* external
const winston = require('winston')
const appRoot = require('app-root-path') //* 프로젝트의 root경로
require('winston-daily-rotate-file')
require('date-utils')

//* variable
const S3_LOGNUM = 01

//* format을 사용자가 구성
const myformat = winston.format.printf(info => `${new Date().toFormat('YYYY-MM-DD HH24:MI:SS')} ${info.message}`)

const logger = winston.createLogger({
  level: 'debug', //* winston 로그 레벨 ,
  format: myformat,
  transports: [
    new winston.transports.DailyRotateFile({
      datePattern: 'YYYY-MM-DD',
      filename: `${appRoot}/logs/%DATE%_main_MERCHANT_server_${S3_LOGNUM}.log`,
      zippedArchive: false, //* 압축 여부
      handleExceptions: true,
    }),
    new winston.transports.Console({
      handleExceptions: true,
      colorize: true,
    }),
  ],
})

logger.stream = {
  write: function (message, encoding) {
    logger.info(message)
  },
}

module.exports = logger
