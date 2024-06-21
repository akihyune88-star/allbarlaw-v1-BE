module.exports = {
  '/admin/categories/bulk': {
    post: {
      tags: ['Admin'],
      summary: '카테고리 등록 (다중)',
      description: '카테고리 등록 (다중)',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          in: 'query',
          name: 'page',
        },
      ],
      requestBody: {
        content: {
          'multipart/form-data': {
            schema: {
              type: 'object',
              properties: {
                file: {
                  type: 'string',
                  format: 'binary',
                  description: 'EXCEL FILE',
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '카테고리 등록 성공',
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
