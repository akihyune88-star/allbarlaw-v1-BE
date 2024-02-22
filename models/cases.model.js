const Sequelize = require('sequelize')

class Case extends Sequelize.Model {
  static initiate(sequelize) {
    Case.init(
      {
        title: {
          type: Sequelize.TEXT(),
        },
        body: {
          type: Sequelize.TEXT(),
        },
        thumbnail: {
          type: Sequelize.TEXT(),
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Case',
        tableName: 'case',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Case.hasOne(db.Category, { foreignKey: 'caseId' })
    db.Case.hasMany(db.Tag, { foreignKey: 'caseId' })
    db.Case.hasMany(db.CaseLike, { foreignKey: 'caseId' })
    db.Case.hasMany(db.CaseView, { foreignKey: 'caseId' })
    db.Case.hasOne(db.CaseIndex, { foreignKey: 'caseId' })
  }
}

module.exports = Case
