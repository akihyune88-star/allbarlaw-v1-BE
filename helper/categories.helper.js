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

function getWhereClause(sort, cursor, cursorId, subcategoryId) {
  if (sort === 'orderIndex' && cursor && cursorId) {
    return or(
      { [sort]: { [Op.gt]: cursor }, subcategoryId },
      { [sort]: cursor, id: { [Op.gt]: cursorId }, subcategoryId },
    )
  }
  if (sort && cursor && cursorId) {
    return or(
      { [sort]: { [Op.lt]: cursor }, subcategoryId },
      { [sort]: cursor, id: { [Op.lt]: cursorId }, subcategoryId },
    )
  }

  if (sort && cursor) {
    return { [sort]: { [Op.lt]: cursor }, subcategoryId }
  }

  return { subcategoryId }
}

module.exports = { getSortBy, getWhereClause }
