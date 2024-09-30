const Sequelize = require('sequelize')

class BlogCase extends Sequelize.Model {
  static initiate(sequelize) {
    BlogCase.init(
      {
        title: {
          type: Sequelize.STRING(255),
          allowNull: false,
        },
        originalContentLength: {
          type: Sequelize.INTEGER(),
          allowNull: false,
        },
        aiContent: {
          type: Sequelize.TEXT(),
          allowNull: true,
        },
        thumbnail: {
          type: Sequelize.TEXT(),
          allowNull: true,
        },
        completed: {
          type: Sequelize.BOOLEAN(),
          allowNull: false,
          defaultValue: false,
        },
        source: {
          type: Sequelize.STRING(),
          allowNull: false,
        },
        lawfirmName: {
          type: Sequelize.STRING(100),
          allowNull: true,
        },
        lawyerName: {
          type: Sequelize.STRING(100),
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
        modelName: 'BlogCase',
        tableName: 'BlogCase',
        paranoid: false,
        charset: 'utf8',
        collate: 'utf8_general_ci',
        indexes: [
          { fields: ['completed'] },
          { fields: ['publishedAt'] },
          { fields: ['orderIndex'] },
          { fields: ['source'] },
          { fields: ['isCertified'] },
          { fields: ['likesCount'] },
          {
            fields: [
              { name: 'viewCount', order: 'DESC' },
              { name: 'id', order: 'DESC' },
            ],
            name: 'idx_viewCount_id', // 명시적 인덱스 이름
          },
          { fields: ['title'], name: 'idx_title' }, // 제목 검색을 위한 인덱스
          { type: 'FULLTEXT', parser: 'ngram', fields: ['aiContent', 'title'] }, // aiContent 검색을 위한 인덱스
        ],
      },
    )
  }

  static associate(db) {
    db.BlogCase.belongsTo(db.Subcategory, { foreignKey: 'subcategoryId', allowNull: true, onDelete: 'SET NULL' })
    db.BlogCase.hasMany(db.BlogCaseTag, { foreignKey: 'blogCaseId', onDelete: 'CASCADE' })
    db.BlogCase.hasMany(db.BlogCaseLike, { foreignKey: 'blogCaseId', onDelete: 'CASCADE' })
    db.BlogCase.hasMany(db.BlogCaseView, { foreignKey: 'blogCaseId', onDelete: 'CASCADE' })
    db.BlogCase.hasMany(db.PickBlogCase, { foreignKey: 'blogCaseId', allowNull: false, onDelete: 'CASCADE' })
    db.BlogCase.hasMany(db.MainBlogCase, { foreignKey: 'blogCaseId', allowNull: false, onDelete: 'CASCADE' })
    db.BlogCase.hasMany(db.MainLegalCase, { foreignKey: 'blogCaseId', allowNull: false, onDelete: 'CASCADE' })
  }
}

module.exports = BlogCase
