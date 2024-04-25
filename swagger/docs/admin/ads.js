module.exports = {
  '/admin/ads': {
    get: {
      tags: ['Admin'],
      summary: '모든 TEXT 광고 조회',
      description: '모든 TEXT 광고 조회',
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: '모든 TEXT 광고 조회 성공',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                ads: {
                  type: 'object',
                  properties: {
                    id: {
                      type: 'integer',
                      description: 'TEXT 광고 ID',
                      example: 1,
                    },
                    text: {
                      type: 'string',
                      description: 'TEXT 광고 내용',
                      example: '당신의 억울함, 올바로!',
                    },
                  },
                },
              },
            },
          },
        },
        401: {
          $ref: '#/components/schemas/Unauthorized',
        },
        403: {
          $ref: '#/components/schemas/Forbidden',
        },
      },
    },
    put: {
      tags: ['Admin'],
      summary: 'TEXT 광고 수정',
      description: 'TEXT 광고 수정',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              type: 'array',
              items: {
                oneOf: [
                  ...[1, 2, 3, 4, 5].map(id => {
                    return {
                      properties: {
                        id: {
                          type: 'integer',
                          description: 'TEXT 광고 ID',
                          example: id,
                        },
                        text: {
                          type: 'string',
                          description: 'TEXT 광고 내용',
                          example: '당신의 억울함, 올바로!',
                        },
                      },
                    }
                  }),
                ],
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: 'TEXT 광고 수정 성공',
        },
        401: {
          $ref: '#/components/schemas/Unauthorized',
        },
        403: {
          $ref: '#/components/schemas/Forbidden',
        },
      },
    },
    // post: {
    //   tags: ['Admin'],
    //   summary: 'TEXT 광고 등록',
    //   description: 'TEXT 광고 등록',
    //   security: [{ bearerAuth: [] }],
    //   requestBody: {
    //     content: {
    //       'application/json': {
    //         schema: {
    //           properties: {
    //             text: {
    //               type: 'string',
    //               description: 'TEXT 광고 내용',
    //               example: '당신의 억울함, 올바로!',
    //             },
    //           },
    //         },
    //       },
    //     },
    //   },
    //   responses: {
    //     201: {
    //       description: 'TEXT 광고 등록 성공',
    //     },
    //     401: {
    //       $ref: '#/components/schemas/Unauthorized',
    //     },
    //     403: {
    //       $ref: '#/components/schemas/Forbidden',
    //     },
    //   },
    // },
  },
}
