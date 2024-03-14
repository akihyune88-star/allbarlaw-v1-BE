module.exports = {
  '/cases/video/{videoCaseId}/like': {
    put: {
      tags: ['User'],
      summary: '영상 사례 공감',
      description: '영상 사례 공감',
      parameters: [
        { name: 'videoCaseId', in: 'path', description: '공감할 Case의 id', require: true, schema: { type: 'number' } },
      ],
      responses: {
        200: {
          description: '영상 사례 공감 성공',
        },
      },
    },
  },
}
