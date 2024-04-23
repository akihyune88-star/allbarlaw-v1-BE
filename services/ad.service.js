const ADsRepository = require('../repositories/ad.repository')

const { AD } = require('../models')

class ADServices {
  constructor() {
    this.adsRepository = new ADsRepository(AD)
  }

  getADs = async () => {
    const ads = await this.adsRepository.findADs()
    return ads
  }

  createAD = async createADDto => {
    const ad = await this.adsRepository.createAD(createADDto)
    return ad
  }

  updateAD = async updateADDto => {
    const ad = await this.adsRepository.updateAD(updateADDto)
    return ad
  }

  deleteAD = async adId => {
    const ad = await this.adsRepository.deleteAD(adId)
    return ad
  }
}

module.exports = ADServices
