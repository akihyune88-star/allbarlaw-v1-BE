const Sequelize = require('sequelize')

class BlogCaseView extends Sequelize.Model {
  static initiate(sequelize) {
    BlogCaseView.init(
      {
        ip: {
          type: Sequelize.STRING(15),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'BlogCaseView',
        tableName: 'BlogcaseView',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.BlogCaseView.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = BlogCaseView
