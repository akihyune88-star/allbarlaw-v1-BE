const Sequelize = require('sequelize')

class VideoCaseIndex extends Sequelize.Model {
  static initiate(sequelize) {
    VideoCaseIndex.init(
      {
        index: {
          type: Sequelize.INTEGER(),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'VideoCaseIndex',
        tableName: 'VideoCaseIndex',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.VideoCaseIndex.belongsTo(db.VideoCase, { foreignKey: 'videoCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = VideoCaseIndex
