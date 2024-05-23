class LogsRepository {
  constructor(LogModel) {
    this.logModel = LogModel
  }

  createUserLog = async (action, type, target, ip) => {
    return this.logModel.create({ action, type, target, ip })
  }
}

module.exports = LogsRepository
