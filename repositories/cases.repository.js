class CasesRepository {
  constructor(BlogCaseModel, VideoCaseModel, RecommendedVideoCaseModel, TagModel) {
    this.blogCaseModel = BlogCaseModel
    this.videoCaseModel = VideoCaseModel
    this.recommendVideoCaseModel = RecommendedVideoCaseModel
    this.tagModel = TagModel
  }

  createVideoCase = (createVideoCaseRequestDto, transaction = null) => {
    return this.videoCaseModel.create(createVideoCaseRequestDto, { transaction })
  }

  bulkCreateRecommand = (createRecommendRequestDto, transaction = null) => {
    return this.recommendVideoCaseModel.bulkCreate(createRecommendRequestDto, {
      returning: true,
      transaction,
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

  createBlogCase = (createBlogCaseRequestDto, transaction = null) => {
    return this.blogCaseModel.create(createBlogCaseRequestDto, { transaction, returning: true })
  }

  bulkCreateTag = (createTagRequestDto, transaction = null) => {
    return this.tagModel.bulkCreate(createTagRequestDto, { transaction, returning: true })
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
}

module.exports = CasesRepository
