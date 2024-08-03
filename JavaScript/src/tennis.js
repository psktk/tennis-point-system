class Referee {
  constructor() {
    this.scores = ['love', '15']
  }

  score(p1, p2) {
    const [s1, s2] = [this.scores[p1], this.scores[p2]]
    if (p1 === 0 && p2 === 0) {
      return `${s1}-all`
    }
    if (p1 === 1 && p2 === 0) {
      return `${s1}-${s2}`
    }
    if (p1 === 0 && p2 === 1) {
      return `${s1}-${s2}`
    }
    if (p1 === 1 && p2 === 1) {
      return `${s1}-all`
    }
    return ''
  }
}

module.exports = { Referee }
