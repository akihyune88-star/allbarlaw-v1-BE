const Sequelize = require('sequelize')

class Subcategory extends Sequelize.Model {
  static initiate(sequelize) {
    Subcategory.init(
      {
        subcategoryName: {
          type: Sequelize.STRING(20),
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
        modelName: 'Subcategory',
        tableName: 'Subcategory',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Subcategory.belongsTo(db.Category, { foreignKey: 'categoryId', allowNull: true, onDelete: 'SET NULL' })
    db.Subcategory.hasMany(db.BlogCase, { foreignKey: 'subcategoryId' })
    db.Subcategory.hasMany(db.VideoCase, { foreignKey: 'subcategoryId' })
    // db.VideoCase.hasMany(db.BlogCaseView, { foreignKey: 'blogCaseId' })
  }
}

module.exports = Subcategory
