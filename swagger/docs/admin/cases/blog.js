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
                originalContentLength: {
                  type: 'number',
                  description: '요약되기전 본문의 길이',
                  example: 3579,
                },
                aiContent: {
                  type: 'stirng',
                  description: 'AI 로 요약된 블로그 본문',
                  example: '요약된 블로그 내용입니다 !',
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
                publishedAt: {
                  type: 'string',
                  description: '블로그 포스팅 일자',
                  example: '2024-03-08T04:15:58.089Z',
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
    get: {
      tags: ['Admin'],
      summary: '블로그 사례 전체 조회',
      description: '블로그 사례 전체 조회',
      security: [{ bearerAuth: [] }],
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
  '/admin/cases/blog/{blogId}': {
    patch: {
      tags: ['Admin'],
      summary: '블로그 사례 순서 변경',
      description: '블로그 사례 순서 변경',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'blogId',
          in: 'path',
          description: '블로그 사례의 id',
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
          description: '블로그 사례 순서 변경 성공',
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
