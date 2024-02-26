const _ = require('lodash')

const AdminRepository = require('../repositories/admin.repository')
const PermissionRepository = require('../repositories/permission.repository')
const PermissionGroupRepository = require('../repositories/permissionGroup.repository')

const { Admin, Role, Permission, PermissionGroup } = require('../models')
const { Conflict, Unauthorized, Forbidden } = require('../helper/http.exception')
const encrypt = require('../helper/encrypt')
const { generateAccessToken } = require('../helper/jwt')

class AdminService {
  constructor() {
    this.adminRepositotry = new AdminRepository(Admin, Role)
    this.permissionRepository = new PermissionRepository(Permission)
    this.permissionGroupRepository = new PermissionGroupRepository(PermissionGroup)
  }

  login = async loginRequestDto => {
    const getAdminData = await this.adminRepositotry.findAdminByAccount(loginRequestDto.account)
    const isCorrect = !!getAdminData
      ? await encrypt.compareHash(loginRequestDto.password, getAdminData.password)
      : false

    if (!getAdminData || isCorrect) {
      throw new Unauthorized('등록되지 않은 아이디이거나 아이디 또는 비밀번호를 잘못 입력했습니다.')
    }

    if (!getAdminData.enabled) throw new Forbidden('사용 중지 상태인 계정입니다.')

    const accessToken = generateAccessToken(getAdminData.id)

    const adminClass = getAdminData.Role.type

    getAdminData.dataValues.class = adminClass
    delete getAdminData.dataValues.Role

    return { getAdminData, accessToken }
  }

  signup = async signupRequestDto => {
    const getAdminData = await this.adminRepositotry.findAdminByAccount(signupRequestDto.account)

    if (!!getAdminData) throw new Conflict('회원가입에 실패하였습니다.')

    signupRequestDto.accountPassword = await encrypt.generateHash(signupRequestDto.password)

    const signupDto = _.omit(signupRequestDto, ['identifiers'])
    const permissionDto = _.pick(signupRequestDto, ['identifiers'])

    const signupData = await this.adminRepositotry.createAdmin(signupDto)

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

    const caretePermissionGroupData =
      await this.permissionGroupRepository.bulkCreatePermissionGroup(createPermissionGroupsDto)

    return { signupData, caretePermissionGroupData }
  }
}

module.exports = AdminService
