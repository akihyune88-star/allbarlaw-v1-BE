require('dotenv').config()
const { google } = require('googleapis')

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

  const { title, description, customUrl } = youtubeChannelData.data.items[0].snippet
  const { subscriberCount } = youtubeChannelData.data.items[0].statistics
  //   const playlistId = youtubeChannelData.data.items[0].contentDetails.relatedPlaylists.uploads

  return {
    title,
    // playlistId,
    channelDescription: description,
    handleName: customUrl,
    subscriberCount,
  }
}

const getYoutubeVideoById = async url => {
  // URL에서 동영상 ID 추출
  const splitedUrl = url.split('v=')[1]
  const ampersandPosition = url.split('v=')[1].indexOf('&')
  const videoId = ampersandPosition !== -1 ? splitedUrl.substring(0, ampersandPosition) : splitedUrl

  const youtubeVideoData = await youtube.videos.list({
    part: 'snippet',
    id: videoId,
  })

  const publishedAt = youtubeVideoData.data.items[0].snippet
  return { publishedAt }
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
