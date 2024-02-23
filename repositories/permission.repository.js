const { Op } = require('sequelize')

class PermissionRepository {
  constructor(PermissionModel, PermissionGroupModel) {
    this.permissionModel = PermissionModel
    this.permissionModelGroupModel = PermissionGroupModel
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
