let scoreMap = new Map([
  [0, 'love'],
  [1, '15'],
])

function score(p1, p2) {
  if (p1 == 0 && p2 == 0) {
    return 'love-all'
  }
  if (p1 == 1 && p2 == 1) {
    return '15-all'
  }
  return `${scoreMap.get(p1)}-${scoreMap.get(p2)}`
}

module.exports = score
