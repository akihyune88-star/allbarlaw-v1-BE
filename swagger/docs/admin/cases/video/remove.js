module.exports = {
  '/admin/cases/video/remove': {
    delete: {
      tags: ['Admin'],
      summary: '영상 사례 삭제',
      description: '영상 사례 삭제 ( videoCaseIds )',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                videoCaseIds: {
                  type: 'array',
                  description: '삭제할 영상 사례의 id 배열',
                  example: [1, 2, 3, 4, 5],
                },
              },
            },
          },
        },
      },
      responses: {
        204: {
          description: '영상 사례 삭제 성공',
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
