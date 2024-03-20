module.exports = {
  '/cases/search': {
    get: {
      tags: ['User'],
      summary: '사례 검색',
      description: '사례 검색',
      parameters: [
        {
          name: 'keyword',
          in: 'query',
          description: '검색할 키워드',
          required: true,
          schema: {
            type: 'string',
          },
        },
        {
          name: 'type',
          in: 'query',
          description: '검색할 대상. (블로그 | 영상)',
          required: false,
          schema: {
            type: 'string',
          },
        },
        {
          name: 'cursor',
          in: 'query',
          description: '페이지네이션을 위한 Cursor',
          required: false,
          schema: {
            type: 'number',
          },
        },
        {
          name: 'cursorId',
          in: 'query',
          description: '페이지네이션을 위한 CursorId',
          required: false,
          schema: {
            type: 'number',
          },
        },
      ],
      responses: {
        200: {
          description: '사례 검색 성공',
        },
      },
    },
  },
}
