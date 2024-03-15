const processingBlogCase = blogCase => {
  const {
    id,
    title,
    source,
    aiContent,
    thumbnail,
    lawfirmName,
    lawyerName,
    lawyerEmail,
    lawyerContact,
    isCertified,
    isLiked,
    likesCount,
    viewCount,
    publishedAt,
    Subcategory: {
      id: subcategoryId,
      subcategoryName,
      Category: { id: categoryId, categoryName },
    },
    BlogCaseTags,
  } = blogCase

  return {
    id,
    title,
    source,
    aiContent,
    thumbnail,
    lawfirmName,
    lawyerName,
    lawyerEmail,
    lawyerContact,
    isCertified,
    isLiked: Boolean(isLiked),
    likesCount,
    viewCount,
    categoryId,
    categoryName,
    subcategoryId,
    subcategoryName,
    publishedAt,
    tags: BlogCaseTags.map(tags => tags.Tag.tagName),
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
    likesCount,
    viewCount,
    publishedAt,
    isLiked,
    VideoCaseTags,
    Recommendations,
    Subcategory: {
      id: subcategoryId,
      subcategoryName,
      Category: { id: categoryId, categoryName },
    },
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
    isLiked: Boolean(isLiked),
    likesCount,
    viewCount,
    categoryId,
    categoryName,
    subcategoryId,
    subcategoryName,
    publishedAt,
    tags: VideoCaseTags.map(tags => tags.Tag.tagName),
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

const processingBlogCases = blogCases => {
  if (blogCases.length !== 0) {
    return blogCases.map(blogCase => {
      return {
        id: blogCase.id,
        title: blogCase.title,
        aiContent: blogCase.aiContent,
        thumbnail: blogCase.thumbnail,
        isCertified: blogCase.isCertified,
        isLiked: Boolean(blogCase.isLiked),
        likesCount: blogCase.likesCount,
        viewCount: blogCase.viewCount,
        categoryId: blogCase.Subcategory.Category.id,
        categoryName: blogCase.Subcategory.Category.categoryName,
        subcategoryId: blogCase.Subcategory.id,
        subcategoryName: blogCase.Subcategory.subcategoryName,
        publishedAt: blogCase.publishedAt,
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
        isLiked: Boolean(videoCase.isLiked),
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
  return []
}

module.exports = { processingBlogCase, processingVideoCase, processingBlogCases, processingVideoCases }
