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
    const createdAt = new Date()
    const updatedAt = new Date()
    const imageUrl =
      'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/1710121027002_AllbarlawIcon.png'

    const categoryData = { createdAt, updatedAt, imageUrl }
    await queryInterface.bulkInsert('Category', [
      {
        categoryName: '재산범죄',
        ...categoryData,
      },
      {
        categoryName: '성범죄',
        ...categoryData,
      },
      {
        categoryName: '교통사고',
        ...categoryData,
      },
      {
        categoryName: '형사절차',
        ...categoryData,
      },
      {
        categoryName: '폭행/협박',
        ...categoryData,
      },
      {
        categoryName: '명예훼손/모욕',
        ...categoryData,
      },
      {
        categoryName: '형사사건',
        ...categoryData,
      },
      {
        categoryName: '부동산/임대차',
        ...categoryData,
      },
      {
        categoryName: '금전/계약 문제',
        ...categoryData,
      },
      {
        categoryName: '민사절차',
        ...categoryData,
      },
      {
        categoryName: '가족',
        ...categoryData,
      },
      {
        categoryName: '회사',
        ...categoryData,
      },
      {
        categoryName: '의료',
        ...categoryData,
      },
      {
        categoryName: '세금/행정',
        ...categoryData,
      },
      {
        categoryName: 'IT/지식재산',
        ...categoryData,
      },
      {
        categoryName: '금융',
        ...categoryData,
      },
    ])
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
