class AdminRepository {
  constructor(AdminModel, ClassModel) {
    this.adminModel = AdminModel
    this.classModel = ClassModel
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
      include: [{ model: this.classModel, attributes: ['id', 'type'] }],
    })
  }
}

module.exports = AdminRepository
