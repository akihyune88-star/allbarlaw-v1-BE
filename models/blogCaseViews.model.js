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
        // hooks: {
        //   // eslint-disable-next-line no-unused-vars
        //   afterCreate: async (blogCaseView, options) => {
        //     const blogCase = await sequelize.models.BlogCase.findByPk(blogCaseView.blogCaseId)
        //     await blogCase.increment('viewCount', { by: 1 })
        //   },
        // },
      },
    )
  }

  static associate(db) {
    db.BlogCaseView.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'CASCADE' })
  }
}

module.exports = BlogCaseView
