const _ = require('lodash')
const fs = require('fs')

const { sequelize } = require('../models')
const AuthRepository = require('../repositories/auth.repository')
const CategoriesService = require('./categories.service')

const { Admin, Role, Permission, PermissionGroup, MenuEndpoint, Menu, Endpoint } = require('../models')
const { Conflict, Unauthorized, Forbidden } = require('../helper/http.exception')
const encrypt = require('../helper/encrypt')
const { generateAccessToken } = require('../helper/jwt')
const { InternalServerError } = require('../helper/http.exception')

class AuthService {
  constructor() {
    this.authRepository = new AuthRepository(Admin, Role, Permission, PermissionGroup, MenuEndpoint, Menu)
    this.categoriesService = new CategoriesService()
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
    if (signupRequestDto.password !== signupRequestDto.repeatPassword) {
      throw new Conflict('비밀번호가 일치하지 않습니다.')
    }

    const getAdminDataByAccount = await this.authRepository.findAdminByAccount(signupRequestDto.account)

    if (getAdminDataByAccount) throw new Conflict('이미 존재하는 계정 입니다.')

    signupRequestDto.password = await encrypt.generateHash(signupRequestDto.password)

    const permissionPromise = signupRequestDto.permissions.map(permission => {
      const menuEndpoints = this.authRepository.findMenuEndpointByMenuId(permission)
      return menuEndpoints
    })

    const menuEndpointsIds = await Promise.all(permissionPromise)

    signupRequestDto.PermissionGroups = menuEndpointsIds.flat().map(v => {
      return { permissionId: v.id }
    })

    delete signupRequestDto.permissions

    const signupData = await this.authRepository.createAdmin(signupRequestDto)

    delete signupData.password

    return signupData
  }

  initialize = async () => {
    // permissions , role, admins 제공
    const [admins, roles, permissions, categories] = await Promise.all([
      this.authRepository.findAllAdmins(),
      this.authRepository.findAllRoles(),
      this.authRepository.findAllMenu(),
      this.categoriesService.getAllCategories(),
    ])

    // admins.map(admin => {
    //   return {
    //     ...admin,
    //     PermissionGroups: admin.PermissionGroups.map(permissionGroup => permissionGroup.MenuEndpoint.Menu),
    //   }
    // })

    // admins.forEach(admin => {
    //   admin.dataValues.PermissionGroups = _.uniqBy(
    //     admin.PermissionGroups.map(permissionGroup => permissionGroup.MenuEndpoint.Menu),
    //     'id',
    //   )
    // })

    const processedAdmins = admins.map(admin => {
      const PermissionGroups = _(admin.PermissionGroups)
        .map(permissionGroup => permissionGroup.MenuEndpoint.Menu)
        .uniqBy('id')
        .value()

      return {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        account: admin.account,
        enabled: admin.enabled,
        roleId: admin.roleId,
        PermissionGroups,
      }
    })

    const initializeData = { admins: processedAdmins, roles, permissions, categories }

    return initializeData
  }
}

module.exports = AuthService
