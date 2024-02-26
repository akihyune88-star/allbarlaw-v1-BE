const Sequelize = require('sequelize')

class Admin extends Sequelize.Model {
  static initiate(sequelize) {
    Admin.init(
      {
        name: {
          type: Sequelize.STRING(20),
          allowNull: false,
        },
        email: {
          type: Sequelize.STRING(50),
          allowNull: false,
        },
        account: {
          type: Sequelize.STRING(20),
          allowNull: false,
        },
        password: {
          type: Sequelize.STRING(100),
          allowNull: false,
        },
        enabled: {
          type: Sequelize.BOOLEAN(),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Admin',
        tableName: 'Admin',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Admin.belongsTo(db.Role, { foreignKey: 'roleId', allowNull: true, onDelete: 'SET NULL' })
    db.Admin.hasMany(db.PermissionGroup, { foreignKey: 'adminId' })

    // db.Admin.belongsTo(db.PermissionGroup, { foreignKey: 'permissionGroupId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = Admin
