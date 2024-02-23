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
    db.Tag.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'SET NULL' })
  }
}

module.exports = Tag
