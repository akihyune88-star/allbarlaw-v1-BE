class AdminsRepository {
  constructor(PermissionModel, PermissionGroupModel) {
    this.permissionModel = PermissionModel
    this.permissionGroupModel = PermissionGroupModel
  }

  findIdentifiersByAdminId = async adminId => {
    return this.permissionGroupModel.findAll({
      where: { adminId },
      include: [{ model: this.permissionModel }],
    })
  }
}

module.exports = AdminsRepository
