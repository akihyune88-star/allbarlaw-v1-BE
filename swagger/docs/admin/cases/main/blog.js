module.exports = {
  '/admin/cases/main/blog': {
    get: {
      tags: ['Admin'],
      summary: '메인 블로그 사례 목록 조회',
      description: '메인 블로그 사례 목록 조회',
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: 'Blog Case 목록 조회 성공',
        },
      },
    },
    post: {
      tags: ['Admin'],
      summary: '메인 블로그 사례 등록',
      description: '메인 블로그 사례 등록',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                caseIds: {
                  type: 'array',
                  description: '등록할 사례 Id 배열',
                  example: [1, 2, 3],
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: 'Blog Case 등록 성공',
        },
        400: {
          $ref: '#/components/schemas/ValidationError',
        },
        401: {
          $ref: '#/components/schemas/Unauthorized',
        },
      },
    },
    delete: {
      tags: ['Admin'],
      summary: '메인 블로그 사례 삭제',
      description: '메인 블로그 사례 삭제',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                caseIds: {
                  type: 'array',
                  description: '삭제할 사례 Id 배열',
                  example: [1, 2, 3],
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: 'Blog Case 삭제 성공',
        },
        401: {
          $ref: '#/components/schemas/Unauthorized',
        },
      },
    },
  },
}
