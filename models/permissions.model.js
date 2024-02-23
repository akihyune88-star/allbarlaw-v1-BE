const Sequelize = require('sequelize')

class Permission extends Sequelize.Model {
  static initiate(sequelize) {
    Permission.init(
      {
        path: {
          type: Sequelize.STRING(),
        },
        method: {
          type: Sequelize.STRING(),
        },
        identifier: {
          type: Sequelize.STRING(),
        },
        discription: {
          type: Sequelize.STRING(),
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
    db.Permission.belongsTo(db.Admin, { foreignKey: 'adminId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = Permission
