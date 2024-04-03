module.exports = {
  '/admin/cases/blog/ai/{blogCaseId}': {
    get: {
      tags: ['Admin'],
      summary: 'Blog 내용 AI 데이터 조회',
      description: 'Blog 내용 AI 데이터 조회',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          description: '요약된 블로그의 id',
          required: true,
          schema: {
            type: 'string',
          },
        },
      ],
      responses: {
        200: {
          descriptopn: 'Blog 요약 내용 조회 성공',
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
        404: {
          description: '존재하지 않는 Blog 일경우',
        },
      },
    },
  },
}
