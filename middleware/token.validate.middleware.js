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

    // const adminData = await PermissionGroup.findAll({
    //   where: { adminId: id },
    //   include: [{ model: Permission }],
    //   raw: true,
    // })

    const adminData = await Admin.findOne({
      where: { id },
      attributes: ['id'],
      include: [{ model: PermissionGroup, attributes: ['id', 'permissionId'], include: [{ model: MenuEndpoint }] }],
    })

    // console.log(adminData.PermissionGroups[0])

    if (!adminData) throw new Unauthorized('유효하지 않은 토큰입니다.')

    // const permissions = adminData.PermissionGroups.map(permission => {
    //   return {
    //     menuId: permission.MenuEndpoint.menuId,
    //   }
    // })

    const permissions = _(adminData.PermissionGroups)
      .map(permission => ({ menuId: permission.MenuEndpoint.menuId }))
      .uniqBy('menuId')
      .value()

    if (permissions.length === 0) throw new Forbidden()

    // const adminRepository = new AdminRepository(Admin, Role)

    // const adminData = await adminRepository.adminModel.findByPk(id)

    req.admin = adminData
    req.permissions = permissions
    return next()
  } catch (err) {
    return next(err)
  }
}
