const { or, Op } = require('sequelize')

function getSortBy(sort) {
  switch (sort) {
    case 'latest':
      return 'publishedAt'
    case 'recommended':
      return 'orderIndex'
    case 'newest':
      return 'createdAt'
    default:
      return sort
  }
}

function getWhereClause(sort, isASC, cursor, cursorId, subcategoryId) {
  // if (sort === 'orderIndex' && cursor && cursorId) {
  //   return or(
  //     { [sort]: { [Op.gt]: cursor }, subcategoryId },
  //     { [sort]: cursor, id: { [Op.gt]: cursorId }, subcategoryId },
  //   )
  // }
  // if (sort && cursor && cursorId) {
  //   return or(
  //     { [sort]: { [Op.lt]: cursor }, subcategoryId },
  //     { [sort]: cursor, id: { [Op.lt]: cursorId }, subcategoryId },
  //   )
  // }
  if (sort === 'isCertified' && cursor && cursorId) {
    //* isCertified는 true, false 만을 가짐
    return or(
      { [sort]: { [isASC ? Op.gte : Op.lte]: cursor }, subcategoryId },
      { [sort]: cursor, id: { [isASC ? Op.gt : Op.lt]: cursorId }, subcategoryId },
    )
  }

  if (sort && cursor && cursorId) {
    return or(
      { [sort]: { [isASC ? Op.gt : Op.lt]: cursor }, subcategoryId },
      { [sort]: cursor, id: { [isASC ? Op.gt : Op.lt]: cursorId }, subcategoryId },
    )
  }

  if (sort && cursor) {
    return { [sort]: { [isASC ? Op.gt : Op.lt]: cursor }, subcategoryId }
  }

  return { subcategoryId }
}

module.exports = { getSortBy, getWhereClause }
