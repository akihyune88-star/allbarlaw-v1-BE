require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors')

const app = express()

const { sequelize } = require('./models')

const indexRouter = require('./routes/index.router')
const httpExceptionHandler = require('./middleware/http.exception.middleware')

sequelize
  .sync() // 서버 실행시마다 테이블을 재생성할건지에 대한 여부
  .then(() => {
    console.log('데이터베이스 연결 성공')
  })
  .catch(err => {
    console.error('데이터베이스 연결 error\r\n', err)
  })

app.use(cookieParser())
app.use(express.json({ limit: '100mb' }))
app.use(express.urlencoded({ extended: true, limit: '100mb' }))

// app.use()
app.use(
  cors({
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  }),
)

app.disable('x-powered-by')

app.use(indexRouter)
app.use(httpExceptionHandler)

module.exports = app
