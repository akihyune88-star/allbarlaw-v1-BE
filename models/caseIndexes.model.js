const Sequelize = require('sequelize')

class CaseIndex extends Sequelize.Model {
  static initiate(sequelize) {
    CaseIndex.init(
      {
        index: {
          type: Sequelize.INTEGER(),
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'CaseIndex',
        tableName: 'caseIndex',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.CaseIndex.belongsTo(db.Case, { foreignKey: 'caseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = CaseIndex
