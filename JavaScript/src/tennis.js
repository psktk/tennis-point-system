let scoreMap = new Map([
  [0, 'love'],
  [1, '15'],
  [2, '30'],
  [3, '40'],
])

function score(p1, p2) {
  if (p1 >= 3 && p2 >= 3) {
    return scoreAfterDeuce(p1, p2)
  }

  if (p1 == p2) {
    return `${scoreMap.get(p1)}-all`
  }

  return `${scoreMap.get(p1)}-${scoreMap.get(p2)}`
}

function scoreAfterDeuce(p1, p2) {
  if (p1 == p2) {
    return 'deuce'
  }
  if (p1 > p2) {
    return 'ad-in'
  }
  return 'ad-out'
}

module.exports = score
