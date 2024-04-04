module.exports = {
  '/admin/users/password/reset': {
    post: {
      tags: ['Admin'],
      summary: '관리자 비밀번호 초기화',
      description: '관리자 비밀번호 초기화 (email)',
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                email: {
                  type: 'string',
                  description: '관리자의 이메일',
                  example: 'f1rstid@a-maze.ai',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '비밀번호 초기화가 정상적으로 완료된 경우',
        },
        404: {
          description: '등록되지 않은 이메일입니다.',
        },
      },
    },
  },
}
