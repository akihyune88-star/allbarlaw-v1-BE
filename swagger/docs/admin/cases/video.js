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
                channelSource: {
                  type: 'string',
                  description: 'Youtube 채널의 주소',
                  example: 'https://www.youtube.com/@tvNdrama',
                },
                channelName: {
                  type: 'string',
                  description: 'Youtube 채널의 이름',
                  example: '법무법인 중완',
                },
                channelThumbnail: {
                  type: 'string',
                  description: 'Youtube 채널의 썸네일',
                  example:
                    'https://yt3.ggpht.com/CWgslu2R6rulmunWqzkUy7zlYfh-eoY_RhCWqT2P23aMba21IwtbXAodsE3BEtYCr2tO80OK=s88-c-k-c0x00ffffff-no-rj',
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
                lawfirmName: {
                  type: 'string',
                  description: '법무법인의 이름',
                  example: '법무법인 올바로',
                  required: false,
                },
                lawyerName: {
                  type: 'string',
                  description: '변호사의 이름',
                  example: '신중완',
                  required: false,
                },
                lawyerContact: {
                  type: 'string',
                  description: '변호사의 연락처',
                  example: '010-5585-7044',
                  required: false,
                },
                lawyerEmail: {
                  type: 'string',
                  description: '변호사의 이메일',
                  example: 'allbarlaw@allbarlaw.ai',
                  required: false,
                },
                tags: {
                  type: 'array',
                  description: '영상 사례의 태그 배열',
                  example: ['재산범죄', '횡령', '배임'],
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
  },
  '/admin/cases/video/{videoCaseId}': {
    patch: {
      tags: ['Admin'],
      summary: '영상 사례 수정',
      description: '영상 사례 수정 ( 전부 필수값이 아니며, 수정하고자 하는 값만 넣어주시면 됩니다. )',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'videoCaseId',
          in: 'path',
          required: true,
          description: '수정할 영상 사례의 id',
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
                subcategoryId: {
                  type: 'number',
                  description: '영상 사례가 속할 소분류의 id',
                  example: 1,
                  required: false,
                },
                isCertified: {
                  type: 'boolean',
                  description: '인증 여부',
                  example: false,
                  required: false,
                },
                title: {
                  type: 'string',
                  description: '영상 사례의 제목',
                  example: '재산범죄 유형을 알아보자 - 횡령과 배임',
                  required: false,
                },
                source: {
                  type: 'string',
                  description: 'Youtube 영상의 주소',
                  example: 'https://www.youtube.com/watch?v=eVDTsR199Og&t=4',
                  required: false,
                },
                channelSource: {
                  type: 'string',
                  description: 'Youtube 채널의 주소',
                  example: 'https://www.youtube.com/@tvNdrama',
                  required: false,
                },
                lawfirmName: {
                  type: 'string',
                  description: '법무법인의 이름',
                  example: '법무법인 올바로',
                  required: false,
                },
                lawyerName: {
                  type: 'string',
                  description: '변호사의 이름',
                  example: '신중완',
                  required: false,
                },
                lawyerContact: {
                  type: 'string',
                  description: '변호사의 연락처',
                  example: '010-5585-7044',
                  required: false,
                },
                lawyerEmail: {
                  type: 'string',
                  description: '변호사의 이메일',
                  example: 'allbarlaw@allbarlaw.ai',
                  required: false,
                },
                tags: {
                  type: 'array',
                  description: '영상 사례의 태그 배열',
                  example: ['재산범죄', '횡령', '배임'],
                },
                recommendedVideoCaseIds: {
                  type: 'array',
                  description: '추천 영상 id 배열',
                  example: [1, 2, 3],
                  required: false,
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '영상 사례 수정 성공',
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
          description: '수정할 영상 사례가 없을 경우',
        },
      },
    },
    get: {
      tags: ['Admin'],
      summary: '영상 사례 상세 조회',
      description: '영상 사례 상세 조회',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'videoCaseId',
          in: 'path',
          required: true,
          description: '조회할 영상 사례 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
      responses: {
        200: {
          description: '영상 사례 상세 조회 성공',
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
  '/admin/cases/{subcategoryId}/video': {
    get: {
      tags: ['Admin'],
      summary: '영상 사례 전체 조회',
      description: '정렬 기준, [likesCount, viewCount, latest, recommended, newest, isCertified]',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'sort',
          in: 'query',
          description: '정렬 기준',
          schema: {
            type: 'string',
            example: 'likesCount',
          },
        },
        {
          name: 'order',
          in: 'query',
          description: '정렬 순서, [ASC, DESC]',
          schema: {
            type: 'string',
            example: 'ASC',
          },
        },
        {
          name: 'subcategoryId',
          in: 'path',
          required: true,
          description: '소분류의 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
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
}
