const Sequelize = require('sequelize')

class MainVideoCase extends Sequelize.Model {
  static initiate(sequelize) {
    MainVideoCase.init(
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
        modelName: 'MainVideoCase',
        tableName: 'MainVideoCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.MainVideoCase.belongsTo(db.VideoCase, { foreignKey: 'videoCaseId', allowNull: false, onDelete: 'CASCADE' })
  }
}

module.exports = MainVideoCase
