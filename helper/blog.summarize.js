require('dotenv').config()
const axios = require('axios')

const summarize = async url => {
  const summarizeUrl = process.env.BLOG_SUMMARIZE_URL
  const result = await axios
    .post(summarizeUrl, url)
    .then()
    .catch(err => {
      console.error(err)
    })
  return result
}

module.exports = { summarize }
