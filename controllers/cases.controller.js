const requestIp = require('request-ip')

const CasesService = require('../services/cases.service')

const YoutubeHelper = require('../helper/get.youtube.content')
const {
  videoCaseSchema,
  searchCasesSchema,
  getBlogCaseSchema,
  getVideoCaseSchema,
  youtubeChannelUrlSchema,
  blogCaseSchema,
  deleteBlogCasesSchema,
} = require('../helper/joi.schema')

class CasesController {
  constructor() {
    this.casesService = new CasesService()
    this.youtubeHelper = YoutubeHelper
  }

  //* Admin Pages
  getChannelData = async (req, res) => {
    const { url } = await youtubeChannelUrlSchema.validateAsync(req.query)
    const result = await this.youtubeHelper.getYoutubeChannelInfoById(url)
    return res.status(200).json(result)
  }

  createVideoCase = async (req, res) => {
    const createVideoCaseReqeustDto = await videoCaseSchema.validateAsync(req.body)
    const result = await this.casesService.createVideoCase(createVideoCaseReqeustDto)
    return res.status(201).json(result)
  }

  createBlogCase = async (req, res) => {
    const createBlogCaseReqeustDto = await blogCaseSchema.validateAsync(req.body)
    const result = await this.casesService.createBlogCase(createBlogCaseReqeustDto)
    return res.status(201).json(result)
  }

  getAISummaryData = async (req, res) => {
    const { blogCaseId } = req.params
    const result = await this.casesService.getAISummaryData(blogCaseId)
    return res.status(200).json(result)
  }

  deleteBlogCases = async (req, res) => {
    const deleteBlogCasesRequestDto = await deleteBlogCasesSchema.validateAsync(req.body)
    const result = await this.casesService.deleteBlogCases(deleteBlogCasesRequestDto)
    return res.status(204).json(result)
  }

  deleteVideoCases = async (req, res) => {
    const deleteVideoCasesRequestDto = req.body
    const result = await this.casesService.deleteVideoCases(deleteVideoCasesRequestDto)
    return res.status(204).json(result)
  }

  createPickBlogCases = async (req, res) => {
    const createPickBlogCasesRequestDto = req.body
    createPickBlogCasesRequestDto.type = 'blog'
    const result = await this.casesService.createPickCases(createPickBlogCasesRequestDto)
    return res.status(201).json(result)
  }

  createPickVideoCases = async (req, res) => {
    const createPickVideoCasesRequestDto = req.body
    createPickVideoCasesRequestDto.type = 'video'
    const result = await this.casesService.createPickCases(createPickVideoCasesRequestDto)
    return res.status(201).json(result)
  }

  updatePickBlogCaseOrderIndex = async (req, res) => {
    const updatePickBlogCasesRequestDto = req.body
    updatePickBlogCasesRequestDto.type = 'blog'
    updatePickBlogCasesRequestDto.blogCaseId = req.params.blogCaseId
    const result = await this.casesService.updatePickCaseOrderIndex(updatePickBlogCasesRequestDto)
    return res.status(200).json(result)
  }

  updatePickVideoCaseOrderIndex = async (req, res) => {
    const updatePickVideoCasesRequestDto = req.body
    updatePickVideoCasesRequestDto.type = 'video'
    updatePickVideoCasesRequestDto.videoCaseId = req.params.videoCaseId
    const result = await this.casesService.updatePickCaseOrderIndex(updatePickVideoCasesRequestDto)
    return res.status(200).json(result)
  }

  deletePickBlogCases = async (req, res) => {
    const deletePickBlogCasesRequestDto = req.body
    deletePickBlogCasesRequestDto.type = 'blog'
    const result = await this.casesService.deletePickCases(deletePickBlogCasesRequestDto)
    return res.status(204).json(result)
  }

  deletePickVideoCases = async (req, res) => {
    const deletePickVideoCasesRequestDto = req.body
    deletePickVideoCasesRequestDto.type = 'video'
    const result = await this.casesService.deletePickCases(deletePickVideoCasesRequestDto)
    return res.status(204).json(result)
  }

  getAllCases = async (req, res, type) => {
    const { sort, order } = req.query
    const { subcategoryId } = req.params

    const casesRequestDto = { sort, subcategoryId, type, order: order || 'DESC' }

    const result = await this.casesService.findAllCases(casesRequestDto)
    return res.status(200).json(result)
  }

  getAllBlogCases = async (req, res) => {
    return this.getAllCases(req, res, 'blog')
  }

  getAllVideoCases = async (req, res) => {
    return this.getAllCases(req, res, 'video')
  }

  updateBlogCase = async (req, res) => {
    const updateBlogCaseRequestDto = req.body
    updateBlogCaseRequestDto.blogCaseId = req.params.blogCaseId
    updateBlogCaseRequestDto.type = 'blog'
    const result = await this.casesService.updateCase(updateBlogCaseRequestDto)
    return res.status(200).json(result)
  }

  updateVideoCase = async (req, res) => {
    const updateVideoCaseRequestDto = req.body
    updateVideoCaseRequestDto.videoCaseId = req.params.videoCaseId
    updateVideoCaseRequestDto.type = 'video'
    const result = await this.casesService.updateCase(updateVideoCaseRequestDto)
    return res.status(200).json(result)
  }

  updateBlogCaseOrderIndex = async (req, res) => {
    const updateBlogCaseOrderIndexRequestDto = req.body
    updateBlogCaseOrderIndexRequestDto.blogCaseId = req.params.blogCaseId
    updateBlogCaseOrderIndexRequestDto.type = 'blog'
    const result = await this.casesService.updateCaseOrderIndex(updateBlogCaseOrderIndexRequestDto)
    return res.status(200).json(result)
  }

  updateVideoCaseOrderIndex = async (req, res) => {
    const updateVideoCaseOrderIndexRequestDto = req.body
    updateVideoCaseOrderIndexRequestDto.videoCaseId = req.params.videoCaseId
    updateVideoCaseOrderIndexRequestDto.type = 'video'
    const result = await this.casesService.updateCaseOrderIndex(updateVideoCaseOrderIndexRequestDto)
    return res.status(200).json(result)
  }

  getCase = async (req, res, type) => {
    const getCaseRequestDto = req.params
    getCaseRequestDto.type = type
    const result = await this.casesService.findCase(getCaseRequestDto)
    return res.status(200).json(result)
  }

  getBlogCaseDetail = async (req, res) => {
    return this.getCase(req, res, 'blog')
  }

  getVideoCaseDetail = async (req, res) => {
    return this.getCase(req, res, 'video')
  }

  summarizeBlogCase = async (req, res) => {
    const id = req.params.blogCaseId
    const { source } = req.body
    await this.casesService.summarizeBlogCase(id, source)

    return res.sendStatus(200)
  }

  createMainLegalCases = async (req, res) => {
    const createMainLegalCasesRequestDto = req.body
    createMainLegalCasesRequestDto.ip = requestIp.getClientIp(req)
    const result = await this.casesService.createMainLegalCases(createMainLegalCasesRequestDto)
    return res.status(201).json(result)
  }

  createMainBlogCases = async (req, res) => {
    const createMainBlogCasesRequestDto = req.body
    createMainBlogCasesRequestDto.ip = requestIp.getClientIp(req)
    const result = await this.casesService.createMainBlogCases(createMainBlogCasesRequestDto)
    return res.status(201).json(result)
  }

  createMainVideoCases = async (req, res) => {
    const createMainVideoCasesRequestDto = req.body
    createMainVideoCasesRequestDto.ip = requestIp.getClientIp(req)
    const result = await this.casesService.createMainVideoCases(createMainVideoCasesRequestDto)
    return res.status(201).json(result)
  }

  deleteMainLegalCases = async (req, res) => {
    const deleteMainLegalCasesRequestDto = req.body
    const result = await this.casesService.deleteMainLegalCases(deleteMainLegalCasesRequestDto)
    return res.status(204).json(result)
  }

  deleteMainBlogCases = async (req, res) => {
    const deleteMainBlogCasesRequestDto = req.body
    const result = await this.casesService.deleteMainBlogCases(deleteMainBlogCasesRequestDto)
    return res.status(204).json(result)
  }

  deleteMainVideoCases = async (req, res) => {
    const deleteMainVideoCasesRequestDto = req.body
    const result = await this.casesService.deleteMainVideoCases(deleteMainVideoCasesRequestDto)
    return res.status(204).json(result)
  }

  getMainLegalCases = async (req, res) => {
    const ip = requestIp.getClientIp(req)
    const result = await this.casesService.findMainLegalCases(ip)
    return res.status(200).json(result)
  }

  getMainBlogCases = async (req, res) => {
    const ip = requestIp.getClientIp(req)
    const result = await this.casesService.findMainBlogCases(ip)
    return res.status(200).json(result)
  }

  getMainVideoCases = async (req, res) => {
    const ip = requestIp.getClientIp(req)
    const result = await this.casesService.findMainVideoCases(ip)
    return res.status(200).json(result)
  }

  //* User Pages
  getInitializeData = async (req, res) => {
    const result = await this.casesService.getInitializeData()
    return res.status(200).json(result)
  }

  getBlogCase = async (req, res) => {
    const { blogCaseId } = await getBlogCaseSchema.validateAsync(req.params)
    const { aiCases, aiTags } = req

    const blogCaseReuqestDto = { ip: requestIp.getClientIp(req), id: blogCaseId, aiCases, aiTags }
    const result = await this.casesService.findBlogCase(blogCaseReuqestDto)
    return res.status(200).json(result)
  }

  getVideoCase = async (req, res) => {
    const { videoCaseId } = await getVideoCaseSchema.validateAsync(req.params)
    const { aiCases, aiTags } = req
    const videoCaseRequestDto = { ip: requestIp.getClientIp(req), id: videoCaseId, aiCases, aiTags }
    const result = await this.casesService.findVideoCase(videoCaseRequestDto)
    return res.status(200).json(result)
  }

  toggleBlogCaseLike = async (req, res) => {
    const { blogCaseId } = await getBlogCaseSchema.validateAsync(req.params)
    const blogCaseLikeRequestDto = { ip: requestIp.getClientIp(req), blogCaseId }
    const result = await this.casesService.toggleBlogCaseLike(blogCaseLikeRequestDto)
    return res.status(200).json(result)
  }

  toggleVideoCaseLike = async (req, res) => {
    const { videoCaseId } = await getVideoCaseSchema.validateAsync(req.params)
    const videoCaseLikeRequestDto = { ip: requestIp.getClientIp(req), videoCaseId }
    const result = await this.casesService.toggleVideoCaseLike(videoCaseLikeRequestDto)
    return res.status(200).json(result)
  }

  searchCases = async (req, res) => {
    const searchCasesRequestDto = await searchCasesSchema.validateAsync(req.query)
    searchCasesRequestDto.userAgent = req.useragent
    searchCasesRequestDto.ip = requestIp.getClientIp(req)

    const result = await this.casesService.searchCases(searchCasesRequestDto)
    return res.status(200).json(result)
  }

  createCases = async (req, res, type) => {
    const createCasesRequestDto = req.body
    createCasesRequestDto.filePath = req.file.path
    createCasesRequestDto.type = type
    createCasesRequestDto.page = +req.query.page
    const result = await this.casesService.createCases(createCasesRequestDto)
    return res.status(201).json(result)
  }

  createBlogCases = async (req, res) => {
    return this.createCases(req, res, 'blog')
  }

  createVideoCases = async (req, res) => {
    return this.createCases(req, res, 'video')
  }
}

module.exports = CasesController
