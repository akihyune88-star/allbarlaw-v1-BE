module.exports = {
  '/admin/auth/login': {
    post: {
      tags: ['Admin'],
      summary: '관리자 로그인',
      description: '관리자 로그인 (account, password)',
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                account: {
                  type: 'string',
                  description: '관리자 계정',
                  example: 'test',
                },
                password: {
                  type: 'string',
                  description: '비밀번호 (8 - 16 글자)',
                  example: 'testtest',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '관리자 로그인 성공',
          content: {
            schema: {
              type: 'object',
              properties: {
                id: {
                  type: 'number',
                  description: 'Admin 의 DB 고유 id',
                  example: 1,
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
                account: {
                  type: 'string',
                  description: '관리자의 계정',
                  example: 'test',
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
              },
            },
          },
        },
      },
    },
  },
}
