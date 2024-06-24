const UsersService = require('../services/admins.service')
const { updateAdminSchema, adminParamsSchema, changePasswordSchema } = require('../helper/joi.schema')
const { getDashboard } = require('../helper/analytics')

class AdminsController {
  constructor() {
    this.adminsService = new UsersService()
    this.getDashboard = getDashboard
  }

  updateAdmin = async (req, res) => {
    const updateAdminRequestDto = await updateAdminSchema.validateAsync(req.body)

    const { adminId } = await adminParamsSchema.validateAsync(req.params)

    updateAdminRequestDto.id = adminId

    const result = await this.adminsService.updateAdmin(updateAdminRequestDto)

    return res.status(200).json(result)
  }

  getAdmins = async (req, res) => {
    const result = await this.adminsService.getAdmins()
    return res.status(200).json(result)
  }

  deleteAdmin = async (req, res) => {
    const { adminId } = await adminParamsSchema.validateAsync(req.params)

    const result = await this.adminsService.deleteAdmins(adminId)
    return res.status(200).json(result)
  }

  changePassword = async (req, res) => {
    const { adminId } = await adminParamsSchema.validateAsync(req.params)
    const { password, newPassword, repeatNewPassword } = await changePasswordSchema.validateAsync(req.body)

    const changePasswordRequestDto = { adminId, password, newPassword, repeatNewPassword }

    const result = await this.adminsService.changePassword(changePasswordRequestDto)
    return res.sendStatus(200)
  }

  resetPassword = async (req, res) => {
    const { email } = req.body

    await this.adminsService.resetPassword(email)
    return res.sendStatus(200)
  }

  analytics = async (req, res) => {
    const { startDate, endDate } = req.query
    const result = await this.getDashboard(startDate, endDate)
    return res.status(200).json(result)
  }
}

module.exports = AdminsController
