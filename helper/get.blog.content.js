const axios = require('axios')
const cheerio = require('cheerio')

const fetchBlogContent = async uri => {
  try {
    const splitedUri = uri.split('/').reverse()
    const logNo = splitedUri[0]
    const blogId = splitedUri[1]

    const blogUri = `https://blog.naver.com/PostView.naver?blogId=${blogId}&logNo=${logNo}`

    const blogContent = await axios.get(blogUri)
    // return getContent(blogContent.data)
    const $ = cheerio.load(blogContent.data)

    const items = $('div.se-main-container').text()

    const result = items.replace(/\n/g, '')

    return result
  } catch (err) {}
}

module.exports = { fetchBlogContent }
