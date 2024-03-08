const CasesService = require('../services/cases.service')

const YoutubeHelper = require('../helper/get.youtube.content')
const { videoCaseSchema } = require('../helper/joi.schema')

class CasesController {
  constructor() {
    this.casesService = new CasesService()
    this.youtubeHelper = YoutubeHelper
  }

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
  // createVideoCaseReqeustDto
}

module.exports = CasesController
