const Sequelize = require('sequelize')

class BlogCase extends Sequelize.Model {
  static initiate(sequelize) {
    BlogCase.init(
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
        modelName: 'BlogCase',
        tableName: 'blogCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.BlogCase.hasOne(db.Category, { foreignKey: 'blogCaseId' })
    db.BlogCase.hasMany(db.Tag, { foreignKey: 'blogCaseId' })
    db.BlogCase.hasMany(db.BlogCaseLike, { foreignKey: 'blogCaseId' })
    db.BlogCase.hasMany(db.BlogCaseView, { foreignKey: 'blogCaseId' })
    db.BlogCase.hasOne(db.BlogCaseIndex, { foreignKey: 'blogCaseId' })
  }
}

module.exports = BlogCase
