const scores = ['love', '15', '30', '40']

function score(p1, p2) {
  if (p1 >= 3 && p2 >= 3) {
    return scoreAfterDeuce(p1, p2)
  }

  return scoreBeforeDeuce(p1, p2)
}

function scoreBeforeDeuce(p1, p2) {
  s1 = scores[p1]
  s2 = scores[p2]

  if (p1 == p2) {
    return `${s1}-all`
  }
  return `${s1}-${s2}`
}

function scoreAfterDeuce(p1, p2) {
  return ['ad-out', 'deuce', 'ad-in'][p1 - p2 + 1]
}

module.exports = score
