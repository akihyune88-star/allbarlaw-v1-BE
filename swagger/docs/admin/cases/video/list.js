module.exports = {
  '/admin/cases/{subcategoryId}/video/list': {
    get: {
      tags: ['Admin'],
      summary: '영상 사례 전체 조회',
      description: '정렬 기준, [likesCount, viewCount, latest, recommended, newest]',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'sort',
          in: 'query',
          description: '정렬 기준',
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
          description: '영상 사례 전체 조회 성공',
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
  '/admin/cases/video/list/{videoCaseId}': {
    get: {
      tags: ['Admin'],
      summary: '영상 사례 상세 조회',
      description: '영상 사례 상세 조회',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'videoCaseId',
          in: 'path',
          required: true,
          description: '조회할 영상 사례 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
      responses: {
        200: {
          description: '영상 사례 상세 조회 성공',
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
