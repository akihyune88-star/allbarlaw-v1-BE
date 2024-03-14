const { Permission } = require('../models')
const { Forbidden } = require('../helper/http.exception')
// const PermissionRepository = require('../repositories/permission.repository')
// const PermissionGroupRepository = require('../repositories/permissionGroup.repository')

module.exports = async (req, res, next) => {
  try {
    // return next()

    const path = (req.baseUrl + req.route.path)
      .split('/')
      .filter(e => e.indexOf(':') < 0)
      .join('/')
    // const hasParameter = req.route.path.indexOf(':') >= 0
    // const path = hasParameter ? req.originalUrl.replace(/\/[^\/]*$/, '') + req.route.path : req.originalUrl

    console.log(path)

    const requiredPermission = await Permission.findOne({ where: { path }, attributes: ['id'] })

    if (!requiredPermission) next()

    const { permissions } = req

    const hasPermission = permissions.find(permission => permission.permissionId === requiredPermission.id)

    if (!hasPermission) throw new Forbidden('접근 권한이 존재하지 않습니다.')

    return next()
  } catch (err) {
    return next(err)
  }
}
