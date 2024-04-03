module.exports = {
  '/admin/users/{adminId}/password': {
    patch: {
      tags: ['Admin'],
      summary: '관리자 비밀번호 수정',
      description: '관리자 비밀번호 수정',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'adminId',
          in: 'path',
          description: 'Admin ID',
          required: true,
          schema: {
            type: 'string',
          },
        },
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                password: {
                  type: 'string',
                  example: 'testtest',
                },
                newPassword: {
                  type: 'string',
                  example: 'testtest2',
                },
                repeatNewPassword: {
                  type: 'string',
                  example: 'testtest2',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '비밀번호 수정 성공',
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
          description: 'Conflict',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  errorMessage: {
                    type: 'string',
                    example: '이전 비밀번호와 새로운 비밀번호가 일치합니다.',
                  },
                },
              },
            },
          },
        },
        422: {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  errorMessage: {
                    type: 'string',
                    example: '새로운 비밀번호가 일치하지 않습니다.',
                  },
                },
              },
            },
          },
        },
        428: {
          description: 'Precondition Required',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  errorMessage: {
                    type: 'string',
                    example: '기존 비밀번호가 일치하지 않습니다.',
                  },
                },
              },
            },
          },
        },
        500: {
          description: 'Server error',
        },
      },
    },
  },
}
