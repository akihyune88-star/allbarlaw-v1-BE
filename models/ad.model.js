const Sequelize = require('sequelize')

class AD extends Sequelize.Model {
  static initiate(sequelize) {
    AD.init(
      {
        text: {
          type: Sequelize.TEXT(),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'AD',
        tableName: 'AD',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {}
}

module.exports = AD
