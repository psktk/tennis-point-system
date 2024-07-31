let scoreMap = new Map([
  [0, 'love'],
  [1, '15'],
  [2, '30'],
  [3, '40'],
])

function score(p1, p2) {
  if (p1 >= 3 && p2 >= 3) {
    if (p1 == p2) {
      return 'deuce'
    }
    if (p1 == 4 && p2 == 3) {
      return 'ad-in'
    }
    if (p1 == 3 && p2 == 4) {
      return 'ad-out'
    }
  }

  if (p1 == p2) {
    return `${scoreMap.get(p1)}-all`
  }

  return `${scoreMap.get(p1)}-${scoreMap.get(p2)}`
}

module.exports = score
