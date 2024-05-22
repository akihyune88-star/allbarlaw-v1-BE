const { Op } = require('sequelize')

class ADsRepository {
  constructor(ADModel) {
    this.adModel = ADModel
  }

  findADs = async () => {
    return this.adModel.findAll({ attributes: ['id', 'text'] })
  }

  createADs = async () => {
    return this.adModel.bulkCreate([{ text: '' }, { text: '' }, { text: '' }, { text: '' }, { text: '' }])
  }

  updateAD = async (id, text) => {
    return this.adModel.update({ text }, { where: { id } })
  }

  deleteAD = async adId => {
    return this.adModel.destroy({ where: { id: adId } })
  }
}

module.exports = ADsRepository
