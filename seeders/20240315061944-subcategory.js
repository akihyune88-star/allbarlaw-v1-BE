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
    const subcategoryData = {
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    await queryInterface.bulkInsert('Subcategory', [
      // {
      //   subcategoryName: '횡령/배임',
      //   categoryId: 1,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '사기/공갈',
      //   categoryId: 1,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '기타 재산범죄',
      //   categoryId: 1,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '성매매',
      //   categoryId: 2,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '성폭력/강제 추행',
      //   categoryId: 2,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '미성년 대상 성범죄',
      //   categoryId: 2,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '디지털 성범죄',
      //   categoryId: 2,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '교통사고/도주',
      //   categoryId: 3,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '음주/무면허',
      //   categoryId: 3,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '고소/소송절차',
      //   categoryId: 4,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '수사/체포/구속',
      //   categoryId: 4,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '폭행/협박/상해 일반',
      //   categoryId: 5,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '명예훼손/모욕 일반',
      //   categoryId: 6,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '사이버 명예훼손/모욕',
      //   categoryId: 6,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '마약/도박',
      //   categoryId: 7,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '소년범죄/학교폭력',
      //   categoryId: 7,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '형사일반/기타범죄',
      //   categoryId: 7,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '건축/부동산 일발',
      //   categoryId: 8,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '재개발/재건축',
      //   categoryId: 8,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '매매/소유권 등',
      //   categoryId: 8,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '임대차',
      //   categoryId: 8,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '손해배상',
      //   categoryId: 9,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '대여금/채권추심',
      //   categoryId: 9,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '계약일반/매매',
      //   categoryId: 9,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '소송/집행절차',
      //   categoryId: 10,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '가압류/가처분',
      //   categoryId: 10,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '회생/파산',
      //   categoryId: 10,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '이혼',
      //   categoryId: 11,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '상속',
      //   categoryId: 11,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '가사 일반',
      //   categoryId: 11,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '기업법무',
      //   categoryId: 12,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '노동/인사',
      //   categoryId: 12,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '의료/식품외약',
      //   categoryId: 13,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '세금/행정/헌법',
      //   categoryId: 14,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '병역/군형법',
      //   categoryId: 14,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '소비자/공정거래',
      //   categoryId: 15,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: 'IT/개인정보',
      //   categoryId: 15,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '지식재산권/엔터',
      //   categoryId: 15,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      // {
      //   subcategoryName: '금융/보험',
      //   categoryId: 16,
      //   isUncategorized: false,
      //   ...subcategoryData,
      // },
      {
        subcategoryName: '미분류',
        categoryId: 1,
        isUncategorized: true,
        ...subcategoryData,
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
