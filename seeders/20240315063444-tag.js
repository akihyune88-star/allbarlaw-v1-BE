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
    // for (let i = 1; i < 101; i++) {
    //   await queryInterface.bulkInsert('Tag', [
    //     {
    //       tagName: `태그${i}`,
    //       ...tagData,
    //     },
    //   ])
    // }
    const tagsData = []
    for (let i = 1; i < 101; i++) {
      tagsData.push({ tagName: `tag${i}`, ...date })
    }

    await queryInterface.bulkInsert('Tag', tagsData)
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
