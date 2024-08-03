class Referee {
  constructor() {
    this.scores = ['love', '15', '30', '40']
  }

  score(p1, p2) {
    const [s1, s2] = [this.scores[p1], this.scores[p2]]
    if (p1 === p2) {
      return `${s1}-all`
    }
    return `${s1}-${s2}`
  }
}

module.exports = { Referee }
