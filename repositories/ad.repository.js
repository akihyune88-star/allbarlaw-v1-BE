class ADsRepository {
  constructor(ADModel) {
    this.adModel = ADModel
  }

  findADs = async () => {
    return this.adModel.findAll({ attributes: ['text'] })
  }

  createAD = async createADDto => {
    return this.adModel.create(createADDto)
  }

  updateAD = async updateADDto => {
    return this.adModel.update(updateADDto, { where: { id: updateADDto.adId } })
  }

  deleteAD = async adId => {
    return this.adModel.destroy({ where: { id: adId } })
  }
}

module.exports = ADsRepository
