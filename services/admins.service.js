const _ = require('lodash')

const { sequelize } = require('../models')
const AuthRepository = require('../repositories/auth.repository')
const AdminsRepository = require('../repositories/admins.reposoitory')

const { Admin, Role, Permission, PermissionGroup, MenuEndpoint, Menu } = require('../models')
const {
  Conflict,
  InternalServerError,
  UnprocessableEntity,
  PreconditionsRequired,
  NotFound,
} = require('../helper/http.exception')
const encrypt = require('../helper/encrypt')
const { randomChar, randomNum } = require('../helper/random')
const sendResetPassword = require('../helper/send.mail')
const ExceptionThrower = require('../helper/http.exception.thrower')

class AdminsService {
  constructor() {
    this.authRepository = new AuthRepository(Admin, Role, Permission, PermissionGroup, MenuEndpoint, Menu)
    this.adminsRepository = new AdminsRepository(Permission, PermissionGroup, Admin)
  }

  // updateAdmin = async updateAdminRequestDto => {
  //   const transaction = await sequelize.transaction()

  //   try {
  //     const adminData = await this.authRepository.findAdminById(updateAdminRequestDto.id)
  //     const isChangeAccount = adminData.account !== updateAdminRequestDto.account

  //     if (isChangeAccount) {
  //       const getAdminDataByAccount = await this.authRepository.findAdminByAccount(updateAdminRequestDto.account)
  //       if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정 입니다.')
  //     }

  //     const permissionGroups = updateAdminRequestDto.permissions.map(permission => {
  //       return { adminId: adminData.id, permissionId: permission }
  //     })

  //     delete updateAdminRequestDto.permissions

  //     await this.adminsRepository.deletePermissionGroup(adminData.id, transaction)

  //     await this.authRepository.updateAdminById(updateAdminRequestDto, transaction)

  //     await this.authRepository.bulkCreatePermissionGroup(permissionGroups, transaction)
  //     await transaction.commit()

  //     const updatedAdminData = await this.adminsRepository.findAdminWithPermissionGroup(adminData.id)
  //     return updatedAdminData
  //   } catch (err) {
  //     await transaction.rollback()
  //     throw ExceptionThrower(err)
  //   }
  // }
  updateAdmin = async updateAdminRequestDto => {
    const transaction = await sequelize.transaction()
    try {
      const admin = await this.authRepository.findAdminById(updateAdminRequestDto.id)
      const isChangeAccount = admin.account !== updateAdminRequestDto.account

      if (isChangeAccount) {
        const getAdminDataByAccount = await this.authRepository.findAdminByAccount(updateAdminRequestDto.account)
        if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정입니다.')
      }

      const menuEndpointsIds = await this.authRepository.findMenuEndpointByMenuId(updateAdminRequestDto.permissions)

      updateAdminRequestDto.PermissionGroups = menuEndpointsIds.flat().map(v => {
        return { permissionId: v.id, adminId: admin.id }
      })

      delete updateAdminRequestDto.permissions
      await this.adminsRepository.deletePermissionGroup(admin.id, transaction)
      await this.authRepository.updateAdminById(updateAdminRequestDto, transaction)
      await this.adminsRepository.createPermissionGroups(updateAdminRequestDto.PermissionGroups, transaction)
      await transaction.commit()
      return admin
    } catch (err) {
      await transaction.rollback()
      throw ExceptionThrower(err)
    }
  }

  getAdmins = async () => {
    const adminsData = await this.authRepository.findAllAdmins()
    return adminsData
  }

  deleteAdmins = async adminId => {
    const deletedAdminData = await this.adminsRepository.deleteAdmin(adminId)
    return deletedAdminData
  }

  changePassword = async changePasswordRequestDto => {
    if (changePasswordRequestDto.newPassword !== changePasswordRequestDto.repeatNewPassword) {
      throw new UnprocessableEntity('새로운 비밀번호가 일치하지 않습니다.')
    }

    const getAdminData = await this.authRepository.findAdminById(changePasswordRequestDto.adminId)

    const isCorrect = await encrypt.compareHash(changePasswordRequestDto.password, getAdminData.password)

    if (!isCorrect) throw new PreconditionsRequired('기존 비밀번호가 일치하지 않습니다.')

    if (changePasswordRequestDto.password === changePasswordRequestDto.newPassword) {
      throw new Conflict('이전 비밀번호와 새로운 비밀번호가 일치합니다.')
    }

    const newPassword = await encrypt.generateHash(changePasswordRequestDto.newPassword)

    const updatedAdminData = await this.adminsRepository.updateAdminPassword(
      changePasswordRequestDto.adminId,
      newPassword,
    )

    if (updatedAdminData[0] === 0) throw new InternalServerError('비밀번호 변경에 실패했습니다.')

    return updatedAdminData
  }

  resetPassword = async email => {
    const adminData = await this.authRepository.findAdminByEmail(email)

    if (!adminData) throw new NotFound('존재하지 않는 이메일 입니다.')

    const randomPassword = randomChar(randomNum(8, 16))

    const newPassword = await encrypt.generateHash(randomPassword)

    const updatedAdminData = await this.adminsRepository.updateAdminPassword(adminData.id, newPassword)

    if (updatedAdminData[0] === 0) throw new InternalServerError('비밀번호 초기화에 실패했습니다.')

    sendResetPassword(randomPassword, email)

    return updatedAdminData
  }
}

module.exports = AdminsService
