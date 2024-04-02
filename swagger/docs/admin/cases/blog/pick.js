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
  },
  '/admin/cases/blog/pick/{blogCaseId}': {
    patch: {
      tags: ['Admin'],
      summary: '블로그 사례 상단노출 순서 변경',
      description: '블로그 사례 상단노출 순서 변경',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          required: true,
          description: '상단노출 수정할 사례 id',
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
                  example: 1,
                  required: false,
                },
                nextOrderIndex: {
                  type: 'integer',
                  description: '다음 순서',
                  example: 2,
                  required: false,
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '블로그 사례 상단노출 수정 성공',
        },
        404: {
          description: '상단노출 수정할 블로그 사례가 없을 경우',
        },
      },
    },
    delete: {
      tags: ['Admin'],
      summary: '블로그 사례 상단노출 해제',
      description: '블로그 사례 상단노출 해제',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          required: true,
          description: '상단노출 해제할 사례 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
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
