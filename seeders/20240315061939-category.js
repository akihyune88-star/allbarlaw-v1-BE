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

    const categoryData = { createdAt, updatedAt }
    await queryInterface.bulkInsert('Category', [
      {
        categoryName: '재산범죄',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_1.png',
        ...categoryData,
      },
      {
        categoryName: '성범죄',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_2.png',
        ...categoryData,
      },
      {
        categoryName: '교통사고',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_3.png',
        ...categoryData,
      },
      {
        categoryName: '형사절차',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_4.png',
        ...categoryData,
      },
      {
        categoryName: '폭행/협박',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_5.png',
        ...categoryData,
      },
      {
        categoryName: '명예훼손/모욕',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_6.png',
        ...categoryData,
      },
      {
        categoryName: '형사사건',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_7.png',
        ...categoryData,
      },
      {
        categoryName: '부동산/임대차',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_8.png',
        ...categoryData,
      },
      {
        categoryName: '금전/계약 문제',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_9.png',
        ...categoryData,
      },
      {
        categoryName: '민사절차',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_10.png',
        ...categoryData,
      },
      {
        categoryName: '가족',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_11.png',
        ...categoryData,
      },
      {
        categoryName: '회사',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_12.png',
        ...categoryData,
      },
      {
        categoryName: '의료',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_13.png',
        ...categoryData,
      },
      {
        categoryName: '세금/행정',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_14.png',
        ...categoryData,
      },
      {
        categoryName: 'IT/지식재산',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_15.png',
        ...categoryData,
      },
      {
        categoryName: '금융',
        imageUrl: 'https://allbarlaw-bucket.s3.ap-northeast-2.amazonaws.com/allbarlaw/icons/category_16.png',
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
