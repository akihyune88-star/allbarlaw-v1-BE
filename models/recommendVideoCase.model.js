const Sequelize = require('sequelize')

class RecommendedVideoCase extends Sequelize.Model {
  static initiate(sequelize) {
    RecommendedVideoCase.init(
      {},
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'RecommendedVideoCase',
        tableName: 'RecommendedVideoCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.RecommendedVideoCase.belongsTo(db.VideoCase, {
      as: 'OriginalVideoCase',
      foreignKey: 'videoCaseId',
      allowNull: true,
      onDelete: 'SET NULL',
    })
    db.RecommendedVideoCase.belongsTo(db.VideoCase, {
      as: 'RecommendedVideoCase',
      foreignKey: 'recommendedVideoCaseId',
      allowNull: true,
      onDelete: 'SET NULL',
    })
  }
}

module.exports = RecommendedVideoCase
