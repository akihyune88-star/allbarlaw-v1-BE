class CasesRepository {
  constructor(BlogCaseModel, VideoCaseModel, RecommendedVideoCaseModel) {
    this.blogCaseModel = BlogCaseModel
    this.videoCaseModel = VideoCaseModel
    this.recommendVideoCaseModel = RecommendedVideoCaseModel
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
}

module.exports = CasesRepository
