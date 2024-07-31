const scores = ['love', '15', '30', '40']

const score = (p1, p2) => {
  if (p1 >= 3 && p2 >= 3) {
    return scoreAfterDeuce(p1, p2)
  }

  const [s1, s2] = [scores[p1], scores[p2]]
  if (p1 == p2) {
    return `${s1}-all`
  }
  return `${s1}-${s2}`
}

const scoreAfterDeuce = (p1, p2) => {
  if (p1 == p2) {
    return 'deuce'
  }
  if (p1 > p2) {
    return 'ad-in'
  }
  return 'ad-out'
}

module.exports = score
