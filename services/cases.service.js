const { Op, or } = require('sequelize')
const { fetchBlogContent } = require('../helper/get.blog.content')

const CasesRepository = require('../repositories/cases.repository')

const { getYoutubeVideoById } = require('../helper/get.youtube.content')

const {
  VideoCase,
  BlogCase,
  RecommendedVideoCase,
  BlogCaseTag,
  VideoCaseTag,
  BlogCaseLike,
  VideoCaseLike,
  BlogCaseView,
  VideoCaseView,
  Subcategory,
  Category,
  Tag,
} = require('../models')

const {
  processingBlogCase,
  processingVideoCase,
  processingBlogCases,
  processingVideoCases,
} = require('../helper/cases.helper')

class CasesService {
  constructor() {
    this.casesRepository = new CasesRepository(
      BlogCase,
      VideoCase,
      BlogCaseLike,
      VideoCaseLike,
      RecommendedVideoCase,
      BlogCaseTag,
      VideoCaseTag,
      BlogCaseView,
      VideoCaseView,
      Subcategory,
      Category,
      Tag,
    )
    this.fetchBlogContent = fetchBlogContent
  }

  //* Admin Page
  createVideoCase = async createVideoCaseRequestDto => {
    // const isExistVideoCase = await this.casesRepository.findVideoCaseBySource(createVideoCaseRequestDto.source)
    // if (isExistVideoCase) throw new Conflict('이미 존재하는 영상입니다.')

    createVideoCaseRequestDto.Recommendations = createVideoCaseRequestDto.recommendedVideoCaseIds.map(id => {
      return { recommendedVideoCaseId: id }
    })

    const { publishedAt, thumbnail } = await getYoutubeVideoById(createVideoCaseRequestDto.source)

    createVideoCaseRequestDto.publishedAt = publishedAt
    createVideoCaseRequestDto.thumbnail = thumbnail

    const tagsData = await Promise.all(
      createVideoCaseRequestDto.tags.map(async tagName => {
        const [tag, created] = await this.casesRepository.findOrCreateTags(tagName)
        return tag
      }),
    )

    createVideoCaseRequestDto.VideoCaseTags = tagsData.map(tag => {
      return { tagId: tag.id }
    })

    delete createVideoCaseRequestDto.tags
    delete createVideoCaseRequestDto.recommendedVideoCaseIds

    const createdVideoCaseData = await this.casesRepository.createVideoCase(createVideoCaseRequestDto)
    return createdVideoCaseData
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
    const tagsData = await Promise.all(
      createBlogCaseReqeustDto.tags.map(async tagName => {
        const [tag, created] = await this.casesRepository.findOrCreateTags(tagName)
        return tag
      }),
    )

    delete createBlogCaseReqeustDto.tags

    createBlogCaseReqeustDto.BlogCaseTags = tagsData.map(tag => {
      return {
        tagId: tag.id,
      }
    })

    const createdBlogCaseData = await this.casesRepository.createBlogCase(createBlogCaseReqeustDto)

    return createdBlogCaseData
  }

  //* UserPage
  findBlogCase = async blogCaseRequestDto => {
    const isViewed = await this.casesRepository.findBlogCaseView(blogCaseRequestDto)
    if (!isViewed) await this.casesRepository.createBlogCaseView(blogCaseRequestDto)
    const blogCaseData = await this.casesRepository.findBlogCaseById(blogCaseRequestDto)

    const processedBlogCaseData = processingBlogCase(blogCaseData)
    return processedBlogCaseData
  }

  findVideoCase = async videoCaseRequestDto => {
    const isViewed = await this.casesRepository.findVideoCaseView(videoCaseRequestDto)
    if (!isViewed) await this.casesRepository.createVideoCaseView(videoCaseRequestDto)
    const videoCaseData = await this.casesRepository.findVideoCaseById(videoCaseRequestDto)

    const processedVideoCaseData = processingVideoCase(videoCaseData)
    return processedVideoCaseData
  }

  toggleBlogCaseLike = async blogCaseLikeRequestDto => {
    const isLiked = await this.casesRepository.findBlogCaseLike(blogCaseLikeRequestDto)
    if (isLiked) {
      await this.casesRepository.deleteBlogCaseLike(blogCaseLikeRequestDto)
      return 'unliked'
    }
    await this.casesRepository.createBlogCaseLike(blogCaseLikeRequestDto)
    return 'liked'
  }

  toggleVideoCaseLike = async videoCaseLikeRequestDto => {
    const isLiked = await this.casesRepository.findVideoCaseLike(videoCaseLikeRequestDto)
    if (isLiked) {
      await this.casesRepository.deleteVideoCaseLike(videoCaseLikeRequestDto)
      return 'unliked'
    }
    await this.casesRepository.createVideoCaseLike(videoCaseLikeRequestDto)
    return 'liked'
  }

  searchCases = async searchCasesRequestDto => {
    searchCasesRequestDto.limit = 3

    searchCasesRequestDto.whereClause =
      searchCasesRequestDto.cursor &&
      searchCasesRequestDto.cursorId &&
      or(
        { viewCount: { [Op.lt]: searchCasesRequestDto.cursor } },
        { viewCount: searchCasesRequestDto.cursor, id: { [Op.lt]: searchCasesRequestDto.cursorId } },
      )

    if (searchCasesRequestDto.type === 'blog') {
      searchCasesRequestDto.limit =
        searchCasesRequestDto.type === 'blog' && searchCasesRequestDto.userAgent.isMobile
          ? 9
          : searchCasesRequestDto.type === 'blog' && !searchCasesRequestDto.userAgent.isMobile && 8

      const blogCasesData = await this.casesRepository.searchBlogCases(searchCasesRequestDto)

      if (blogCasesData.length === 0) {
        searchCasesRequestDto.limit = 12
        const findBlogCasesData = await this.casesRepository.findBlogCases(searchCasesRequestDto)
        const blogCases = processingBlogCases(findBlogCasesData)
        return { blogCases }
      }

      const blogCases = processingBlogCases(blogCasesData)

      const nextCursor = blogCases.length !== 0 ? blogCases[blogCases.length - 1].viewCount : null
      const nextCursorId = blogCases.length !== 0 ? blogCases[blogCases.length - 1].id : null

      return { nextCursor, nextCursorId, blogCases }
    }

    if (searchCasesRequestDto.type === 'video') {
      searchCasesRequestDto.limit =
        searchCasesRequestDto.type === 'video' && searchCasesRequestDto.userAgent.isMobile
          ? 9
          : searchCasesRequestDto.type === 'video' && !searchCasesRequestDto.userAgent.isMobile && 12

      const videoCasesData = await this.casesRepository.searchVideoCases(searchCasesRequestDto)

      if (videoCasesData.length === 0) {
        const findVideoCasesData = await this.casesRepository.findVideoCases(searchCasesRequestDto)
        const videoCases = processingVideoCases(findVideoCasesData)
        return { videoCases }
      }

      const videoCases = processingVideoCases(videoCasesData)

      const nextCursor = videoCases.length !== 0 ? videoCases[videoCases.length - 1].viewCount : null
      const nextCursorId = videoCases.length !== 0 ? videoCases[videoCases.length - 1].id : null

      return { nextCursor, nextCursorId, videoCases }
    }

    const blogCasesData = await this.casesRepository.searchBlogCases(searchCasesRequestDto)
    const videoCasesData = await this.casesRepository.searchVideoCases(searchCasesRequestDto)

    const blogCases = processingBlogCases(blogCasesData)
    const videoCases = processingVideoCases(videoCasesData)

    return { blogCases, videoCases }
  }
}

module.exports = CasesService
