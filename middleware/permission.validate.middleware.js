const { Permission } = require('../models')
const { Forbidden } = require('../helper/http.exception')
// const PermissionRepository = require('../repositories/permission.repository')
// const PermissionGroupRepository = require('../repositories/permissionGroup.repository')

module.exports = async (req, res, next) => {
  try {
    // const permissionGroupRepository = new PermissionGroupRepository(PermissionGroup)

    const hasParameter = req.route.path.indexOf(':') >= 0

    const path = hasParameter ? req.originalUrl.replace(/\/[^\/]*$/, '') + req.route.path : req.originalUrl

    // const path = hasParameter ? :req.originalPath

    const requiredPermission = await Permission.findOne({ where: { path }, attributes: ['identifier'] })

    if (!requiredPermission) next()

    const identifiers = req.permission

    const hasPermission = identifiers.includes(requiredPermission.identifier)

    if (!hasPermission) throw new Forbidden('접근 권한이 존재하지 않습니다.')

    return next()
  } catch (err) {
    return next(err)
  }
}
