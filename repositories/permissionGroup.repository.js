class PermissionGroupRepository {
  constructor(PermissionGroupModel) {
    this.permissionGroupModel = PermissionGroupModel
  }

  bulkCreatePermissionGroup = permissionCreateRequestDto => {
    return this.permissionGroupModel.bulkCreate(permissionCreateRequestDto, { returning: true })
  }
}

module.exports = PermissionGroupRepository
