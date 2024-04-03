const AuthService = require('../services/auth.service')
const {
  signupSchema,
  loginSchema,
  updateAdminSchema,
  adminParamsSchema,
  changePasswordSchema,
} = require('../helper/joi.schema')

class AuthController {
  constructor() {
    this.authService = new AuthService()
  }

  login = async (req, res) => {
    const loginRequestDto = await loginSchema.validateAsync(req.body)

    const result = await this.authService.login(loginRequestDto)

    res.header('Authorization', `Bearer ${result.accessToken}`)

    return res.status(200).json(result)
  }

  signup = async (req, res) => {
    const signupRequestDto = await signupSchema.validateAsync(req.body)

    const result = await this.authService.signup(signupRequestDto)

    return res.status(201).json(result)
  }

  initialize = async (req, res) => {
    const result = await this.authService.initialize()
    return res.status(200).json(result)
  }

  changePassword = async (req, res) => {
    const { adminId } = await adminParamsSchema.validateAsync(req.params)
    const { password, newPassword, repeatNewPassword } = await changePasswordSchema.validateAsync(req.body)

    const changePasswordRequestDto = { adminId, password, newPassword, repeatNewPassword }

    const result = await this.authService.changePassword(changePasswordRequestDto)
    return res.status(200).json(result)
  }
}

module.exports = AuthController
