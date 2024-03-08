const _ = require('lodash')

const { fetchBlogContent } = require('../helper/get.blog.content')

const CasesRepository = require('../repositories/cases.repository')

const { getYoutubeVideoById } = require('../helper/get.youtube.content')

const { VideoCase, BlogCase, RecommendedVideoCase, Tag, sequelize } = require('../models')

const { Conflict, NotFound, InternalServerError } = require('../helper/http.exception')

class CasesService {
  constructor() {
    this.casesRepository = new CasesRepository(BlogCase, VideoCase, RecommendedVideoCase, Tag)
    this.fetchBlogContent = fetchBlogContent
  }

  createVideoCase = async createVideoCaseRequestDto => {
    const transaction = await sequelize.transaction()
    try {
      const hasVideoCase = await this.casesRepository.findVideoCaseBySource(createVideoCaseRequestDto.source)

      if (hasVideoCase) throw new Conflict('이미 존재하는 영상입니다.')

      const { publishedAt, thumbnails } = await getYoutubeVideoById(createVideoCaseRequestDto.source)

      const { recommendedVideoCaseIds } = createVideoCaseRequestDto

      delete createVideoCaseRequestDto.recommendedVideoCaseIds

      createVideoCaseRequestDto.publishedAt = publishedAt
      createVideoCaseRequestDto.thumbnail = thumbnails

      const createdVideoCaseData = await this.casesRepository.createVideoCase(createVideoCaseRequestDto, transaction)

      const createRecommendRequestDto = recommendedVideoCaseIds.map(id => {
        return {
          videoCaseId: createdVideoCaseData.id,
          recommendedVideoCaseId: id,
        }
      })

      if (!_.isEmpty(createRecommendRequestDto)) {
        await this.casesRepository.bulkCreateRecommand(createRecommendRequestDto, transaction)
      }

      await transaction.commit()
      const findCreatedVideoCaseData = await this.casesRepository.findVideoCase(createdVideoCaseData.id)

      return findCreatedVideoCaseData
    } catch (err) {
      if (transaction) await transaction.rollback()
      if (err.status === 404) throw new NotFound(err.message)
      if (err.status === 409) throw new Conflict(err.message)
      throw new InternalServerError(err.message)
    }
  }

  getAISummaryData = async url => {
    const blogContent = await this.fetchBlogContent(url)
    // AI 요약

    const aiContent = '요약된 블로그 본문입니다.'
    const tags = ['tag1', 'tag2', 'tag3', 'tag4']

    return { aiContent, tags, ...blogContent }
  }

  createBlogCase = async createBlogCaseReqeustDto => {
    const transaction = await sequelize.transaction()

    try {
      const hasBlogCase = await this.casesRepository.findBlogCaseBySource(createBlogCaseReqeustDto.source)

      if (hasBlogCase) throw new Conflict('이미 존재하는 블로그입니다.')

      const { tags } = createBlogCaseReqeustDto
      delete createBlogCaseReqeustDto.tags

      const createdBlogCaseData = await this.casesRepository.createBlogCase(createBlogCaseReqeustDto)

      const createTagRequestDto = tags.map(tag => {
        return {
          tagName: tag,
          blogCaseId: createdBlogCaseData.id,
        }
      })

      await this.casesRepository.bulkCreateTag(createTagRequestDto)

      await transaction.commit()

      const findBlogCaseData = await this.casesRepository.findBlogCase(createdBlogCaseData.id)

      return findBlogCaseData
    } catch (err) {
      if (transaction) await transaction.rollback()
      if (err.status === 409) throw new Conflict(err.message)
      throw new InternalServerError(err.message)
    }
  }
}

module.exports = CasesService
