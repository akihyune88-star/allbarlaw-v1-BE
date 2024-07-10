const Sequelize = require('sequelize')

class VideoCase extends Sequelize.Model {
  static initiate(sequelize) {
    VideoCase.init(
      {
        title: {
          type: Sequelize.STRING(255),
          allowNull: false,
        },
        source: {
          type: Sequelize.TEXT(),
          allowNull: false,
        },
        thumbnail: {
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
        channelThumbnail: {
          type: Sequelize.TEXT(),
          allowNull: false,
        },
        channelDescription: {
          type: Sequelize.TEXT(),
          allowNull: true,
        },
        lawfirmName: {
          type: Sequelize.STRING(30),
          allowNull: true,
        },
        lawyerName: {
          type: Sequelize.STRING(10),
          allowNull: true,
        },
        lawyerEmail: {
          type: Sequelize.STRING(),
          allowNull: true,
        },
        lawyerContact: {
          type: Sequelize.STRING(),
          allowNull: true,
        },
        isCertified: {
          type: Sequelize.BOOLEAN(),
          allowNull: false,
        },
        likesCount: {
          type: Sequelize.INTEGER(),
          allowNull: false,
          defaultValue: 0,
        },
        viewCount: {
          type: Sequelize.INTEGER(),
          allowNull: false,
          defaultValue: 0,
        },
        orderIndex: {
          type: Sequelize.STRING(),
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
        charset: 'utf8mb4',
        collate: 'utf8mb4_unicode_ci',
        indexes: [{ type: 'FULLTEXT', parser: 'ngram', fields: ['title'] }],
      },
    )
  }

  static associate(db) {
    db.VideoCase.belongsTo(db.Subcategory, { foreignKey: 'subcategoryId', allowNull: true, onDelete: 'SET NULL' })
    db.VideoCase.hasMany(db.VideoCaseTag, { foreignKey: 'videoCaseId', onDelete: 'CASCADE' })
    db.VideoCase.hasMany(db.VideoCaseLike, { foreignKey: 'videoCaseId', onDelete: 'CASCADE' })
    db.VideoCase.hasMany(db.VideoCaseView, { foreignKey: 'videoCaseId', onDelete: 'CASCADE' })
    db.VideoCase.hasMany(db.PickVideoCase, { foreignKey: 'videoCaseId', onDelete: 'CASCADE' })
    db.VideoCase.hasMany(db.MainVideoCase, { foreignKey: 'videoCaseId', onDelete: 'CASCADE' })
    db.VideoCase.hasMany(db.RecommendedVideoCase, {
      as: 'Recommendations',
      foreignKey: 'videoCaseId',
      onDelete: 'CASCADE',
    })
  }
}

module.exports = VideoCase
