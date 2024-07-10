require('dotenv').config()

module.exports = {
  dev: {
    username: process.env.DEV_DATABASE_USERNAME,
    password: process.env.DEV_DATABASE_PASSWORD,
    database: process.env.DEV_DATABASE_NAME,
    host: process.env.DEV_DATABASE_HOST,
    port: process.env.DATABASE_PORT || 3306,
    // disable logging. default: console.log
    logging: false,
    // logging: console.log,
    dialect: 'mysql',
    timezone: '+09:00',
    pool: {
      max: 15,
      min: 0,
      // acquire: 30000,
      // idle: 10000
      acquire: 24000,
      idle: 8000,
    },
  },
  test: {
    username: 'root',
    password: null,
    database: 'database_test',
    host: '127.0.0.1',
    logging: false,
    dialect: 'mysql',
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
  prod: {
    username: process.env.DATABASE_USERNAME,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    host: process.env.DATABASE_HOST,
    port: process.env.DATABASE_PORT || 3306,
    logging: false,
    // logging: console.log,
    dialect: 'mysql',
    pool: {
      max: 15,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
}
