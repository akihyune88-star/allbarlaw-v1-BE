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
  const direction = isASC ? Op.gt : Op.lt

  if (sort === 'isCertified' && cursor && cursorId) {
    //* isCertified는 true, false 만을 가짐
    const numberToCursor = cursor === 'true' ? 1 : 0

    return or(
      { [sort]: { [direction]: numberToCursor }, subcategoryId },
      { [sort]: numberToCursor, id: { [direction]: cursorId }, subcategoryId },
    )
  }

  if (sort && cursor && cursorId) {
    return or(
      { [sort]: { [direction]: cursor }, subcategoryId },
      { [sort]: cursor, id: { [direction]: cursorId }, subcategoryId },
    )
  }

  if (sort && cursor) {
    return { [sort]: { [direction]: cursor }, subcategoryId }
  }

  return { subcategoryId }
}

module.exports = { getSortBy, getWhereClause }
