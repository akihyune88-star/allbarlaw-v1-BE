const Sequelize = require('sequelize')

class Menu extends Sequelize.Model {
  static initiate(sequelize) {
    Menu.init(
      {
        name: {
          type: Sequelize.STRING(20),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Menu',
        tableName: 'Menu',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    // db.Menu.hasMany(db.Subcategory, { foreignKey: 'categoryId' })
    // db.Menu.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'SET NULL' })
    db.Menu.hasMany(db.MenuEndpoint, { foreignKey: 'menuId' })
  }
}

module.exports = Menu
