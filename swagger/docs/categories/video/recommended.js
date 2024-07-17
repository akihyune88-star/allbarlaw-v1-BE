module.exports = {
  '/categories/video/recommended': {
    get: {
      tags: ['User'],
      summary: 'Get random video cases',
      description: 'Get random video cases',
      operationId: 'getRandmonVideoCases',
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
