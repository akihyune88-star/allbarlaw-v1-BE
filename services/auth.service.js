const _ = require('lodash')

const { sequelize } = require('../models')
const AuthRepository = require('../repositories/auth.repository')

const { Admin, Role, Permission, PermissionGroup } = require('../models')
const { Conflict, Unauthorized, Forbidden } = require('../helper/http.exception')
const encrypt = require('../helper/encrypt')
const { generateAccessToken } = require('../helper/jwt')
const { InternalServerError } = require('../helper/http.exception')

class AuthService {
  constructor() {
    this.authRepository = new AuthRepository(Admin, Role, Permission, PermissionGroup)
  }

  login = async loginRequestDto => {
    const getAdminData = await this.authRepository.findAdminByAccount(loginRequestDto.account)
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
      const getAdminDataByAccount = await this.authRepository.findAdminByAccount(signupRequestDto.account)

      if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정 입니다.')

      signupRequestDto.password = await encrypt.generateHash(signupRequestDto.password)

      const signupDto = _.omit(signupRequestDto, ['identifiers'])
      const permissionDto = _.pick(signupRequestDto, ['identifiers'])

      const signupData = await this.authRepository.createAdmin(signupDto, transaction)

      delete signupData.dataValues.password
      delete signupData.dataValues.createdAt
      delete signupData.dataValues.updatedAt

      const allPermissionIds = await this.authRepository.findAllPermissionIds(permissionDto.identifiers)

      const createPermissionGroupsDto = allPermissionIds.map(permission => {
        return {
          adminId: signupData.id,
          permissionId: permission.id,
        }
      })

      const caretePermissionGroupData = await this.authRepository.bulkCreatePermissionGroup(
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

  initialize = async () => {
    // permissions , role, admins 제공
    const initializeData = {}
    initializeData.admins = await this.authRepository.findAllAdmins()
    initializeData.roles = await this.authRepository.findAllRoles()
    initializeData.permissions = await this.authRepository.findAllPermissions()

    return initializeData
  }
}

module.exports = AuthService
