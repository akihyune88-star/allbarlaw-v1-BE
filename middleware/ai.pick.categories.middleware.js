const requestIp = require('request-ip')
const { Op } = require('sequelize')
const { ViewLog, VideoCase, BlogCase, BlogCaseTag, VideoCaseTag, Tag, sequelize } = require('../models')

const getViewLogs = async ip => {
  const userLogs = await ViewLog.findAll({
    where: { ip },
    attributes: ['caseId'],
    raw: true,
  })

  if (userLogs.length === 0) return []

  return [...new Set(userLogs.map(log => log.caseId))]
}

const getSubcategoryId = async (caseId, isBlog) => {
  const caseModel = isBlog ? BlogCase : VideoCase
  const caseData = await caseModel.findOne({
    where: { id: caseId },
    attributes: ['subcategoryId'],
  })

  return caseData
}

const getTags = async (caseIds, isBlog) => {
  const tagModel = isBlog ? BlogCaseTag : VideoCaseTag

  const tags = await tagModel.findAll({
    where: { [`${isBlog ? 'blog' : 'video'}CaseId`]: { [Op.in]: caseIds } },
    include: [{ model: Tag, attributes: ['id'] }],
  })
  return tags.map(tag => tag.Tag.id)
}

const getPickBlogCases = async (tagIds, caseIds) => {
  const blogCases = await BlogCase.findAll({
    where: {
      id: { [Op.notIn]: caseIds },
    },
    include: [
      // 필터링을 위한 include (태그 데이터를 포함하지 않음)
      {
        model: BlogCaseTag,
        attributes: [], // 필요한 속성 없음
        include: [
          {
            model: Tag,
            attributes: [], // 필요한 속성 없음
            where: { id: { [Op.in]: tagIds } },
          },
        ],
        required: true, // 필터링 조건을 만족하는 경우만 포함
      },
      // 모든 태그를 포함하는 include
      {
        model: BlogCaseTag,
        include: [
          {
            model: Tag,
            attributes: ['name'], // 필요한 속성만 선택
          },
        ],
      },
    ],
    attributes: ['id', 'thumbnail', 'title', 'aiContent', 'subcategoryId'],
    order: sequelize.random(),
    limit: 10,
    // distinct: true, // 중복 제거
  })

  return blogCases.map(blogCase => blogCase.toJSON())
}

const getPickVideoCases = async (tagIds, caseIds) => {
  const videoCases = await VideoCase.findAll({
    where: {
      id: { [Op.notIn]: caseIds },
    },
    include: [
      // 필터링을 위한 include (태그 데이터를 포함하지 않음)
      {
        model: VideoCaseTag,
        attributes: [], // 실제 데이터는 포함하지 않음
        include: [
          {
            model: Tag,
            attributes: [], // 실제 데이터는 포함하지 않음
            where: { id: { [Op.in]: tagIds } },
          },
        ],
        required: true, // 필터링 조건을 만족하는 경우만 포함
      },
      // 모든 태그를 포함하는 include
      {
        model: VideoCaseTag,
        include: [
          {
            model: Tag,
            attributes: ['name'], // 필요한 속성만 선택
          },
        ],
      },
    ],
    attributes: [
      'id',
      'title',
      'thumbnail',
      'channelThumbnail',
      'channelName',
      'lawyerName',
      'subscriberCount',
      'subcategoryId',
    ],
    order: sequelize.random(),
    limit: 10,
    distinct: true, // 중복 제거
  })

  return videoCases.map(videoCase => videoCase.toJSON())
}

const getRandomBlogCases = async (subcategoryId, limit = 10) => {
  const whereClause =
    subcategoryId === 'total' ? { completed: true, subcategoryId: { [Op.ne]: 1 } } : { completed: true, subcategoryId }

  const blogCases = await BlogCase.findAll({
    where: whereClause,
    include: [{ model: BlogCaseTag, attributes: ['id'], include: [{ model: Tag, attributes: ['name'] }] }],
    order: sequelize.random(),
    limit,
    attributes: ['id', 'thumbnail', 'title', 'aiContent', 'subcategoryId'],
  })

  return blogCases
}

const getRandomVideoCases = async (subcategoryId, limit = 10) => {
  const whereClause = subcategoryId === 'total' ? { subcategoryId: { [Op.ne]: 1 } } : { subcategoryId }

  const videoCases = await VideoCase.findAll({
    where: whereClause,
    include: [{ model: VideoCaseTag, attributes: ['id'], include: [{ model: Tag, attributes: ['name'] }] }],
    order: sequelize.random(),
    limit,
    attributes: [
      'id',
      'title',
      'thumbnail',
      'channelThumbnail',
      'channelName',
      'lawyerName',
      'subscriberCount',
      'subcategoryId',
    ],
  })

  return videoCases
}

function extractTags(cases, isBlog) {
  const tagKey = isBlog ? 'BlogCaseTags' : 'VideoCaseTags'
  const tags = cases.flatMap(caseData => caseData[tagKey]?.map(tag => tag.Tag.name))
  return [...new Set(tags)]
}

module.exports = async (req, res, next) => {
  try {
    req.aiCases = []
    req.aiTags = []
    req.expand = true

    const ip = requestIp.getClientIp(req)

    const isBlog = req.path.includes('blog')

    const viewLogs = await getViewLogs(ip)

    if (viewLogs.length < 3) req.expand = false

    if (viewLogs.length === 0) {
      const subcategoryId = req.params.subcategoryId ?? req.query.subcategoryId ?? 'total'

      const cases = isBlog ? await getRandomBlogCases(subcategoryId) : await getRandomVideoCases(subcategoryId)

      const processedCases = cases.map(caseData => {
        const { BlogCaseTags, VideoCaseTags, ...rest } = caseData.toJSON()
        return rest
      })

      req.aiCases = processedCases
      req.aiTags = extractTags(cases, isBlog)
      return next()
    }

    const tags = await getTags(viewLogs, isBlog)
    const cases = isBlog ? await getPickBlogCases(tags, viewLogs) : await getPickVideoCases(tags, viewLogs)

    if (cases.length < 10) {
      const subcategoryId = req.params.subcategoryId ?? req.query.subcategoryId ?? 'total'

      const newCases = isBlog ? await getRandomBlogCases(subcategoryId) : await getRandomVideoCases(subcategoryId)

      const processedCases = newCases.map(caseData => {
        const { BlogCaseTags, VideoCaseTags, ...rest } = caseData.toJSON()
        return rest
      })

      req.aiCases = processedCases
      req.aiTags = extractTags(newCases, isBlog)
      return next()
    }

    const processedCases = cases.map(caseData => {
      const { BlogCaseTags, VideoCaseTags, ...rest } = caseData
      return rest
    })

    req.aiCases = processedCases
    req.aiTags = extractTags(cases, isBlog)

    return next()
  } catch (err) {
    console.error(err)
    return next(err)
  }
}
