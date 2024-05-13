class AdminsRepository {
  constructor(PermissionModel, PermissionGroupModel, AdminModel) {
    this.adminModel = AdminModel
    this.permissionModel = PermissionModel //* FIXME: 제거 가능
    this.permissionGroupModel = PermissionGroupModel
  }

  //* FIXME: 제거 가능
  findIdentifiersByAdminId = async adminId => {
    return this.permissionGroupModel.findAll({
      where: { adminId },
      include: [{ model: this.permissionModel }],
    })
  }

  deleteAdmin = async adminId => {
    return this.adminModel.destroy({ where: { id: adminId } })
  }

  updateAdminPassword = async (adminId, newPassword) => {
    return this.adminModel.update({ password: newPassword }, { where: { id: adminId } })
  }

  deletePermissionGroup = async (adminId, transaction) => {
    return this.permissionGroupModel.destroy({ where: { adminId } }, { transaction })
  }

  findAdminWithPermissionGroup = async adminId => {
    return this.adminModel.findOne({
      where: { id: adminId },
      include: [{ model: this.permissionGroupModel }],
    })
  }

  createPermissionGroups = async (permissionGroups, transaction) => {
    return this.permissionGroupModel.bulkCreate(permissionGroups, { transaction })
  }
}

module.exports = AdminsRepository
