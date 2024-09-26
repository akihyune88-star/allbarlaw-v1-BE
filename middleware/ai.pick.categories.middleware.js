const requestIp = require('request-ip')
const { Op } = require('sequelize')
const { AIPick, VideoCase, BlogCase, BlogCaseTag, VideoCaseTag, Tag, sequelize } = require('../models')

const getRandomBlogCases = async subcategoryId => {
  const whereClause =
    subcategoryId === 'total' ? { completed: true, subcategoryId: { [Op.ne]: 1 } } : { completed: true, subcategoryId }

  const blogCases = await BlogCase.findAll({
    where: whereClause,
    include: [{ model: BlogCaseTag, attributes: ['id'], include: [{ model: Tag, attributes: ['name'] }] }],
    order: sequelize.random(),
    limit: 5,
    attributes: ['id', 'thumbnail', 'title', 'aiContent', 'subcategoryId'],
  })

  return blogCases
}

const getRandomVideoCases = async subcategoryId => {
  const whereClause = subcategoryId === 'total' ? { subcategoryId: { [Op.ne]: 1 } } : { subcategoryId }

  const videoCases = await VideoCase.findAll({
    where: whereClause,
    include: [{ model: VideoCaseTag, attributes: ['id'], include: [{ model: Tag, attributes: ['name'] }] }],
    order: sequelize.random(),
    limit: 5,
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

    const ip = requestIp.getClientIp(req)

    const isBlog = req.path.includes('blog')

    const aiPickData = await AIPick.findOne({ where: { ip }, attributes: ['subcategoryId'] })

    if (!aiPickData) {
      return next()
    }

    const cases = isBlog
      ? await getRandomBlogCases(aiPickData.subcategoryId)
      : await getRandomVideoCases(aiPickData.subcategoryId)

    const tags = extractTags(cases, isBlog)

    const processedCases = cases.map(caseData => {
      const { BlogCaseTags, VideoCaseTags, ...rest } = caseData.toJSON()
      return rest
    })

    req.aiCases = processedCases
    req.aiTags = tags

    return next()
  } catch (err) {
    console.error(err)
    return next(err)
  }
}
