const Sequelize = require('sequelize')

class CaseLike extends Sequelize.Model {
  static initiate(sequelize) {
    CaseLike.init(
      {
        ip: {
          type: Sequelize.STRING(15),
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'CaseLike',
        tableName: 'caseLike',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.CaseLike.belongsTo(db.Case, { foreignKey: 'caseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = CaseLike
