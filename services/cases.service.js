const { Op } = require('sequelize')
const fs = require('fs')

const { fetchBlogContent } = require('../helper/get.blog.content')
const { sequelize } = require('../models')

const CasesRepository = require('../repositories/cases.repository')
const CategoriesRepository = require('../repositories/categories.repository')

const { getYoutubeVideoById, getYoutubeChannelInfoById } = require('../helper/get.youtube.content')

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
  PickBlogCase,
  PickVideoCase,
  UserLog,
  MainLegalCase,
  MainBlogCase,
  MainVideoCase,
} = require('../models')

const {
  processingBlogCase,
  processingVideoCase,
  processingBlogCases,
  processingVideoCases,
  processingCategories,
  searchCategoriesByKeyword,
  getLimit,
  getWhereClause,
  getLimitWithoutCases,
  getMethod,
  processingRecommendedVideoCases,
  reorder,
} = require('../helper/cases.helper')
const { summarize } = require('../helper/blog.summarize')
const { getOrderIndex } = require('../helper/index.generator')
const { Conflict, NotFound, BadRequestError } = require('../helper/http.exception')
const ExceptionThrower = require('../helper/http.exception.thrower')
const { getExcelDataAndMapNamesToIds } = require('../helper/excel.helper')
const LogsRepository = require('../repositories/log.repository')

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
      PickBlogCase,
      PickVideoCase,
      MainLegalCase,
      MainBlogCase,
      MainVideoCase,
    )
    this.categoriesRepository = new CategoriesRepository(
      Category,
      Subcategory,
      BlogCase,
      BlogCaseLike,
      VideoCase,
      VideoCaseLike,
      BlogCaseTag,
      VideoCaseTag,
      Tag,
    )
    this.fetchBlogContent = fetchBlogContent
    this.logsRepository = new LogsRepository(UserLog)
    this.maxPickCases = process.env.MAX_PICK_CASES
    this.maxMainLegalCases = process.env.MAX_MAIN_LEGAL_CASES
    this.maxMainBlogCases = process.env.MAX_MAIN_BLOG_CASES
    this.maxMainVideoCases = process.env.MAX_MAIN_VIDEO_CASES
  }

  //* Admin Page
  createVideoCase = async createVideoCaseRequestDto => {
    if (createVideoCaseRequestDto.tags.length > 10) throw new BadRequestError('태그는 10개까지만 등록 가능합니다.')

    const isExistVideoCase = await this.casesRepository.findVideoCaseBySource(createVideoCaseRequestDto.source)
    if (isExistVideoCase) throw new Conflict('이미 존재하는 영상입니다.')

    if (!!createVideoCaseRequestDto.recommendedVideoCaseIds) {
      createVideoCaseRequestDto.Recommendations = createVideoCaseRequestDto.recommendedVideoCaseIds.map(id => {
        return { recommendedVideoCaseId: id }
      })
    }

    const { publishedAt, thumbnail } = await getYoutubeVideoById(createVideoCaseRequestDto.source)

    createVideoCaseRequestDto.publishedAt = publishedAt
    createVideoCaseRequestDto.thumbnail = thumbnail

    const tagsData = await Promise.all(
      createVideoCaseRequestDto.tags.map(async name => {
        const [tag] = await this.casesRepository.findOrCreateTags(name)
        return tag
      }),
    )

    createVideoCaseRequestDto.VideoCaseTags = tagsData.map(tag => {
      return { tagId: tag.id }
    })

    delete createVideoCaseRequestDto.tags
    delete createVideoCaseRequestDto.recommendedVideoCaseIds

    const prevOrderIndex = await this.casesRepository.findVideoCaseOrderIndex(createVideoCaseRequestDto.subcategoryId)
    createVideoCaseRequestDto.orderIndex = getOrderIndex(prevOrderIndex['VideoCases.orderIndex'], null)

    const createdVideoCaseData = await this.casesRepository.createVideoCase(createVideoCaseRequestDto)
    return createdVideoCaseData
  }

  getAISummaryData = async blogCaseId => {
    const blogCaseData = await this.casesRepository.findBlogCase(blogCaseId)
    const blogCase = {
      id: blogCaseData.id,
      title: blogCaseData.title,
      aiContent: blogCaseData.aiContent,
      tags: blogCaseData.BlogCaseTags.map(tag => tag.Tag.name),
    }

    if (!blogCaseData.completed) {
      throw new NotFound('AI 요약 데이터가 존재하지 않습니다.')
    }
    return blogCase
  }

  createBlogCase = async createBlogCaseReqeustDto => {
    const isExistBlogCase = await this.casesRepository.findBlogCaseBySource(createBlogCaseReqeustDto.source)
    if (isExistBlogCase) throw new Conflict('이미 존재하는 블로그입니다.')

    const { publishedAt, originalContentLength } = await this.fetchBlogContent(createBlogCaseReqeustDto.source)

    createBlogCaseReqeustDto.publishedAt = publishedAt
    createBlogCaseReqeustDto.originalContentLength = originalContentLength

    const prevOrderIndex = await this.casesRepository.findBlogCaseOrderIndex(createBlogCaseReqeustDto.subcategoryId)
    createBlogCaseReqeustDto.orderIndex = getOrderIndex(prevOrderIndex['BlogCases.orderIndex'], null)
    const createdBlogCaseData = await this.casesRepository.createBlogCase(createBlogCaseReqeustDto)

    await summarize([createdBlogCaseData.source])

    return createdBlogCaseData
  }

  updateCaseOrderIndex = async updateCaseOrderIndexRequestDto => {
    const caseOrderIndexUpdater = {
      blog: dto => this.casesRepository.updateBlogCaseOrderIndex(dto),
      video: dto => this.casesRepository.updateVideoCaseOrderIndex(dto),
    }

    updateCaseOrderIndexRequestDto.prevOrderIndex = updateCaseOrderIndexRequestDto.prevOrderIndex || null
    updateCaseOrderIndexRequestDto.nextOrderIndex = updateCaseOrderIndexRequestDto.nextOrderIndex || null

    if (updateCaseOrderIndexRequestDto.prevOrderIndex > updateCaseOrderIndexRequestDto.nextOrderIndex) {
      const { prevOrderIndex, nextOrderIndex } = updateCaseOrderIndexRequestDto
      updateCaseOrderIndexRequestDto.prevOrderIndex = nextOrderIndex
      updateCaseOrderIndexRequestDto.nextOrderIndex = prevOrderIndex
    }

    const orderIndex = getOrderIndex(
      updateCaseOrderIndexRequestDto.prevOrderIndex,
      updateCaseOrderIndexRequestDto.nextOrderIndex,
    )

    updateCaseOrderIndexRequestDto.orderIndex = orderIndex

    await caseOrderIndexUpdater[updateCaseOrderIndexRequestDto.type](updateCaseOrderIndexRequestDto)

    return { orderIndex }
  }

  findAllBlogCasesOrderByOrderIndex = async () => {
    const blogcasesPromise = await this.casesRepository.findAllBlogCasesOrderByOrderIndex()
    return blogcasesPromise
  }

  findAllVideoCasesOrderByOrderIndex = async () => {
    const videocasesPromise = await this.casesRepository.findAllVideoCasesOrderByOrderIndex()
    return videocasesPromise
  }

  deleteBlogCases = async deleteBlogCaseRequestDto => {
    const deleteBlogcasesPromise = await this.casesRepository.deleteBlogCases(deleteBlogCaseRequestDto)
    return deleteBlogcasesPromise
  }

  deleteVideoCases = async deleteVideoCaseRequestDto => {
    const deleteVideocasesPromise = await this.casesRepository.deleteVideoCases(deleteVideoCaseRequestDto)
    return deleteVideocasesPromise
  }

  createPickCases = async createPickCasesRequestDto => {
    const pickCasesFinder = {
      blog: () => this.casesRepository.findPickBlogCases(createPickCasesRequestDto),
      video: () => this.casesRepository.findPickVideoCases(createPickCasesRequestDto),
    }
    const pickCasesCreator = {
      blog: () => this.casesRepository.createPickBlogCases(createPickCasesRequestDto),
      video: () => this.casesRepository.createPickVideoCases(createPickCasesRequestDto),
    }

    const pickcasesPromise = await pickCasesFinder[createPickCasesRequestDto.type]()

    if (
      pickcasesPromise.length + createPickCasesRequestDto[`${createPickCasesRequestDto.type}CaseIds`].length >
      this.maxPickCases
    ) {
      throw new Conflict('최대 등록 개수를 초과하였습니다.')
    }

    const maxOrderIndex = !!pickcasesPromise.length
      ? Math.max(...pickcasesPromise.map(pickCase => pickCase.orderIndex))
      : 0

    const caseId = createPickCasesRequestDto.type === 'blog' ? 'blogCaseId' : 'videoCaseId'

    createPickCasesRequestDto.pickCases = createPickCasesRequestDto[`${createPickCasesRequestDto.type}CaseIds`].map(
      (id, index) => {
        return {
          [caseId]: id,
          orderIndex: maxOrderIndex + index + 1,
        }
      },
    )

    const createdPickcasesPromise = await pickCasesCreator[createPickCasesRequestDto.type]()

    return createdPickcasesPromise
  }

  updatePickCaseOrderIndex = async updatePickCaseRequestDto => {
    const pickCasesFinder = {
      blog: () => this.casesRepository.findPickBlogCases(updatePickCaseRequestDto),
      video: () => this.casesRepository.findPickVideoCases(updatePickCaseRequestDto),
    }
    const pickCaseUpdater = {
      blog: dto => this.casesRepository.updatePickBlogCase(dto),
      video: dto => this.casesRepository.updatePickVideoCase(dto),
    }

    const pickcasesPromise = await pickCasesFinder[updatePickCaseRequestDto.type]()

    const caseId = updatePickCaseRequestDto.type === 'blog' ? 'blogCaseId' : 'videoCaseId'

    const pickCases = pickcasesPromise.map(pickCase => {
      return {
        id: pickCase.id,
        orderIndex: pickCase.orderIndex,
        [caseId]: pickCase[caseId],
      }
    })

    const reorderedPickCases = reorder(
      pickCases,
      updatePickCaseRequestDto[caseId],
      updatePickCaseRequestDto.prevOrderIndex,
      updatePickCaseRequestDto.nextOrderIndex,
      updatePickCaseRequestDto.type,
    )

    const updatedPickCaseDatas = []
    reorderedPickCases.forEach(async pickCase => {
      const updatedPickCaseData = await pickCaseUpdater[updatePickCaseRequestDto.type](pickCase)
      updatedPickCaseDatas.push(updatedPickCaseData[0] === 1)
    })
    return updatedPickCaseDatas
  }

  deletePickCases = async deletePickCasesRequestDto => {
    const pickCasesDeleter = {
      blog: dto => this.casesRepository.deletePickBlogCases(dto),
      video: dto => this.casesRepository.deletePickVideoCases(dto),
    }

    const deletedPickcasesPromise = await pickCasesDeleter[deletePickCasesRequestDto.type](deletePickCasesRequestDto)
    return deletedPickcasesPromise
  }

  findAllCases = async casesRequestDto => {
    const caseFinder = {
      blog: dto => this.casesRepository.findAllBlogCases(dto),
      video: dto => this.casesRepository.findAllVideoCases(dto),
    }

    const pickCaseFinder = {
      blog: dto => this.casesRepository.findPickBlogCases(dto),
      video: dto => this.casesRepository.findPickVideoCases(dto),
    }

    const { order } = casesRequestDto

    const sortMap = {
      likesCount: ['likesCount', order],
      viewCount: ['viewCount', order],
      latest: ['publishedAt', order],
      recommended: ['orderIndex', order],
      newest: ['createdAt', order],
      isCertified: ['isCertified', order],
    }

    casesRequestDto.order = [sortMap[casesRequestDto.sort], ['id', 'DESC']]

    const pickcasesPromise = await pickCaseFinder[casesRequestDto.type]()

    const pickCaseIds = pickcasesPromise.map(pickCase => pickCase.blogCaseId || pickCase.videoCaseId)

    casesRequestDto.whereClause = { id: { [Op.notIn]: pickCaseIds }, subcategoryId: casesRequestDto.subcategoryId }

    const cases = await caseFinder[casesRequestDto.type](casesRequestDto)
    const caseType = casesRequestDto.type === 'blog' ? 'BlogCase' : 'VideoCase'
    const pickCases = pickcasesPromise.map(pickCase => {
      return {
        ...pickCase[caseType].dataValues,
        pickOrderIndex: pickCase.orderIndex,
      }
    })

    return { pickCases, cases }
  }

  summarizeBlogCase = async (id, source) => {
    const { publishedAt, originalContentLength } = await this.fetchBlogContent(source)

    const summarizeDto = {
      blogCaseId: id,
      source,
      completed: false,
      publishedAt,
      originalContentLength,
    }

    await this.casesRepository.updateBlogCase(summarizeDto)

    summarize([source])
  }

  updateCase = async updateCaseRequestDto => {
    const caseUpdater = {
      blog: (dto, transaction) => this.casesRepository.updateBlogCase(dto, transaction),
      video: (dto, transaction) => this.casesRepository.updateVideoCase(dto, transaction),
    }
    const caseTagDeleter = {
      blog: (dto, transaction) => this.casesRepository.deleteBlogCaseTags(dto, transaction),
      video: (dto, transaction) => this.casesRepository.deleteVideoCaseTags(dto, transaction),
    }
    const caseTagCreator = {
      blog: (dto, transaction) => this.casesRepository.createBlogCaseTags(dto, transaction),
      video: (dto, transaction) => this.casesRepository.createVideoCaseTags(dto, transaction),
    }
    const caseFinder = {
      blog: id => this.casesRepository.findBlogCaseByPk(id),
      video: id => this.casesRepository.findVideoCaseByPk(id),
    }
    const indexFinder = {
      blog: subcategoryId => this.casesRepository.findBlogCaseOrderIndex(subcategoryId),
      video: subcategoryId => this.casesRepository.findVideoCaseOrderIndex(subcategoryId),
    }

    if (updateCaseRequestDto.tags.length > 10) throw new BadRequestError('태그는 10개까지만 등록 가능합니다.')

    const transaction = await sequelize.transaction()

    const caseId = updateCaseRequestDto.type === 'blog' ? 'blogCaseId' : 'videoCaseId'

    try {
      const caseData = await caseFinder[updateCaseRequestDto.type](updateCaseRequestDto[caseId])

      if (updateCaseRequestDto.subcategoryId !== caseData.subcategoryId) {
        const caseLiteral = updateCaseRequestDto.type === 'blog' ? 'BlogCases' : 'VideoCases'
        const prevOrderIndex = await indexFinder[updateCaseRequestDto.type](updateCaseRequestDto.subcategoryId)
        const orderIndex = getOrderIndex(prevOrderIndex[`${caseLiteral}.orderIndex`], null)
        updateCaseRequestDto.orderIndex = orderIndex
      }

      if (updateCaseRequestDto.tags) {
        const tagsData = await Promise.all(
          updateCaseRequestDto.tags.map(async name => {
            const [tag] = await this.casesRepository.findOrCreateTags(name, transaction)
            return tag
          }),
        )

        updateCaseRequestDto.tags = tagsData.map(tag => {
          return { [caseId]: updateCaseRequestDto[caseId], tagId: tag.id }
        })

        await caseTagDeleter[updateCaseRequestDto.type](updateCaseRequestDto, transaction)
        await caseTagCreator[updateCaseRequestDto.type](updateCaseRequestDto, transaction)
      }

      if (updateCaseRequestDto.source && updateCaseRequestDto.type === 'video') {
        const { publishedAt, thumbnail } = await getYoutubeVideoById(updateCaseRequestDto.source)
        Object.assign(updateCaseRequestDto, { publishedAt, thumbnail })
      }

      if (updateCaseRequestDto.channelSource && updateCaseRequestDto.type === 'video') {
        const { channelName, channelDescription, channelThumbnail, subscriberCount, handleName } =
          await getYoutubeChannelInfoById(updateCaseRequestDto.channelSource)

        Object.assign(updateCaseRequestDto, {
          channelName,
          channelDescription,
          channelThumbnail,
          subscriberCount,
          handleName,
        })
      }

      if (updateCaseRequestDto.recommendedVideoCaseIds && updateCaseRequestDto.type === 'video') {
        const recommendedVideoCases = updateCaseRequestDto.recommendedVideoCaseIds.map(id => {
          return { videoCaseId: updateCaseRequestDto[caseId], recommendedVideoCaseId: id }
        })

        await this.casesRepository.deleteRecommendedVideoCases(updateCaseRequestDto[caseId], transaction)
        await this.casesRepository.createRecommendedVideoCases(recommendedVideoCases, transaction)
      }

      await caseUpdater[updateCaseRequestDto.type](updateCaseRequestDto, transaction)

      await transaction.commit()

      const updatedCaseData = await caseFinder[updateCaseRequestDto.type](
        updateCaseRequestDto[`${updateCaseRequestDto.type}CaseId`],
      )

      return updatedCaseData
    } catch (err) {
      await transaction.rollback()
      throw ExceptionThrower(err)
    }
  }

  findCase = async findCaseRequestDto => {
    const caseFinder = {
      blog: id => this.casesRepository.findBlogCaseDetailByPk(id),
      video: id => this.casesRepository.findVideoCaseDetailByPk(id),
    }
    const caseProcessor = {
      blog: data => processingBlogCase(data),
      video: data => processingVideoCase(data),
    }

    const caseId = findCaseRequestDto.type === 'blog' ? 'blogCaseId' : 'videoCaseId'

    const caseData = await caseFinder[findCaseRequestDto.type](findCaseRequestDto[caseId])
    const processedCaseData = caseProcessor[findCaseRequestDto.type](caseData)

    delete processedCaseData.isLiked

    return processedCaseData
  }

  fetchCases = async (excelData, type) => {
    const indexFinder = {
      blog: () => this.casesRepository.findBlogCaseOrderIndex(),
      video: () => this.casesRepository.findVideoCaseOrderIndex(),
    }

    const prevOrderIndex = await indexFinder[type]()

    const casesPromise = []

    if (type === 'blog') {
      const fetchBlogCases = excelData.map(async data => {
        const { publishedAt, originalContentLength } = await this.fetchBlogContent(data.source)
        const orderIndex = getOrderIndex(prevOrderIndex.orderIndex, null)
        prevOrderIndex.dataValues.orderIndex = orderIndex

        const tagsData = await Promise.all(
          data.tags.map(async name => {
            const [tag] = await this.casesRepository.findOrCreateTags(name)
            return tag
          }),
        )

        data.BlogCaseTags = tagsData.map(tag => {
          return { tagId: tag.id }
        })

        return {
          ...data,
          publishedAt,
          originalContentLength,
          orderIndex,
        }
      })
      casesPromise.push(...fetchBlogCases)
    } else if (type === 'video') {
      const fetchVideoCases = excelData.map(async data => {
        const { publishedAt, thumbnail } = await getYoutubeVideoById(data.source)
        const { channelName, channelDescription, channelThumbnail, subscriberCount, handleName } =
          await getYoutubeChannelInfoById(data.channelSource)
        const orderIndex = getOrderIndex(prevOrderIndex.orderIndex, null)
        prevOrderIndex.dataValues.orderIndex = orderIndex

        const tagsData = await Promise.all(
          data.tags.map(async name => {
            const [tag] = await this.casesRepository.findOrCreateTags(name)
            return tag
          }),
        )

        data.VideoCaseTags = tagsData.map(tag => {
          return { tagId: tag.id }
        })

        return {
          ...data,
          publishedAt,
          thumbnail,
          channelName,
          channelDescription,
          channelThumbnail,
          subscriberCount,
          handleName,
          orderIndex,
        }
      })
      casesPromise.push(...fetchVideoCases)
    }

    return casesPromise
  }

  createCases = async createCasesRequestDto => {
    const casesCreateor = {
      blog: dto => this.casesRepository.bulkCreateBlogCases(dto),
      video: dto => this.casesRepository.bulkCreateVideoCases(dto),
    }
    const subcategoriesData = await this.categoriesRepository.getCategories()
    const excelData = await getExcelDataAndMapNamesToIds(
      createCasesRequestDto.type,
      createCasesRequestDto.filePath,
      subcategoriesData,
    )

    const fetchPromises = await this.fetchCases(excelData, createCasesRequestDto.type)

    const fetchCases = await Promise.all(fetchPromises)

    await casesCreateor[createCasesRequestDto.type](fetchCases)

    if (createCasesRequestDto.type === 'blog') {
      const urls = fetchCases.map(blogCase => blogCase.source)
      summarize(urls)
    }

    fs.unlink(createCasesRequestDto.filePath, err => {
      console.error(err)
    })

    return fetchCases
  }

  createMainCases = async (dto, type, maxCases, findCasesMethod, createCasesMethod) => {
    const mainCases = await this.casesRepository[findCasesMethod](dto.ip)

    const threshold = maxCases - mainCases.length

    if (threshold < dto.caseIds.length) throw new Conflict('최대 등록 개수를 초과하였습니다.')

    const maxOrderIndex = mainCases.length ? Math.max(...mainCases.map(caseItem => caseItem.orderIndex)) : 0

    const cases = dto.caseIds.map((id, index) => ({
      [`${type}CaseId`]: id,
      orderIndex: maxOrderIndex + index + 1,
    }))

    const createdCases = await this.casesRepository[createCasesMethod](cases)

    return createdCases
  }

  createMainLegalCases = createMainLegalCasesDto => {
    return this.createMainCases(
      createMainLegalCasesDto,
      'blog',
      this.maxMainLegalCases,
      'findMainLegalCases',
      'createMainLegalCases',
    )
  }

  createMainBlogCases = createMainBlogCasesDto => {
    return this.createMainCases(
      createMainBlogCasesDto,
      'blog',
      this.maxMainBlogCases,
      'findMainBlogCases',
      'createMainBlogCases',
    )
  }

  createMainVideoCases = createMainVideoCasesDto => {
    return this.createMainCases(
      createMainVideoCasesDto,
      'video',
      this.maxMainVideoCases,
      'findMainVideoCases',
      'createMainVideoCases',
    )
  }

  deleteMainCases = async (dto, deleteCaseMethod) => {
    return this.casesRepository[deleteCaseMethod](dto)
  }

  deleteMainLegalCases = async deleteMainLegalCasesDto => {
    return this.deleteMainCases(deleteMainLegalCasesDto, 'deleteMainLegalCases')
  }

  deleteMainBlogCases = async deleteMainBlogCasesDto => {
    return this.deleteMainCases(deleteMainBlogCasesDto, 'deleteMainBlogCases')
  }

  deleteMainVideoCases = async deleteMainVideoCasesDto => {
    return this.deleteMainCases(deleteMainVideoCasesDto, 'deleteMainVideoCases')
  }

  findMainCases = async (ip, type, method) => {
    const mainCases = await this.casesRepository[method](ip)

    const caseType = type === 'blog' ? 'BlogCases' : 'VideoCases'

    const cases = mainCases.map(mainCase => mainCase[caseType])

    return cases
  }

  findMainLegalCases = async ip => {
    return this.findMainCases(ip, 'blog', 'findMainLegalCases')
  }

  findMainBlogCases = async ip => {
    return this.findMainCases(ip, 'blog', 'findMainBlogCases')
  }

  findMainVideoCases = async ip => {
    return this.findMainCases(ip, 'video', 'findMainVideoCases')
  }

  searchMainCases = async searchMainCasesDto => {
    const mainCases = await this.casesRepository.search(searchMainCasesDto)

    return mainCases
  }

  //* UserPage
  findBlogCase = async blogCaseRequestDto => {
    const isViewed = await this.casesRepository.findBlogCaseView(blogCaseRequestDto)
    if (!isViewed) await this.casesRepository.createBlogCaseView(blogCaseRequestDto)
    const blogCaseData = await this.casesRepository.findBlogCaseById(blogCaseRequestDto)
    const processedBlogCaseData = processingBlogCase(blogCaseData)

    this.logsRepository.createUserLog('view', 'blog', blogCaseRequestDto.id, blogCaseRequestDto.ip)
    return processedBlogCaseData
  }

  findVideoCase = async videoCaseRequestDto => {
    const isViewed = await this.casesRepository.findVideoCaseView(videoCaseRequestDto)
    if (!isViewed) await this.casesRepository.createVideoCaseView(videoCaseRequestDto)
    const videoCaseData = await this.casesRepository.findVideoCaseById(videoCaseRequestDto)

    const videoCaseIds = [
      videoCaseData.id,
      ...videoCaseData.Recommendations.map(videoCase => videoCase.recommendedVideoCaseId),
    ]

    const randomVideoCaseRequestDto = {
      ids: videoCaseIds,
      ip: videoCaseRequestDto.ip,
      limit: 3 - videoCaseData.Recommendations.length,
      subcategoryId: videoCaseData.Subcategory.id,
    }

    const randomVideocasesPromise = await this.casesRepository.findRandomVideoCases(randomVideoCaseRequestDto)
    const randomVideoCases = processingRecommendedVideoCases(randomVideocasesPromise)

    const processedVideoCaseData = processingVideoCase(videoCaseData)
    processedVideoCaseData.RecommendedVideoCase.push(...randomVideoCases)

    this.logsRepository.createUserLog('view', 'video', videoCaseRequestDto.id, videoCaseRequestDto.ip)
    return processedVideoCaseData
  }

  toggleBlogCaseLike = async blogCaseLikeRequestDto => {
    const isLiked = await this.casesRepository.findBlogCaseLike(blogCaseLikeRequestDto)
    if (isLiked) {
      await this.casesRepository.deleteBlogCaseLike(blogCaseLikeRequestDto)
      this.logsRepository.createUserLog('unlike', 'blog', blogCaseLikeRequestDto.blogCaseId, blogCaseLikeRequestDto.ip)
      return 'unliked'
    }
    await this.casesRepository.createBlogCaseLike(blogCaseLikeRequestDto)
    this.logsRepository.createUserLog('like', 'blog', blogCaseLikeRequestDto.blogCaseId, blogCaseLikeRequestDto.ip)
    return 'liked'
  }

  toggleVideoCaseLike = async videoCaseLikeRequestDto => {
    const isLiked = await this.casesRepository.findVideoCaseLike(videoCaseLikeRequestDto)
    if (isLiked) {
      await this.casesRepository.deleteVideoCaseLike(videoCaseLikeRequestDto)
      this.logsRepository.createUserLog(
        'unlike',
        'video',
        videoCaseLikeRequestDto.videoCaseId,
        videoCaseLikeRequestDto.ip,
      )
      return 'unliked'
    }
    await this.casesRepository.createVideoCaseLike(videoCaseLikeRequestDto)
    this.logsRepository.createUserLog('like', 'video', videoCaseLikeRequestDto.videoCaseId, videoCaseLikeRequestDto.ip)
    return 'liked'
  }

  searchCases = async searchCasesRequestDto => {
    searchCasesRequestDto.limit = getLimit(searchCasesRequestDto.userAgent.isMobile, searchCasesRequestDto.type)

    const findCategories = await this.categoriesRepository.getCategories()
    const proccessedCategories = processingCategories(findCategories)
    const hasCategory = searchCategoriesByKeyword(proccessedCategories, searchCasesRequestDto.keyword)

    const { blogWhereClause, videoWhereClause } = getWhereClause(
      searchCasesRequestDto.keyword,
      searchCasesRequestDto.cursor,
      searchCasesRequestDto.cursorId,
      hasCategory,
    )

    searchCasesRequestDto.blogWhereClause = blogWhereClause
    searchCasesRequestDto.videoWhereClause = videoWhereClause

    const isBlog = searchCasesRequestDto.type === 'blog'
    const isFirst = !searchCasesRequestDto.cursor && !searchCasesRequestDto.cursorId

    if (isFirst) {
      this.logsRepository.createUserLog('search', 'all', searchCasesRequestDto.keyword, searchCasesRequestDto.ip)
    } else if (!isFirst) {
      this.logsRepository.createUserLog('search', searchCasesRequestDto.type, 'scroll', searchCasesRequestDto.ip)
    }

    if (searchCasesRequestDto.type) {
      const casesPromise = await this.casesRepository[getMethod(isFirst, isBlog)](searchCasesRequestDto)

      if (isFirst && casesPromise.count === 0) {
        searchCasesRequestDto.limit = getLimitWithoutCases(
          searchCasesRequestDto.userAgent.isMobile,
          searchCasesRequestDto.type,
        )

        const recommendedcasesPromise =
          await this.casesRepository[getMethod(isFirst, isBlog, false)](searchCasesRequestDto)

        const recommendedCases = isBlog
          ? processingBlogCases(recommendedcasesPromise)
          : processingVideoCases(recommendedcasesPromise)

        return {
          ...(isBlog ? { blogCaseCount: casesPromise.count } : { videoCaseCount: casesPromise.count }),
          ...(isBlog ? { recommendedBlogCases: recommendedCases } : { recommendedVideoCases: recommendedCases }),
          keywords: [],
        }
      }

      const cases = isBlog
        ? processingBlogCases(isFirst ? casesPromise.rows : casesPromise)
        : processingVideoCases(isFirst ? casesPromise.rows : casesPromise)

      const nextCursor = cases.length !== 0 ? cases[cases.length - 1].viewCount : null
      const nextCursorId = cases.length !== 0 ? cases[cases.length - 1].id : null
      const caseCount = isFirst ? casesPromise.count : null

      return {
        ...(isBlog ? caseCount && { blogCaseCount: caseCount } : caseCount && { videoCaseCount: caseCount }),
        nextCursor,
        nextCursorId,
        ...(isBlog ? { blogCases: cases } : { videoCases: cases }),
      }
    }

    const blogcasesPromise = await this.casesRepository.searchBlogCasesAndCount(searchCasesRequestDto)
    if (!searchCasesRequestDto.userAgent.isMobile) searchCasesRequestDto.limit = 4
    const videocasesPromise = await this.casesRepository.searchVideoCasesAndCount(searchCasesRequestDto)

    const blogCases = blogcasesPromise.count !== 0 ? processingBlogCases(blogcasesPromise.rows) : []
    const blogCaseCount = blogcasesPromise.count

    const videoCases = videocasesPromise.count !== 0 ? processingVideoCases(videocasesPromise.rows) : []
    const videoCaseCount = videocasesPromise.count

    return {
      blogCaseCount,
      videoCaseCount,
      ...((blogCaseCount === 0 || videoCaseCount === 0) && { keywords: [] }),
      blogCases,
      videoCases,
    }
  }
}

module.exports = CasesService
