const { Op } = require('sequelize')

class PermissionGroupRepository {
  constructor(PermissionGroupModel) {
    this.permissionGroupModel = PermissionGroupModel
  }

  bulkCreatePermissionGroup = (permissionGroupCreateRequestDto, transaction = null) => {
    return this.permissionGroupModel.bulkCreate(permissionGroupCreateRequestDto, { returning: true, transaction })
  }

  findPermissionGroupByAdminId = adminId => {
    return this.permissionGroupModel.findAll({
      where: { adminId },
      raw: true,
    })
  }

  findPermissionGroupId = permissionGroupRequestDto => {
    return this.permissionGroupModel.findAll({
      where: {
        adminId: permissionGroupRequestDto.adminId,
        permissionId: { [Op.in]: permissionGroupRequestDto.permissionIds },
      },
      attributes: ['id'],
      raw: true,
    })
  }

  destroyPermissionGroup = (permissionGroupDestroyRequestDto, transaction = null) => {
    return this.permissionGroupModel.destroy(
      {
        where: { id: permissionGroupDestroyRequestDto },
      },
      { transaction },
    )
  }
}

module.exports = PermissionGroupRepository
