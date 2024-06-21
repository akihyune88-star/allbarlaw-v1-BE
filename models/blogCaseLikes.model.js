const Sequelize = require('sequelize')

class BlogCaseLike extends Sequelize.Model {
  static initiate(sequelize) {
    BlogCaseLike.init(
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
        modelName: 'BlogCaseLike',
        tableName: 'BlogCaseLike',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
        // hooks: {
        //   // eslint-disable-next-line no-unused-vars
        //   afterCreate: async (blogCaseLike, options) => {
        //     const blogCase = await sequelize.models.BlogCase.findByPk(blogCaseLike.blogCaseId, {
        //       attributes: ['id', 'likesCount'],
        //     })
        //     await blogCase.increment('likesCount', { by: 1 })
        //   },
        //   afterDestroy: async (blogCaseLike, options) => {
        //     const blogCase = await sequelize.models.BlogCase.findByPk(blogCaseLike.blogCaseId, {
        //       attributes: ['id', 'likesCount'],
        //     })
        //     await blogCase.decrement('likesCount', { by: 1 })
        //   },
        // },
      },
    )
  }

  static associate(db) {
    db.BlogCaseLike.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'CASCADE' })
  }
}

module.exports = BlogCaseLike
