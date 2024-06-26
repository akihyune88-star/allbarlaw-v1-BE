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
        indexes: [{ fields: ['ip'] }],
      },
    )
  }

  static associate(db) {
    db.BlogCaseLike.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'CASCADE' })
  }
}

module.exports = BlogCaseLike
