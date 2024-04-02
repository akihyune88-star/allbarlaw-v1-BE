module.exports = {
  '/admin/cases/video/channel': {
    get: {
      tags: ['Admin'],
      summary: 'Youtube Channel 데이터 조회',
      description: 'Youtube Channel 데이터 조회',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'url',
          in: 'query',
          description: 'Youtube Channel의 URL',
          required: true,
          schema: {
            type: 'string',
          },
        },
      ],
      responses: {
        200: {
          description: 'Youtube Channel 데이터 조회 성공',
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
        404: {
          description: '존재하지 않는 Youtube Channel 일경우',
        },
      },
    },
  },
}
