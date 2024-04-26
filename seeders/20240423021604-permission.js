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

    const permissionsData = ['분야 설정', '전체 분야 리스트', '사례 리스트', '사례 순서 변경', '사례 등록']

    await queryInterface.bulkInsert(
      'Permission',
      permissionsData.map(name => ({ name, ...date })),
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
