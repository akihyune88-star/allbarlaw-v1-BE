const Sequelize = require('sequelize')

class Tag extends Sequelize.Model {
  static initiate(sequelize) {
    Tag.init(
      {
        name: {
          type: Sequelize.STRING(255),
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
        indexes: [{ fields: ['name'] }],
      },
    )
  }

  static associate(db) {
    db.Tag.hasMany(db.BlogCaseTag, { foreignKey: 'tagId' })
    db.Tag.hasMany(db.VideoCaseTag, { foreignKey: 'tagId' })
  }
}

module.exports = Tag
