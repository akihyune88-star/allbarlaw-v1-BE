const requestIp = require('request-ip')
const { Op } = require('sequelize')
const { AIPick, UserLog, VideoCase, BlogCase, BlogCaseTag, VideoCaseTag, Tag, sequelize } = require('../models')

const isUniformArray = arr => arr.every(val => val === arr[0])

const getSubcateogires = async (caseIds, isBlog) => {
  const caseModel = isBlog ? BlogCase : VideoCase
  const subcategories = await caseModel.findAll({
    where: { id: { [Op.in]: caseIds } },
    attributes: ['subcategoryId'],
  })

  return subcategories.map(subcategory => subcategory.subcategoryId)
}

const getRandomBlogCases = async subcategoryId => {
  const whereClause =
    subcategoryId === 'total' ? { completed: true, subcategoryId: { [Op.ne]: 1 } } : { completed: true, subcategoryId }

  const blogCases = await BlogCase.findAll({
    where: whereClause,
    include: [{ model: BlogCaseTag, attributes: ['id'], include: [{ model: Tag, attributes: ['name'] }] }],
    order: sequelize.random(),
    limit: 5,
    attributes: ['id', 'thumbnail', 'title', 'aiContent', 'subcategoryId', 'originalContentLength'],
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

    const caseId = req.params.blogCaseId || req.params.videoCaseId

    const userLogs = await UserLog.findAll({
      where: { ip, screen: { [Op.like]: '%cases%' } },
      attributes: ['parameter', 'query', 'screen'],
      order: [['timestamps', 'DESC']],
      limit: 2,
      raw: true,
    })

    const { videoCaseIds, blogCaseIds } = userLogs.reduce(
      (acc, userLog) => {
        const parameter = JSON.parse(userLog.parameter)
        if ('blogCaseId' in parameter) {
          acc.blogCaseIds.push(parameter.blogCaseId)
        } else {
          acc.videoCaseIds.push(parameter.videoCaseId)
        }

        return acc
      },
      { videoCaseIds: [], blogCaseIds: [] },
    )

    if (isBlog) blogCaseIds.unshift(caseId)
    else videoCaseIds.unshift(caseId)

    if ([...videoCaseIds, ...blogCaseIds].length < 3) return next()

    const subcategories = await Promise.all([
      getSubcateogires(blogCaseIds, true),
      getSubcateogires(videoCaseIds, false),
    ])

    const visitCategories = subcategories.flat()

    const isSomeCategories = isUniformArray(visitCategories)

    if (isSomeCategories) {
      const aiPick = await AIPick.findOne({ where: { ip } })
      const subcategoryId = visitCategories[0]

      if (!aiPick) {
        await AIPick.create({ ip, subcategoryId })
      } else {
        await aiPick.update({ subcategoryId })
      }
    }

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
      if (isBlog) {
        const deleteWords = ['## 요약', '# 요약', '## 변호사 선임의 필요성', '# 변호사 선임의 필요성']
        const regex = new RegExp(deleteWords.join('|'), 'g')
        rest.aiContent = rest.aiContent.replace(regex, '')
      }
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
