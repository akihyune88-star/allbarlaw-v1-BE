const ADsService = require('../services/ad.service')

class ADsController {
  constructor() {
    this.adsService = new ADsService()
  }

  getADs = async (req, res) => {
    const result = await this.adsService.getADs()
    return res.status(200).json(result)
  }

  createAD = async (req, res) => {
    const createADDto = req.body
    const result = await this.adsService.createAD(createADDto)
    return res.status(201).json(result)
  }

  updateAD = async (req, res) => {
    const updateADDto = req.body
    updateADDto.adId = req.params.adId
    const result = await this.adsService.updateAD(updateADDto)
    return res.status(200).json(result)
  }

  deleteAD = async (req, res) => {
    const { adId } = req.params
    const result = await this.adsService.deleteAD(adId)
    return res.status(204).json(result)
  }
}

module.exports = ADsController
