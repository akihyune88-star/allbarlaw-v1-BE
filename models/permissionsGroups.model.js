const Sequelize = require('sequelize')

class PermissionGroup extends Sequelize.Model {
  static initiate(sequelize) {
    PermissionGroup.init(
      {},
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'PermissionGroup',
        tableName: 'PermissionGroup',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.PermissionGroup.belongsTo(db.Admin, { foreignKey: 'adminId', allowNull: true, onDelete: 'SET NULL' })
    db.PermissionGroup.belongsTo(db.MenuEndpoint, { foreignKey: 'permissionId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = PermissionGroup
