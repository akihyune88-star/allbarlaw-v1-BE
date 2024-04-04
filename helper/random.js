const _ = require('lodash')

const randomChar = num => {
  return _.sampleSize(_.range(33, 126), num)
    .map(v => String.fromCharCode(v))
    .join('')
}

const randomNum = (min, max) => _.random(min, max)

module.exports = { randomChar, randomNum }
