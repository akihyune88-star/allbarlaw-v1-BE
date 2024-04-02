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
      description:
        '관리자 수정 (account, password, email, name, enabled, identifiers, roleId) \n 모든 값은 필수값이 아닙니다. 수정할 값만 넣어도 됩니다.',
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
                password: {
                  type: 'string',
                  description: '관리자의 비밀번호',
                  example: 'password1234',
                },
                identifiers: {
                  type: 'array',
                  description: '부여할 권한 리스트',
                  example: ['8710af48-8aaf-4c06-b517-e2edf12c1d81', '0eb24c7f-9ed0-4a12-aa1a-36d46d415576'],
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
      },
    },
  },
}
