const Sequelize = require('sequelize')

class VideoCaseLike extends Sequelize.Model {
  static initiate(sequelize) {
    VideoCaseLike.init(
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
        modelName: 'VideoCaseLike',
        tableName: 'VideoCaseLike',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
        hooks: {
          // eslint-disable-next-line no-unused-vars
          afterCreate: async (videoCaseLike, options) => {
            const videoCase = await sequelize.models.VideoCase.findByPk(videoCaseLike.videoCaseId, {
              attributes: ['id', 'likesCount'],
            })
            await videoCase.increment('likesCount', { by: 1 })
          },
          afterDestroy: async (videoCaseLike, options) => {
            const videoCase = await sequelize.models.VideoCase.findByPk(videoCaseLike.videoCaseId, {
              attributes: ['id', 'likesCount'],
            })
            await videoCase.decrement('likesCount', { by: 1 })
          },
        },
      },
    )
  }

  static associate(db) {
    db.VideoCaseLike.belongsTo(db.VideoCase, { foreignKey: 'videoCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = VideoCaseLike
