class Point {
  #value

  constructor(value) {
    this.#value = value
  }

  getValue() {
    return this.#value
  }
}

class Score {
  #p1
  #p2

  constructor(p1, p2) {
    this.scores = ['love', '15', '30']
    this.#p1 = p1
    this.#p2 = p2
  }

  getPoints() {
    return [this.#p1, this.#p2]
  }

  toString() {
    const [p1, p2] = [this.#p1.getValue(), this.#p2.getValue()]
    const [s1, s2] = [this.scores[p1], this.scores[p2]]
    if (p1 === p2) {
      return `${s1}-all`
    }
    return `${s1}-${s2}`
  }
}

function score(p1, p2) {
  return ''
}

module.exports = { Point, Score, score }
