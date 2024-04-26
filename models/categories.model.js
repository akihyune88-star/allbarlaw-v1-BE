const Sequelize = require('sequelize')

class Category extends Sequelize.Model {
  static initiate(sequelize) {
    Category.init(
      {
        categoryName: {
          type: Sequelize.STRING(20),
          allowNull: false,
        },
        imageUrl: {
          type: Sequelize.TEXT(),
          allowNull: false,
        },
        clickedImageUrl: {
          type: Sequelize.TEXT(),
          allowNull: false,
        },
        isUncategorized: {
          type: Sequelize.BOOLEAN(),
          allowNull: false,
          defaultValue: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Category',
        tableName: 'Category',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Category.hasMany(db.Subcategory, { foreignKey: 'categoryId' })
    // db.Category.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = Category
