const AdminService = require('../services/admin.service')
const { signupSchema, loginSchema, updateAdminSchema } = require('../helper/joi.schema')

class AdminController {
  constructor() {
    this.adminService = new AdminService()
  }

  login = async (req, res) => {
    const loginRequestDto = await loginSchema.validateAsync(req.body)

    const result = await this.adminService.login(loginRequestDto)

    res.header('Authorization', `Bearer ${result.accessToken}`)

    return res.status(200).json(result.getAdminData)
  }

  signup = async (req, res) => {
    const signupRequestDto = await signupSchema.validateAsync(req.body)

    const result = await this.adminService.signup(signupRequestDto)

    return res.status(201).json(result)
  }

  updateAdmin = async (req, res) => {
    const updateAdminRequestDto = await updateAdminSchema.validateAsync(req.body)

    const { id } = req.admin
    const { permission } = req

    updateAdminRequestDto.id = id
    updateAdminRequestDto.permission = permission

    const result = await this.adminService.updateAdmin(updateAdminRequestDto)

    return res.status(200).json(result)
  }
}

module.exports = AdminController
