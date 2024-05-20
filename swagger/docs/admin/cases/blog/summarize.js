module.exports = {
  '/admin/cases/blog/summarize/{blogCaseId}': {
    patch: {
      tags: ['Admin'],
      summary: '블로그 사례 요약',
      description: '블로그 사례 요약',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          required: true,
          description: '요약할 블로그 사례 id',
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
                source: {
                  type: 'string',
                  description: '요약할 블로그 사례 source',
                  example: 'https://blog.naver.com/youmen2as/223445358721',
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '블로그 사례 요약 요청 성공',
        },
        400: {
          $ref: '#/components/schemas/ValidationError',
        },
        401: {
          $ref: '#/components/schemas/Unauthorized',
        },
      },
    },
  },
}
