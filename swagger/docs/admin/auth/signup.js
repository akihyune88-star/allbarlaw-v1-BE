module.exports = {
  '/admin/auth/signup': {
    post: {
      tags: ['Admin'],
      summary: '관리자 회원 가입',
      description: '관리자 회원 가입 (account, password, name, email, enabled, roleid)',
      security: [{ bearerAuth: [] }],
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
                password: {
                  type: 'string',
                  description: '비밀번호 (8 - 16 글자)',
                  example: 'testtest',
                },
                repeatPassword: {
                  type: 'string',
                  description: '비밀번호 확인',
                  example: 'testtest',
                },
                name: {
                  type: 'string',
                  description: '관리자의 이름',
                  example: '신중완',
                },
                email: {
                  type: 'string',
                  description: '관리자의 이메일',
                  example: 'f1rstid@a-maze.ai',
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
                  description: '관리자에 부여할 권한',
                  example: [1, 2, 3, 4, 5],
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '회원가입이 정상적으로 완료된 경우',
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
          description: '이미 존재하는 계정일경우',
        },
      },
    },
  },
}
