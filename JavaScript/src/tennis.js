const scores = ['love', '15']

function score(p1, p2) {
  s1 = scores[p1]
  s2 = scores[p2]

  if (p1 == 0 && p2 == 0) {
    return `${s1}-all`
  }
  if (p1 == 1 && p2 == 0) {
    return `${s1}-${s2}`
  }
  if (p1 == 0 && p2 == 1) {
    return `${s1}-${s2}`
  }
  if (p1 == 1 && p2 == 1) {
    return `${s1}-all`
  }
  return ''
}

module.exports = score
