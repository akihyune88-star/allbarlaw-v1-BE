module.exports = {
  '/cases/blog/{blogCaseId}/like': {
    put: {
      tags: ['User'],
      summary: '블로그 사례 공감',
      description: '블로그 사례 공감',
      parameters: [
        { name: 'blogCaseId', in: 'path', description: '공감할 Case의 id', require: true, schema: { type: 'number' } },
      ],
      responses: {
        200: {
          description: '블로그 사례 공감 성공',
        },
      },
    },
  },
}
