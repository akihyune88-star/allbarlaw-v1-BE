require('dotenv').config()
const bcrypt = require('bcrypt')

//* variable
const saltRounds = Number(process.env.SALT) || 5

//* 단방향 bcrypt 암호화 함수 : 인증번호 암호화
const generateHash = async password => {
  // rounds=8 : ~40 hashes/sec
  // rounds=9 : ~20 hashes/sec
  // rounds=10: ~10 hashes/sec
  // rounds=11: ~5  hashes/sec
  // rounds=12: 2-3 hashes/sec
  // rounds=13: ~1 sec/hash
  // rounds=14: ~1.5 sec/hash
  // rounds=15: ~3 sec/hash
  // rounds=25: ~1 hour/hash
  // rounds=31: 2-3 days/hash

  const hash = await bcrypt.hash(password, saltRounds)

  return hash
}

//* 단방향 bcrypt 검증 비교 : 인증번호 일치 여부
const compareHash = async (password, hash) => {
  const match = await bcrypt.compare(password, hash)

  return match
}

module.exports = { generateHash, compareHash }
