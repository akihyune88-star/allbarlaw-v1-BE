module.exports = {
  '/cases/blog/{blogCaseId}': {
    get: {
      tags: ['User'],
      summary: '블로그 사례 상세 조회',
      description: '블로그 사례 상세 조회',
      parameters: [
        {
          name: 'blogCaseId',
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
          description: '블로그 사례 상세 조회 성공',
        },
      },
    },
  },
}
