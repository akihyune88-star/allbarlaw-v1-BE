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

    const date = {
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const blogCasesData = []
    for (let i = 1; i < 40; i++) {
      for (let j = 1; j < 100; j++) {
        blogCasesData.push({
          title: `블로그 사례 ${j}`,
          originalContentLength: rand3(),
          aiContent:
            '일이 원하는 대로 진행되고, 인생이 예상했던 대로 흘러간다면 참 편안할 것이지만 의도와 다르게 흘러가는 것이 또 우리의 삶인 것 같습니다. 살아가다 보면 자신이 원치 않는 일에 연루되는 일도 있는데요. 그 중에서도 법적 문제가 발생한다면 참으로 난처할 수 있습니다. 제대로 해명하거나 대응하지 않을 경우에는 억울한 판결을 받아 법적인 책임을 물어야할 수 있습니다.',
          thumbnail: 'https://d2v80xjmx68n4w.cloudfront.net/gigs/5q5xv1701939924.jpg',
          completed: true,
          source: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/samples/BlogCase+Sample1.png',
          lawfirmName: '법무법인 신중완',
          lawyerName: '신중완',
          lawyerEmail: 'allbarlaw@allbarlaw.com',
          lawyerContact: '010-1234-5678',
          isCertified: true,
          likesCount: rand2(),
          viewCount: rand1(),
          publishedAt: new Date(),
          ...date,
          subcategoryId: i,
        })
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
