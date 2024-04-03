require('dotenv').config()

const {
  BadRequestError,
  Unauthorized,
  Forbidden,
  PreconditionFailed,
  NotFound,
  InternalServerError,
  InvalidParamsError,
  Conflict,
  UnprocessableEntity,
  PreconditionsRequired,
} = require('../helper/http.exception')

//* Error Handling Middleware
module.exports = (err, req, res, next) => {
  const mode = process.env.NODE_ENV
  console.error(err)
  //* dev 모드 일 경우.
  if (mode === 'dev') {
    console.log('Requeset Body: ', req.body)

    if (err instanceof BadRequestError || err.name === 'ValidationError') {
      return res.status(400).json({ errorMessage: err.message, body: req.body })
    }
    if (err instanceof Unauthorized) return res.status(401).json({ errorMessage: err.message, body: req.body })
    if (err instanceof Forbidden) return res.status(403).json({ errorMessage: err.message, body: req.body })
    if (err instanceof PreconditionFailed) return res.status(412).json({ errorMessage: err.message, body: req.body })
    if (err instanceof NotFound) return res.status(404).json({ errorMessage: err.message, body: req.body })
    if (err instanceof InternalServerError) {
      return res.status(500).json({ errorMessage: err.message, body: req.body })
    }
    if (err instanceof Conflict) return res.status(409).json({ errorMessage: err.message, body: req.body })
    if (err instanceof UnprocessableEntity) return res.status(422).json({ errorMessage: err.message, body: req.body })
    if (err instanceof PreconditionsRequired) return res.status(428).json({ errorMessage: err.message, body: req.body })
    if (err instanceof InvalidParamsError) return res.status(409).json({ errorMessage: err.message, body: req.body })

    return res.status(500).json({ errorMessage: err.message, body: req.body })
  }

  //* err.message 가 존재할 경우.

  if (err.message !== '') {
    if (err instanceof BadRequestError || err.name === 'ValidationError') {
      return res.status(400).json({ errorMessage: err.message })
    }
    if (err instanceof Unauthorized) return res.status(401).json({ errorMessage: err.message })
    if (err instanceof Forbidden) return res.status(403).json({ errorMessage: err.message })
    if (err instanceof PreconditionFailed) return res.status(412).json({ errorMessage: err.message })
    if (err instanceof NotFound) return res.status(404).json({ errorMessage: err.message })
    if (err instanceof InternalServerError) {
      return res.status(500).json({ errorMessage: err.message })
    }
    if (err instanceof Conflict) return res.status(409).json({ errorMessage: err.message })
    if (err instanceof UnprocessableEntity) return res.status(422).json({ errorMessage: err.message })
    if (err instanceof PreconditionsRequired) return res.status(428).json({ errorMessage: err.message })
    if (err instanceof InvalidParamsError) return res.status(409).json({ errorMessage: err.message })
  }
  //* err.message가 존재하지 않을경우.

  if (err instanceof BadRequestError) return res.sendStatus(400)
  if (err instanceof Unauthorized) return res.sendStatus(401)
  if (err instanceof Forbidden) return res.sendStatus(403)
  if (err instanceof PreconditionFailed) return res.sendStatus(412)
  if (err instanceof NotFound) return res.sendStatus(404)
  if (err instanceof InternalServerError) {
    return res.sendStatus(500)
  }
  if (err instanceof InvalidParamsError) return res.sendStatus(409)
  if (err instanceof Conflict) return res.sendStatus(409)
  if (err instanceof UnprocessableEntity) return res.sendStatus(422)
  if (err instanceof PreconditionsRequired) return res.sendStatus(428)

  return res.status(500).json({ errorMessage: err.message })
}
