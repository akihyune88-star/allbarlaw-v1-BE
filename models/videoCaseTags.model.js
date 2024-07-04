const Sequelize = require('sequelize')

class VideoCaseTag extends Sequelize.Model {
  static initiate(sequelize) {
    VideoCaseTag.init(
      {},
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'VideoCaseTag',
        tableName: 'VideoCaseTag',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
        indexes: [{ fields: ['videoCaseId'] }, { fields: ['tagId'] }],
      },
    )
  }

  static associate(db) {
    db.VideoCaseTag.belongsTo(db.VideoCase, { foreignKey: 'videoCaseId', allowNull: true, onDelete: 'SET NULL' })
    db.VideoCaseTag.belongsTo(db.Tag, { foreignKey: 'tagId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = VideoCaseTag
