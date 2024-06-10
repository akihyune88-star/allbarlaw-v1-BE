const requestIp = require('request-ip')

const { UserLog, AdminLog } = require('../models')

const userLogger = (req, res, next) => {
  const startTime = performance.now()
  res.on('finish', () => {
    const endTime = performance.now()
    const { method, path, query, params } = req
    const { statusCode } = res

    const ip = requestIp.getClientIp(req)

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

const adminLogger = (req, res, next) => {
  const startTime = performance.now()
  res.on('finish', () => {
    const endTime = performance.now()
    const { method, path, query, params, admin } = req
    const { statusCode } = res

    const ip = requestIp.getClientIp(req)

    const adminId = admin?.id

    AdminLog.create({
      adminId,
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

module.exports = {
  userLogger,
  adminLogger,
}
