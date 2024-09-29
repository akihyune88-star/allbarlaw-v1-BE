const Sequelize = require('sequelize')

class ViewLog extends Sequelize.Model {
  static initiate(sequelize) {
    ViewLog.init(
      {
        ip: {
          type: Sequelize.STRING(15),
          allowNull: false,
        },
        type: {
          type: Sequelize.STRING(10),
          allowNull: false,
        },
        caseId: {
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
        modelName: 'ViewLog',
        tableName: 'ViewLog',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {}
}

module.exports = ViewLog
