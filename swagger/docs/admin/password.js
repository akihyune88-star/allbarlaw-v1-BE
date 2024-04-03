module.exports = {
  '/admin/{adminId}/password': {
    patch: {
      tags: ['Admin'],
      summary: '관리자 비밀번호 수정',
      description: '관리자 비밀번호 수정',
      operationId: 'changePassword',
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
          description: 'Change password successfully',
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
        500: {
          description: 'Server error',
        },
      },
    },
  },
}
