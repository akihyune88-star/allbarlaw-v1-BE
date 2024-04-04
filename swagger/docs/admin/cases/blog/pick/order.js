module.exports = {
  '/admin/cases/blog/pick/{blogCaseId}/order': {
    patch: {
      tags: ['Admin'],
      summary: '블로그 사례 상단노출 순서 변경',
      description: '블로그 사례 상단노출 순서 변경',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          required: true,
          description: '상단노출 수정할 사례 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                prevOrderIndex: {
                  type: 'integer',
                  description: '이전 순서',
                  example: 1,
                  required: false,
                },
                nextOrderIndex: {
                  type: 'integer',
                  description: '다음 순서',
                  example: 2,
                  required: false,
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '블로그 사례 상단노출 수정 성공',
        },
        404: {
          description: '상단노출 수정할 블로그 사례가 없을 경우',
        },
      },
    },
  },
}
