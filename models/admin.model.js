const Sequelize = require('sequelize')

class Admin extends Sequelize.Model {
  static initiate(sequelize) {
    Admin.init(
      {
        name: {
          type: Sequelize.STRING(20),
        },
        email: {
          type: Sequelize.STRING(50),
        },
        accountId: {
          type: Sequelize.STRING(20),
        },
        accountPassword: {
          type: Sequelize.STRING(20),
        },
        enabled: {
          type: Sequelize.BOOLEAN(),
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Admin',
        tableName: 'admin',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Admin.hasMany(db.Permission, { foreignKey: 'adminId' })
    db.Admin.belongsTo(db.Class, { foreignKey: 'classId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = Admin
