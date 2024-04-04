module.exports = {
  '/admin/cases/blog/{blogCaseId}/order': {
    patch: {
      tags: ['Admin'],
      summary: '블로그 사례 순서 변경',
      description: '블로그 사례 순서 변경',
      security: [
        {
          bearerAuth: [],
        },
      ],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          required: true,
          description: '순서 변경할 사례 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                prevOrderIndex: {
                  type: 'integer',
                  description: '이전 순서',
                  example: 'a0',
                  required: false,
                },
                nextOrderIndex: {
                  type: 'integer',
                  description: '다음 순서',
                  example: 'a1',
                  required: false,
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '블로그 사례 순서 변경 성공',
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
