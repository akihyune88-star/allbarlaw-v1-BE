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
      { [sort]: numberToCursor, id: { [Op.lt]: cursorId }, subcategoryId },
    )
  }

  if (sort && cursor && cursorId) {
    return or(
      { [sort]: { [direction]: cursor }, subcategoryId },
      { [sort]: cursor, id: { [Op.lt]: cursorId }, subcategoryId },
    )
  }

  if (sort && cursor) {
    return { [sort]: { [direction]: cursor }, subcategoryId }
  }

  return { subcategoryId }
}

function getTotalWhereClause(sort, isASC, cursor, cursorId) {
  const direction = isASC ? Op.gt : Op.lt

  if (sort === 'isCertified' && cursor && cursorId) {
    //* isCertified는 true, false 만을 가짐
    const numberToCursor = cursor === 'true' ? 1 : 0

    return or({ [sort]: { [direction]: numberToCursor } }, { [sort]: numberToCursor, id: { [Op.lt]: cursorId } })
  }

  if (sort && cursor && cursorId) {
    return or({ [sort]: { [direction]: cursor } }, { [sort]: cursor, id: { [Op.lt]: cursorId } })
  }

  if (sort && cursor) {
    return { [sort]: { [direction]: cursor } }
  }

  return {}
}

module.exports = { getSortBy, getWhereClause, getTotalWhereClause }
