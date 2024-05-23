const _ = require('lodash')

const { Unauthorized, Forbidden } = require('../helper/http.exception')
const { verifyToken } = require('../helper/jwt')
const { Admin, PermissionGroup, Permission } = require('../models')
const MenuEndpoint = require('../models/menuEndpoint.model')

module.exports = async (req, res, next) => {
  try {
    const bearerToken = req.headers.authorization
    if (!bearerToken) throw new Unauthorized("token dosen't exist")

    const token = bearerToken.split(' ')[1]

    const verifiedToken = verifyToken(token)

    if (!verifiedToken) throw new Unauthorized("token dosen't exist")

    const { id } = verifiedToken

    const adminData = await Admin.findOne({
      where: { id },
      attributes: ['id', 'enabled', 'roleId'],
      include: [{ model: PermissionGroup, attributes: ['id', 'permissionId'], include: [{ model: MenuEndpoint }] }],
    })

    if (!adminData) throw new Unauthorized('유효하지 않은 토큰입니다.')

    if (!adminData.enabled) throw new Forbidden('사용 중지 상태인 계정입니다.')

    const permissions = _(adminData.PermissionGroups)
      .map(permission => ({ menuId: permission.MenuEndpoint.menuId }))
      .uniqBy('menuId')
      .value()

    req.admin = adminData
    req.permissions = permissions
    return next()
  } catch (err) {
    return next(err)
  }
}
