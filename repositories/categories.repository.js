const { literal, Op } = require('sequelize')

class CategoriesRepository {
  constructor(
    CategoryModel,
    SubcategoryModel,
    BlogCaseModel,
    BlogCaseLikeModel,
    VideoCaseModel,
    VideoCaseLikeModel,
    BlogCaseTagModel,
    VideoCaseTagModel,
    TagModel,
  ) {
    this.categoryModel = CategoryModel
    this.subcategoryModel = SubcategoryModel
    this.blogCaseModel = BlogCaseModel
    this.blogCaseLikeModel = BlogCaseLikeModel
    this.videoCaseModel = VideoCaseModel
    this.videoCaseLikeModel = VideoCaseLikeModel
    this.blogCaseTagModel = BlogCaseTagModel
    this.videoCaseTagModel = VideoCaseTagModel
    this.tagModel = TagModel
  }

  getCategories = () => {
    return this.categoryModel.findAll({
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      include: [{ model: this.subcategoryModel, attributes: { exclude: ['createdAt', 'updatedAt'] } }],
    })
  }

  findCategoryById = id => {
    return this.categoryModel.findOne({ where: { id }, attributes: { exclude: ['createdAt', 'updatedAt'] } })
  }

  createCategory = createCategoryRequestDto => {
    return this.categoryModel.create(createCategoryRequestDto)
  }

  updateCategory = updateCategoryRequestDto => {
    return this.categoryModel.update(
      { ...updateCategoryRequestDto.body },
      { where: { id: updateCategoryRequestDto.id } },
    )
  }

  deleteCategory = deleteCategoryRequestDto => {
    return this.categoryModel.destroy({ where: { id: deleteCategoryRequestDto.id } })
  }

  findSubcategoryById = id => {
    return this.subcategoryModel.findOne({ where: { id }, attributes: { exclude: ['createdAt', 'updatedAt'] } })
  }

  createSubcategory = createSubcategoryRequestDto => {
    return this.subcategoryModel.create(createSubcategoryRequestDto)
  }

  updateSubcategory = updateSubcategoryRequestDto => {
    return this.subcategoryModel.update(
      { subcategoryName: updateSubcategoryRequestDto.subcategoryName },
      { where: { id: updateSubcategoryRequestDto.id, categoryId: updateSubcategoryRequestDto.categoryId } },
    )
  }

  deleteSubcategory = deleteSubcategoryRequestDto => {
    return this.subcategoryModel.destroy({
      where: { id: deleteSubcategoryRequestDto.subcategoryId, categoryId: deleteSubcategoryRequestDto.categoryId },
    })
  }

  //* User Page

  getBlogCasesCount = subcategoryId => {
    return this.blogCaseModel.count({ where: { subcategoryId } })
  }

  getVideoCasesCount = subcategoryId => {
    return this.videoCaseModel.count({ where: { subcategoryId } })
  }

  getSubcategoryBlogCaseTags = getBlogCaseTagsRequestDto => {
    return this.subcategoryModel.findOne({
      where: {
        id: getBlogCaseTagsRequestDto.subcategoryId,
      },
      attributes: [['id', 'subcategoryId'], 'subcategoryName', 'categoryId'],
      include: [
        {
          model: this.blogCaseModel,
          attributes: ['id'],
          include: [{ model: this.blogCaseTagModel, attributes: ['id'], include: [{ model: this.tagModel }] }],
        },
      ],
    })
  }

  // 데이터 플로우를 어떻게 구성할지, API를 동적으로 체이닝 하는 기술을 서칭
  getSubcategoryVideoCaseTags = getVideoCaseTagsRequestDto => {
    return this.subcategoryModel.findOne({
      where: {
        id: getVideoCaseTagsRequestDto.subcategoryId,
      },
      attributes: [['id', 'subcategoryId'], 'subcategoryName', 'categoryId'],
      include: [
        {
          model: this.videoCaseModel,
          attributes: ['id'],
          include: [{ model: this.videoCaseTagModel, attributes: ['id'], include: [{ model: this.tagModel }] }],
        },
      ],
    })
  }

  getPickBlogCases = ip => {
    return this.blogCaseModel.findAll({
      limit: 3,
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
          'originalContent',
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

  getPickVideoCases = ip => {
    return this.videoCaseModel.findAll({
      limit: 3,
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

  getBlogCasesByCursor = getBlogCasesRequestDto => {
    return this.blogCaseModel.findAll({
      where: getBlogCasesRequestDto.whereClause,
      limit: 5,
      include: [
        { model: this.blogCaseLikeModel, where: { ip: getBlogCasesRequestDto.ip }, required: false },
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
              `(SELECT COUNT(*) FROM BlogCaseLike WHERE BlogCaseLike.blogCaseId = BlogCase.id AND BlogCaseLike.ip = '${getBlogCasesRequestDto.ip}')`,
            ),
            'isLiked',
          ],
        ],
        exclude: [
          'createdAt',
          'updatedAt',
          'originalContent',
          'lawfirmName',
          'lawyerName',
          'lawyerEmail',
          'lawyerContact',
          'compleate',
          'source',
        ],
      },
      order: getBlogCasesRequestDto.order,
    })
  }

  getVideoCasesByCursor = async getVideoCasesRequestDto => {
    return this.videoCaseModel.findAll({
      where: getVideoCasesRequestDto.whereClause,
      limit: 9,
      include: [
        { model: this.videoCaseLikeModel, where: { ip: getVideoCasesRequestDto.ip }, required: false },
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
              `(SELECT COUNT(*) FROM VideoCaseLike WHERE VideoCaseLike.videoCaseId = VideoCase.id AND VideoCaseLike.ip = '${getVideoCasesRequestDto.ip}')`,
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
      order: getVideoCasesRequestDto.order,
    })
  }
}

module.exports = CategoriesRepository
