const { Role } = require('../models')
const { Forbidden } = require('../helper/http.exception')

module.exports = async (req, res, next) => {
  try {
    const { admin } = req
    const role = await Role.findOne({ where: { id: admin.roleId } })

    if (role.type !== '통합 관리자계정') throw new Forbidden('접근 권한이 존재하지 않습니다.')
    return next()
  } catch (err) {
    return next(err)
  }
}
