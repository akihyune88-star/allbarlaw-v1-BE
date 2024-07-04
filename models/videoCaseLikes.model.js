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
        indexes: [{ fields: ['ip'] }],
      },
    )
  }

  static associate(db) {
    db.VideoCaseLike.belongsTo(db.VideoCase, { foreignKey: 'videoCaseId', allowNull: true, onDelete: 'CASCADE' })
  }
}

module.exports = VideoCaseLike
