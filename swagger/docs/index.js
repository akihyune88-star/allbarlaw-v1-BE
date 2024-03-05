const initialize = require('./admin/auth/initialize')
const login = require('./admin/auth/login')
const signup = require('./admin/auth/signup')
const categories = require('./admin/categories/categories')
const users = require('./admin/users/users')

module.exports = {
  ...initialize,
  ...login,
  ...signup,
  ...categories,
  ...users,
}
