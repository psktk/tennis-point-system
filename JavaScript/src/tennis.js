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
    this.#p1 = p1
    this.#p2 = p2
  }

  getPoints() {
    return [this.#p1, this.#p2]
  }

  toString() {
    const [p1, p2] = [this.#p1.getValue(), this.#p2.getValue()]
    if (p1 === 0 && p2 === 0) {
      return 'love-all'
    }
    if (p1 === 1 && p2 === 0) {
      return '15-love'
    }
    if (p1 === 0 && p2 === 1) {
      return 'love-15'
    }
    if (p1 === 1 && p2 === 1) {
      return '15-all'
    }
    return ''
  }
}

function score(p1, p2) {
  return ''
}

module.exports = { Point, Score, score }
