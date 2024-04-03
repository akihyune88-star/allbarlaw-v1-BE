/* eslint-disable */

//* 400
class BadRequestError extends Error {
  constructor(message) {
    super(message)
    this.status = 400
    this.name = 'BadRequestError'
  }
}
//* 401
class Unauthorized extends Error {
  constructor(message) {
    super(message)
    this.status = 401
    this.name = 'Unauthorized'
  }
}
//* 403
class Forbidden extends Error {
  constructor(message) {
    super(message)
    this.status = 403
    this.name = 'Forbidden'
  }
}
//* 404
class NotFound extends Error {
  constructor(message) {
    super(message)
    this.status = 404
    this.name = 'Forbidden'
  }
}
//* 409
class InvalidParamsError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status || 409
    this.name = 'InvalidParamsError'
    if (!message) this.message = '요청한 데이터 형식이 올바르지 않습니다.'
  }
}

class Conflict extends Error {
  constructor(message) {
    super(message)
    this.status = 409
    this.name = 'Conflict'
  }
}

class ValidationError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status || 409
    this.name = 'ValidationError'
  }
}

//* 412
class PreconditionFailed extends Error {
  constructor(message) {
    super(message)
    this.status = 412
    this.name = 'PreconditionFailed'
  }
}
//* 422
class UnprocessableEntity extends Error {
  constructor(message) {
    super(message)
    this.status = 422
    this.name = 'UnprocessableEntity'
  }
}
//*428
class PreconditionsRequired extends Error {
  constructor(message) {
    super(message)
    this.status = 428
    this.name = 'PreconditionsRequired'
  }
}
//* 500
class InternalServerError extends Error {
  constructor(message) {
    super(message)
    this.status = 500
    this.name = 'InternalServerError'
  }
}

module.exports = {
  BadRequestError,
  Unauthorized,
  Forbidden,
  NotFound,
  Conflict,
  PreconditionFailed,
  InternalServerError,
  InvalidParamsError,
  ValidationError,
  UnprocessableEntity,
  PreconditionsRequired,
}
