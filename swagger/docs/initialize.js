module.exports = {
  '/initialize': {
    get: {
      tags: ['User'],
      summary: '유저페이지 초기데이터 세팅',
      description: '데이터가 너무 길어서 예시 데이터는 생략 했습니다.',
      responses: {
        200: {
          description: '초기데이터 세팅 성공',
        },
      },
    },
  },
}
