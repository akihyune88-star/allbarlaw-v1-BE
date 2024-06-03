const MainRepository = require('../repositories/main.repository')
const CategoriesRepository = require('../repositories/categories.repository')
const ADsService = require('./ad.service')

const { Category, Subcategory, BlogCase, BlogCaseLike, VideoCase, VideoCaseLike, UserLog } = require('../models')
const { processingBlogCases, processingVideoCases } = require('../helper/cases.helper')
const LogsRepository = require('../repositories/log.repository')

class MainService {
  constructor() {
    this.mainRepository = new MainRepository(Category, Subcategory, BlogCase, BlogCaseLike, VideoCase, VideoCaseLike)
    this.categoriesRepository = new CategoriesRepository(Category, Subcategory)
    this.adsService = new ADsService()
    this.logRepository = new LogsRepository(UserLog)
  }

  getInitializeData = async ip => {
    const keywords = []

    const [categories, getLegalCases, getBlogCases, getVideoCases, getADs] = await Promise.all([
      this.categoriesRepository.getCategories(),
      this.mainRepository.getLegalCases(ip),
      this.mainRepository.getBlogCases(ip),
      this.mainRepository.getVideoCases(ip),
      this.adsService.getADs(),
    ])

    categories.forEach(category => {
      category.dataValues.subcategories = category.dataValues.Subcategories
      delete category.dataValues.Subcategories
    })

    const legalCases = processingBlogCases(getLegalCases)

    const blogCases = processingBlogCases(getBlogCases)

    const videoCases = processingVideoCases(getVideoCases)

    const ads = getADs.filter(ad => Boolean(ad.text))

    this.logRepository.createUserLog('initialize', '', '', ip)

    return { keywords, ads, categories, legalCases, blogCases, videoCases }
  }
}

module.exports = MainService
