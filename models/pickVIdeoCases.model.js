const Sequelize = require('sequelize')

class PickVideoCase extends Sequelize.Model {
  static initiate(sequelize) {
    PickVideoCase.init(
      {
        orderIndex: {
          type: Sequelize.INTEGER(),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'PickVideoCase',
        tableName: 'PickVideoCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.PickVideoCase.belongsTo(db.VideoCase, { foreignKey: 'videoCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = PickVideoCase
