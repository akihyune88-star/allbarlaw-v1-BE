const { updateMenuEndpoint } = require('../../helper/update.permission')
const AuthService = require('../../services/auth.service')

const authService = new AuthService()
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

    await updateMenuEndpoint()

    const signupDto = {
      account: 'test',
      password: 'testtest',
      repeatPassword: 'testtest',
      name: '신중완',
      email: 'f1rstid@a-maze.ai',
      enabled: true,
      roleId: 1,
      permissions: [1, 2, 3, 4, 5, 6, 7, 8],
    }

    await authService.signup(signupDto)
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
