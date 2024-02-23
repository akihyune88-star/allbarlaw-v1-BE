//* async 해당되는 에러 핸들링 function
const wrapAsync = fn => (req, res, next) => {
  fn(req, res, next).catch(next)
}

module.exports = wrapAsync
