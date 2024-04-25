class ADsRepository {
  constructor(ADModel) {
    this.adModel = ADModel
  }

  findADs = async () => {
    return this.adModel.findAll({ attributes: ['text'] })
  }

  createADs = async () => {
    // return this.adModel.create(createADDto)
    return this.adModel.bulkCreate([{ text: null }, { text: null }, { text: null }, { text: null }, { text: null }])
  }

  updateAD = async (id, text) => {
    return this.adModel.update({ text }, { where: { id } })
  }

  deleteAD = async adId => {
    return this.adModel.destroy({ where: { id: adId } })
  }
}

module.exports = ADsRepository
