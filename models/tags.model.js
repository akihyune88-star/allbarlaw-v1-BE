const Sequelize = require('sequelize')

class Tag extends Sequelize.Model {
  static initiate(sequelize) {
    Tag.init(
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
        modelName: 'Tag',
        tableName: 'Tag',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    db.Tag.hasMany(db.BlogCaseTag, { foreignKey: 'tagId' })
    db.Tag.hasMany(db.VideoCaseTag, { foreignKey: 'tagId' })
  }
}

module.exports = Tag
