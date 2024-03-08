module.exports = {
  '/admin/cases/blog/ai': {
    get: {
      tags: ['Cases'],
      summary: 'Blog 내용 AI 요약(임시 목데이터가 들어감)',
      description: 'Blog 내용 AI 요약(임시 목데이터가 들어감)',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'url',
          in: 'query',
          description: '요약할 블로그의 URL',
          required: true,
          schema: {
            type: 'string',
          },
        },
      ],
      responses: {
        200: {
          descriptopn: 'Blog AI 요약 성공',
        },
        404: {
          description: '존재하지 않는 Blog 일경우',
        },
      },
    },
  },
}
