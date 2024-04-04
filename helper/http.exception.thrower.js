const HttpException = require('./http.exception')

function ExceptionThrower(error) {
  const isCustomError = error.name in HttpException
  if (isCustomError) return new HttpException[error.name](error.message)
  return new HttpException.InternalServerError(error.message)
}

module.exports = ExceptionThrower
