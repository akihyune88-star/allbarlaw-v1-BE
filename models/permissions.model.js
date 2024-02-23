const Sequelize = require('sequelize')

class Permission extends Sequelize.Model {
  static initiate(sequelize) {
    Permission.init(
      {
        path: {
          type: Sequelize.STRING(),
          allowNull: false,
        },
        method: {
          type: Sequelize.STRING(),
          allowNull: false,
        },
        identifier: {
          type: Sequelize.STRING(),
          allowNull: false,
        },
        discription: {
          type: Sequelize.STRING(),
          allowNull: true,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Permission',
        tableName: 'Permission',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Permission.hasMany(db.PermissionGroup, { foreignKey: 'permissionId' })
  }
}

module.exports = Permission
