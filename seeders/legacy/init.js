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

    const date = {
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    const categoryDatas = [
      {
        categoryName: '미분류',
        imageUrl: 'https://djsf6237taw1.cloudfront.net/allbarlaw/icons/category_1.png',
        clickedImageUrl: 'https://djsf6237taw1.cloudfront.net/allbarlaw/icons/category_clicked_1.png',
        isUncategorized: true,
        ...date,
      },
    ]

    const subcategoryDatas = [
      {
        subcategoryName: '미분류',
        categoryId: 1,
        isUncategorized: true,
        ...date,
      },
    ]

    await queryInterface.bulkInsert('Category', categoryDatas)
    await queryInterface.bulkInsert('Subcategory', subcategoryDatas)

    const menuData = [
      '분야 설정',
      '전체 분야 리스트',
      '블로그 리스트',
      '블로그 순서변경',
      '블로그 등록',
      '영상 리스트',
      '영상 순서변경',
      '영상 등록',
    ]

    await queryInterface.bulkInsert(
      'Menu',
      menuData.map(name => ({ name, ...date })),
    )

    await queryInterface.bulkInsert('Role', [
      {
        type: '통합 관리자계정',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      { type: '부계정', createdAt: new Date(), updatedAt: new Date() },
      { type: 'CS계정', createdAt: new Date(), updatedAt: new Date() },
    ])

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
