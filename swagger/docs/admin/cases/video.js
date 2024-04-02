module.exports = {
  '/admin/cases/video': {
    post: {
      tags: ['Admin'],
      summary: '영상 사례 등록',
      description: '영상 사례 등록',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                subcategoryId: {
                  type: 'number',
                  description: '영상 사례가 속할 소분류의 id',
                  example: 1,
                },
                isCertified: {
                  type: 'boolean',
                  description: '인증 여부',
                  example: false,
                },
                title: {
                  type: 'string',
                  description: '영상 사례의 제목',
                  example: '재산범죄 유형을 알아보자 - 횡령과 배임',
                },
                source: {
                  type: 'string',
                  description: 'Youtube 영상의 주소',
                  example: 'https://www.youtube.com/watch?v=eVDTsR199Og&t=4',
                },
                channelName: {
                  type: 'string',
                  description: 'Youtube 채널의 이름',
                  example: '법무법인 중완',
                },
                subscriberCount: {
                  type: 'number',
                  description: '채널의 구독자 수',
                  example: 7000000000,
                },
                handleName: {
                  type: 'string',
                  description: '채널의 핸들명',
                  example: '@Allbarlaw',
                },
                channelDescription: {
                  type: 'string',
                  description: '채널 소개',
                  example:
                    'MBC 뉴스 공식 유튜브 채널입니다. 시청자 여러분의 의견과 제보를 항상 기다립니다. \n세상과 소통하는 시간, MBC 뉴스와 함께 하세요!',
                },
                recommendedVideoCaseIds: {
                  type: 'array',
                  description: '추천 영상 id 배열',
                  example: [1, 2, 3],
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '비디오 사례 등록 성공',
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
          description: 'Source 의 주소상에 유튜브 영상이 존재하지 않을경우',
        },
        409: {
          description: '이미 존재하는 영상(Source 기준)을 추가할 경우.',
        },
      },
    },
    delete: {
      tags: ['Admin'],
      summary: '영상 사례 삭제',
      description: '영상 사례 삭제 ( videoCaseIds )',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                videoCaseIds: {
                  type: 'array',
                  description: '삭제할 영상 사례의 id 배열',
                  example: [1, 2, 3, 4, 5],
                },
              },
            },
          },
        },
      },
      responses: {
        204: {
          description: '영상 사례 삭제 성공',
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
    get: {
      tags: ['Admin'],
      summary: '영상 사례 전체 조회',
      description: '영상 사례 전체 조회',
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: '영상 사례 전체 조회 성공',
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
  '/admin/cases/video/{videoId}': {
    patch: {
      tags: ['Admin'],
      summary: '비디오 사례 순서 변경',
      description: '비디오 사례 순서 변경',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'videoId',
          in: 'path',
          description: '비디오 사례의 id',
          required: true,
          example: 1,
        },
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                prevOrderIndex: {
                  type: 'string',
                  description: '순서를 변경할 사례의 이전 사례',
                  example: 'a0',
                },
                nextOrderIndex: {
                  type: 'string',
                  description: '순서를 변경할 사례의 다음 사례',
                  example: 'a1',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '비디오 사례 순서 변경 성공',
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
