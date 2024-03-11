const _ = require('lodash')

const MainRepository = require('../repositories/main.repository')
const CategoriesRepository = require('../repositories/categories.repository')

const { Category, Subcategory, BlogCase, BlogCaseLike, VideoCase, VideoCaseLike } = require('../models')

class MainService {
  constructor() {
    this.mainRepository = new MainRepository(Category, Subcategory, BlogCase, BlogCaseLike, VideoCase, VideoCaseLike)
    this.categoriesRepository = new CategoriesRepository(Category, Subcategory)
  }

  getInitializeData = async ip => {
    const keyword = []

    const categories = await this.categoriesRepository.getCategories()
    //* 5개
    const getLegalCases = await this.mainRepository.getLegalCases(ip)
    //* 7개
    const getBlogCases = await this.mainRepository.getBlogCases(ip)
    //* 5개
    const getVideoCases = await this.mainRepository.getVideoCases(ip)

    categories.forEach(category => {
      category.dataValues.subcategories = category.dataValues.Subcategories
      delete category.dataValues.Subcategories
    })

    const legalCases = getLegalCases.map(legalCase => {
      return {
        id: legalCase.id,
        title: legalCase.title,
        aiContent: legalCase.aiContent,
        thumbnail: legalCase.thumbnail,
        isCertified: legalCase.isCertified,
        isLiked: Boolean(legalCase.isLiked),
        likesCount: legalCase.likesCount,
        viewCount: legalCase.viewCount === undefined ? 0 : legalCase.viewCount,
        categoryId: legalCase.Subcategory.Category.id,
        categoryName: legalCase.Subcategory.Category.categoryName,
        subcategoryId: legalCase.Subcategory.id,
        subcategoryName: legalCase.Subcategory.subcategoryName,
        publishedAt: legalCase.publishedAt,
      }
    })

    const blogCases = getBlogCases.map(blogCase => {
      return {
        id: blogCase.id,
        title: blogCase.title,
        aiContent: blogCase.aiContent,
        thumbnail: blogCase.thumbnail,
        isCertified: blogCase.isCertified,
        isLiked: Boolean(blogCase.isLiked),
        likesCount: blogCase.likesCount,
        viewCount: blogCase.viewCount === undefined ? 0 : blogCase.viewCount,
        categoryId: blogCase.Subcategory.Category.id,
        categoryName: blogCase.Subcategory.Category.categoryName,
        subcategoryId: blogCase.Subcategory.id,
        subcategoryName: blogCase.Subcategory.subcategoryName,
        publishedAt: blogCase.publishedAt,
      }
    })

    const videoCases = getVideoCases.map(videoCase => {
      return {
        id: videoCase.id,
        title: videoCase.title,
        thumbnail: videoCase.thumbnail,
        isCertified: videoCase.isCertified,
        isLiked: videoCase.isLiked,
        likesCount: videoCase.likesCount,
        viewCount: videoCase.viewCount === undefined ? 0 : videoCase.viewCount,
        categoryId: videoCase.Subcategory.Category.id,
        categoryName: videoCase.Subcategory.Category.categoryName,
        subcategoryId: videoCase.Subcategory.id,
        subcategoryName: videoCase.Subcategory.subcategoryName,
        publishedAt: videoCase.publishedAt,
      }
    })

    return { keyword, categories, legalCases, blogCases, videoCases }
  }
}

module.exports = MainService
