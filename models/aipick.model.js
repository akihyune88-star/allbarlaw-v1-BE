const Sequelize = require('sequelize')

class AIPick extends Sequelize.Model {
  static initiate(sequelize) {
    AIPick.init(
      {
        ip: {
          type: Sequelize.STRING(15),
          allowNull: false,
          unique: true,
        },
        subcategoryId: {
          type: Sequelize.STRING(5),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'AIPick',
        tableName: 'AIPick',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {}
}

module.exports = AIPick
