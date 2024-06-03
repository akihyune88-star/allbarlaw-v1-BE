const Sequelize = require('sequelize')

class MainBlogCase extends Sequelize.Model {
  static initiate(sequelize) {
    MainBlogCase.init(
      {
        orderIndex: {
          type: Sequelize.INTEGER(),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'MainBlogCase',
        tableName: 'MainBlogCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.MainBlogCase.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: false, onDelete: 'CASCADE' })
  }
}

module.exports = MainBlogCase
