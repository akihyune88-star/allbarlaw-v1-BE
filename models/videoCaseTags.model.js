const Sequelize = require('sequelize')

class VideoCaseTag extends Sequelize.Model {
  static initiate(sequelize) {
    VideoCaseTag.init(
      {
        tagName: {
          type: Sequelize.STRING(20),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'VideoCaseTag',
        tableName: 'VideoCaseTag',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.VideoCaseTag.belongsTo(db.VideoCase, { foreignKey: 'videoCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = VideoCaseTag
