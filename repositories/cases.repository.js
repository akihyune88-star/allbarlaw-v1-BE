const { literal, Op } = require('sequelize')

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
    return this.blogCaseModel.create(createBlogCaseRequestDto, {
      include: [{ model: this.blogCaseTagModel }],
    })
  }

  findBlogCase = id => {
    return this.blogCaseModel.findOne({
      where: { id },
      attributes: {
        exclude: ['createdAt', 'updatedAt'],
      },
      include: [{ model: this.tagModel, attributes: { exclude: ['createdAt', 'updatedAt'] } }],
    })
  }

  findBlogCaseBySource = source => {
    return this.blogCaseModel.findOne({ where: { source }, attributes: ['id'] })
  }

  findBlogCaseById = blogCaseRequestDto => {
    return this.blogCaseModel.findOne({
      where: { id: blogCaseRequestDto.id },
      include: [
        // { model: this.blogCaseLikeModel, where: { ip: blogCaseRequestDto.ip }, required: false },
        {
          model: this.blogCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['tagName'] }],
        },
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
              `(SELECT COUNT(*) FROM BlogCaseLike WHERE BlogCaseLike.blogCaseId = BlogCase.id AND BlogCaseLike.ip = '${blogCaseRequestDto.ip}')`,
            ),
            'isLiked',
          ],
        ],
        exclude: ['createdAt', 'updatedAt', 'originalContent', 'compleate'],
      },
    })
  }

  createBlogCaseView = createBlogCaseViewRequestDto => {
    return this.blogCaseViewModel.create({
      ip: createBlogCaseViewRequestDto.ip,
      blogCaseId: createBlogCaseViewRequestDto.id,
    })
  }

  findBlogCaseView = blogCaseReqeustDto => {
    return this.blogCaseViewModel.findOne({
      where: { blogCaseId: blogCaseReqeustDto.id, ip: blogCaseReqeustDto.ip },
      attributes: ['id'],
    })
  }

  findVideoCaseById = videoCaseRquestDto => {
    return this.videoCaseModel.findOne({
      where: { id: videoCaseRquestDto.id },
      include: [
        // { model: this.videoCaseLikeModel, where: { ip: videoCaseRquestDto.ip }, required: false },
        {
          model: this.videoCaseTagModel,
          attributes: ['id'],
          include: [{ model: this.tagModel, attributes: ['tagName'] }],
        },
        {
          model: this.recommendVideoCaseModel,
          as: 'Recommendations',
          include: [
            {
              model: this.videoCaseModel,
              as: 'RecommendedVideoCase',
              attributes: {
                include: [
                  [
                    literal(
                      `(SELECT COUNT(*) FROM VideoCaseLike WHERE VideoCaseLike.videoCaseId = VideoCase.id AND VideoCaseLike.ip = '${videoCaseRquestDto.ip}')`,
                    ),
                    'isLiked',
                  ],
                ],
                exclude: ['createdAt', 'updatedAt'],
              },
              include: [{ model: this.subcategoryModel, include: [{ model: this.categoryModel }] }],
            },
          ],
        },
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
              `(SELECT COUNT(*) FROM VideoCaseLike WHERE VideoCaseLike.videoCaseId = VideoCase.id AND VideoCaseLike.ip = '${videoCaseRquestDto.ip}')`,
            ),
            'isLiked',
          ],
        ],
        exclude: ['createdAt', 'updatedAt'],
      },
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

  findBlogCaseLike = blogCaseLikeRequestDto => {
    return this.blogCaseLikeModel.findOne({
      where: { ...blogCaseLikeRequestDto },
    })
  }

  createBlogCaseLike = createBlogCaseLikeRequestDto => {
    return this.blogCaseLikeModel.create(createBlogCaseLikeRequestDto)
  }

  deleteBlogCaseLike = deleteBlogCaseLikeRequestDto => {
    return this.blogCaseLikeModel.destroy({
      where: {
        ...deleteBlogCaseLikeRequestDto,
      },
      individualHooks: true,
    })
  }

  findVideoCaseLike = videoCaseLikeRequestDto => {
    return this.videoCaseLikeModel.findOne({
      where: {
        ...videoCaseLikeRequestDto,
      },
    })
  }

  createVideoCaseLike = createVideoCaseLikeRequestDto => {
    return this.videoCaseLikeModel.create(createVideoCaseLikeRequestDto)
  }

  deleteVideoCaseLike = deleteVideoCaseLikeRequestDto => {
    return this.videoCaseLikeModel.destroy({
      where: {
        ...deleteVideoCaseLikeRequestDto,
      },
      individualHooks: true,
    })
  }

  findOrCreateTags = (tagName, transaction = null) => {
    return this.tagModel.findOrCreate({
      where: { tagName },
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      transaction,
    })
  }
}

module.exports = CasesRepository
