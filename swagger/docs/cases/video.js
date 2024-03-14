module.exports = {
  '/cases/video/{videoCaseId}': {
    get: {
      tags: ['User'],
      summary: '영상 사례 상세 조회',
      description: '영상 사례 상세 조회',
      parameters: [
        {
          name: 'videoCaseId',
          in: 'path',
          description: '조회할 Case의 id',
          require: true,
          schema: {
            type: 'number',
          },
        },
      ],
      responses: {
        200: {
          description: '영상 사례 상세 조회 성공',
        },
      },
    },
  },
}
