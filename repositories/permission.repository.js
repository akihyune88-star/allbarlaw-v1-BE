class PermissionRepository {
  constructor(PermissionModel) {
    this.permissionModel = PermissionModel
  }

  findAllPermission = () => {
    return this.permissionModel.findAll({})
  }

  createPermission = permissionCreateRequestDto => {
    return this.permissionModel.create(permissionCreateRequestDto)
  }
}

module.exports = PermissionRepository
