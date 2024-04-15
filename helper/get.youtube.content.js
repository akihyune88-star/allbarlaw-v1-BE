require('dotenv').config()
const _ = require('lodash')
const { google } = require('googleapis')
const { NotFound } = require('./http.exception')

const youtube = google.youtube({
  version: 'v3',
  auth: process.env.YOUTUBE_DATA_API_KEY,
})

const getYoutubeChannelInfoById = async url => {
  const splitedUrl = url.split('/')
  const handle = splitedUrl[splitedUrl.length - 1]

  const youtubeChannelData = await youtube.channels.list({
    part: ['statistics', 'snippet'],
    forHandle: handle,
  })

  if (_.isEmpty(youtubeChannelData.data.items)) throw new NotFound('존재하지 않는 Channel 입니다.')

  const { title, description, customUrl } = youtubeChannelData.data.items[0].snippet
  const channelThumbnail = youtubeChannelData.data.items[0].snippet.thumbnails.default.url
  const { subscriberCount } = youtubeChannelData.data.items[0].statistics
  //   const playlistId = youtubeChannelData.data.items[0].contentDetails.relatedPlaylists.uploads

  return {
    channelName: title,
    // playlistId,
    channelDescription: description,
    handleName: customUrl,
    subscriberCount: +subscriberCount,
    channelThumbnail,
  }
}

const getYoutubeVideoById = async url => {
  const regex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/

  const match = url.match(regex)
  const videoId = match ? match[1] : null

  const youtubeVideoData = await youtube.videos.list({
    part: 'snippet',
    id: videoId,
  })

  if (_.isEmpty(youtubeVideoData.data.items)) throw new NotFound('존재하지 않는 Video 경로 입니다.')

  const { publishedAt } = youtubeVideoData.data.items[0].snippet
  const thumbnail = youtubeVideoData.data.items[0].snippet.thumbnails.default.url
  return { publishedAt, thumbnail }
}
// const getAllYoutubeVideoIdByPlaylistId = async playlistId => {
//   let nextPageToken = ''
//   const videoIds = []
//   do {
//     const youtubePlaylistData = await youtube.playlistItems.list({
//       part: ['contentDetails'],
//       playlistId,
//       maxResults: 50,
//       pageToken: nextPageToken === 'start' ? null : nextPageToken,
//     })
//     videoIds.push(youtubePlaylistData.data.items.map(item => item.contentDetails.videoId))
//     nextPageToken = youtubePlaylistData.data.nextPageToken
//   } while (nextPageToken)

//   return videoIds
// }

// const getAllYoutubeVideoByVidoeIds = async videoIds => {
//   const result = []

//   for (let i = 0; i < videoIds.length; i++) {
//     const youtubeVidoesData = await youtube.videos.list({
//       part: ['snippet', 'statistics'],
//       id: videoIds[i].join(','),
//     })

//     youtubeVidoesData.data.items.forEach(item => {
//       result.push({
//         title: item.snippet.title,
//         publishedAt: item.snippet.publishedAt,
//         viewCount: item.statistics.viewCount,
//         likeCount: item.statistics.likeCount || '0',
//       })
//     })
//   }
//   return result
// }

module.exports = { getYoutubeChannelInfoById, getYoutubeVideoById }
