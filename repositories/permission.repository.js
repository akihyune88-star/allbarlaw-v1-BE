const { Op } = require('sequelize')

class PermissionRepository {
  constructor(PermissionModel) {
    this.permissionModel = PermissionModel
  }

  findAllPermissionIds = identifiers => {
    return this.permissionModel.findAll({
      where: { identifier: { [Op.in]: identifiers } },
      attributes: ['id'],
      raw: true,
    })
  }

  bulkCreatePermissionGroup = permissionCreateRequestDto => {
    return this.permissionModel.create(permissionCreateRequestDto)
  }
}

module.exports = PermissionRepository
