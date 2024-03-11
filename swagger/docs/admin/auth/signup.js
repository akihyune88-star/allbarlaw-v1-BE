module.exports = {
  '/admin/auth/signup': {
    post: {
      tags: ['Admin'],
      summary: '관리자 회원 가입',
      description: '관리자 회원 가입 (account, password, name, email, enabled, roleid)',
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
                identifiers: {
                  type: 'array',
                  description: '관리자에 부여할 권한',
                  example: ['739dc331-44fd-4ae7-8f2a-266bdf5ef143', 'c0fbef2e-f6a6-4eef-9d7d-9c39866d0110'],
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
          description: 'Reqeust Body의 값의 검증에 실패 하였을 경우',
        },
        401: {
          description: '유효하지 않은 토큰입니다.',
        },
        403: {
          description: '접근 권한이 존재하지 않을 경우',
        },
        409: {
          description: '이미 존재하는 계정일경우',
        },
      },
    },
  },
}
