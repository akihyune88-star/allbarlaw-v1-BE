const AuthService = require('../services/auth.service')
const { signupSchema, loginSchema, updateAdminSchema } = require('../helper/joi.schema')

class AuthController {
  constructor() {
    this.authService = new AuthService()
  }

  login = async (req, res) => {
    const loginRequestDto = await loginSchema.validateAsync(req.body)

    const result = await this.authService.login(loginRequestDto)

    res.header('Authorization', `Bearer ${result.accessToken}`)

    return res.status(200).json(result.getAdminData)
  }

  signup = async (req, res) => {
    const signupRequestDto = await signupSchema.validateAsync(req.body)

    const result = await this.authService.signup(signupRequestDto)

    return res.status(201).json(result)
  }

  updateAdmin = async (req, res) => {
    const updateAdminRequestDto = await updateAdminSchema.validateAsync(req.body)

    const { id } = req.admin
    const { permission } = req

    updateAdminRequestDto.id = id
    updateAdminRequestDto.permission = permission

    const result = await this.authService.updateAdmin(updateAdminRequestDto)

    return res.status(200).json(result)
  }
}

module.exports = AuthController
