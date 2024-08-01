class Player {
  constructor(points) {
    this.points = points
  }

  getPoints() {
    return this.points
  }

  setPoints(points) {
    this.points = points
  }
}

class Game {
  #scores
  #player1
  #player2

  constructor(p1, p2) {
    this.#scores = ['love', '15', '30', '40']
    this.#player1 = new Player(p1)
    this.#player2 = new Player(p2)
  }

  getScore() {
    const [p1, p2] = [this.#player1.getPoints(), this.#player2.getPoints()]
    if (p1 >= 3 && p2 >= 3) {
      return this.#scoreAfterDeuce(p1, p2)
    }

    const [s1, s2] = [this.#scores[p1], this.#scores[p2]]
    if (p1 == p2) {
      return `${s1}-all`
    }
    return `${s1}-${s2}`
  }

  #scoreAfterDeuce(p1, p2) {
    if (p1 == p2) {
      return 'deuce'
    }
    return p1 > p2 ? 'ad-in' : 'ad-out'
  }
}

module.exports = Game
