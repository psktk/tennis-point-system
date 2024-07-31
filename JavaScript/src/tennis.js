const scores = ['love', '15', '30', '40']

const score = (p1, p2) => {
  const [s1, s2] = [scores[p1], scores[p2]]

  return p1 >= 3 && p2 >= 3
    ? scoreAfterDeuce(p1, p2)
    : p1 === p2
    ? `${s1}-all`
    : `${s1}-${s2}`
}

const scoreAfterDeuce = (p1, p2) => {
  return p1 === p2 ? 'deuce' : p1 > p2 ? 'ad-in' : 'ad-out'
}

module.exports = score
