const processingBlogCases = blogCases => {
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

const processingVideoCases = videoCases => {
  return videoCases.map(videoCase => {
    return {
      id: videoCase.id,
      title: videoCase.title,
      thumbnail: videoCase.thumbnail,
      isCertified: videoCase.isCertified,
      isLiked: videoCase.isLiked,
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

module.exports = { processingBlogCases, processingVideoCases }
