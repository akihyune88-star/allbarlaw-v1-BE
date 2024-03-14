const Sequelize = require('sequelize')

class BlogCaseTag extends Sequelize.Model {
  static initiate(sequelize) {
    BlogCaseTag.init(
      {
        tagName: {
          type: Sequelize.STRING(20),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'BlogCaseTag',
        tableName: 'BlogCaseTag',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.BlogCaseTag.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = BlogCaseTag
