const { Op } = require('sequelize')

class AuthRepository {
  constructor(AdminModel, RoleModel, PermissionModel, PermissionGroupModel, MenuEndpointModel, MenuModel) {
    this.adminModel = AdminModel
    this.roleModel = RoleModel
    this.permissionModel = PermissionModel
    this.permissionGroupModel = PermissionGroupModel
    this.menuEndpointModel = MenuEndpointModel
    this.menuModel = MenuModel
  }

  findMenuEndpointByMenuId = menuIds => {
    return this.menuEndpointModel.findAll({ where: { menuId: { [Op.in]: menuIds } }, attributes: ['id'], raw: true })
  }

  findAdminById = id => {
    return this.adminModel.findByPk(id)
  }

  findAdminWithPermissions = id => {
    return this.adminModel.findOne({
      where: { id },
      attributes: { exclude: ['createdAt', 'updatedAt', 'password'] },
      include: [
        {
          model: this.permissionGroupModel,
          attributes: ['id'],
          include: [
            {
              model: this.menuEndpointModel,
              attributes: ['id'],
              include: [{ model: this.menuModel, attributes: ['id', 'name'] }],
            },
          ],
        },
      ],
    })
  }

  findAdminPermissionGroup = id => {
    return this.adminModel.findOne({
      where: { id },
      attributes: { exclude: ['createdAt', 'updatedAt', 'password'] },
      include: [
        {
          model: this.permissionGroupModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          // include: [{ model: this.permissionModel }],
        },
      ],
    })
  }

  createAdmin = admin => {
    return this.adminModel.create(admin, { include: [this.permissionGroupModel] })
  }

  findAdminByAccount = account => {
    return this.adminModel.findOne({
      where: { account },
      attributes: { exclude: ['createdAt', 'updatedAt'] },
    })
  }

  updateAdminById = (updateAdminDto, transaction = null) => {
    return this.adminModel.update(updateAdminDto, { where: { id: updateAdminDto.id } }, { transaction })
  }

  findAdminByEmail = email => {
    return this.adminModel.findOne({
      where: { email },
      attributes: { exclude: ['createdAt', 'updatedAt'] },
    })
  }

  findAllPermissionIds = identifiers => {
    return this.permissionModel.findAll({
      where: { identifier: { [Op.in]: identifiers } },
      attributes: ['id'],
      raw: true,
    })
  }

  bulkCreatePermissionGroup = (permissionGroupCreateRequestDto, transaction = null) => {
    return this.permissionGroupModel.bulkCreate(permissionGroupCreateRequestDto, {
      returning: true,
      transaction,
    })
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

  findAllPermissions = () => {
    return this.permissionModel.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] } })
  }

  findAllMenu = () => {
    return this.menuModel.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] } })
  }

  findAllRoles = () => {
    return this.roleModel.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] } })
  }

  findAllAdmins = () => {
    return this.adminModel.findAll({
      attributes: { exclude: ['createdAt', 'updatedAt', 'password'] },
      include: [
        {
          model: this.permissionGroupModel,
          attributes: ['id'],
          include: [
            {
              model: this.menuEndpointModel,
              attributes: ['id'],
              include: [{ model: this.menuModel, attributes: ['id', 'name'] }],
            },
          ],
        },
      ],
    })
  }

  findMenuByIds = menuIds => {
    return this.menuModel.findAll({
      where: { id: { [Op.in]: menuIds } },
      attributes: ['id', 'name'],
      raw: true,
    })
  }
}

module.exports = AuthRepository
