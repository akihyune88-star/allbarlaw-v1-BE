const Sequelize = require('sequelize')

const env = process.env.NODE_ENV || 'development'
const fs = require('fs')
const path = require('path')
const config = require('../config/config')[env]

const db = {}
const sequelize = new Sequelize(config.database, config.username, config.password, config)

db.sequelize = sequelize

//* 현재 폴더의 모든 파일을 조회
//* (filter) 숨김 파일, 테스트 파일, index.js, js 확장자가 아닌 파일 필터링
//* (forEach) 해당 파일의 모델 불러와서 init
const basename = path.basename(__filename)
fs.readdirSync(__dirname)
  .filter(file => {
    return file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js'
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))
    db[model.name] = model
    model.initiate(sequelize)
  })

//* associate 설정 호출
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db)
  }
})

module.exports = db
