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
    const categoryNames = [
      // '재산범죄',
      // '성범죄',
      // '교통사고',
      // '형사절차',
      // '폭행/협박',
      // '명예훼손/모욕',
      // '형사사건',
      // '부동산/임대차',
      // '금전/계약 문제',
      // '민사절차',
      // '가족',
      // '회사',
      // '의료',
      // '세금/행정',
      // 'IT/지식재산',
      // '금융',
    ]
    // const categoryDatas = categoryNames.map(categoryName => ({
    //   categoryName,
    //   imageUrl: `https://djsf6237taw1.cloudfront.net/allbarlaw/icons/category_${categoryNames.indexOf(categoryName) + 1}.png`,
    //   clickedImageUrl: `https://djsf6237taw1.cloudfront.net/allbarlaw/icons/category_clicked_${categoryNames.indexOf(categoryName) + 1}.png`,
    //   isUncategorized: false,
    //   ...categoryData,
    // }))

    // categoryDatas.push({
    //   categoryName: '미분류',
    //   imageUrl: 'https://djsf6237taw1.cloudfront.net/allbarlaw/icons/category_1.png',
    //   clickedImageUrl: 'https://djsf6237taw1.cloudfront.net/allbarlaw/icons/category_clicked_1.png',
    //   isUncategorized: true,
    //   createdAt,
    //   updatedAt,
    // })

    const uncategory = [
      {
        categoryName: '미분류',
        imageUrl: 'https://djsf6237taw1.cloudfront.net/allbarlaw/icons/category_1.png',
        clickedImageUrl: 'https://djsf6237taw1.cloudfront.net/allbarlaw/icons/category_clicked_1.png',
        isUncategorized: true,
        createdAt,
        updatedAt,
      },
    ]

    await queryInterface.bulkInsert('Category', uncategory)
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
