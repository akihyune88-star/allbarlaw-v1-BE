const Sequelize = require('sequelize')

class BlogCaseTag extends Sequelize.Model {
  static initiate(sequelize) {
    BlogCaseTag.init(
      {},
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'BlogCaseTag',
        tableName: 'BlogCaseTag',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
        indexes: [{ fields: ['blogCaseId'] }, { fields: ['tagId'] }], // indexes: [{ fields: ['blogCaseId', 'tagId'] }],
      },
    )
  }

  static associate(db) {
    db.BlogCaseTag.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'CASCADE' })
    db.BlogCaseTag.belongsTo(db.Tag, { foreignKey: 'tagId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = BlogCaseTag
