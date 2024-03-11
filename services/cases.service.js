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

  //* Admin Page
  createVideoCase = async createVideoCaseRequestDto => {
    const transaction = await sequelize.transaction()
    try {
      // const hasVideoCase = await this.casesRepository.findVideoCaseBySource(createVideoCaseRequestDto.source)

      // if (hasVideoCase) throw new Conflict('이미 존재하는 영상입니다.')

      const { publishedAt, thumbnail } = await getYoutubeVideoById(createVideoCaseRequestDto.source)

      const { recommendedVideoCaseIds } = createVideoCaseRequestDto

      delete createVideoCaseRequestDto.recommendedVideoCaseIds

      createVideoCaseRequestDto.publishedAt = publishedAt
      createVideoCaseRequestDto.thumbnail = thumbnail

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

    const aiContent =
      '보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은, 3개가 보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은, 3개가'
    const tags = ['경찰', '고소', '공범', '대포통장', '보이스피싱', '사기', '신고', '은행']

    return { aiContent, tags, ...blogContent }
  }

  createBlogCase = async createBlogCaseReqeustDto => {
    const transaction = await sequelize.transaction()

    try {
      // const hasBlogCase = await this.casesRepository.findBlogCaseBySource(createBlogCaseReqeustDto.source)

      // if (hasBlogCase) throw new Conflict('이미 존재하는 블로그입니다.')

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

  //* UserPage
}

module.exports = CasesService
