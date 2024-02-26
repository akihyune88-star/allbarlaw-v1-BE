class AdminRepository {
  constructor(AdminModel, RoleModel) {
    this.adminModel = AdminModel
    this.roleModel = RoleModel
  }

  findAdminById = id => {
    return this.adminModel.findByPk(id)
  }

  createAdmin = admin => {
    return this.adminModel.create(admin, { attributes: ['id'] })
  }

  findAdminByAccount = account => {
    return this.adminModel.findOne({
      where: { account },
      attributes: ['id', 'name', 'email', 'password', 'enabled'],
      include: [{ model: this.roleModel, attributes: ['id', 'type'] }],
    })
  }
}

module.exports = AdminRepository
