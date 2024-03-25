const requestIp = require('request-ip')

const CasesService = require('../services/cases.service')

const YoutubeHelper = require('../helper/get.youtube.content')
const { videoCaseSchema, searchCasesSchema } = require('../helper/joi.schema')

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

  updatePickBlogCases = async (req, res) => {
    const updatePickBlogCasesRequestDto = req.body
    const result = await this.casesService.updatePickBlogCases(updatePickBlogCasesRequestDto)
    return res.status(200).json(result)
  }

  updatePickVideoCases = async (req, res) => {
    const updatePickVideoCasesRequestDto = req.body
    const result = await this.casesService.updatePrickVideoCases(updatePickVideoCasesRequestDto)
    return res.status(200).json(result)
  }

  //* User Pages
  getInitializeData = async (req, res) => {
    const result = await this.casesService.getInitializeData()
    return res.status(200).json(result)
  }

  getBlogCase = async (req, res) => {
    const blogCaseReuqestDto = { ip: requestIp.getClientIp(req), id: req.params.blogCaseId }
    const result = await this.casesService.findBlogCase(blogCaseReuqestDto)
    return res.status(200).json(result)
  }

  getVideoCase = async (req, res) => {
    const videoCaseRequestDto = { ip: requestIp.getClientIp(req), id: req.params.videoCaseId }
    const result = await this.casesService.findVideoCase(videoCaseRequestDto)
    return res.status(200).json(result)
  }

  toggleBlogCaseLike = async (req, res) => {
    const blogCaseLikeRequestDto = { ip: requestIp.getClientIp(req), blogCaseId: req.params.blogCaseId }
    const result = await this.casesService.toggleBlogCaseLike(blogCaseLikeRequestDto)
    return res.status(200).json(result)
  }

  toggleVideoCaseLike = async (req, res) => {
    const videoCaseLikeRequestDto = { ip: requestIp.getClientIp(req), videoCaseId: req.params.videoCaseId }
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
