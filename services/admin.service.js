const _ = require('lodash')

const { sequelize } = require('../models')
const AdminRepository = require('../repositories/admin.repository')
const PermissionRepository = require('../repositories/permission.repository')
const PermissionGroupRepository = require('../repositories/permissionGroup.repository')

const { Admin, Role, Permission, PermissionGroup } = require('../models')
const { Conflict, Unauthorized, Forbidden } = require('../helper/http.exception')
const encrypt = require('../helper/encrypt')
const { generateAccessToken } = require('../helper/jwt')
const { InternalServerError } = require('../helper/http.exception')

class AdminService {
  constructor() {
    this.adminRepository = new AdminRepository(Admin, Role)
    this.permissionRepository = new PermissionRepository(Permission)
    this.permissionGroupRepository = new PermissionGroupRepository(PermissionGroup)
  }

  login = async loginRequestDto => {
    const getAdminData = await this.adminRepository.findAdminByAccount(loginRequestDto.account)
    const isCorrect = !!getAdminData
      ? await encrypt.compareHash(loginRequestDto.password, getAdminData.password)
      : false

    if (!getAdminData || !isCorrect) {
      throw new Unauthorized('등록되지 않은 아이디이거나 아이디 또는 비밀번호를 잘못 입력했습니다.')
    }

    if (!getAdminData.enabled) throw new Forbidden('사용 중지 상태인 계정입니다.')

    const accessToken = generateAccessToken(getAdminData.id)

    delete getAdminData.dataValues.password

    return { getAdminData, accessToken }
  }

  signup = async signupRequestDto => {
    const transaction = await sequelize.transaction()
    try {
      const getAdminDataByAccount = await this.adminRepository.findAdminByAccount(signupRequestDto.account)

      if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정 입니다.')

      const getAdminDataByEmail = await this.adminRepository.findAdminByEmail(signupRequestDto.email)

      if (getAdminDataByEmail) throw new Conflict('이미 존재하는 이메일 입니다.')

      signupRequestDto.password = await encrypt.generateHash(signupRequestDto.password)

      const signupDto = _.omit(signupRequestDto, ['identifiers'])
      const permissionDto = _.pick(signupRequestDto, ['identifiers'])

      const signupData = await this.adminRepository.createAdmin(signupDto, transaction)

      delete signupData.dataValues.password
      delete signupData.dataValues.createdAt
      delete signupData.dataValues.updatedAt

      const allPermissionIds = await this.permissionRepository.findAllPermissionIds(permissionDto.identifiers)

      const createPermissionGroupsDto = allPermissionIds.map(permission => {
        return {
          adminId: signupData.id,
          permissionId: permission.id,
        }
      })

      const caretePermissionGroupData = await this.permissionGroupRepository.bulkCreatePermissionGroup(
        createPermissionGroupsDto,
        transaction,
      )

      await transaction.commit()
      return { signupData, caretePermissionGroupData }
    } catch (err) {
      if (transaction) await transaction.rollback()
      if (err.status === 409) throw new Conflict(err.message)
      throw new InternalServerError(err)
    }
  }

  updateAdmin = async updateAdminRequestDto => {
    const transaction = await sequelize.transaction()

    try {
      if (updateAdminRequestDto.account) {
        const getAdminDataByAccount = await this.adminRepository.findAdminByAccount(updateAdminRequestDto.account)
        if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정 입니다.')
      }

      if (updateAdminRequestDto.email) {
        const getAdminDataByEmail = await this.adminRepository.findAdminByEmail(updateAdminRequestDto.email)
        if (getAdminDataByEmail) throw new Conflict('이미 존재하는 이메일 입니다.')
      }

      if (updateAdminRequestDto.password) {
        updateAdminRequestDto.password = await encrypt.generateHash(updateAdminRequestDto.password)
      }

      const updateAdminDto = {
        updateAdminDto: _.omit(updateAdminRequestDto, ['identifier', 'id', 'permission']),
        id: updateAdminRequestDto.id,
      }

      await this.adminRepository.updateAdminById(updateAdminDto, transaction)

      //* 권한 수정

      const updatePermissionDto = _.pick(updateAdminRequestDto, ['identifiers', 'permission'])

      if (_.isEmpty(updatePermissionDto.identifiers)) return 'OK'

      if (_.isEqual(updatePermissionDto.identifiers, updatePermissionDto.permission)) return 'OK'

      const identifierToDuplicate = _.intersection(updatePermissionDto.identifiers, updatePermissionDto.permission)
      const identifierToAdd = _.difference(updatePermissionDto.identifiers, identifierToDuplicate)
      const identifierToDelete = _.difference(updatePermissionDto.permission, identifierToDuplicate)

      const permissionIdsToAdd =
        identifierToAdd.length === 0 ? false : await this.permissionRepository.findAllPermissionIds(identifierToAdd)
      const permissionIdsToDelete =
        identifierToDelete.length === 0
          ? false
          : await this.permissionRepository.findAllPermissionIds(identifierToDelete)

      if (permissionIdsToAdd) {
        const ids = permissionIdsToAdd.map(permission => {
          return { permissionId: permission.id, adminId: updateAdminDto.id }
        })
        await this.permissionGroupRepository.bulkCreatePermissionGroup(ids, transaction)
      }
      if (permissionIdsToDelete) {
        const ids = permissionIdsToDelete.map(permission => permission.id)
        const permissionIds = { permissionIds: ids, adminId: updateAdminDto.id }
        const permissionGroupIds = await this.permissionGroupRepository.findPermissionGroupId(permissionIds)

        const permissionGroupIdsToDelete = permissionGroupIds.map(value => value.id)

        await this.permissionGroupRepository.destroyPermissionGroup(permissionGroupIdsToDelete)
      }

      await transaction.commit()
      return 'OK'
    } catch (err) {
      if (transaction) await transaction.rollback()
      if (err.status === 409) throw new Conflict(err.message)
      throw new Error(err)
    }
  }
}

module.exports = AdminService
