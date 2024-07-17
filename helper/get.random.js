function getRandmonSeed() {
  return Math.floor(Math.random() * 9000000) + 1000000
}

module.exports = { getRandmonSeed }
