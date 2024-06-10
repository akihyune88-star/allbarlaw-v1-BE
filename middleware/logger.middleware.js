const { UserLog } = require('../models')

module.exports = (req, res, next) => {
  const startTime = performance.now()
  res.on('finish', () => {
    const endTime = performance.now()
    const { ip, method, path, query, params } = req
    const { statusCode } = res

    UserLog.create({
      ip,
      method,
      screen: path,
      parameter: JSON.stringify(params),
      query: JSON.stringify(query),
      responseTime: endTime - startTime,
      statusCode,
    })
  })
  return next()
}
