const _ = require('lodash')

const { sequelize } = require('../models')
const AuthRepository = require('../repositories/auth.repository')
const AdminsRepository = require('../repositories/admins.reposoitory')

const { Admin, Role, Permission, PermissionGroup } = require('../models')
const {
  Conflict,
  Unauthorized,
  InternalServerError,
  UnprocessableEntity,
  PreconditionsRequired,
} = require('../helper/http.exception')
const HttpException = require('../helper/http.exception')
const encrypt = require('../helper/encrypt')

class AdminsService {
  constructor() {
    this.authRepository = new AuthRepository(Admin, Role, Permission, PermissionGroup)
    this.adminsRepository = new AdminsRepository(Permission, PermissionGroup, Admin)
  }

  // updateAdmin = async updateAdminRequestDto => {
  //   const transaction = await sequelize.transaction()

  //   try {
  //     if (updateAdminRequestDto.account) {
  //       const getAdminDataByAccount = await this.authRepository.findAdminByAccount(updateAdminRequestDto.account)
  //       if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정 입니다.')
  //     }

  //     if (updateAdminRequestDto.password) {
  //       updateAdminRequestDto.password = await encrypt.generateHash(updateAdminRequestDto.password)
  //     }

  //     const updateAdminDto = {
  //       updateAdminDto: _.omit(updateAdminRequestDto, ['identifier', 'id']),
  //       id: updateAdminRequestDto.id,
  //     }

  //     await this.authRepository.updateAdminById(updateAdminDto, transaction)

  //     //* 권한 수정

  //     const updatePermissionDto = _.pick(updateAdminRequestDto, ['identifiers'])

  //     if (_.isEmpty(updatePermissionDto)) {
  //       await transaction.commit()

  //       const updatedAdminData = await this.authRepository.findAdminPermissionGroup(updateAdminDto.id)

  //       return updatedAdminData
  //     }

  //     //* 수정할 유저의 Permissions 습득
  //     const getPermissionGroups = await this.adminsRepository.findIdentifiersByAdminId(updateAdminDto.id)
  //     const getIdentifiers = getPermissionGroups.map(permission => permission.Permission.identifier)

  //     if (_.isEqual(updatePermissionDto.identifiers, getIdentifiers)) {
  //       await transaction.commit()

  //       const updatedAdminData = await this.authRepository.findAdminPermissionGroup(updateAdminDto.id)

  //       return updatedAdminData
  //     }

  //     const identifierToDuplicate = _.intersection(updatePermissionDto.identifiers, getIdentifiers)
  //     const identifierToAdd = _.difference(updatePermissionDto.identifiers, identifierToDuplicate)
  //     const identifierToDelete = _.difference(getIdentifiers, identifierToDuplicate)

  //     const permissionIdsToAdd =
  //       identifierToAdd.length === 0 ? false : await this.authRepository.findAllPermissionIds(identifierToAdd)
  //     const permissionIdsToDelete =
  //       identifierToDelete.length === 0 ? false : await this.authRepository.findAllPermissionIds(identifierToDelete)

  //     if (permissionIdsToAdd) {
  //       const ids = permissionIdsToAdd.map(permission => {
  //         return { permissionId: permission.id, adminId: updateAdminDto.id }
  //       })
  //       await this.authRepository.bulkCreatePermissionGroup(ids, transaction)
  //     }
  //     if (permissionIdsToDelete) {
  //       const ids = permissionIdsToDelete.map(permission => permission.id)
  //       const permissionIds = { permissionIds: ids, adminId: updateAdminDto.id }
  //       const permissionGroupIds = await this.authRepository.findPermissionGroupId(permissionIds)

  //       const permissionGroupIdsToDelete = permissionGroupIds.map(value => value.id)

  //       await this.authRepository.destroyPermissionGroup(permissionGroupIdsToDelete)
  //     }
  //     // const updatedAdminData = await this.adminsRepository.findIdentifiersByAdminId(updateAdminDto.id)

  //     await transaction.commit()

  //     const updatedAdminData = await this.authRepository.findAdminPermissionGroup(updateAdminDto.id)

  //     return updatedAdminData
  //   } catch (err) {
  //     if (transaction) await transaction.rollback()
  //     if (err.status === 409) throw new Conflict(err.message)
  //     throw new Error(err)
  //   }
  // }

  updateAdmin = async updateAdminRequestDto => {
    console.log(updateAdminRequestDto)
    const transaction = await sequelize.transaction()

    try {
      const adminData = await this.authRepository.findAdminById(updateAdminRequestDto.id)
      const isChangeAccount = adminData.account !== updateAdminRequestDto.account

      if (isChangeAccount) {
        const getAdminDataByAccount = await this.authRepository.findAdminByAccount(updateAdminRequestDto.account)
        if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정 입니다.')
      }

      const permissionGroups = updateAdminRequestDto.permissions.map(permission => {
        return { adminId: adminData.id, permissionId: permission }
      })

      delete updateAdminRequestDto.permissions

      await this.adminsRepository.deletePermissionGroup(adminData.id, transaction)

      await this.authRepository.updateAdminById(updateAdminRequestDto, transaction)

      await this.authRepository.bulkCreatePermissionGroup(permissionGroups, transaction)
      await transaction.commit()

      const updatedAdminData = await this.adminsRepository.findAdminWithPermissionGroup(adminData.id)
      return updatedAdminData
    } catch (err) {
      await transaction.rollback()
      throw new HttpException[err.name === 'Error' ? 'InternalServerError' : err.name](err.message)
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
}

module.exports = AdminsService
