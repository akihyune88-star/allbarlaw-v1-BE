const { getOrderIndex } = require('../../helper/index.generator')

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

    const rand1 = () => {
      return Math.floor(Math.random() * 50000) + 1
    }

    const rand2 = () => {
      return Math.floor(Math.random() * 10000) + 1
    }

    const rand4 = () => {
      return Math.random() >= 0.75
    }

    const date = {
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    function randomBoolean() {
      return Math.random() >= 0.5
    }

    const videoCasesData = []
    let orderIndex = getOrderIndex(null, null)
    for (let i = 1; i < 40; i++) {
      orderIndex = getOrderIndex(null, null)
      for (let j = 1; j < 101; j++) {
        videoCasesData.push({
          title: `영상 사례 ${(i - 1) * 100 + j}`,
          source: 'https://www.youtube.com/watch?v=REH3y-jSRDk',
          thumbnail: 'https://djsf6237taw1.cloudfront.net/allbarlaw/samples/VideoCase+Sample1.png',
          channelName: '정현석 변호사(Korean Lawyer)',
          subscriberCount: 20500,
          handleName: '@resonancelaw',
          channelDescription:
            '안녕하세요. 정현석 변호사입니다.  비록 재미있는 컨텐츠는 아니라 하더라도 일상생활에 도움이 될 수 있는 법률정보를 최대한 알기 쉽게 전달드리고자 합니다. 매주 1회 정도의 컨텐츠가 업로드 될 예정이니 궁금하신 법률정보가 있으면 언제든 댓글이나 이메일로 알려주세요.  저의 채널에 방문해주시는 모든 분들의 행복을 기원합니다.  * 대한변호사협회등록 [의료전문변호사 / 형사법전문변호사]   - 정현석 변호사 드림    [관련 문의]  법무법인 다우( 서울 영등포구 여의나루로 53-1 대오빌딩 503호)  전화 : 02-784-9000  팩스 : 02-585-5230  이메일 : resonancelaw@naver.com',
          channelThumbnail: 'https://djsf6237taw1.cloudfront.net/allbarlaw/samples/ChannelThumbnail+Sample1.jpeg',
          lawfirmName: rand4() ? '법무법인 올바로' : null,
          lawyerName: rand4() ? '올바로' : null,
          lawyerEmail: rand4() ? 'allbarlaw@allbarlaw.com' : null,
          lawyerContact: rand4() ? '010-1234-5678' : null,
          isCertified: randomBoolean(),
          likesCount: rand2(),
          viewCount: rand1(),
          orderIndex,
          publishedAt: new Date(),
          subcategoryId: i,
          ...date,
        })

        orderIndex = getOrderIndex(orderIndex, null)
      }
    }
    await queryInterface.bulkInsert('VideoCase', videoCasesData)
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
