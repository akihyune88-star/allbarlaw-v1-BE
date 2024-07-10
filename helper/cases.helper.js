const { Op, or, literal } = require('sequelize')

const processingBlogCase = blogCase => {
  const {
    id,
    title,
    source,
    aiContent,
    originalContentLength,
    thumbnail,
    lawfirmName,
    lawyerName,
    lawyerEmail,
    lawyerContact,
    isCertified,
    likesCount,
    viewCount,
    publishedAt,
    Subcategory: {
      id: subcategoryId,
      subcategoryName,
      Category: { id: categoryId, categoryName },
    },
    BlogCaseTags,
    BlogCaseLikes,
  } = blogCase

  return {
    id,
    title,
    source,
    aiContent,
    originalContentLength,
    thumbnail,
    lawfirmName,
    lawyerName,
    lawyerEmail,
    lawyerContact,
    isCertified,
    ...(BlogCaseLikes && { isLiked: Boolean(BlogCaseLikes.length) }),
    likesCount,
    viewCount,
    categoryId,
    categoryName,
    subcategoryId,
    subcategoryName,
    publishedAt,
    tags: BlogCaseTags.map(tags => tags.Tag.name),
  }
}

const processingVideoCase = videoCase => {
  const {
    id,
    title,
    source,
    thumbnail,
    channelName,
    channelThumbnail,
    subscriberCount,
    handleName,
    channelDescription,
    isCertified,
    lawfirmName,
    lawyerName,
    lawyerEmail,
    lawyerContact,
    likesCount,
    viewCount,
    publishedAt,
    VideoCaseTags,
    Recommendations,
    Subcategory: {
      id: subcategoryId,
      subcategoryName,
      Category: { id: categoryId, categoryName },
    },
    VideoCaseLikes,
  } = videoCase

  return {
    id,
    title,
    thumbnail,
    source,
    channelName,
    handleName,
    channelThumbnail,
    channelSource: `https://www.youtube.com/${handleName}`,
    channelDescription,
    subscriberCount,
    isCertified,
    ...(VideoCaseLikes && { isLiked: Boolean(VideoCaseLikes.length) }),
    lawfirmName,
    lawyerName,
    lawyerEmail,
    lawyerContact,
    likesCount,
    viewCount,
    categoryId,
    categoryName,
    subcategoryId,
    subcategoryName,
    publishedAt,
    tags: VideoCaseTags.map(tags => tags.Tag.name),
    RecommendedVideoCase: Recommendations.map(video => {
      return {
        id: video.RecommendedVideoCase.id,
        title: video.RecommendedVideoCase.title,
        thumbnail: video.RecommendedVideoCase.thumbnail,
        isLiked: Boolean(video.RecommendedVideoCase.isLiked),
        likesCount: video.RecommendedVideoCase.likesCount,
        categoryId: video.RecommendedVideoCase.Subcategory.Category.id,
        categoryName: video.RecommendedVideoCase.Subcategory.Category.categoryName,
        subcategoryId: video.RecommendedVideoCase.Subcategory.id,
        subcategoryName: video.RecommendedVideoCase.Subcategory.subcategoryName,
      }
    }),
  }
}
const processingRecommendedVideoCases = videoCases => {
  return videoCases.map(videoCase => {
    return {
      id: videoCase.id,
      title: videoCase.title,
      thumbnail: videoCase.thumbnail,
      isCertified: videoCase.isCertified,
      isLiked: Boolean(videoCase.VideoCaseLikes.length),
      likesCount: videoCase.likesCount,
      viewCount: videoCase.viewCount,
      categoryId: videoCase.Subcategory.Category.id,
      categoryName: videoCase.Subcategory.Category.categoryName,
      subcategoryId: videoCase.Subcategory.id,
      subcategoryName: videoCase.Subcategory.subcategoryName,
      publishedAt: videoCase.publishedAt,
    }
  })
}

const processingBlogCases = blogCases => {
  if (blogCases.length !== 0) {
    return blogCases.map(blogCase => {
      return {
        id: blogCase.id,
        title: blogCase.title,
        aiContent: blogCase.aiContent,
        originalContentLength: blogCase.originalContentLength,
        thumbnail: blogCase.thumbnail,
        isCertified: blogCase.isCertified,
        isLiked: Boolean(blogCase.BlogCaseLikes.length),
        likesCount: blogCase.likesCount,
        viewCount: blogCase.viewCount,
        categoryId: blogCase.Subcategory.Category.id,
        categoryName: blogCase.Subcategory.Category.categoryName,
        subcategoryId: blogCase.Subcategory.id,
        subcategoryName: blogCase.Subcategory.subcategoryName,
        createdAt: blogCase.createdAt,
        publishedAt: blogCase.publishedAt,
        orderIndex: blogCase.orderIndex,
        // ...(blogCase.BlogCaseTags && { tags: blogCase.BlogCaseTags.map(tags => tags.Tag.name) }),
      }
    })
  }
  return []
}

const processingVideoCases = videoCases => {
  if (videoCases.length !== 0) {
    return videoCases.map(videoCase => {
      return {
        id: videoCase.id,
        title: videoCase.title,
        thumbnail: videoCase.thumbnail,
        isCertified: videoCase.isCertified,
        isLiked: Boolean(videoCase.VideoCaseLikes.length),
        likesCount: videoCase.likesCount,
        viewCount: videoCase.viewCount,
        categoryId: videoCase.Subcategory.Category.id,
        categoryName: videoCase.Subcategory.Category.categoryName,
        subcategoryId: videoCase.Subcategory.id,
        subcategoryName: videoCase.Subcategory.subcategoryName,
        createdAt: videoCase.createdAt,
        publishedAt: videoCase.publishedAt,
        orderIndex: videoCase.orderIndex,
        // ...(videoCase.VideoCaseTags && { tags: videoCase.VideoCaseTags.map(tags => tags.Tag.name) }),
      }
    })
  }
  return []
}

const processingCategories = categoriesData => {
  const categories = []
  const subcategories = []

  categoriesData.forEach(category => {
    categories.push({ id: category.id, categoryName: category.categoryName })
    category.Subcategories.forEach(subcategory => {
      subcategories.push({
        id: subcategory.id,
        subcategoryName: subcategory.subcategoryName,
        categoryId: subcategory.categoryId,
      })
    })
  })
  return { categories, subcategories }
}

const searchCategoriesByKeyword = (object, keyword) => {
  const foundCategory = object.categories.find(category => category.categoryName === keyword)
  const foundSubcategory = foundCategory
    ? object.subcategories
        .filter(subcategory => subcategory.categoryId === foundCategory.id)
        .map(subcategory => subcategory.id)
    : object.subcategories
        .filter(subcategory => subcategory.subcategoryName === keyword)
        .map(subcategory => subcategory.id) || false

  return foundSubcategory
}

const getLimit = (isMobile, type) => {
  let limit = 3

  if (type === 'blog' && isMobile) limit = 9
  if (type === 'blog' && !isMobile) limit = 8

  if (type === 'video' && isMobile) limit = 9
  if (type === 'video' && !isMobile) limit = 10

  // if (!type && !isMobile) limit = 6

  return limit
}

const getLimitWithoutCases = (isMobile, type) => {
  let limit = 12

  if (type === 'video' && isMobile) limit = 9

  return limit
}

const getCommonSearchConditions = (isBlog, keyword, cursor, cursorId, hasCategory) => {
  const cursorCondition =
    cursor && cursorId ? [or({ viewCount: { [Op.lt]: cursor } }, { viewCount: cursor, id: { [Op.lt]: cursorId } })] : []

  const keywordCondition = keyword
    ? [literal(`MATCH(${isBlog ? 'title, aiContent' : 'title'}) AGAINST(:keyword IN BOOLEAN MODE)`)]
    : []

  // const keywordCondition = keyword
  //   ? [
  //       {
  //         [Op.or]: [
  //           literal(`MATCH(${isBlog ? 'title, aiContent' : 'title'}) AGAINST(:keyword IN BOOLEAN MODE)`),
  //           {
  //             [`$${isBlog ? 'BlogCaseTags' : 'VideoCaseTags'}.Tag.name$`]: keyword,
  //           },
  //         ],
  //       },
  //     ]
  //   : []

  // ? [literal(`MATCH(${isBlog ? 'title, aiContent' : 'title'}) AGAINST(:keyword IN BOOLEAN MODE)`)]

  const categoryCondition = hasCategory ? [{ subcategoryId: { [Op.in]: hasCategory } }] : []

  const baseWhereClause = {
    [Op.and]: [
      {
        [Op.or]: [...keywordCondition, ...categoryCondition],
      },
      ...cursorCondition,
    ],
  }

  return baseWhereClause
}

// const getCommonSearchConditions = (isBlog, keyword, cursor, cursorId, hasCategory) => {
// const cursorCondition = cursor && cursorId
//   ? [
//       fn('OR',
//         fn('AND', fn('<=', col('viewCount'), cursor), fn('<', col('id'), cursorId)),
//         fn('<', col('viewCount'), cursor)
//       )
//     ]
//   : [];

//   const keywordCondition = keyword
//     ? [
//         literal(`MATCH(${isBlog ? 'title, aiContent' : 'title'}) AGAINST(:keyword IN BOOLEAN MODE)`)
//       ]
//     : [];

//   const categoryCondition = hasCategory
//     ? [{ subcategoryId: { [Op.in]: hasCategory } }]
//     : [];

//   const baseWhereClause = {
//     [Op.and]: [
//       {
//         [Op.or]: [
//           ...keywordCondition,
//           ...categoryCondition
//         ]
//       },
//       ...cursorCondition
//     ]
//   };

//   return {
//     where: baseWhereClause,
//     replacements: {
//       keyword: keyword ? `${keyword}*` : null  // 와일드카드 검색을 위해 *를 추가
//     },
//     include: keyword ? [
//       {
//         model: isBlog ? BlogCaseTag : VideoCaseTag,
//         attributes: [],
//         required: false,
//         include: [
//           {
//             model: Tag,
//             attributes: [],
//             where: { name: keyword },
//             required: false
//           }
//         ]
//       }
//     ] : [],
//     order: [
//       ['viewCount', 'DESC'],
//       ['id', 'DESC']
//     ]
//   };
// };

const getWhereClause = (keyword, cursor, cursorId, hasCategory) => {
  const videoWhereClause = getCommonSearchConditions(false, keyword, cursor, cursorId, hasCategory)
  const blogWhereClause = getCommonSearchConditions(true, keyword, cursor, cursorId, hasCategory)

  return { blogWhereClause, videoWhereClause }
}

const getMethod = (isFirst, isBlog, hasCases = true) => {
  if (!hasCases) return isBlog ? 'findBlogCases' : 'findVideoCases'

  return isBlog ? `searchBlogCases${isFirst ? 'AndCount' : ''}` : `searchVideoCases${isFirst ? 'AndCount' : ''}`
}

function reorder(data, targetId, prevIndex, nextIndex, type) {
  const caseId = type === 'blog' ? 'blogCaseId' : 'videoCaseId'
  const itemIndex = data.findIndex(item => item[caseId] === +targetId)
  if (itemIndex === -1) return data

  const [item] = data.splice(itemIndex, 1)

  let newIndex
  if (prevIndex === undefined) {
    newIndex = 0
  } else if (nextIndex === undefined) {
    newIndex = data.length
  } else {
    newIndex = data.findIndex(v => v.orderIndex === prevIndex) + 1
  }

  data.splice(newIndex, 0, item)

  for (let i = 0; i < data.length; i++) {
    data[i].orderIndex = i + 1
  }

  return data
}

module.exports = {
  processingBlogCase,
  processingVideoCase,
  processingBlogCases,
  processingVideoCases,
  processingCategories,
  processingRecommendedVideoCases,
  searchCategoriesByKeyword,
  getLimit,
  getWhereClause,
  getLimitWithoutCases,
  getMethod,
  reorder,
}
