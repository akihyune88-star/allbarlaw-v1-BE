module.exports = {
  '/categories/blog/recommended': {
    get: {
      tags: ['User'],
      summary: 'Get random blog cases',
      description: 'Get random blog cases',
      operationId: 'getRandmonBlogCases',
      parameters: [
        {
          name: 'subcategoryId',
          in: 'query',
          description: 'subcategoryId',
          required: false,
        },
        {
          name: 'page',
          in: 'query',
          description: 'page',
          required: false,
        },
        {
          name: 'seed',
          in: 'query',
          description: 'seed',
          required: false,
        },
        {
          name: 'endPage',
          in: 'query',
          description: 'endPage',
          required: false,
        },
      ],
      responses: {
        200: {
          description: 'Success',
        },
      },
    },
  },
}
