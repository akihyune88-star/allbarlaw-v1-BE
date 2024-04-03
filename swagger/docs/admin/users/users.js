module.exports = {
  '/admin/users': {
    get: {
      tags: ['Admin'],
      summary: '관리자 리스트 조회',
      description: '관리자 리스트 조회',
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: '관리자 리스트 조회 성공',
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
  '/admin/users/{adminId}': {
    patch: {
      tags: ['Admin'],
      summary: '관리자 수정',
      description: '관리자 수정 (account, email, name, enabled, identifiers, roleId) 모든 값은 필수값입니다.',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'adminId',
          in: 'path',
          description: '수정할 관리자의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                account: {
                  type: 'string',
                  description: '관리자의 계정',
                  example: 'test',
                },
                name: {
                  type: 'string',
                  description: '관리자의 이름',
                  example: '신중완',
                },
                email: {
                  type: 'string',
                  description: '관리자의 이메일',
                  example: 'f1rstid@a-mae.ai',
                },
                enabled: {
                  type: 'boolean',
                  description: '관리자 계정 활성여부',
                  example: true,
                },
                roleId: {
                  type: 'number',
                  description: '관리자 역할의 DB 의 고유한 id',
                  example: 1,
                },
                permissions: {
                  type: 'array',
                  description: '부여할 권한 리스트',
                  example: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '관리자 수정 성공',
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
    delete: {
      tags: ['Admin'],
      summary: '관리자 삭제',
      description: '관리자 삭제',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'adminId',
          in: 'path',
          description: '수정할 관리자의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
      ],
      responses: {
        200: {
          description: '관리자 삭제 성공',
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
          description: '이미 존재하는 Account 일경우.',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  errorMessage: {
                    type: 'string',
                    example: '이미 존재하는 계정 입니다.',
                  },
                },
              },
            },
          },
        },
      },
    },
  },
}
