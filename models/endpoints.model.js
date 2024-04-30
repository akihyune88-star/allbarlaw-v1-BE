const Sequelize = require('sequelize')

class Endpoint extends Sequelize.Model {
  static initiate(sequelize) {
    Endpoint.init(
      {
        endpoint: {
          type: Sequelize.STRING(100),
          allowNull: false,
        },
        method: {
          type: Sequelize.STRING(10),
          allowNull: false,
        },
      },
      {
        sequelize,
        timestamps: true,
        underscored: false,
        modelName: 'Endpoint',
        tableName: 'Endpoint',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
      },
    )
  }

  static associate(db) {
    // db.Endpoint.hasMany(db.Subcategory, { foreignKey: 'categoryId' })
    // db.Endpoint.belongsTo(db.BlogCase, { foreignKey: 'blogCaseId', allowNull: true, onDelete: 'SET NULL' })
    db.Endpoint.hasMany(db.MenuEndpoint, { foreignKey: 'endpointId' })
  }
}

module.exports = Endpoint
