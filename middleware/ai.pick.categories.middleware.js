const requestIp = require('request-ip')
const { Op } = require('sequelize')
const { ViewLog, VideoCase, BlogCase, BlogCaseTag, VideoCaseTag, Tag, sequelize } = require('../models')

const getViewLogs = async ip => {
  const userLogs = await ViewLog.findAll({
    where: { ip },
    attributes: ['caseId', 'type'],
    raw: true,
  })

  if (userLogs.length === 0) return []

  return [
    ...new Set(
      userLogs.map(log => {
        return {
          caseId: log.caseId,
          type: log.type,
        }
      }),
    ),
  ]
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
  // 먼저 필터에 맞는 BlogCase만 선택
  const blogCases = await BlogCase.findAll({
    where: {
      id: { [Op.notIn]: caseIds },
      completed: true,
    },
    include: [
      {
        model: BlogCaseTag,
        attributes: [],
        include: [
          {
            model: Tag,
            attributes: [],
            where: { id: { [Op.in]: tagIds } },
          },
        ],
        required: true,
      },
    ],
    attributes: ['id'],
  })

  const filteredBlogCaseIds = blogCases.map(blogCase => blogCase.id)

  const fullBlogCases = await BlogCase.findAll({
    where: {
      id: { [Op.in]: filteredBlogCaseIds },
    },
    include: [
      {
        model: BlogCaseTag,
        include: [
          {
            model: Tag,
            attributes: ['name'],
          },
        ],
      },
    ],
    attributes: ['id', 'thumbnail', 'title', 'aiContent', 'originalContentLength', 'subcategoryId'],
    order: sequelize.random(),
    limit: 10,
    distinct: true,
  })

  return fullBlogCases.map(blogCase => blogCase.toJSON())
}

const getPickVideoCases = async (tagIds, caseIds) => {
  const filteredVideoCases = await VideoCase.findAll({
    where: {
      id: { [Op.notIn]: caseIds },
    },
    include: [
      {
        model: VideoCaseTag,
        attributes: [],
        include: [
          {
            model: Tag,
            attributes: [],
            where: { id: { [Op.in]: tagIds } },
          },
        ],
        required: true,
      },
    ],
    attributes: ['id'],
  })

  const filteredVideoCaseIds = filteredVideoCases.map(videoCase => videoCase.id)

  const videoCasesWithAllTags = await VideoCase.findAll({
    where: {
      id: { [Op.in]: filteredVideoCaseIds },
    },
    include: [
      {
        model: VideoCaseTag,
        include: [
          {
            model: Tag,
            attributes: ['name'],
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

  return videoCasesWithAllTags.map(videoCase => videoCase.toJSON())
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
        if (isBlog) {
          const deleteWords = ['## 요약', '# 요약', '## 변호사 선임의 필요성', '# 변호사 선임의 필요성']
          const regex = new RegExp(deleteWords.join('|'), 'g')
          rest.aiContent = rest.aiContent.replace(regex, '')
        }
        return rest
      })

      req.aiCases = processedCases
      req.aiTags = extractTags(cases, isBlog)
      return next()
    }

    const [blogViewLogs, videoViewLogs] = viewLogs.reduce(
      (acc, log) => {
        if (log.type === 'blog') acc[0].push(log.caseId)
        else acc[1].push(log.caseId)
        return acc
      },
      [[], []],
    )

    const [blogTags, videoTags] = await Promise.all([getTags(blogViewLogs, isBlog), getTags(videoViewLogs, isBlog)])

    const tags = [...new Set(blogTags.concat(videoTags))]
    const cases = isBlog ? await getPickBlogCases(tags, viewLogs) : await getPickVideoCases(tags, viewLogs)

    if (cases.length < 10) {
      const subcategoryId = req.params.subcategoryId ?? req.query.subcategoryId ?? 'total'

      const newCases = isBlog ? await getRandomBlogCases(subcategoryId) : await getRandomVideoCases(subcategoryId)

      const processedCases = newCases.map(caseData => {
        const { BlogCaseTags, VideoCaseTags, ...rest } = caseData.toJSON()
        if (isBlog) {
          const deleteWords = ['## 요약', '# 요약', '## 변호사 선임의 필요성', '# 변호사 선임의 필요성']
          const regex = new RegExp(deleteWords.join('|'), 'g')
          rest.aiContent = rest.aiContent.replace(regex, '')
        }
        return rest
      })

      req.aiCases = processedCases
      req.aiTags = extractTags(newCases, isBlog)
      return next()
    }

    const processedCases = cases.map(caseData => {
      const { BlogCaseTags, VideoCaseTags, ...rest } = caseData
      if (isBlog) {
        const deleteWords = ['## 요약', '# 요약', '## 변호사 선임의 필요성', '# 변호사 선임의 필요성']
        const regex = new RegExp(deleteWords.join('|'), 'g')
        rest.aiContent = rest.aiContent.replace(regex, '')
      }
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
