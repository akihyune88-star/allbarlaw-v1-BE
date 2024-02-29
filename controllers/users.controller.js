const UsersService = require('../services/users.service')
const { updateAdminSchema } = require('../helper/joi.schema')

class UsersController {
  constructor() {
    this.usersService = new UsersService()
  }

  updateAdmin = async (req, res) => {
    const updateAdminRequestDto = await updateAdminSchema.validateAsync(req.body)

    const { adminId } = req.params

    updateAdminRequestDto.id = adminId

    const result = await this.usersService.updateAdmin(updateAdminRequestDto)

    return res.status(200).json(result)
  }

  getAdmin = async (req, res) => {
    const result = await this.usersService.getAdmin()
    return res.status(200).json(result)
  }
}

module.exports = UsersController
