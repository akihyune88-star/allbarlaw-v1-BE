const axios = require('axios')
const cheerio = require('cheerio')

//* TODO: 썸네일 파싱하기.
const fetchBlogContent = async uri => {
  const splitedUri = uri.split('/').reverse()
  const logNo = splitedUri[0]
  const blogId = splitedUri[1]

  const blogUri = `https://blog.naver.com/PostView.naver?blogId=${blogId}&logNo=${logNo}`

  const blogContent = await axios.get(blogUri)
  // return getContent(blogContent.data)
  const $ = cheerio.load(blogContent.data)

  const items = $('div.se-main-container').text()
  const thumbnail = $('meta[property="og:image"]').attr('content')
  const publishDate = new Date($('.se_publishDate').text())

  const content = items.replace(/\s+/g, ' ').trim()

  // const content = items.replace(/\n/g, '').replace(/ /g, '')

  return { thumbnail, publishDate, content }
}

module.exports = { fetchBlogContent }
