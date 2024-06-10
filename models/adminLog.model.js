const Sequelize = require('sequelize')

class AdminLog extends Sequelize.Model {
  static initiate(sequelize) {
    AdminLog.init(
      {
        adminId: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        ip: {
          type: Sequelize.STRING(15),
          allowNull: false,
        },
        method: {
          type: Sequelize.STRING(10),
          allowNull: false,
        },
        screen: {
          type: Sequelize.STRING(100),
          allowNull: false,
        },
        parameter: {
          type: Sequelize.STRING(100),
          allowNull: true,
        },
        query: {
          type: Sequelize.STRING(100),
          allowNull: true,
        },
        responseTime: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        statusCode: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        timestamps: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.NOW,
        },
      },
      {
        sequelize,
        timestamps: false,
        createdAt: false,
        updatedAt: false,
        underscored: false,
        modelName: 'AdminLog',
        tableName: 'AdminLog',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {}
}

module.exports = AdminLog
