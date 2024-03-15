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
      return Math.floor(Math.random() * 100) + 1
    }

    const rand2 = () => {
      return Math.floor(Math.random() * 10) + 1
    }

    const data = {
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    for (let i = 1; i < 3862; i++) {
      for (let j = 1; j < rand2() + 1; j++) {
        const r = rand1()
        await queryInterface.bulkInsert('VideoCaseTag', [
          {
            ...data,
            videoCaseId: i,
            tagId: r,
          },
        ])
      }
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
