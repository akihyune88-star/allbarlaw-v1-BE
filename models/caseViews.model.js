const Sequelize = require('sequelize')

class CaseView extends Sequelize.Model {
  static initiate(sequelize) {
    CaseView.init(
      {
        ip: {
          type: Sequelize.STRING(15),
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'CaseView',
        tableName: 'caseView',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.CaseView.belongsTo(db.Case, { foreignKey: 'caseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = CaseView
