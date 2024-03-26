require('dotenv').config()
const axios = require('axios')

const summarize = async url => {
  const summarizeUrl = process.env.BLOG_SUMMARIZE_URL
  const result = await axios.post(summarizeUrl, [url])
  return result
}

module.exports = { summarize }
