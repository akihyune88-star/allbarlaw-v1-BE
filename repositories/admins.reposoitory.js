class AdminsRepository {
  constructor(PermissionModel, PermissionGroupModel, AdminModel) {
    this.adminModel = AdminModel
    this.permissionModel = PermissionModel
    this.permissionGroupModel = PermissionGroupModel
  }

  findIdentifiersByAdminId = async adminId => {
    return this.permissionGroupModel.findAll({
      where: { adminId },
      include: [{ model: this.permissionModel }],
    })
  }

  deleteAdmin = async adminId => {
    return this.adminModel.destroy({ where: { id: adminId } })
  }
}

module.exports = AdminsRepository
