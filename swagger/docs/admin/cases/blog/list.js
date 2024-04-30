module.exports = {
  '/admin/cases/{subcategoryId}/blog/list': {
    get: {
      tags: ['Admin'],
      summary: '블로그 사례 전체 조회',
      description: '블로그 사례 전체 조회',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'sort',
          in: 'query',
          description: '정렬 기준, [likesCount, viewCount, latest, recommended, newest]',
          schema: {
            type: 'string',
            example: 'likesCount',
          },
        },
        {
          name: 'subcategoryId',
          in: 'path',
          required: true,
          description: '소분류의 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
      responses: {
        200: {
          description: '블로그 사례 전체 조회 성공',
        },
        401: {
          $ref: '#/components/schemas/Unauthorized',
        },
        403: {
          $ref: '#/components/schemas/Forbidden',
        },
      },
    },
  },
  '/admin/cases/blog/list/{blogCaseId}': {
    get: {
      tags: ['Admin'],
      summary: '블로그 사례 상세 조회',
      description: '블로그 사례 상세 조회',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          required: true,
          description: '조회할 블로그 사례 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
      responses: {
        200: {
          description: '블로그 사례 상세 조회 성공',
        },
        400: {
          $ref: '#/components/schemas/ValidationError',
        },
        401: {
          $ref: '#/components/schemas/Unauthorized',
        },
        403: {
          $ref: '#/components/schemas/Forbidden',
        },
      },
    },
  },
}
