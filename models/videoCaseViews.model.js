const Sequelize = require('sequelize')

class VideoCaseView extends Sequelize.Model {
  static initiate(sequelize) {
    VideoCaseView.init(
      {
        ip: {
          type: Sequelize.STRING(15),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'VideoCaseView',
        tableName: 'VideoCaseView',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.VideoCaseView.belongsTo(db.VideoCase, { foreignKey: 'videoCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = VideoCaseView
