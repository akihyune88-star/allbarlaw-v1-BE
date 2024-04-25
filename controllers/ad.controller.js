const ADsService = require('../services/ad.service')

class ADsController {
  constructor() {
    this.adsService = new ADsService()
  }

  getADs = async (req, res) => {
    const result = await this.adsService.getADs()
    return res.status(200).json(result)
  }

  updateAD = async (req, res) => {
    const updateADDto = req.body
    const result = await this.adsService.updateAD(updateADDto)
    return res.status(200).json(result)
  }
}

module.exports = ADsController
