module.exports = {
  '/admin/auth/initialize': {
    get: {
      tags: ['Admin'],
      summary: '초기 데이터 세팅',
      description: '초기 데이터 세팅',
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: '초기 데이터 세팅 성공',
        },
        401: {
          description: '유효하지 않은 토큰입니다.',
        },
        403: {
          description: '접근 권한이 존재하지 않을 경우',
        },
      },
    },
  },
}
