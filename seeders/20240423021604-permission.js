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
    const date = {
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const menuData = [
      '계정 관리',
      '분야 설정',
      '전체 분야 리스트',
      '블로그 리스트',
      '블로그 순서변경',
      '블로그 등록',
      '영상 리스트',
      '영상 순서변경',
      '영상 등록',
      '메인 텍스트 광고',
      '메인 법률 정보 사례 노출',
      '메인 블로그 사례 노출',
      '메인 영상 사례 노출',
    ]

    await queryInterface.bulkInsert(
      'Menu',
      menuData.map(name => ({ name, ...date })),
    )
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
