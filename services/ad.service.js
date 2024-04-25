const ADsRepository = require('../repositories/ad.repository')

const { AD } = require('../models')

class ADServices {
  constructor() {
    this.adsRepository = new ADsRepository(AD)
  }

  getADs = async () => {
    const ads = await this.adsRepository.findADs()

    if (ads.length === 0) {
      const createdADs = await this.adsRepository.createADs()
      return createdADs
    }

    return ads
  }

  updateAD = async updateADDto => {
    const ads = await this.adsRepository.findADs()

    if (ads.length === 0) {
      const createdADs = await this.adsRepository.createADs()
      return createdADs
    }

    const updateADPromise = updateADDto.map(ad => this.adsRepository.updateAD(ad.id, ad.text))
    const updatedADs = await Promise.all(updateADPromise)
    return updatedADs
  }
}

module.exports = ADServices
