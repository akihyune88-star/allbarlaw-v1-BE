module.exports = {
  '/admin/cases/blog/pick': {
    post: {
      tags: ['Admin'],
      summary: '블로그 사례 상단노출 등록',
      description: '블로그 사례 상단노출 등록',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                blogCaseIds: {
                  type: 'array',
                  description: '상단노출 등록할 사례 id 배열',
                  example: [1, 2, 3, 4, 5],
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '블로그 사례 상단노출 등록 성공',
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
        409: {
          description: '이미 상단노출된 블로그 사례를 추가할 경우',
        },
      },
    },
    delete: {
      tags: ['Admin'],
      summary: '블로그 사례 상단노출 해제',
      description: '블로그 사례 상단노출 해제',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                blogCaseIds: {
                  type: 'array',
                  description: '상단노출 해제할 사례 id 배열',
                  example: [1, 2, 3],
                },
              },
            },
          },
        },
      },
      responses: {
        204: {
          description: '블로그 사례 상단노출 해제 성공',
        },
        401: {
          $ref: '#/components/schemas/Unauthorized',
        },
        403: {
          $ref: '#/components/schemas/Forbidden',
        },
        404: {
          description: '상단노출 해제할 블로그 사례가 없을 경우',
        },
      },
    },
  },
}
