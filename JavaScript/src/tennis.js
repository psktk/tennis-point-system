class Point {
  #value

  constructor(value) {
    this.#value = value
  }

  getValue() {
    return this.#value
  }
}

function score(p1, p2) {
  return ''
}

module.exports = { Point, score }
