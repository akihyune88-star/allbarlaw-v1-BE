const Sequelize = require('sequelize')

class UserLog extends Sequelize.Model {
  static initiate(sequelize) {
    UserLog.init(
      {
        action: {
          type: Sequelize.STRING(10),
          allowNull: true,
        },
        type: {
          type: Sequelize.STRING(30),
          allowNull: true,
        },
        target: {
          type: Sequelize.STRING(20),
          allowNull: true,
        },
        ip: {
          type: Sequelize.STRING(15),
          allowNull: true,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'UserLog',
        tableName: 'UserLog',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {}
}

module.exports = UserLog
