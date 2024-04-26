module.exports = {
  '/admin/categories': {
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
    post: {
      tags: ['Admin'],
      summary: '대분류 생성',
      description: '대분류 생성(categoryName) 클릭 이미지는 파일이름에 clicked 를 포함해야합니다.',
      security: [{ bearerAuth: [] }],
      requestBody: {
        content: {
          'multipart/form-data': {
            schema: {
              type: 'object',
              properties: {
                categoryName: {
                  type: 'string',
                  description: '생성할 카테고리의 이름',
                  example: '재산범죄',
                },
                image: {
                  type: 'string',
                  format: 'binary',
                  description: 'ICON FILE',
                },
                clickedImage: {
                  type: 'string',
                  format: 'binary',
                  description: 'CLICKED ICON FILE',
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '대분류 생성 성공',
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
          description: '대분류 생성 실패',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  errorMessage: {
                    type: 'string',
                    example: '이미 존재하는 카테고리입니다.',
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  '/admin/categories/{categoryId}': {
    post: {
      tags: ['Admin'],
      summary: '소분류 생성',
      description: '소분류 생성 (subCategoryName)',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'categoryId',
          in: 'path',
          description: '소분류가 속할 대분류의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                subcategoryName: {
                  type: 'string',
                  description: '소분류 이름',
                  example: '보이스피싱',
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '소분류 생성 성공',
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
    patch: {
      tags: ['Admin'],
      summary: '대분류 수정',
      description: '대분류 수정(subcategoryName) 클릭 이미지는 파일이름에 clicked 를 포함해야합니다.',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'categoryId',
          in: 'path',
          description: '수정할 대분류의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
      ],
      requestBody: {
        content: {
          'multipart/form-data': {
            schema: {
              type: 'object',
              properties: {
                categoryName: {
                  type: 'string',
                  description: '수정할 대분류의 이름',
                  example: '교통사고',
                },
                image: {
                  type: 'string',
                  format: 'binary',
                  description: 'ICON FILE',
                },
                clickedImage: {
                  type: 'string',
                  format: 'binary',
                  description: 'CLICKED ICON FILE',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '대분류 수정 성공',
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
    delete: {
      tags: ['Admin'],
      summary: '대분류 삭제',
      description: '대분류 삭제',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'categoryId',
          in: 'path',
          description: '삭제할 대분류의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
      ],
      responses: {
        204: {
          description: '대분류 삭제 성공',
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
          description: '대분류 삭제 실패',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  errorMessage: {
                    type: 'string',
                    example: '해당 카테고리에 속한 서브카테고리가 존재합니다.',
                  },
                },
              },
            },
          },
        },
        422: {
          description: '대분류 삭제 실패',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  errorMessage: {
                    type: 'string',
                    example: '미분류 카테고리는 삭제할 수 없습니다.',
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  '/admin/categories/{categoryId}/{subcategoryId}': {
    patch: {
      tags: ['Admin'],
      summary: '소분류 수정',
      description: '소분류 수정',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'categoryId',
          in: 'path',
          description: '수정할 소분류가 속한 대분류의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
        {
          name: 'subcategoryId',
          in: 'path',
          description: '수정할 소분류의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                subcategoryName: {
                  type: 'string',
                  description: '수정할 소분류의 이름',
                  example: '횡령/배임',
                },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: '소분류 수정 성공',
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
    delete: {
      tags: ['Admin'],
      summary: '소분류 삭제',
      description: '소분류 삭제',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'categoryId',
          in: 'path',
          description: '삭제할 소분류가 속한 대분류의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
        {
          name: 'subcategoryId',
          in: 'path',
          description: '삭제할 소분류의 id',
          required: true,
          schema: {
            type: 'number',
          },
        },
      ],
      responses: {
        204: {
          description: '소분류 삭제 성공',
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
