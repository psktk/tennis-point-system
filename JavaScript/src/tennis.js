class Referee {
  #scores

  constructor() {
    this.#scores = ['love', '15', '30', '40']
  }

  #scoreAfterDeuce(p1, p2) {
    if (p1 === p2) {
      return 'deuce'
    }
    if (p1 > p2) {
      return 'ad-in'
    }
    return 'ad-out'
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

  isThereGameWinner(p1, p2) {
    if (p1 === 4 || p2 === 4) {
      return true
    }
    return false
  }
}

class Player {
  #points

  constructor() {
    this.#points = 0
  }

  getPoints() {
    return this.#points
  }

  winPoint() {
    this.#points++
  }
}

class Match {
  constructor(ref, player1, player2) {
    this.referee = ref
    this.player1 = player1
    this.player2 = player2
  }

  getScore() {
    return this.referee.score(
      this.player1.getPoints(),
      this.player2.getPoints()
    )
  }

  startGame() {
    return this.referee.score(0, 0)
  }

  player1WinPoint() {
    this.player1.winPoint()
  }

  player2WinPoint() {
    this.player2.winPoint()
  }

  gameWinner() {
    if (this.player1.getPoints() === 4) {
      return this.player1
    }
    return null
  }
}

module.exports = { Referee, Player, Match }
