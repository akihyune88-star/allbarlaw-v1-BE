const Sequelize = require('sequelize')

class Class extends Sequelize.Model {
  static initiate(sequelize) {
    Class.init(
      {
        type: {
          type: Sequelize.STRING(20),
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Class',
        tableName: 'class',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Class.hasMany(db.Admin, { foreignKey: 'classId' })
  }
}

module.exports = Class
