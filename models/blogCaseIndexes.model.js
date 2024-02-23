const Sequelize = require('sequelize')

class BlogCaseIndex extends Sequelize.Model {
  static initiate(sequelize) {
    BlogCaseIndex.init(
      {
        index: {
          type: Sequelize.INTEGER(),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'BlogCaseIndex',
        tableName: 'BlogCaseIndex',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.BlogCaseIndex.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = BlogCaseIndex
