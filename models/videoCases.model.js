const Sequelize = require('sequelize')

class VideoCase extends Sequelize.Model {
  static initiate(sequelize) {
    VideoCase.init(
      {
        title: {
          type: Sequelize.STRING(50),
          allowNull: false,
        },
        source: {
          type: Sequelize.TEXT(),
          allowNull: false,
        },
        channelName: {
          type: Sequelize.TEXT(),
          allowNull: false,
        },
        subscriberCount: {
          type: Sequelize.INTEGER(),
          allowNull: false,
        },
        handleName: {
          type: Sequelize.STRING(),
          allowNull: false,
        },
        channelDescription: {
          type: Sequelize.STRING(30),
          allowNull: true,
        },
        isCertified: {
          type: Sequelize.BOOLEAN(),
          allowNull: false,
        },
        publishedAt: {
          type: Sequelize.DATE(),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'VideoCase',
        tableName: 'VideoCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.VideoCase.belongsTo(db.Subcategory, { foreignKey: 'subcategoryId', allowNull: true, onDelete: 'SET NULL' })
    db.VideoCase.hasMany(db.Tag, { foreignKey: 'blogCaseId' })
    db.VideoCase.hasMany(db.BlogCaseLike, { foreignKey: 'blogCaseId' })
    db.VideoCase.hasMany(db.BlogCaseView, { foreignKey: 'blogCaseId' })
    db.VideoCase.hasOne(db.BlogCaseIndex, { foreignKey: 'blogCaseId' })
    db.VideoCase.hasMany(db.RecommendedVideoCase, { as: 'Recommentdations', foreignKey: 'videoCaseId' })
  }
}

module.exports = VideoCase
