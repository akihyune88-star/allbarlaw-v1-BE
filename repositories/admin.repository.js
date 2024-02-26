class AdminRepository {
  constructor(AdminModel, RoleModel) {
    this.adminModel = AdminModel
    this.roleModel = RoleModel
  }

  findAdminById = id => {
    return this.adminModel.findByPk(id)
  }

  createAdmin = (admin, transaction = null) => {
    return this.adminModel.create(admin, { transaction })
  }

  findAdminByAccount = account => {
    return this.adminModel.findOne({
      where: { account },
      attributes: { exclude: ['createdAt', 'updatedAt'] },
    })
  }

  updateAdminById = (updateAdminDto, transaction) => {
    return this.adminModel.update(
      { ...updateAdminDto.updateAdminDto },
      { where: { id: updateAdminDto.id } },
      { transaction },
    )
  }

  findAdminByEmail = email => {
    return this.adminModel.findOne({
      where: { email },
      attributes: { exclude: ['createdAt', 'updatedAt'] },
    })
  }
}

module.exports = AdminRepository
