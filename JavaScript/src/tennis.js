let scoreMap = new Map([
  [0, 'love'],
  [1, '15'],
  [2, '30'],
  [3, '40'],
])

function score(p1, p2) {
  if (p1 == p2) {
    if (p1 == 3) {
      return 'deuce'
    }
    return `${scoreMap.get(p1)}-all`
  }
  if (p1 == 4 && p2 == 3) {
    return 'ad-in'
  }
  if (p1 == 3 && p2 == 4) {
    return 'ad-out'
  }
  return `${scoreMap.get(p1)}-${scoreMap.get(p2)}`
}

module.exports = score
