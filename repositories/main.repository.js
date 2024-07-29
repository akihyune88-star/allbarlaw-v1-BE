const { literal, Op } = require('sequelize')

class MainRepository {
  constructor(CategoryModel, SubcategoryModel, BlogCaseModel, BlogCaseLikeModel, VideoCaseModel, VideoCaseLikeModel) {
    this.categoryModel = CategoryModel
    this.subcategoryModel = SubcategoryModel
    this.blogCaseModel = BlogCaseModel
    this.blogCaseLikeModel = BlogCaseLikeModel
    this.videoCaseModel = VideoCaseModel
    this.videoCaseLikeModel = VideoCaseLikeModel
  }

  getLegalCases = (ip, transaction = null) => {
    return this.blogCaseModel.findAll({
      limit: 5,
      where: { completed: true, subcategoryId: { [Op.ne]: 1 } },
      order: literal('rand()'),
      include: [
        { model: this.blogCaseLikeModel, where: { ip }, required: false },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],

      attributes: {
        include: [
          [
            literal(
              `(SELECT COUNT(*) FROM BlogCaseLike WHERE BlogCaseLike.blogCaseId = BlogCase.id AND BlogCaseLike.ip = '${ip}')`,
            ),
            'isLiked',
          ],
        ],
        exclude: [
          'createdAt',
          'updatedAt',
          'lawfirmName',
          'lawyerName',
          'lawyerEmail',
          'lawyerContact',
          'compleate',
          'source',
        ],
      },
    })
  }

  getBlogCases = (ip, transaction = null) => {
    return this.blogCaseModel.findAll({
      limit: 7,
      where: { completed: true, subcategoryId: { [Op.ne]: 1 } },
      order: literal('rand()'),
      include: [
        { model: this.blogCaseLikeModel, where: { ip }, required: false },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        include: [
          [
            literal(
              `(SELECT COUNT(*) FROM BlogCaseLike WHERE BlogCaseLike.blogCaseId = BlogCase.id AND BlogCaseLike.ip = '${ip}')`,
            ),
            'isLiked',
          ],
        ],
        exclude: [
          'createdAt',
          'updatedAt',
          'lawfirmName',
          'lawyerName',
          'lawyerEmail',
          'lawyerContact',
          'compleate',
          'source',
        ],
      },
      transaction,
    })
  }

  getVideoCases = ip => {
    return this.videoCaseModel.findAll({
      limit: 5,
      where: { subcategoryId: { [Op.ne]: 1 } },
      order: literal('rand()'),
      include: [
        { model: this.videoCaseLikeModel, where: { ip }, required: false },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        include: [
          [
            literal(
              `(SELECT COUNT(*) FROM VideoCaseLike WHERE VideoCaseLike.videoCaseId = VideoCase.id AND VideoCaseLike.ip = '${ip}')`,
            ),
            'isLiked',
          ],
        ],
        exclude: [
          'createdAt',
          'updatedAt',
          'source',
          'channelDescription',
          'handleName',
          'subscriberCount',
          'channelName',
        ],
      },
    })
  }
}

module.exports = MainRepository
