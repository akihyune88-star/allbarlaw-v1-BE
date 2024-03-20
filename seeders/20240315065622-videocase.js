/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */
    for (let i = 1; i < 40; i++) {
      for (let j = 1; j < 100; j++) {
        await queryInterface.bulkInsert('VideoCase', [
          {
            title: `영상 사례 ${j}`,
            source: 'https://www.youtube.com/watch?v=REH3y-jSRDk',
            thumbnail:
              'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/samples/VideoCase+Sample1.png',
            channelName: '정현석 변호사(Korean Lawyer)',
            subscriberCount: 20500,
            handleName: '@resonancelaw',
            channelDescription:
              '안녕하세요. 정현석 변호사입니다.  비록 재미있는 컨텐츠는 아니라 하더라도 일상생활에 도움이 될 수 있는 법률정보를 최대한 알기 쉽게 전달드리고자 합니다. 매주 1회 정도의 컨텐츠가 업로드 될 예정이니 궁금하신 법률정보가 있으면 언제든 댓글이나 이메일로 알려주세요.  저의 채널에 방문해주시는 모든 분들의 행복을 기원합니다.  * 대한변호사협회등록 [의료전문변호사 / 형사법전문변호사]   - 정현석 변호사 드림    [관련 문의]  법무법인 다우( 서울 영등포구 여의나루로 53-1 대오빌딩 503호)  전화 : 02-784-9000  팩스 : 02-585-5230  이메일 : resonancelaw@naver.com',
            channelThumbnail:
              'https://yt3.googleusercontent.com/ytc/AIdro_ntETnne3ag6xRSku-tTzxl1WsIVYU5ZT-XKez9sQ=s176-c-k-c0x00ffffff-no-rj',
            isCertified: true,
            likesCount: 0,
            viewCount: 0,
            publishedAt: new Date(),
            createdAt: new Date(),
            updatedAt: new Date(),
            subcategoryId: i,
          },
        ])
      }
    }
    //   for (let i = 1; i < 40; i++) {
    //     for (let j = 1; j < 100; j++) {
    //       await queryInterface.bulkInsert('BlogCase', [
    //         {
    //           title: `블로그 사례 ${j}`,
    //           originalContent: 'X',
    //           aiContent:
    //             '일이 원하는 대로 진행되고, 인생이 예상했던 대로 흘러간다면 참 편안할 것이지만 의도와 다르게 흘러가는 것이 또 우리의 삶인 것 같습니다. 살아가다 보면 자신이 원치 않는 일에 연루되는 일도 있는데요. 그 중에서도 법적 문제가 발생한다면 참으로 난처할 수 있습니다. 제대로 해명하거나 대응하지 않을 경우에는 억울한 판결을 받아 법적인 책임을 물어야할 수 있습니다.',
    //           thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
    //           complete: true,
    //           source: 'https://blog.naver.com/hk4581/223376927402',
    //           lawfirmName: '법무법인 신중완',
    //           lawyerName: '신중완',
    //           lawyerEmail: 'allbarlaw@allbarlaw.com',
    //           lawyerContact: '010-1234-5678',
    //           isCertified: true,
    //           likesCount: 0,
    //           viewCount: 0,
    //           publishedAt: new Date(),
    //           ...blogCaseData,
    //           subcategoryId: i,
    //         },
    //       ])
    //     }
    //   }
    // },
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  },
}
