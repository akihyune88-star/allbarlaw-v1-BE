const Sequelize = require('sequelize')

class MainLegalCase extends Sequelize.Model {
  static initiate(sequelize) {
    MainLegalCase.init(
      {
        orderIndex: {
          type: Sequelize.INTEGER(),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'MainLegalCase',
        tableName: 'MainLegalCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.MainLegalCase.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: false, onDelete: 'CASCADE' })
  }
}

module.exports = MainLegalCase
