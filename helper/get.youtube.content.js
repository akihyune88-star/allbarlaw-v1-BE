require('dotenv').config()
const _ = require('lodash')
const { google } = require('googleapis')
const { NotFound } = require('./http.exception')

const youtube = google.youtube({
  version: 'v3',
  auth: process.env.YOUTUBE_DATA_API_KEY,
})

const getYoutubeChannelInfoById = async url => {
  const isObject = typeof url === 'object'
  const regex = /@([a-zA-Z0-9_]+)/
  const match = isObject ? url.text.match(regex) : url.match(regex)
  const handle = match ? match[0] : null

  const youtubeChannelData = await youtube.channels.list({
    part: ['statistics', 'snippet'],
    forHandle: handle,
  })

  if (_.isEmpty(youtubeChannelData.data.items)) throw new NotFound('존재하지 않는 Channel 입니다.')

  const { title, description, customUrl } = youtubeChannelData.data.items[0].snippet
  const channelThumbnail = youtubeChannelData.data.items[0].snippet.thumbnails.default.url
  const { subscriberCount } = youtubeChannelData.data.items[0].statistics

  return {
    channelName: title,
    channelDescription: description,
    handleName: customUrl,
    subscriberCount: +subscriberCount,
    channelThumbnail,
  }
}
const getThumbnail = thumbnail => {
  const resolutions = Object.keys(thumbnail)
  const maxResolution = resolutions[resolutions.length - 1]

  return thumbnail[maxResolution].url
}

const getYoutubeVideoById = async url => {
  const isObject = typeof url === 'object'

  const regex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/

  const match = isObject ? url.text.match(regex) : url.match(regex)
  const videoId = match ? match[1] : null

  const youtubeVideoData = await youtube.videos.list({
    part: 'snippet',
    id: videoId,
  })

  if (_.isEmpty(youtubeVideoData.data.items)) throw new NotFound('존재하지 않는 Video 경로 입니다.')

  const { publishedAt } = youtubeVideoData.data.items[0].snippet
  const thumbnail = getThumbnail(youtubeVideoData.data.items[0].snippet.thumbnails)
  return { publishedAt, thumbnail }
}

module.exports = { getYoutubeChannelInfoById, getYoutubeVideoById }
