const axios = require('axios')
const cheerio = require('cheerio')
const rateLimit = require('axios-rate-limit')
const { NotFound } = require('./http.exception')
const ExceptionThrower = require('./http.exception.thrower')

const http = rateLimit(axios.create(), { maxRequests: 10, perMilliseconds: 1000, maxRPS: 10 })
const calculateTimeAgo = time => {
  const hoursAgo = parseInt(time.match(/\d+/)[0], 10)

  const now = new Date()

  const timeAgo = new Date(now.valueOf() - hoursAgo * 60 * 60 * 1000)

  return timeAgo
}

//* TODO: 썸네일 파싱하기.
const fetchBlogContent = async url => {
  try {
    const isObject = typeof url === 'object'
    const splitedUri = isObject ? url.text.split('/').reverse() : url.split('/').reverse()
    const logNo = splitedUri[0]
    const blogId = splitedUri[1]

    const blogUri = `https://blog.naver.com/PostView.naver?blogId=${blogId}&logNo=${logNo}`

    const blogContent = await http.get(blogUri)

    // return getContent(blogContent.data)
    const $ = cheerio.load(blogContent.data)

    const items = $('div.se-main-container').text()
    // const thumbnail = $('meta[property="og:image"]').attr('content')
    const publishDate = $('.se_publishDate').text()

    const publishedAt = publishDate.indexOf('시간') >= 0 ? calculateTimeAgo(publishDate) : publishDate

    const originalContent = items.replace(/\s+/g, ' ').trim()

    // if (!originalContent.length) throw new NotFound('유효하지 않은 블로그 입니다.')
    if (!originalContent.length) throw new NotFound(blogContent)

    // const content = items.replace(/\n/g, '').replace(/ /g, '')

    return { publishedAt, originalContentLength: originalContent.length, source: url }
  } catch (err) {
    if (err.response) throw new NotFound(err)
    throw ExceptionThrower(err)
  }
}

module.exports = { fetchBlogContent }
