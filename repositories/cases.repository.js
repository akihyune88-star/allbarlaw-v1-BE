const { literal, Op, fn, col } = require('sequelize')

class CasesRepository {
  constructor(
    BlogCaseModel,
    VideoCaseModel,
    BlogCaseLikeModel,
    VideoCaseLikeModel,
    RecommendedVideoCaseModel,
    BlogCaseTagModel,
    VideoCaseTagModel,
    BlogCaseViewModel,
    VideoCaseViewModel,
    SubcategoryModel,
    CategoryModel,
    TagModel,
    PickBlogCaseModel,
    PickVideoCaseModel,
    MainLegalCaseModel,
    MainBlogCaseModel,
    MainVideoCaseModel,
  ) {
    this.blogCaseModel = BlogCaseModel
    this.videoCaseModel = VideoCaseModel
    this.blogCaseLikeModel = BlogCaseLikeModel
    this.videoCaseLikeModel = VideoCaseLikeModel
    this.recommendVideoCaseModel = RecommendedVideoCaseModel
    this.blogCaseTagModel = BlogCaseTagModel
    this.videoCaseTagModel = VideoCaseTagModel
    this.blogCaseViewModel = BlogCaseViewModel
    this.videoCaseViewModel = VideoCaseViewModel
    this.subcategoryModel = SubcategoryModel
    this.categoryModel = CategoryModel
    this.tagModel = TagModel
    this.pickBlogCaseModel = PickBlogCaseModel
    this.pickVideoCaseModel = PickVideoCaseModel
    this.mainLegalCaseModel = MainLegalCaseModel
    this.mainBlogCaseModel = MainBlogCaseModel
    this.mainVideoCaseModel = MainVideoCaseModel
  }

  createVideoCase = createVideoCaseRequestDto => {
    return this.videoCaseModel.create(createVideoCaseRequestDto, {
      include: [this.videoCaseTagModel, { model: this.recommendVideoCaseModel, as: 'Recommendations' }],
    })
  }

  findVideoCase = id => {
    return this.videoCaseModel.findOne({
      where: { id },
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      include: [
        {
          model: this.recommendVideoCaseModel,
          as: 'Recommentdations',
          attributes: { exclude: ['createdAt', 'updatedAt'] },
        },
      ],
    })
  }

  findVideoCaseBySource = source => {
    return this.videoCaseModel.findOne({ where: { source } })
  }

  createBlogCase = createBlogCaseRequestDto => {
    return this.blogCaseModel.create(createBlogCaseRequestDto)
  }

  deleteBlogCases = deleteBlogCaseRequestDto => {
    return this.blogCaseModel.destroy({ where: { id: deleteBlogCaseRequestDto.blogCaseIds } })
  }

  deleteVideoCases = deleteVideoCaseRequestDto => {
    return this.videoCaseModel.destroy({ where: { id: deleteVideoCaseRequestDto.videoCaseIds } })
  }

  findBlogCase = id => {
    return this.blogCaseModel.findOne({
      where: { id },
      attributes: ['id', 'aiContent', 'title', 'completed'],
      include: [
        {
          model: this.blogCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
      ],
    })
  }

  findBlogCaseBySource = source => {
    return this.blogCaseModel.findOne({ where: { source }, attributes: ['id'] })
  }

  findBlogCaseById = (blogCaseRequestDto, transaction = null) => {
    return this.blogCaseModel.findOne({
      where: { id: blogCaseRequestDto.id },
      include: [
        {
          model: this.blogCaseLikeModel,
          where: { ip: blogCaseRequestDto.ip },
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
        exclude: ['createdAt', 'updatedAt', 'compleated'],
      },
      transaction,
    })
  }

  createBlogCaseView = (createBlogCaseViewRequestDto, transaction = null) => {
    return this.blogCaseViewModel.create(
      {
        ip: createBlogCaseViewRequestDto.ip,
        blogCaseId: createBlogCaseViewRequestDto.id,
      },
      { transaction },
    )
  }

  findBlogCaseView = (blogCaseReqeustDto, transaction = null) => {
    return this.blogCaseViewModel.findOne({
      where: { blogCaseId: blogCaseReqeustDto.id, ip: blogCaseReqeustDto.ip },
      attributes: ['id'],
      transaction,
    })
  }

  findVideoCaseById = videoCaseRquestDto => {
    return this.videoCaseModel.findOne({
      where: { id: videoCaseRquestDto.id },
      include: [
        {
          model: this.videoCaseLikeModel,
          where: { ip: videoCaseRquestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.recommendVideoCaseModel,
          as: 'Recommendations',
          include: [
            {
              model: this.videoCaseModel,
              as: 'RecommendedVideoCase',
              include: [
                { model: this.subcategoryModel, include: [{ model: this.categoryModel }] },
                {
                  model: this.videoCaseLikeModel,
                  where: { ip: videoCaseRquestDto.ip },
                  required: false,
                  attributes: ['id'],
                },
              ],
            },
          ],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
    })
  }

  createVideoCaseView = createVideoCaseViewRequestDto => {
    return this.videoCaseViewModel.create({
      ip: createVideoCaseViewRequestDto.ip,
      videoCaseId: createVideoCaseViewRequestDto.id,
    })
  }

  findVideoCaseView = videoCaseReuqestDto => {
    return this.videoCaseViewModel.findOne({
      where: { ip: videoCaseReuqestDto.ip, videoCaseId: videoCaseReuqestDto.id },
    })
  }

  findBlogCaseLike = (blogCaseLikeRequestDto, transaction = null) => {
    return this.blogCaseLikeModel.findOne({
      where: { ...blogCaseLikeRequestDto },
      transaction,
    })
  }

  createBlogCaseLike = (createBlogCaseLikeRequestDto, transaction = null) => {
    return this.blogCaseLikeModel.create(createBlogCaseLikeRequestDto, { transaction })
  }

  deleteBlogCaseLike = (deleteBlogCaseLikeRequestDto, transaction = null) => {
    return this.blogCaseLikeModel.destroy({
      where: {
        ...deleteBlogCaseLikeRequestDto,
      },
      transaction,
    })
  }

  findVideoCaseLike = (videoCaseLikeRequestDto, transaction = null) => {
    return this.videoCaseLikeModel.findOne({
      where: {
        ...videoCaseLikeRequestDto,
      },
      transaction,
    })
  }

  createVideoCaseLike = (createVideoCaseLikeRequestDto, transaction = null) => {
    return this.videoCaseLikeModel.create(createVideoCaseLikeRequestDto, { transaction })
  }

  deleteVideoCaseLike = (deleteVideoCaseLikeRequestDto, transaction = null) => {
    return this.videoCaseLikeModel.destroy({
      where: {
        ...deleteVideoCaseLikeRequestDto,
      },
      transaction,
    })
  }

  findOrCreateTags = (name, transaction = null) => {
    return this.tagModel.findOrCreate({
      where: { name },
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      transaction,
    })
  }

  findBlogCases = (blogCasesRequestDto, transaction = null) => {
    return this.blogCaseModel.findAll({
      limit: blogCasesRequestDto.limit,
      where: { aiContent: { [Op.ne]: null } },
      include: [
        {
          model: this.blogCaseLikeModel,
          where: { ip: blogCasesRequestDto.ip },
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
        exclude: [
          'createdAt',
          'updatedAt',
          'originalContentLength',
          'lawfirmName',
          'lawyerName',
          'lawyerEmail',
          'lawyerContact',
          'compleate',
          'source',
        ],
      },
      order: [
        ['viewCount', 'DESC'],
        ['id', 'DESC'],
      ],
      transaction,
    })
  }

  findVideoCases = (videoCasesRequestDto, transaction = null) => {
    return this.videoCaseModel.findAll({
      limit: videoCasesRequestDto.limit,
      include: [
        {
          model: this.videoCaseLikeModel,
          where: { ip: videoCasesRequestDto.ip },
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
      order: [
        ['viewCount', 'DESC'],
        ['id', 'DESC'],
      ],
      transaction,
    })
  }

  searchBlogCasesAndCount = (searchCasesRequestDto, transaction = null) => {
    return this.blogCaseModel.findAndCountAll({
      limit: searchCasesRequestDto.limit,
      where: { ...searchCasesRequestDto.blogWhereClause, aiContent: { [Op.ne]: null }, subcategoryId: { [Op.ne]: 1 } },
      replacements: {
        keyword: searchCasesRequestDto.keyword ? `${searchCasesRequestDto.keyword}*` : null, // 와일드카드 검색을 위해 *를 추가
      },
      include: [
        {
          model: this.blogCaseLikeModel,
          where: { ip: searchCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [
            { model: this.categoryModel, require: true, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } },
          ],
        },
        {
          model: this.blogCaseTagModel,
          attributes: ['id'],
          required: false,
          include: [
            {
              model: this.tagModel,
              as: 'Tag',
              where: { name: searchCasesRequestDto.keyword },
              attributes: ['name'],
              required: false,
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
      distinct: true,
      explain: true,
      order: [
        ['viewCount', 'DESC'],
        ['id', 'DESC'],
      ],
      transaction,
    })
  }

  searchVideoCasesAndCount = (searchCasesRequestDto, transaction = null) => {
    return this.videoCaseModel.findAndCountAll({
      limit: searchCasesRequestDto.limit,
      where: { ...searchCasesRequestDto.videoWhereClause, subcategoryId: { [Op.ne]: 1 } },
      replacements: {
        keyword: searchCasesRequestDto.keyword ? `${searchCasesRequestDto.keyword}*` : null, // 와일드카드 검색을 위해 *를 추가
      },
      include: [
        {
          model: this.videoCaseLikeModel,
          where: { ip: searchCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, where: { name: searchCasesRequestDto.keyword }, attributes: ['name'] }],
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
          'channelThumbnail',
        ],
      },
      distinct: true,
      order: [
        ['viewCount', 'DESC'],
        ['id', 'DESC'],
      ],
      transaction,
    })
  }

  searchBlogCases = (searchCasesRequestDto, transaction = null) => {
    return this.blogCaseModel.findAll({
      limit: searchCasesRequestDto.limit,
      where: { ...searchCasesRequestDto.blogWhereClause, aiContent: { [Op.ne]: null }, subcategoryId: { [Op.ne]: 1 } },
      replacements: {
        keyword: searchCasesRequestDto.keyword ? `${searchCasesRequestDto.keyword}*` : null, // 와일드카드 검색을 위해 *를 추가
      },
      include: [
        {
          model: this.blogCaseLikeModel,
          where: { ip: searchCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
        {
          model: this.blogCaseTagModel,
          attributes: ['id'],
          required: false,
          include: [
            {
              model: this.tagModel,
              as: 'Tag',
              where: { name: searchCasesRequestDto.keyword },
              attributes: ['name'],
              required: false,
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
      order: [
        ['viewCount', 'DESC'],
        ['id', 'DESC'],
      ],
      transaction,
    })
  }

  searchVideoCases = (searchCasesRequestDto, transaction = null) => {
    return this.videoCaseModel.findAll({
      limit: searchCasesRequestDto.limit,
      where: searchCasesRequestDto.videoWhereClause,
      replacements: {
        keyword: searchCasesRequestDto.keyword ? `${searchCasesRequestDto.keyword}*` : null, // 와일드카드 검색을 위해 *를 추가
      },
      include: [
        {
          model: this.videoCaseLikeModel,
          where: { ip: searchCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, where: { name: searchCasesRequestDto.keyword }, attributes: ['name'] }],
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
          'channelThumbnail',
        ],
      },
      order: [
        ['viewCount', 'DESC'],
        ['id', 'DESC'],
      ],
      transaction,
    })
  }

  findRandomVideoCases = randomVideoCasesRequestDto => {
    return this.videoCaseModel.findAll({
      limit: randomVideoCasesRequestDto.limit,
      order: literal('rand()'),
      where: {
        id: { [Op.notIn]: randomVideoCasesRequestDto.ids },
        subcategoryId: randomVideoCasesRequestDto.subcategoryId,
      },
      attributes: {
        exclude: [
          'createdAt',
          'updatedAt',
          'source',
          'channelDescription',
          'handleName',
          'subscriberCount',
          'channelName',
          'channelThumbnail',
        ],
      },
      include: [
        {
          model: this.videoCaseLikeModel,
          where: { ip: randomVideoCasesRequestDto.ip },
          required: false,
          attributes: ['id'],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
    })
  }

  findBlogCaseOrderIndex = subcategoryId => {
    return this.subcategoryModel.findOne({
      where: { id: subcategoryId },
      attributes: ['id'],
      include: [
        {
          model: this.blogCaseModel,
          attributes: [[fn('max', col('orderIndex')), 'orderIndex']],
        },
      ],
      raw: true,
    })
  }

  findVideoCaseOrderIndex = subcategoryId => {
    return this.subcategoryModel.findOne({
      where: { id: subcategoryId },
      attributes: ['id'],
      include: [
        {
          model: this.videoCaseModel,
          attributes: [[fn('max', col('orderIndex')), 'orderIndex']],
        },
      ],
      raw: true,
    })
  }

  findAllBlogCasesOrderByOrderIndex = () => {
    return this.blogCaseModel.findAll({
      attributes: ['id', 'orderIndex', 'viewCount', 'likesCount', 'title'],
      order: [['orderIndex', 'ASC']],
    })
  }

  findAllVideoCasesOrderByOrderIndex = () => {
    return this.videoCaseModel.findAll({
      attributes: ['id', 'orderIndex', 'viewCount', 'likesCount', 'title', 'channelName'],
      order: [['orderIndex', 'ASC']],
    })
  }

  updateBlogCaseOrderIndex = updateBlogCaseOrderIndexRequestDto => {
    return this.blogCaseModel.update(
      { orderIndex: updateBlogCaseOrderIndexRequestDto.orderIndex },
      { where: { id: updateBlogCaseOrderIndexRequestDto.blogCaseId } },
    )
  }

  updateVideoCaseOrderIndex = updateVideoCaseOrderIndexRequestDto => {
    return this.videoCaseModel.update(
      { orderIndex: updateVideoCaseOrderIndexRequestDto.orderIndex },
      { where: { id: updateVideoCaseOrderIndexRequestDto.videoCaseId } },
    )
  }

  findPickBlogCases = () => {
    return this.pickBlogCaseModel.findAll({
      attributes: ['id', 'orderIndex', 'blogCaseId'],
      include: [
        {
          model: this.blogCaseModel,
          attributes: [
            'id',
            'title',
            'viewCount',
            'likesCount',
            'lawfirmName',
            'lawyerName',
            'lawyerContact',
            'lawyerEmail',
            'isCertified',
            'createdAt',
            'orderIndex',
          ],
        },
      ],
      order: [['orderIndex', 'ASC']],
    })
  }

  findPickVideoCases = () => {
    return this.pickVideoCaseModel.findAll({
      attributes: ['id', 'orderIndex', 'videoCaseId'],
      include: [
        {
          model: this.videoCaseModel,
          attributes: [
            'id',
            'title',
            'viewCount',
            'likesCount',
            'channelName',
            'lawfirmName',
            'lawyerName',
            'lawyerContact',
            'lawyerEmail',
            'isCertified',
            'createdAt',
            'orderIndex',
          ],
        },
      ],
      order: [['orderIndex', 'ASC']],
    })
  }

  createPickBlogCases = createPickBlogCaseRequestDto => {
    return this.pickBlogCaseModel.bulkCreate(createPickBlogCaseRequestDto.pickCases)
  }

  createPickVideoCases = createPickVideoCaseRequestDto => {
    return this.pickVideoCaseModel.bulkCreate(createPickVideoCaseRequestDto.pickCases)
  }

  updatePickBlogCase = updatePickBlogCaseRequestDto => {
    return this.pickBlogCaseModel.update(
      { orderIndex: updatePickBlogCaseRequestDto.orderIndex },
      { where: { id: updatePickBlogCaseRequestDto.id } },
    )
  }

  updatePickVideoCase = updatePickVideoCaseRequestDto => {
    return this.pickVideoCaseModel.update(
      { orderIndex: updatePickVideoCaseRequestDto.orderIndex },
      { where: { id: updatePickVideoCaseRequestDto.id } },
    )
  }

  deletePickBlogCases = deletePickBlogCaseRequestDto => {
    return this.pickBlogCaseModel.destroy({ where: { blogCaseId: deletePickBlogCaseRequestDto.blogCaseIds } })
  }

  deletePickVideoCases = deletePickVideoCaseRequestDto => {
    return this.pickVideoCaseModel.destroy({ where: { videoCaseId: deletePickVideoCaseRequestDto.videoCaseIds } })
  }

  findAllBlogCases = blogCaseRequestDto => {
    return this.blogCaseModel.findAll({
      where: blogCaseRequestDto.whereClause,
      attributes: [
        'id',
        'title',
        'likesCount',
        'viewCount',
        'lawfirmName',
        'lawyerName',
        'lawyerContact',
        'lawyerEmail',
        'isCertified',
        'createdAt',
        'orderIndex',
      ],
      order: blogCaseRequestDto.order,
    })
  }

  findAllVideoCases = videoCaseRequestDto => {
    return this.videoCaseModel.findAll({
      where: videoCaseRequestDto.whereClause,
      attributes: [
        'id',
        'title',
        'likesCount',
        'viewCount',
        'lawfirmName',
        'lawyerName',
        'lawyerContact',
        'lawyerEmail',
        'isCertified',
        'createdAt',
        'orderIndex',
      ],
      order: videoCaseRequestDto.order,
    })
  }

  deleteBlogCaseTags = (deleteBlogCaseTagsRequestDto, transaction) => {
    return this.blogCaseTagModel.destroy({
      where: { blogCaseId: deleteBlogCaseTagsRequestDto.blogCaseId },
      transaction,
    })
  }

  deleteVideoCaseTags = (deleteVideoCaseTagsRequestDto, transaction) => {
    return this.videoCaseTagModel.destroy({
      where: { videoCaseId: deleteVideoCaseTagsRequestDto.videoCaseId },
      transaction,
    })
  }

  updateBlogCase = (updateBlogCaseRequestDto, transaction) => {
    return this.blogCaseModel.update(updateBlogCaseRequestDto, {
      where: { id: updateBlogCaseRequestDto.blogCaseId },
      transaction,
    })
  }

  updateVideoCase = (updateVideoCaseRequestDto, transaction) => {
    return this.videoCaseModel.update(updateVideoCaseRequestDto, {
      where: { id: updateVideoCaseRequestDto.videoCaseId },
      transaction,
    })
  }

  createBlogCaseTags = (createBlogCaseTagsRequestDto, transaction) => {
    return this.blogCaseTagModel.bulkCreate(createBlogCaseTagsRequestDto.tags, { transaction })
  }

  createVideoCaseTags = (createVideoCaseTagsRequestDto, transaction) => {
    return this.videoCaseTagModel.bulkCreate(createVideoCaseTagsRequestDto.tags, { transaction })
  }

  findBlogCaseByPk = id => {
    return this.blogCaseModel.findByPk(id, { attributes: ['id', 'title', 'viewCount', 'likesCount', 'subcategoryId'] })
  }

  findVideoCaseByPk = id => {
    return this.videoCaseModel.findByPk(id, {
      attributes: ['id', 'title', 'channelName', 'viewCount', 'likesCount', 'subcategoryId'],
    })
  }

  deleteRecommendedVideoCases = (videoCaseId, transaction) => {
    return this.recommendVideoCaseModel.destroy({ where: { videoCaseId }, transaction })
  }

  createRecommendedVideoCases = (recommendedVideoCases, transaction) => {
    return this.recommendVideoCaseModel.bulkCreate(recommendedVideoCases, {
      transaction,
    })
  }

  findBlogCaseDetailByPk = id => {
    return this.blogCaseModel.findByPk(id, {
      include: [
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
        exclude: ['createdAt', 'updatedAt', 'compleated'],
      },
    })
  }

  findVideoCaseDetailByPk = id => {
    return this.videoCaseModel.findByPk(id, {
      include: [
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['name'] }],
        },
        {
          model: this.recommendVideoCaseModel,
          as: 'Recommendations',
          include: [
            {
              model: this.videoCaseModel,
              as: 'RecommendedVideoCase',
              include: [
                { model: this.subcategoryModel, include: [{ model: this.categoryModel }] },
                {
                  model: this.videoCaseLikeModel,
                  required: false,
                  attributes: ['id'],
                },
              ],
            },
          ],
        },
        {
          model: this.subcategoryModel,
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          include: [{ model: this.categoryModel, attributes: { exclude: ['createdAt', 'updatedAt', 'imgUrl'] } }],
        },
      ],
    })
  }

  findBlogCaseByOrderIndex = orderIndex => {
    return this.blogCaseModel.findOne({ where: { orderIndex } })
  }

  findVideoCaseByOrderIndex = orderIndex => {
    return this.videoCaseModel.findOne({ where: { orderIndex } })
  }

  bulkCreateBlogCases = blogCases => {
    return this.blogCaseModel.bulkCreate(blogCases, { include: [this.blogCaseTagModel] })
  }

  bulkCreateVideoCases = videoCases => {
    return this.videoCaseModel.bulkCreate(videoCases, { include: [this.videoCaseTagModel] })
  }

  bulkCreateBlogCaseTags = blogCaseTags => {
    return this.blogCaseTagModel.bulkCreate(blogCaseTags)
  }

  bulkCreateVideoCaseTags = videoCaseTags => {
    return this.videoCaseTagModel.bulkCreate(videoCaseTags)
  }

  bulkDeleteBlogCaseTags = blogCaseIds => {
    return this.blogCaseTagModel.destroy({ where: { blogCaseId: blogCaseIds } })
  }

  bulkDeleteVideoCaseTags = videoCaseIds => {
    return this.videoCaseTagModel.destroy({ where: { videoCaseId: videoCaseIds } })
  }

  findMainLegalCases = ip => {
    return this.mainLegalCaseModel.findAll({
      attributes: ['id', 'orderIndex'],
      include: [
        {
          model: this.blogCaseModel,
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
        },
      ],
    })
  }

  findMainBlogCases = ip => {
    return this.mainBlogCaseModel.findAll({
      attributes: ['id', 'orderIndex'],
      include: [
        {
          model: this.blogCaseModel,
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
        },
      ],
    })
  }

  findMainVideoCases = ip => {
    return this.mainVideoCaseModel.findAll({
      attributes: ['id', 'orderIndex'],
      include: [
        {
          model: this.videoCaseModel,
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
        },
      ],
    })
  }

  createMainLegalCases = createMainLegalCasesDto => {
    return this.mainLegalCaseModel.bulkCreate(createMainLegalCasesDto)
  }

  createMainBlogCases = createMainBlogCasesDto => {
    return this.mainBlogCaseModel.bulkCreate(createMainBlogCasesDto)
  }

  createMainVideoCases = createMainVideoCasesDto => {
    return this.mainVideoCaseModel.bulkCreate(createMainVideoCasesDto)
  }

  findBlogCasesByKeyword = keyword => {}

  findVideoCasesByKeyWord = keyword => {}

  deleteMainLegalCases = deleteMainLegalCasesDto => {
    return this.mainLegalCaseModel.destroy({ where: { id: deleteMainLegalCasesDto.caseIds } })
  }

  deleteMainBlogCases = deleteMainBlogCasesDto => {
    return this.mainBlogCaseModel.destroy({ where: { id: deleteMainBlogCasesDto.caseIds } })
  }

  deleteMainVideoCases = deleteMainVideoCasesDto => {
    return this.mainVideoCaseModel.destroy({ where: { id: deleteMainVideoCasesDto.caseIds } })
  }

  findAllUrls = () => {
    return this.blogCaseModel.findAll({ attributes: ['source'], raw: true })
  }
}

module.exports = CasesRepository
