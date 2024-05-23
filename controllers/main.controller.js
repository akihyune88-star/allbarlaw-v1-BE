const requestIp = require('request-ip')

const MainService = require('../services/main.service')

class MainController {
  constructor() {
    this.mainService = new MainService()
  }

  getInitializeData = async (req, res) => {
    const ip = requestIp.getClientIp(req)
    const result = await this.mainService.getInitializeData(ip)
    return res.status(200).json(result)
  }
}

module.exports = MainController
