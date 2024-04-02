const swaggerOpenApiVersion = '3.1.0'

const swaggerInfo = {
  title: 'Allbarlaw API-DOCS',
  version: '0.0.1',
  description: 'Allbarlaw API 문서 입니다.',
}

const swaggerTags = [
  {
    name: 'Admin',
    description: '관리자 페이지 API',
  },
  {
    name: 'User',
    description: '유저 페이지 API',
  },
]

const swaggerSchemes = ['http', 'https']

const swaggerSecurityDefinitions = {
  ApiKeyAuth: {
    type: 'apiKey',
    name: 'Authorization',
    in: 'header',
  },
}

const swaggerProduces = ['application/json']

const swaggerServers = [
  // {
  //   url: 'http://localhost:3000',
  //   description: '로컬 서버',
  // },
]

const swaggerSecurityScheme = {
  bearerAuth: {
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'Token',
    name: 'Authorization',
    description: '인증 토큰 값을 넣어주세요.',
    in: 'header',
  },
}

const swaggerComponents = {
  Unauthorized: {
    description: '인증 실패',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            errorMessage: {
              type: 'string',
              example: "token doesn't exist",
            },
          },
        },
      },
    },
  },
  Forbidden: {
    description: '권한 없음',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            errorMessage: {
              type: 'string',
              example: '접근 권한이 존재하지 않습니다.',
            },
          },
        },
      },
    },
  },
  ValidationError: {
    description: '유효성 검사 실패',
  },
}

class Swagger {
  static #uniqueSwaggerInstance

  #paths = [{}]

  #option = {}

  #setUpOption = {}

  /**
   *
   * @returns {Swagger}
   */
  constructor() {
    if (!Swagger.#uniqueSwaggerInstance) {
      this.#init()
      Swagger.#uniqueSwaggerInstance = this
    }

    return Swagger.#uniqueSwaggerInstance
  }

  #init() {
    this.#option = {
      definition: {
        openapi: swaggerOpenApiVersion,
        info: swaggerInfo,
        servers: swaggerServers,
        schemes: swaggerSchemes,
        securityDefinitions: swaggerSecurityDefinitions,

        /* open api 3.0.0 version option */
        produces: swaggerProduces,
        components: {
          securitySchemes: swaggerSecurityScheme,
          schemas: swaggerComponents,
        },
        tags: swaggerTags,
      },
      apis: [],
    }
    this.#setUpOption = {
      // search
      explorer: true,
    }
  }

  addAPI(api) {
    this.#paths.push(api)
  }

  #processAPI() {
    const path = {}

    for (let i = 0; i < this.#paths.length; i += 1) {
      for (const [key, value] of Object.entries(this.#paths[i])) {
        path[key] = value
      }
    }

    return path
  }

  getOption() {
    const path = this.#processAPI()
    this.#option.definition.paths = path

    return {
      apiOption: this.#option,
      setUpOption: this.#setUpOption,
    }
  }
}

module.exports = Swagger
