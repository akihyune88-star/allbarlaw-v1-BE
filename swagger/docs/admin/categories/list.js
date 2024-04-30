module.exports = {
  '/admin/categories/list': {
    get: {
      tags: ['Admin'],
      summary: '대분류/소분류 조회',
      description: '대분류/소분류 조회',
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: '대분류/소분류 조회 성공',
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
