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
      blog: subcategoryId => this.casesRepository.findBlogCaseOrderIndex(subcategoryId),
      video: subcategoryId => this.casesRepository.findVideoCaseOrderIndex(subcategoryId),
    }
    const orderIndexObj = {}
    // Object.keys(obj).length === 0;

    if (type === 'blog') {
      const fetchBlogCases = []
      for (let i = 0; i < excelData.length; i++) {
        const data = excelData[i]
        const sourceType = typeof data.source === 'object'
        const emailType = typeof data.lawyerEmail === 'object'
        const titleType = typeof data.title === 'object'

        data.source = sourceType ? data.source.text?.trim() : data.source?.trim()
        data.lawyerEmail = emailType ? data.lawyerEmail.text?.trim() : data.lawyerEmail?.trim()
        data.title = titleType ? data.title.text?.trim() : data.title?.trim()

        const isMobile = data.source.includes('m.blog.naver')

        data.source = isMobile ? data.source.replace('m.blog.naver', 'blog.naver') : data.source

        const prevOrderIndex = orderIndexObj[data.subcategoryId]
          ? { id: data.subcategoryId, 'BlogCases.orderIndex': orderIndexObj[data.subcategoryId] }
          : await indexFinder[type](data.subcategoryId)

        const clonePrevOrderIndex = { ...prevOrderIndex }
        const { publishedAt, originalContentLength } = await this.fetchBlogContent(data.source)
        const orderIndex = getOrderIndex(clonePrevOrderIndex['BlogCases.orderIndex'], null)
        orderIndexObj[data.subcategoryId] = orderIndex
        clonePrevOrderIndex['BlogCases.orderIndex'] = orderIndex

        const tagsData = await Promise.all(
          data.tags.map(async name => {
            const [tag] = await this.casesRepository.findOrCreateTags(name.trim())
            return tag
          }),
        )

        data.BlogCaseTags = tagsData.map(tag => {
          return { tagId: tag.id }
        })

        fetchBlogCases.push({
          ...data,
          publishedAt,
          originalContentLength,
          orderIndex,
        })
      }
      return fetchBlogCases
    }

    if (type === 'video') {
      const fetchVideoCases = []

      for (let i = 0; i < excelData.length; i++) {
        const data = excelData[i]
        const sourceType = typeof data.source === 'object'
        const channelSourceType = typeof data.channelSource === 'object'
        const emailType = typeof data.lawyerEmail === 'object'

        data.source = sourceType ? data.source.text?.trim() : data.source?.trim()
        data.channelSource = channelSourceType ? data.channelSource.text?.trim() : data.channelSource?.trim()
        data.lawyerEmail = emailType ? data.lawyerEmail.text?.trim() : data.lawyerEmail?.trim()

        const prevOrderIndex = orderIndexObj[data.subcategoryId]
          ? { id: data.subcategoryId, 'BlogCases.orderIndex': orderIndexObj[data.subcategoryId] }
          : await indexFinder[type](data.subcategoryId)

        const { publishedAt, thumbnail } = await getYoutubeVideoById(data.source)
        const { channelName, channelDescription, channelThumbnail, subscriberCount, handleName } =
          await getYoutubeChannelInfoById(data.channelSource)

        const clonePrevOrderIndex = { ...prevOrderIndex }
        const orderIndex = getOrderIndex(clonePrevOrderIndex['BlogCases.orderIndex'], null)
        orderIndexObj[data.subcategoryId] = orderIndex
        clonePrevOrderIndex['BlogCases.orderIndex'] = orderIndex

        const tagsData = await Promise.all(
          data.tags.map(async name => {
            const [tag] = await this.casesRepository.findOrCreateTags(name.trim())
            return tag
          }),
        )

        data.VideoCaseTags = tagsData.map(tag => {
          return { tagId: tag.id }
        })

        fetchVideoCases.push({
          ...data,
          publishedAt,
          thumbnail,
          channelName,
          channelDescription,
          channelThumbnail,
          subscriberCount,
          handleName,
          orderIndex,
        })
      }
      return fetchVideoCases
    }
  }

  createCases = async createCasesRequestDto => {
    const casesCreateor = {
      blog: dto => this.casesRepository.bulkCreateBlogCases(dto),
      video: dto => this.casesRepository.bulkCreateVideoCases(dto),
    }
    const subcategoriesData = await this.categoriesRepository.getCategories()
    const excelData = await getExcelDataAndMapNamesToIds(
      createCasesRequestDto.type,
      createCasesRequestDto.page,
      createCasesRequestDto.filePath,
      subcategoriesData,
    )

    const fetchCases = await this.fetchCases(excelData, createCasesRequestDto.type)

    await casesCreateor[createCasesRequestDto.type](fetchCases)

    if (createCasesRequestDto.type === 'blog') {
      const urls = fetchCases.map(blogCase => blogCase.source)

      summarize(urls)
    }

    fs.unlink(createCasesRequestDto.filePath, err => {
      // console.error(err)
    })

    return 'OK'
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
    const transaction = await sequelize.transaction()
    try {
      const isViewed = await this.casesRepository.findBlogCaseView(blogCaseRequestDto, transaction)
      if (!isViewed) {
        const createdView = await this.casesRepository.createBlogCaseView(blogCaseRequestDto, transaction)
        await sequelize.models.BlogCase.increment('viewCount', {
          by: 1,
          where: { id: createdView.blogCaseId },
          transaction,
        })
      }
      const blogCaseData = await this.casesRepository.findBlogCaseById(blogCaseRequestDto, transaction)
      const processedBlogCaseData = processingBlogCase(blogCaseData)
      processedBlogCaseData.aiCases = blogCaseRequestDto.aiCases
      processedBlogCaseData.aiTags = blogCaseRequestDto.aiTags

      await transaction.commit()

      return processedBlogCaseData
    } catch (err) {
      await transaction.rollback()
      throw ExceptionThrower(err)
    }
  }

  findVideoCase = async videoCaseRequestDto => {
    const isViewed = await this.casesRepository.findVideoCaseView(videoCaseRequestDto)
    if (!isViewed) {
      const createdVuew = await this.casesRepository.createVideoCaseView(videoCaseRequestDto)
      await sequelize.models.VideoCase.increment('viewCount', {
        by: 1,
        where: { id: createdVuew.videoCaseId },
      })
    }
    const videoCaseData = await this.casesRepository.findVideoCaseById(videoCaseRequestDto)
    const videoCaseIds = [
      videoCaseData.id,
      ...videoCaseData.Recommendations.map(videoCase => videoCase.recommendedVideoCaseId),
    ]

    //* TODO: 삭제될 로직
    const randomVideoCaseRequestDto = {
      ids: videoCaseIds,
      ip: videoCaseRequestDto.ip,
      limit: 3 - videoCaseData.Recommendations.length,
      subcategoryId: videoCaseData.Subcategory.id,
    }
    const randomVideocasesPromise = await this.casesRepository.findRandomVideoCases(randomVideoCaseRequestDto)
    const randomVideoCases = processingRecommendedVideoCases(randomVideocasesPromise)
    //*

    const processedVideoCaseData = processingVideoCase(videoCaseData)
    processedVideoCaseData.aiCases = videoCaseRequestDto.aiCases
    processedVideoCaseData.aiTags = videoCaseRequestDto.aiTags

    //* TODO: 삭제될 로직
    processedVideoCaseData.RecommendedVideoCase.push(...randomVideoCases)

    return processedVideoCaseData
  }

  toggleBlogCaseLike = async blogCaseLikeRequestDto => {
    const transaction = await sequelize.transaction()

    try {
      const isLiked = await this.casesRepository.findBlogCaseLike(blogCaseLikeRequestDto, transaction)
      if (isLiked) {
        await Promise.all([
          this.casesRepository.deleteBlogCaseLike(blogCaseLikeRequestDto, transaction),
          sequelize.models.BlogCase.decrement('likesCount', {
            by: 1,
            where: { id: blogCaseLikeRequestDto.blogCaseId },
            transaction,
          }),
        ])
        await transaction.commit()
        return 'unliked'
      }
      await Promise.all([
        this.casesRepository.createBlogCaseLike(blogCaseLikeRequestDto, transaction),
        sequelize.models.BlogCase.increment('likesCount', {
          by: 1,
          where: { id: blogCaseLikeRequestDto.blogCaseId },
          transaction,
        }),
      ])
      await transaction.commit()
      return 'liked'
    } catch (err) {
      await transaction.rollback()
      throw ExceptionThrower(err)
    }
  }

  toggleVideoCaseLike = async videoCaseLikeRequestDto => {
    const transaction = await sequelize.transaction()

    try {
      const isLiked = await this.casesRepository.findVideoCaseLike(videoCaseLikeRequestDto, transaction)
      if (isLiked) {
        await Promise.all([
          this.casesRepository.deleteVideoCaseLike(videoCaseLikeRequestDto, transaction),
          sequelize.models.VideoCase.decrement('likesCount', {
            by: 1,
            where: { id: videoCaseLikeRequestDto.videoCaseId },
            transaction,
          }),
        ])
        await transaction.commit()
        return 'unliked'
      }
      await Promise.all([
        this.casesRepository.createVideoCaseLike(videoCaseLikeRequestDto, transaction),
        sequelize.models.VideoCase.increment('likesCount', {
          by: 1,
          where: { id: videoCaseLikeRequestDto.videoCaseId },
          transaction,
        }),
      ])
      await transaction.commit()
      return 'liked'
    } catch (err) {
      await transaction.rollback()
      throw ExceptionThrower(err)
    }
  }

  searchCases = async searchCasesRequestDto => {
    const { userAgent, type, keyword, cursor, cursorId } = searchCasesRequestDto
    const { isMobile } = userAgent

    const isBlog = type === 'blog'
    const isFirst = !cursor && !cursorId

    searchCasesRequestDto.limit = getLimit(isMobile, type)

    const categories = processingCategories(await this.categoriesRepository.getCategories())
    const hasCategory = searchCategoriesByKeyword(categories, keyword)

    const whereClause = getWhereClause(keyword, cursor, cursorId, hasCategory)
    Object.assign(searchCasesRequestDto, whereClause)

    if (type) {
      return this.handleTypedSearch(searchCasesRequestDto, isBlog, isFirst)
    }

    return this.handleGeneralSearch(searchCasesRequestDto, isMobile)
  }

  handleTypedSearch = async (dto, isBlog, isFirst) => {
    const method = getMethod(isFirst, isBlog)
    const casesPromise = await this.casesRepository[method](dto)

    if (isFirst && casesPromise.count === 0) {
      return this.handleEmptyTypedSearch(dto, isBlog)
    }

    const cases = this.processTypedCases(casesPromise, isBlog, isFirst)
    return this.buildTypedSearchResult(cases, casesPromise.count, isBlog, isFirst)
  }

  handleEmptyTypedSearch = async (dto, isBlog) => {
    dto.limit = getLimitWithoutCases(dto.userAgent.isMobile, dto.type)
    const method = getMethod(true, isBlog, false)
    const recommendedCasesPromise = await this.casesRepository[method](dto)
    const recommendedCases = this.processTypedCases(recommendedCasesPromise, isBlog, false)

    return {
      [`${isBlog ? 'blog' : 'video'}CaseCount`]: 0,
      [`recommended${isBlog ? 'Blog' : 'Video'}Cases`]: recommendedCases,
      keywords: [],
    }
  }

  handleGeneralSearch = async (dto, isMobile) => {
    const [blogCasesPromise, videoCasesPromise] = await Promise.all([
      this.casesRepository.searchBlogCasesAndCount({ ...dto, limit: 5 }),
      this.casesRepository.searchVideoCasesAndCount({ ...dto, limit: 6 }),
    ])

    const blogCases = this.processTypedCases(blogCasesPromise, true, true)
    const videoCases = this.processTypedCases(videoCasesPromise, false, true)

    return {
      blogCaseCount: blogCasesPromise.count,
      videoCaseCount: videoCasesPromise.count,
      ...((!blogCasesPromise.count || !videoCasesPromise.count) && { keywords: [] }),
      blogCases,
      videoCases,
    }
  }

  processTypedCases = (casesPromise, isBlog, isFirst) => {
    const cases = isFirst ? casesPromise.rows : casesPromise
    return isBlog ? processingBlogCases(cases) : processingVideoCases(cases)
  }

  buildTypedSearchResult = (cases, count, isBlog, isFirst) => {
    const caseType = isBlog ? 'blog' : 'video'
    return {
      ...(isFirst && { [`${caseType}CaseCount`]: count }),
      nextCursor: cases.length ? cases[cases.length - 1].viewCount : null,
      nextCursorId: cases.length ? cases[cases.length - 1].id : null,
      [`${caseType}Cases`]: cases,
    }
  }

  findAllUrls = async () => {
    return this.casesRepository.findAllUrls()
  }
}

module.exports = CasesService
