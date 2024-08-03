class Referee {
  constructor() {
    this.scores = ['love', '15', '30', '40']
  }

  score(p1, p2) {
    if (p1 >= 3 && p2 >= 3) {
      if (p1 === 3 && p2 === 3) {
        return 'deuce'
      }
      if (p1 === 4 && p2 === 3) {
        return 'ad-in'
      }
      if (p1 === 3 && p2 === 4) {
        return 'ad-out'
      }
    }

    const [s1, s2] = [this.scores[p1], this.scores[p2]]
    if (p1 === p2) {
      return `${s1}-all`
    }
    return `${s1}-${s2}`
  }
}

module.exports = { Referee }
