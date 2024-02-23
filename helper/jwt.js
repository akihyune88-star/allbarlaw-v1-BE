//* external
const jwt = require('jsonwebtoken')

//* variable
const jwtSecret = process.env.ACCESS_SECRET

const generateAccessToken = userData => {
  //* jwt 토큰에 담을 페이로드
  const payload = {
    id: userData.id,
  }

  //* jwt 토큰 sign
  const token = jwt.sign(payload, jwtSecret, {
    algorithm: 'HS512', //* 해싱 알고리즘
    expiresIn: '365d', //* 토큰 유효 기간
    issuer: 'maze_SERVER', //* 발행자
  })

  return token
}

const verifyToken = token => {
  try {
    return jwt.verify(token, jwtSecret)
  } catch {
    return false
  }
}

module.exports = { verifyToken, generateAccessToken }
