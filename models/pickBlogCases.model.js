const Sequelize = require('sequelize')

class PickBlogCase extends Sequelize.Model {
  static initiate(sequelize) {
    PickBlogCase.init(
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
        modelName: 'PickBlogCase',
        tableName: 'PickBlogCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.PickBlogCase.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: false, onDelete: 'CASCADE' })
  }
}

module.exports = PickBlogCase
