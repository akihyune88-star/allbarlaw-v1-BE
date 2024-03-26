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
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: '블로그 사례 등록 성공',
        },
        409: {
          description: '이미 존재하는 블로그(Source 기준)를 추가할 경우',
        },
      },
    },
  },
}
