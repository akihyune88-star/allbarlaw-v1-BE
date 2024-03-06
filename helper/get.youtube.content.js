require('dotenv').config()
const { google } = require('googleapis')

const getYoutubeInfo = async url => {
  const youtube = google.youtube({
    version: 'v3',
    auth: process.env.YOUTUBE_DATA_API_KEY,
  })

  const splitedUrl = url.split('/')
  const videoId = splitedUrl[splitedUrl.length - 1]

  const youtubeVideoData = await youtube.videos.list({
    part: 'snippet',
    id: videoId,
  })

  const { channelId, publishedAt } = youtubeVideoData.data.items[0].snippet

  const youtubeChannelData = await youtube.channels.list({
    part: ['statistics', 'snippet'],
    id: channelId,
  })

  const { title, description, customUrl } = youtubeChannelData.data.items[0].snippet
  const imageUrl = youtubeChannelData.data.items[0].snippet.thumbnails?.default?.url
  const { subscriberCount } = youtubeChannelData.data.items[0].statistics

  return { title, description, handleName: customUrl, subscriberCount, publishedAt, imageUrl }
}

module.exports = getYoutubeInfo
