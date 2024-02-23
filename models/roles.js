const Sequelize = require('sequelize')

class Role extends Sequelize.Model {
  static initiate(sequelize) {
    Role.init(
      {
        type: {
          type: Sequelize.STRING(20),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Role',
        tableName: 'Role',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Role.hasMany(db.Admin, { foreignKey: 'roleId' })
  }
}

module.exports = Role
