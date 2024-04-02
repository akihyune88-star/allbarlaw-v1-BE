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
          $ref: '#/components/schemas/Unauthorized',
        },
        403: {
          $ref: '#/components/schemas/Forbidden',
        },
      },
    },
  },
}
