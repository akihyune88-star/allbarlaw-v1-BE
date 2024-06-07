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

    const rand3 = () => {
      return Math.floor(Math.random() * 5000) + 1000
    }

    const rand4 = () => {
      return Math.random() >= 0.75
    }
    function randomBoolean() {
      return Math.random() >= 0.5
    }

    const date = {
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    let orderIndex = getOrderIndex(null, null)
    const blogCasesData = []
    for (let i = 1; i < 40; i++) {
      orderIndex = getOrderIndex(null, null)
      for (let j = 1; j < 101; j++) {
        blogCasesData.push({
          title: `블로그 사례 ${(i - 1) * 100 + j}`,
          originalContentLength: rand3(),
          aiContent:
            '일이 원하는 대로 진행되고, 인생이 예상했던 대로 흘러간다면 참 편안할 것이지만 의도와 다르게 흘러가는 것이 또 우리의 삶인 것 같습니다. 살아가다 보면 자신이 원치 않는 일에 연루되는 일도 있는데요. 그 중에서도 법적 문제가 발생한다면 참으로 난처할 수 있습니다. 제대로 해명하거나 대응하지 않을 경우에는 억울한 판결을 받아 법적인 책임을 물어야할 수 있습니다.',
          thumbnail: 'https://djsf6237taw1.cloudfront.net/allbarlaw/samples/BlogCase+Sample1.png',
          completed: true,
          source: 'https://blog.naver.com/sejun_870327/223390369460',
          lawfirmName: rand4() ? '법무법인 올바로' : null,
          lawyerName: rand4() ? '올바로' : null,
          lawyerEmail: rand4() ? 'allbarlaw@allbarlaw.com' : null,
          lawyerContact: rand4() ? '010-1234-5678' : null,
          isCertified: randomBoolean(),
          likesCount: rand2(),
          viewCount: rand1(),
          orderIndex,
          publishedAt: new Date(),
          ...date,
          subcategoryId: i,
        })
        orderIndex = getOrderIndex(orderIndex, null)
      }
    }

    await queryInterface.bulkInsert('BlogCase', blogCasesData)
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
