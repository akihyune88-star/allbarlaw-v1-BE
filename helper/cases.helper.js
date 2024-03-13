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

module.exports = { processingBlogCases, processingVideoCases }
