module.exports = {
  '/admin/analytics': {
    get: {
      tags: ['Admin'],
      summary: '관리자 통계 정보 조회',
      description: '지정된 기간 동안의 사용자 통계, 세션 통계, 페이지 뷰 통계를 조회합니다.',
      // security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'startDate',
          in: 'query',
          description: '통계 조회 시작 날짜 (YYYY-MM-DD)',
          required: true,
          schema: {
            type: 'string',
            format: 'date',
          },
        },
        {
          name: 'endDate',
          in: 'query',
          description: '통계 조회 종료 날짜 (YYYY-MM-DD)',
          required: true,
          schema: {
            type: 'string',
            format: 'date',
          },
        },
      ],
      responses: {
        200: {
          description: '통계 정보 조회 성공',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  startDate: {
                    type: 'string',
                    format: 'date',
                    example: '2024-06-20',
                  },
                  endDate: {
                    type: 'string',
                    format: 'date',
                    example: '2024-06-21',
                  },
                  chartData: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        title: {
                          type: 'string',
                          example: '사용자 수 추이',
                        },
                        type: {
                          type: 'string',
                          example: 'line',
                        },
                        series: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              name: {
                                type: 'string',
                                example: '활성 사용자 수',
                              },
                              type: {
                                type: 'string',
                                example: 'line',
                              },
                              data: {
                                type: 'array',
                                items: {
                                  type: 'number',
                                },
                                example: [0, 5],
                              },
                            },
                          },
                        },
                      },
                    },
                    example: [
                      {
                        title: '사용자 수 추이',
                        type: 'line',
                        series: [
                          {
                            name: '활성 사용자 수',
                            type: 'line',
                            data: [0, 5],
                          },
                          {
                            name: '신규 사용자 수',
                            type: 'line',
                            data: [0, 5],
                          },
                        ],
                      },
                      {
                        title: '세션 수 추이',
                        type: 'line',
                        series: [
                          {
                            name: '세션 수',
                            type: 'line',
                            data: [0, 7],
                          },
                        ],
                      },
                      {
                        title: '페이지 뷰 수 추이',
                        type: 'line',
                        series: [
                          {
                            name: '페이지 뷰 수',
                            type: 'line',
                            data: [0, 68],
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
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
      },
    },
  },
}
