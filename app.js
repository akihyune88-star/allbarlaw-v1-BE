require('dotenv').config()

const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const morgan = require('morgan')
const useragent = require('express-useragent')

const app = express()

const winston = require('./config/winston')

const { sequelize } = require('./models')

const indexRouter = require('./routes/index.router')
const httpExceptionHandler = require('./middleware/http.exception.middleware')

const createPermission = require('./helper/update.permission')

sequelize
  .sync() // 서버 실행시마다 테이블을 재생성할건지에 대한 여부
  .then(() => {
    console.log('[Sequelize]: 데이터베이스 연결에 성공하였습니다.')
    createPermission(indexRouter)
  })
  .catch(err => {
    console.error('[Sequelize]: 데이터베이스 연결중 에러가 발생하였습니다.', err)
  })

app.use(cookieParser())
app.use(express.json({ limit: '100mb' }))
app.use(express.urlencoded({ extended: true, limit: '100mb' }))
app.use(useragent.express())

// app.use()
app.use(
  cors({
    origin: ['http://localhost:3000', 'http://localhost:5173', 'https://allbarlaw.netlify.app'],
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'PUT'],
  }),
)

app.use(
  morgan(
    ':remote-addr :remote-user :method :url HTTP/:http-version :status :res[content-length] :response-time :referrer :user-agent',
    { stream: winston.stream },
  ),
)

app.disable('x-powered-by')

app.use(indexRouter)
app.use(httpExceptionHandler)

module.exports = app
