module.exports = {
  '/admin/cases/blog/remove': {
    delete: {
      tags: ['Admin'],
      summary: '블로그 사례 삭제',
      description: '블로그 사례 삭제 ( blogCaseIds )',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                blogCaseIds: {
                  type: 'array',
                  description: '삭제할 블로그 사례의 id 배열',
                  example: [1, 2, 3, 4, 5],
                },
              },
            },
          },
        },
      },
      responses: {
        204: {
          description: '블로그 사례 삭제 성공',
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
