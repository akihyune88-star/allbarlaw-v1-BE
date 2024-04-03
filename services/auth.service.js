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

    const admin = _.cloneDeep(getAdminData)

    return { admin, accessToken }
  }

  signup = async signupRequestDto => {
    const getAdminDataByAccount = await this.authRepository.findAdminByAccount(signupRequestDto.account)

    if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정 입니다.')

    signupRequestDto.password = await encrypt.generateHash(signupRequestDto.password)

    signupRequestDto.PermissionGroups = signupRequestDto.permissions.map(permission => {
      return { permissionId: permission }
    })

    delete signupRequestDto.permissions

    const signupData = await this.authRepository.createAdmin(signupRequestDto)

    delete signupData.password

    return signupData
  }

  initialize = async () => {
    // permissions , role, admins 제공
    const initializeData = {}
    initializeData.admins = await this.authRepository.findAllAdmins()
    initializeData.roles = await this.authRepository.findAllRoles()
    initializeData.permissions = await this.authRepository.findAllPermissions()

    return initializeData
  }

  changePassword = async changePasswordRequestDto => {
    if (changePasswordRequestDto.newPassword !== changePasswordRequestDto.repeatNewPassword) {
      throw new Conflict('새로운 비밀번호가 일치하지 않습니다.')
    }

    const getAdminData = await this.authRepository.findAdminById(changePasswordRequestDto.adminId)

    const isCorrect = await encrypt.compareHash(changePasswordRequestDto.password, getAdminData.password)

    if (!isCorrect) throw new Unauthorized('비밀번호가 일치하지 않습니다.')

    const newPassword = await encrypt.generateHash(changePasswordRequestDto.newPassword)

    const updatedAdminData = await this.authRepository.updateAdminPassword(
      changePasswordRequestDto.adminId,
      newPassword,
    )

    if (!updatedAdminData) throw new InternalServerError('비밀번호 변경에 실패했습니다.')

    return updatedAdminData
  }
}

module.exports = AuthService
