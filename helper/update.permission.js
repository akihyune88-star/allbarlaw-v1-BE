const _ = require('lodash')

const { Endpoint, Menu, MenuEndpoint } = require('../models')

const removeTrailingSlash = string => {
  if (string === '/') {
    return string
  }
  if (string.endsWith('/')) {
    return string.slice(0, -1)
  }
  return string
}

const replaceParams = string => {
  let curr = string
  let last = ''
  let paramCount = 1
  while (last !== curr) {
    last = curr.slice()
    // this is the pattern that express uses when you define your path param without a custom regex
    curr = curr.replace('(?:([^\\/]+?))', `:param${paramCount++}`)
  }
  return curr
}

const fetchRoutes = initialRouter => {
  const fetchRoute = (router, prefix = '') => {
    const routes = []
    router.stack.forEach(({ route, handle, name, ...rest }) => {
      if (route) {
        // routes registered directly on the app
        const path = removeTrailingSlash(replaceParams(`${prefix}${route.path}`).replace(/\\/g, ''))
        // .split('/')
        // .filter(v => !(v.indexOf(':') >= 0))
        // .join('/')

        routes.push({ endpoint: path, methods: route.methods })
      } else if (name === 'router') {
        // router middleware
        const newPrefix = rest.regexp.source
          .replace('\\/?(?=\\/|$)', '') // this is the pattern express puts at the end of a route path
          .slice(1)
          .replace('\\', '') // remove escaping to make paths more readable
        routes.push(...fetchRoute(handle, prefix + newPrefix))
      }
    })
    return routes
  }
  return fetchRoute(initialRouter)
}

const createNewEndpoint = router => {
  Endpoint.create(router)
}

const getRouterList = routerList => {
  return routerList.map(router => {
    const method = Object.keys(router.methods).join(', ')
    return { endpoint: router.endpoint, method }
  })
}

const findAllEndpoint = async () => {
  const allEndpoints = await Endpoint.findAll({ attributes: ['endpoint', 'method'], raw: true })
  return allEndpoints
}

const findMenus = async () => {
  const menus = await Menu.findAll({ attributes: ['id', 'name'], raw: true })
  return menus
}

const findEndpoints = async () => {
  return Endpoint.findAll({ attributes: ['id', 'endpoint', 'method'], raw: true })
}

function isObject(object) {
  return object != null && typeof object === 'object'
}

function isDeepEqual(obj1, obj2) {
  const obj1Keys = Object.keys(obj1)
  const obj2Keys = Object.keys(obj2)

  if (obj1Keys.length !== obj2Keys.length) {
    return false
  }

  // eslint-disable-next-line no-restricted-syntax
  for (const key of obj1Keys) {
    const val1 = obj1[key]
    const val2 = obj2[key]
    const areObjects = isObject(val1) && isObject(val2)

    if ((areObjects && !isDeepEqual(val1, val2)) || (!areObjects && val1 !== val2)) {
      return false
    }
  }
  return true
}

const createEndpoint = async routerList => {
  const getRouters = getRouterList(fetchRoutes(routerList))
  const allEndpoints = await findAllEndpoint()

  // const uniqueRouterList = _.uniqBy(getRouters, 'endpoint')

  getRouters.forEach(router => {
    const isEndpoint = allEndpoints.find(object => isDeepEqual(object, router))

    const isAdminPage = router.endpoint.includes('/admin')
    if (!isEndpoint && isAdminPage) {
      createNewEndpoint(router)
      console.log(
        `[Endpoint]: Method : ${router.method.toUpperCase()}, Endpoint : ${router.endpoint} 가 추가 되었습니다.`,
      )
    }
  })
}

const updateMenuEndpoint = async () => {
  const endpoints = await findEndpoints()
  const menus = await findMenus()

  const matchedEndpoint = await matchEndpoints(endpoints, menus)
  await createMenuEndpoint(matchedEndpoint)
}

//* methods 분리하여 method로 변환하기
function matchEndpoints(endpoints, menus) {
  // const menuData = [
  //   '분야 설정',
  //   '전체 분야 리스트',
  //   '블로그 리스트',
  //   '블로그 순서변경',
  //   '블로그 등록',
  //   '영상 리스트',
  //   '영상 순서변경',
  //   '영상 등록',
  // ]
  const getMatchData = [
    {
      menu: '계정 관리',
      endpoints: [
        { endpoint: '/admin/auth/signup', method: 'POST' },
        { endpoint: '/admin/users/:adminId', method: 'PATCH' },
        { endpoint: '/admin/users/:adminId', method: 'DELETE' },
        { endpoint: '/admin/users/:adminId/password', method: 'PATCH' },
      ],
    },
    {
      menu: '분야 설정',
      endpoints: [
        { endpoint: '/admin/categories', method: 'GET' },
        { endpoint: '/admin/categories', method: 'POST' },
        { endpoint: '/admin/categories/:categoryId', method: 'POST' },
        { endpoint: '/admin/categories/:categoryId', method: 'PATCH' },
        { endpoint: '/admin/categories/:categoryId', method: 'DELETE' },
        { endpoint: '/admin/categories/:categoryId/:subcategoryId', method: 'PATCH' },
        { endpoint: '/admin/categories/:categoryId/:subcategoryId', method: 'DELETE' },
      ],
    },
    {
      menu: '전체 분야 리스트',
      endpoints: [{ endpoint: '/admin/categories/list', method: 'GET' }],
    },
    {
      menu: '블로그 리스트',
      endpoints: [
        { endpoint: '/admin/cases/:subcategoryId/blog/list', method: 'GET' },
        { endpoint: '/admin/cases/blog/remove', method: 'DELETE' },
        { endpoint: '/admin/cases/blog/list/:blogCaseId', method: 'GET' },
      ],
    },
    {
      menu: '블로그 순서변경',
      endpoints: [
        { endpoint: '/admin/cases/:subcategoryId/blog', method: 'GET' },
        { endpoint: '/admin/cases/blog/:blogCaseId/order', method: 'PATCH' },
        { endpoint: '/admin/cases/blog/pick', method: 'POST' },
        { endpoint: '/admin/cases/blog/pick', method: 'DELETE' },
        { endpoint: '/admin/cases/blog/pick/:blogCaseId/order', method: 'PATCH' },
        { endpoint: '/admin/cases/blog', method: 'DELETE' },
        { endpoint: '/admin/cases/blog/:blogCaseId', method: 'GET' },
      ],
    },
    {
      menu: '블로그 등록',
      endpoints: [
        { endpoint: '/admin/cases/blog/:blogCaseId', method: 'PATCH' },
        { endpoint: '/admin/cases/blog', method: 'POST' },
        { endpoint: '/admin/cases/blog/ai/:blogCaseId', method: 'GET' },
      ],
    },
    {
      menu: '영상 리스트',
      endpoints: [
        { endpoint: '/admin/cases/:subcategoryId/video/list', method: 'GET' },
        { endpoint: '/admin/cases/video/remove', method: 'DELETE' },
        { endpoint: '/admin/cases/video/list/:videoCaseId', method: 'GET' },
      ],
    },
    {
      menu: '영상 순서변경',
      endpoints: [
        { endpoint: '/admin/cases/:subcategoryId/video', method: 'GET' },
        { endpoint: '/admin/cases/video/:videoCaseId/order', method: 'PATCH' },
        { endpoint: '/admin/cases/video/pick', method: 'POST' },
        { endpoint: '/admin/cases/video/pick', method: 'DELETE' },
        { endpoint: '/admin/cases/video/pick/:videoCaseId/order', method: 'PATCH' },
        { endpoint: '/admin/cases/video', method: 'DELETE' },
        { endpoint: '/admin/cases/video/:videoCaseId', method: 'GET' },
      ],
    },
    {
      menu: '영상 등록',
      endpoints: [
        { endpoint: '/admin/cases/video/:videoCaseId', method: 'PATCH' },
        { endpoint: '/admin/cases/video', method: 'POST' },
        { endpoint: '/admin/cases/video/channel', method: 'GET' },
      ],
    },
    {
      menu: '메인 텍스트 광고',
      endpoints: [
        { endpoint: '/admin/ads', method: 'GET' },
        { endpoint: '/admin/ads', method: 'PUT' },
      ],
    },
    {
      menu: '메인 법률 정보 사례 노출',
      endpoints: [
        { endpoint: '/admin/cases/main/legal', method: 'GET' },
        { endpoint: '/admin/cases/main/legal', method: 'POST' },
        { endpoint: '/admin/cases/main/legal', method: 'DELETE' },
      ],
    },
    {
      menu: '메인 블로그 사례 노출',
      endpoints: [
        { endpoint: '/admin/cases/main/legal', method: 'GET' },
        { endpoint: '/admin/cases/main/blog', method: 'POST' },
        { endpoint: '/admin/cases/main/blog', method: 'DELETE' },
      ],
    },
    {
      menu: '메인 영상 사례 노출',
      endpoints: [
        { endpoint: '/admin/cases/main/legal', method: 'GET' },
        { endpoint: '/admin/cases/main/video', method: 'POST' },
        { endpoint: '/admin/cases/main/video', method: 'DELETE' },
      ],
    },
  ]

  const matchedData = menus.map(menu => {
    const endpointIds = getMatchData
      .find(data => data.menu === menu.name)
      .endpoints.map(endpoint => {
        const matchedEndpoint = endpoints.find(data => {
          return isDeepEqual({ endpoint: data.endpoint, method: data.method.toUpperCase() }, endpoint)
        })
        return matchedEndpoint.id
      })
    return {
      menuId: menu.id,
      endpointIds,
    }
  })
  // createMenuEndpoint(matchedData)

  return matchedData
}

const createMenuEndpoint = async matchedData => {
  const menusData = []
  matchedData.forEach(data => {
    data.endpointIds.forEach(endpointId => {
      // MenuEndpoint.create({ menuId: data.menuId, endpointId })
      menusData.push({ menuId: data.menuId, endpointId })
    })
  })

  MenuEndpoint.bulkCreate(menusData)
}

module.exports = { createEndpoint, updateMenuEndpoint }
