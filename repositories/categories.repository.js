const { defaults } = require('joi')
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
    PickBlogCaseModel,
    PickVideoCaseModel,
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
    this.pickBlogCaseModel = PickBlogCaseModel
    this.pickVideoCaseModel = PickVideoCaseModel
  }

  getCategories = (transaction = null) => {
    return this.categoryModel.findAll({
      where: { isUncategorized: false },
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      include: [{ model: this.subcategoryModel, attributes: { exclude: ['createdAt', 'updatedAt'] } }],
      transaction,
    })
  }

  getAllCategories = () => {
    return this.categoryModel.findAll({
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      include: [{ model: this.subcategoryModel, attributes: { exclude: ['createdAt', 'updatedAt'] } }],
      order: [
        ['isUncategorized', 'ASC'],
        ['id', 'ASC'],
      ],
    })
  }

  getCategory = id => {
    return this.categoryModel.findOne({
      where: { id },
      attributes: ['id'],
      include: [{ model: this.subcategoryModel, attributes: { exclude: ['createdAt', 'updatedAt'] } }],
    })
  }

  findCategoryById = id => {
    return this.categoryModel.findOne({ where: { id }, attributes: { exclude: ['createdAt', 'updatedAt'] } })
  }

  findCategoryByName = categoryName => {
    return this.categoryModel.findOne({ where: { categoryName }, attributes: ['id'] })
  }

  createCategory = createCategoryRequestDto => {
    return this.categoryModel.create(createCategoryRequestDto)
  }

  updateCategory = updateCategoryRequestDto => {
    return this.categoryModel.update({ ...updateCategoryRequestDto }, { where: { id: updateCategoryRequestDto.id } })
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

  getUncategorizedCategory = () => {
    return this.categoryModel.findOne({ where: { isUncategorized: true }, attributes: ['id'] })
  }

  getUncategorizedSubcategory = () => {
    return this.subcategoryModel.findOne({ where: { isUncategorized: true }, attributes: ['id'] })
  }

  setBlogCasesSubcategoryId = (uncategorizedSubcategoryId, subcategoryId) => {
    return this.blogCaseModel.update({ subcategoryId: uncategorizedSubcategoryId }, { where: { subcategoryId } })
  }

  setVideoCasesSubcategoryId = (uncategorizedSubcategoryId, subcategoryId) => {
    return this.videoCaseModel.update({ subcategoryId: uncategorizedSubcategoryId }, { where: { subcategoryId } })
  }

  getSubcategoryWithCategory = id => {
    return this.subcategoryModel.findOne({
      where: { id },
      attributes: ['id', 'subcategoryName', 'categoryId'],
      include: [{ model: this.categoryModel, attributes: ['id', 'categoryName'] }],
    })
  }

  //* User Page

  getBlogCasesCount = subcategoryId => {
    return this.blogCaseModel.count({ where: { subcategoryId, completed: true } })
  }

  getVideoCasesCount = subcategoryId => {
    return this.videoCaseModel.count({ where: { subcategoryId } })
  }

  getBlogCasesTotalCount = async () => {
    return this.blogCaseModel.count({ where: { completed: true, subcategoryId: { [Op.ne]: 1 } } })
  }

  getVideoCasesTotalCount = async () => {
    return this.videoCaseModel.count({ where: { subcategoryId: { [Op.ne]: 1 } } })
  }

  getSubcategoryBlogCaseTags = getBlogCaseTagsRequestDto => {
    return this.subcategoryModel.findOne({
      where: {
        id: getBlogCaseTagsRequestDto.subcategoryId,
      },
      attributes: ['id', 'subcategoryName', 'categoryId'],
      include: [
        {
          model: this.blogCaseModel,
          attributes: ['id'],
          include: [{ model: this.blogCaseTagModel, attributes: ['id'], include: [{ model: this.tagModel }] }],
        },
      ],
    })
  }

  getSubcategoryVideoCaseTags = getVideoCaseTagsRequestDto => {
    return this.subcategoryModel.findOne({
      where: {
        id: getVideoCaseTagsRequestDto.subcategoryId,
      },
      attributes: ['id', 'subcategoryName', 'categoryId'],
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
    return this.pickBlogCaseModel.findAll({
      include: [
        {
          model: this.blogCaseModel,
          include: [
            { model: this.blogCaseLikeModel, where: { ip }, required: false, attributes: ['id'] },
            {
              model: this.subcategoryModel,
              attributes: { exclude: ['createdAt', 'updatedAt'] },
              include: [
                {
                  model: this.categoryModel,
                  attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl', 'clickedImageUrl'] },
                },
              ],
            },
          ],
          attributes: {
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
        },
      ],
      order: [['orderIndex', 'ASC']],
    })
  }

  getPickVideoCases = ip => {
    return this.pickVideoCaseModel.findAll({
      include: [
        {
          model: this.videoCaseModel,
          include: [
            { model: this.videoCaseLikeModel, where: { ip }, required: false, attributes: ['id'] },
            {
              model: this.subcategoryModel,
              attributes: { exclude: ['createdAt', 'updatedAt'] },
              include: [
                {
                  model: this.categoryModel,
                  attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl', 'clickedImageUrl'] },
                },
              ],
            },
          ],
          attributes: {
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
        },
      ],
      order: [['orderIndex', 'ASC']],
    })
  }

  getBlogCasesAndCount = async getBlogCasesRequestDto => {
    return this.blogCaseModel.findAndCountAll({
      where: { ...getBlogCasesRequestDto.whereClause, aiContent: { [Op.ne]: null } },
      limit: 15,
      include: [
        {
          model: this.blogCaseLikeModel,
          where: { ip: getBlogCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.blogCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'lawyerEmail', 'lawyerContact', 'compleate', 'source'],
      },
      distinct: true,
      order: getBlogCasesRequestDto.order,
    })
  }

  getVideoCasesAndCount = async getVideoCasesRequestDto => {
    return this.videoCaseModel.findAndCountAll({
      where: getVideoCasesRequestDto.whereClause,
      limit: 15,
      include: [
        {
          model: this.videoCaseLikeModel,
          where: { ip: getVideoCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'source', 'channelDescription', 'handleName', 'subscriberCount', 'channelName'],
      },
      distinct: true,
      order: getVideoCasesRequestDto.order,
    })
  }

  getBlogCasesByCursor = getBlogCasesRequestDto => {
    return this.blogCaseModel.findAll({
      where: { ...getBlogCasesRequestDto.whereClause, completed: true },
      limit: 15,
      include: [
        {
          model: this.blogCaseLikeModel,
          where: { ip: getBlogCasesRequestDto.ip, subcategoryId: { [Op.ne]: 1 } },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.blogCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'lawyerEmail', 'lawyerContact', 'compleate', 'source'],
      },
      order: getBlogCasesRequestDto.order,
    })
  }

  getVideoCasesByCursor = async getVideoCasesRequestDto => {
    return this.videoCaseModel.findAll({
      where: getVideoCasesRequestDto.whereClause,
      limit: 15,
      include: [
        {
          model: this.videoCaseLikeModel,
          where: { ip: getVideoCasesRequestDto.ip, subcategoryId: { [Op.ne]: 1 } },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'source', 'channelDescription', 'handleName', 'subscriberCount', 'channelName'],
      },
      order: getVideoCasesRequestDto.order,
    })
  }

  getTotalCategoryBlogCasesAndCount = async getBlogCasesRequestDto => {
    return this.blogCaseModel.findAndCountAll({
      limit: 15,
      where: { ...getBlogCasesRequestDto.whereClause, completed: true, subcategoryId: { [Op.ne]: 1 } },
      include: [
        { model: this.blogCaseTagModel, attributes: ['id'], include: [{ model: this.tagModel, attributes: ['name'] }] },
        {
          model: this.blogCaseLikeModel,
          where: { ip: getBlogCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'source', 'channelDescription', 'handleName', 'subscriberCount', 'channelName'],
      },
      distinct: true,
      order: getBlogCasesRequestDto.order,
    })
  }

  getTotalCategoryVideoCasesAndCount = async getVideoCasesRequestDto => {
    return this.videoCaseModel.findAndCountAll({
      limit: 15,
      where: { ...getVideoCasesRequestDto.whereClause, subcategoryId: { [Op.ne]: 1 } },
      include: [
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.videoCaseLikeModel,
          where: { ip: getVideoCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'source', 'channelDescription', 'handleName', 'subscriberCount', 'channelName'],
      },
      distinct: true,
      order: getVideoCasesRequestDto.order,
    })
  }

  getTotalCategoryBlogCasesByCursor = async getBlogCasesRequestDto => {
    return this.blogCaseModel.findAll({
      where: { ...getBlogCasesRequestDto.whereClause, completed: true, subcategoryId: { [Op.ne]: 1 } },
      limit: 15,
      include: [
        { model: this.blogCaseTagModel, attributes: ['id'], include: [{ model: this.tagModel, attributes: ['name'] }] },
        {
          model: this.blogCaseLikeModel,
          where: { ip: getBlogCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'source', 'channelDescription', 'handleName', 'subscriberCount', 'channelName'],
      },
      order: getBlogCasesRequestDto.order,
    })
  }

  getTotalCategoryVideoCasesByCursor = async getVideoCasesRequestDto => {
    return this.videoCaseModel.findAll({
      where: { ...getVideoCasesRequestDto.whereClause, subcategoryId: { [Op.ne]: 1 } },
      limit: 15,
      include: [
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.videoCaseLikeModel,
          where: { ip: getVideoCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'source', 'channelDescription', 'handleName', 'subscriberCount', 'channelName'],
      },
      order: getVideoCasesRequestDto.order,
    })
  }

  getRandomBlogCases = async getRandomBlogCaseDto => {
    return this.blogCaseModel.findAll({
      where: { ...getRandomBlogCaseDto.whereClause, completed: true },
      include: [
        { model: this.blogCaseTagModel, attributes: ['id'], include: [{ model: this.tagModel, attributes: ['name'] }] },
        {
          model: this.blogCaseLikeModel,
          where: { ip: getRandomBlogCaseDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'source', 'channelDescription', 'handleName', 'subscriberCount', 'channelName'],
      },
      order: literal(`RAND(${getRandomBlogCaseDto.seed})`),
      limit: getRandomBlogCaseDto.limit,
      offset: getRandomBlogCaseDto.offset,
    })
  }

  getRandomVideoCases = async getRandomVideoCaseDto => {
    return this.videoCaseModel.findAll({
      where: { ...getRandomVideoCaseDto.whereClause },
      include: [
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.videoCaseLikeModel,
          where: { ip: getRandomVideoCaseDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
      attributes: {
        exclude: ['updatedAt', 'source', 'channelDescription', 'handleName', 'subscriberCount', 'channelName'],
      },
      order: literal(`RAND(${getRandomVideoCaseDto.seed})`),
      limit: getRandomVideoCaseDto.limit,
      offset: getRandomVideoCaseDto.offset,
    })
  }

  findOrCreateCategory = (categoryName, imageUrl, clickedImageUrl) => {
    return this.categoryModel.findOrCreate({
      where: { categoryName },
      defaults: { imageUrl, clickedImageUrl },
      attributes: ['id', 'categoryName'],
    })
  }

  findOrCreateSubcategory = (categoryId, subcategoryName) => {
    return this.subcategoryModel.findOrCreate({
      where: { subcategoryName, categoryId },
      defaults: { categoryId },
      attributes: ['id', 'subcategoryName'],
    })
  }
}

module.exports = CategoriesRepository
