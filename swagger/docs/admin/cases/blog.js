module.exports = {
  '/admin/cases/blog': {
    post: {
      tags: ['Admin'],
      summary: '블로그 사례 등록',
      description: '블로그 사례 등록',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                title: {
                  type: 'string',
                  description: '등록할 블로그 사례의 제목',
                  example: '블로그 사례 제목123',
                },
                source: {
                  type: 'string',
                  description: '요약된 블로그의 주소',
                  example: 'https://blog.naver.com/woojung357/223377021176',
                },
                lawfirmName: {
                  type: 'string',
                  description: '법무법인의 이름',
                  exmaple: '법무법인 올바로',
                },
                lawyerName: {
                  type: 'string',
                  description: '변호사의 이름',
                  example: '신중완',
                },
                lawyerContact: {
                  type: 'string',
                  description: '변호사의 연락처',
                  example: '010-5585-7044',
                },
                isCertified: {
                  type: 'string',
                  description: '인증 여부',
                  example: true,
                },
                subcategoryId: {
                  type: 'number',
                  description: '블로그 사례가 속할 소분류의 id',
                  example: 1,
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '블로그 사례 등록 성공',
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
          description: '유효하지 않은 블로그 주소',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  errorMessage: {
                    type: 'string',
                    example: '유효하지 않은 블로그 입니다.',
                  },
                },
              },
            },
          },
        },
        409: {
          description: '이미 존재하는 블로그(Source 기준)를 추가할 경우',
        },
      },
    },
    delete: {
      tags: ['Admin'],
      summary: '블로그 사례 삭제',
      description: '블로그 사례 삭제 ( blogCaseIds )',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                blogCaseIds: {
                  type: 'array',
                  description: '삭제할 블로그 사례의 id 배열',
                  example: [1, 2, 3, 4, 5],
                },
              },
            },
          },
        },
      },
      responses: {
        204: {
          description: '블로그 사례 삭제 성공',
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
  '/admin/cases/blog/{blogCaseId}': {
    patch: {
      tags: ['Admin'],
      summary: '블로그 사례 수정',
      description: '블로그 사례 수정 ( 전부 필수값이 아닙니다. )',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          required: true,
          description: '수정할 블로그 사례 id',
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
                title: {
                  type: 'string',
                  description: '수정할 블로그 사례의 제목',
                  example: '블로그 사례 제목123',
                },
                lawfirmName: {
                  type: 'string',
                  description: '법무법인의 이름',
                  exmaple: '법무법인 올바로',
                },
                lawyerName: {
                  type: 'string',
                  description: '변호사의 이름',
                  example: '신중완',
                },
                lawyerContact: {
                  type: 'string',
                  description: '변호사의 연락처',
                  example: '010-5585-7044',
                },
                isCertified: {
                  type: 'string',
                  description: '인증 여부',
                  example: true,
                },
                subcategoryId: {
                  type: 'number',
                  description: '블로그 사례가 속할 소분류의 id',
                  example: 1,
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '블로그 사례 수정 성공',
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
      summary: '블로그 사례 상세 조회',
      description: '블로그 사례 상세 조회',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogCaseId',
          in: 'path',
          required: true,
          description: '조회할 블로그 사례 id',
          schema: {
            type: 'integer',
            example: 1,
          },
        },
      ],
      responses: {
        200: {
          description: '블로그 사례 상세 조회 성공',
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
  '/admin/cases/{subcategoryId}/blog': {
    get: {
      tags: ['Admin'],
      summary: '블로그 사례 전체 조회',
      description: '블로그 사례 전체 조회',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'sort',
          in: 'query',
          description: '정렬 기준, [likesCount, viewCount, latest, recommended, newest, isCertified]',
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
          description: '블로그 사례 전체 조회 성공',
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
