const MainRepository = require('../repositories/main.repository')
const CategoriesRepository = require('../repositories/categories.repository')

const { Category, Subcategory, BlogCase, BlogCaseLike, VideoCase, VideoCaseLike } = require('../models')
const { processingBlogCases, processingVideoCases } = require('../helper/cases.helper')

class MainService {
  constructor() {
    this.mainRepository = new MainRepository(Category, Subcategory, BlogCase, BlogCaseLike, VideoCase, VideoCaseLike)
    this.categoriesRepository = new CategoriesRepository(Category, Subcategory)
  }

  getInitializeData = async ip => {
    const keywords = []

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

    const legalCases = processingBlogCases(getLegalCases)

    const blogCases = processingBlogCases(getBlogCases)

    const videoCases = processingVideoCases(getVideoCases)

    return { keywords, categories, legalCases, blogCases, videoCases }
  }
}

module.exports = MainService
