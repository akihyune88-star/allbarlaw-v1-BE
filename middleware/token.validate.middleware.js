const { Unauthorized, Forbidden } = require('../helper/http.exception')
const { verifyToken } = require('../helper/jwt')
const { Admin, PermissionGroup, Permission } = require('../models')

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

    const adminData = await Admin.findOne({ where: { id }, attributes: ['id'] })

    if (!adminData) throw new Unauthorized('유효하지 않은 토큰입니다.')

    const permissionData = await PermissionGroup.findAll({
      where: { adminId: id },
      include: [{ model: Permission }],
      //   raw: true,
    })

    if (!permissionData) throw new Forbidden()

    const permissions = permissionData.map(permission => permission.Permission.identifier)

    // const adminRepository = new AdminRepository(Admin, Role)

    // const adminData = await adminRepository.adminModel.findByPk(id)

    req.admin = adminData
    req.permission = permissions

    console.log(req.admin)
    console.log(req.permission)
    return next()
  } catch (err) {
    return next(err)
  }
}
