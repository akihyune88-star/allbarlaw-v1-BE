const { Endpoint, MenuEndpoint, Menu } = require('../models')
const { Forbidden } = require('../helper/http.exception')

module.exports = async (req, res, next) => {
  try {
    let path = req.originalUrl
    const params = req.route.path.match(/:\w+/g)

    if (path.indexOf('?') >= 0) path = path.slice(0, path.indexOf('?'))

    if (params) {
      params.forEach(param => {
        const paramName = param.slice(1)
        if (req.params[paramName]) path = path.replace(`/${req.params[paramName]}`, `/${param}`)
      })
    }

    const { permissions } = req
    const endpoint = await Endpoint.findOne({
      where: { endpoint: path },
      attributes: ['id'],
      include: [{ model: MenuEndpoint, attributes: ['menuId'] }],
    })

    if (endpoint.MenuEndpoints.length === 0) return next()

    const { menuId } = endpoint.MenuEndpoints[0]

    const hasPermission = permissions.find(permission => permission.menuId === menuId)

    if (!hasPermission) throw new Forbidden('접근 권한이 존재하지 않습니다.')

    return next()
  } catch (err) {
    return next(err)
  }
}
