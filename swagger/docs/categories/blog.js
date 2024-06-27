module.exports = {
  '/categories/{subcategoryId}/blog': {
    get: {
      tags: ['User'],
      summary: '블로그 사례 모음 조회',
      description: '블로그 사례 모음 조회',
      parameters: [
        {
          name: 'subcategoryId',
          in: 'path',
          description: '조회할 소분류 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
        {
          name: 'sort',
          in: 'query',
          description: '정렬 기준, [likesCount, viewCount, latest, recommended, newest, isCertified]',
          required: true,
          schema: {
            type: 'string',
          },
        },
        {
          name: 'order',
          in: 'query',
          description: '정렬 순서, [ASC, DESC]',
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
        },
        {
          name: 'cursorId',
          in: 'query',
          description: '페이지네이션을 위한 CursorId',
          required: false,
        },
      ],
      responses: {
        200: {
          description: '블로그 사례 모음 조회 성공',
        },
      },
    },
  },
  '/categories/blog': {
    get: {
      tags: ['User'],
      summary: '블로그 사례 전체 분류 조회',
      description: '블로그 사례 전체 분류 조회',
      parameters: [
        {
          name: 'sort',
          in: 'query',
          description: '정렬 기준, [likesCount, viewCount, latest, newest, isCertified]',
          required: true,
          schema: {
            type: 'string',
          },
        },
        {
          name: 'order',
          in: 'query',
          description: '정렬 순서, [ASC, DESC]',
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
        },
        {
          name: 'cursorId',
          in: 'query',
          description: '페이지네이션을 위한 CursorId',
          required: false,
        },
      ],
      responses: {
        200: {
          description: '블로그 사례 전체 분류 조회 성공',
        },
      },
    },
  },
}
