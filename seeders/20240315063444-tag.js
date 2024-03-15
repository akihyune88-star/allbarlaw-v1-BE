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
    const tagData = {
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    for (let i = 1; i < 101; i++) {
      await queryInterface.bulkInsert('Tag', [
        {
          tagName: `태그${i}`,
          ...tagData,
        },
      ])
    }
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
