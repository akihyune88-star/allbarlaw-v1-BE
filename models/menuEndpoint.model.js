const Sequelize = require('sequelize')

class MenuEndpoint extends Sequelize.Model {
  static initiate(sequelize) {
    MenuEndpoint.init(
      {},
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'MenuEndpoint',
        tableName: 'MenuEndpoint',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    // db.MenuEndpoint.hasMany(db.Subcategory, { foreignKey: 'categoryId' })
    // db.MenuEndpoint.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'SET NULL' })
    db.MenuEndpoint.hasMany(db.PermissionGroup, { foreignKey: 'permissionId' })
    db.MenuEndpoint.belongsTo(db.Menu, { foreignKey: 'menuId' })
    db.MenuEndpoint.belongsTo(db.Endpoint, { foreignKey: 'endpointId' })
  }
}

module.exports = MenuEndpoint
