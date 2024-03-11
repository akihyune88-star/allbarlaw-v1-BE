module.exports = {
  '/initialize': {
    get: {
      tags: ['User'],
      summary: '유저페이지 초기데이터 세팅',
      description: '유저페이지 초기데이터 세팅',
      responses: {
        200: {
          description: '초기데이터 세팅 성공',
        },
      },
    },
  },
}
