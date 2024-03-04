const initialize = require('./auth/initialize')
const login = require('./auth/login')
const signup = require('./auth/signup')
const categories = require('./categories/categories')
const users = require('./users/users')

module.exports = {
  ...initialize,
  ...login,
  ...signup,
  ...categories,
  ...users,
}
