const requestIp = require('request-ip')

const CasesService = require('../services/cases.service')

const YoutubeHelper = require('../helper/get.youtube.content')
const { videoCaseSchema, searchCasesSchema, getBlogCaseSchema, getVideoCaseSchema } = require('../helper/joi.schema')

class CasesController {
  constructor() {
    this.casesService = new CasesService()
    this.youtubeHelper = YoutubeHelper
  }

  //* Admin Pages
  getChannelData = async (req, res) => {
    const { url } = req.query
    const result = await this.youtubeHelper.getYoutubeChannelInfoById(url)
    return res.status(200).json(result)
  }

  createVideoCase = async (req, res) => {
    const createVideoCaseReqeustDto = await videoCaseSchema.validateAsync(req.body)
    const result = await this.casesService.createVideoCase(createVideoCaseReqeustDto)
    return res.status(201).json(result)
  }

  createBlogCase = async (req, res) => {
    const createBlogCaseReqeustDto = req.body
    const result = await this.casesService.createBlogCase(createBlogCaseReqeustDto)
    return res.status(201).json(result)
  }

  getAISummaryData = async (req, res) => {
    const { url } = req.query
    const result = await this.casesService.getAISummaryData(url)
    return res.status(200).json(result)
  }

  updatePickBlogCase = async (req, res) => {
    const updatePickBlogCaseRequestDto = req.body
    updatePickBlogCaseRequestDto.id = req.params.blogCaseId
    const result = await this.casesService.updatePickBlogCase(updatePickBlogCaseRequestDto)
    return res.status(200).json(result)
  }

  updatePickVideoCase = async (req, res) => {
    const updatePickVideoCaseRequestDto = req.body
    updatePickVideoCaseRequestDto.videoCaseId = req.params.videoCaseId
    const result = await this.casesService.updatePickVideoCase(updatePickVideoCaseRequestDto)
    return res.status(200).json(result)
  }

  deleteBlogCases = async (req, res) => {
    const deleteBlogCasesRequestDto = req.body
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

  updatePickBlogCases = async (req, res) => {
    const updatePickBlogCasesRequestDto = req.body
    updatePickBlogCasesRequestDto.type = 'blog'
    updatePickBlogCasesRequestDto.blogCaseId = req.params.blogCaseId
    const result = await this.casesService.updatePickCase(updatePickBlogCasesRequestDto)
    return res.status(200).json(result)
  }

  updatePickVideoCases = async (req, res) => {
    const updatePickVideoCasesRequestDto = req.body
    updatePickVideoCasesRequestDto.type = 'video'
    updatePickVideoCasesRequestDto.videoCaseId = req.params.videoCaseId
    const result = await this.casesService.updatePickCase(updatePickVideoCasesRequestDto)
    return res.status(200).json(result)
  }

  getAllCases = async (req, res, type) => {
    const casesRequestDto = req.body
    casesRequestDto.type = type
    casesRequestDto.sort = req.query.sort
    const result = await this.casesService.findAllCases(casesRequestDto)
    return res.status(200).json(result)
  }

  getAllBlogCases = async (req, res) => {
    return this.getAllCases(req, res, 'blog')
  }

  getAllVideoCases = async (req, res) => {
    return this.getAllCases(req, res, 'video')
  }

  //* User Pages
  getInitializeData = async (req, res) => {
    const result = await this.casesService.getInitializeData()
    return res.status(200).json(result)
  }

  getBlogCase = async (req, res) => {
    const { blogCaseId } = await getBlogCaseSchema.validateAsync(req.params)
    const blogCaseReuqestDto = { ip: requestIp.getClientIp(req), id: blogCaseId }
    const result = await this.casesService.findBlogCase(blogCaseReuqestDto)
    return res.status(200).json(result)
  }

  getVideoCase = async (req, res) => {
    const { videoCaseId } = await getVideoCaseSchema.validateAsync(req.params)
    const videoCaseRequestDto = { ip: requestIp.getClientIp(req), id: videoCaseId }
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
}

module.exports = CasesController
