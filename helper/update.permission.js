const _ = require('lodash')

const { Permission } = require('../models')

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
          .split('/')
          .filter(v => !(v.indexOf(':') >= 0))
          .join('/')

        routes.push({ path, methods: route.methods })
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

const createNewPermission = router => {
  Permission.create(router)
}

const getRouterList = routerList => {
  return routerList.map(router => {
    return { path: router.path }
  })
}

const findAllPermission = async () => {
  const allPermissions = await Permission.findAll({ attributes: ['path'], raw: true })
  return allPermissions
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

const createPermission = async routerList => {
  const getRouters = getRouterList(fetchRoutes(routerList))
  const allPermissions = await findAllPermission()

  const uniqueRouterList = _.uniqBy(getRouters, 'path')

  uniqueRouterList.forEach(router => {
    const isPermission = allPermissions.find(object => isDeepEqual(object, router))

    const isAdminPage = router.path.includes('/admin')
    if (!isPermission && isAdminPage) {
      createNewPermission(router)
      console.log(`[Permission]: Path : ${router.path} 가 추가 되었습니다.`)
    }
  })
}

module.exports = createPermission
