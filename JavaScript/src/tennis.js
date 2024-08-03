class Referee {
  #scores

  constructor() {
    this.#scores = ['love', '15', '30', '40']
  }

  #scoreAfterDeuce(p1, p2) {
    if (p1 === p2) {
      return 'deuce'
    }
    if (p1 === 4) {
      return 'ad-in'
    }
    if (p2 === 4) {
      return 'ad-out'
    }
  }

  score(p1, p2) {
    if (p1 >= 3 && p2 >= 3) {
      return this.#scoreAfterDeuce(p1, p2)
    }

    const [s1, s2] = [this.#scores[p1], this.#scores[p2]]
    if (p1 === p2) {
      return `${s1}-all`
    }
    return `${s1}-${s2}`
  }
}

class Player {
  constructor() {
    this.points = 0
  }

  winPoint() {
    this.points++
  }
}

class Match {
  constructor(ref) {
    this.referee = ref
  }

  startGame() {
    return this.referee.score(0, 0)
  }
}

module.exports = { Referee, Player, Match }
