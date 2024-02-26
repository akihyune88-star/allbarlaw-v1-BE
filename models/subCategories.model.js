const Sequelize = require('sequelize')

class SubCategory extends Sequelize.Model {
  static initiate(sequelize) {
    SubCategory.init(
      {
        subCategoryName: {
          type: Sequelize.STRING(20),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'SubCategory',
        tableName: 'SubCategory',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.SubCategory.belongsTo(db.Category, { foreignKey: 'categoryId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = SubCategory
