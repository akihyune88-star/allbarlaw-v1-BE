module.exports = {
  '/admin/cases/video/pick': {
    post: {
      tags: ['Admin'],
      summary: '영상 사례 상단노출 등록',
      description: '영상 사례 상단노출 등록',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                videoCaseIds: {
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
          description: '영상 사례 상단노출 등록 성공',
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
          description: '이미 상단노출된 영상 사례를 추가할 경우',
        },
      },
    },
    delete: {
      tags: ['Admin'],
      summary: '영상 사례 상단노출 삭제',
      description: '영상 사례 상단노출 삭제',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                videoCaseIds: {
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
        200: {
          description: '영상 사례 상단노출 삭제 성공',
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
