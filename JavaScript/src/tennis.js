class Referee {
  score(p1, p2) {
    if (p1 === 0 && p2 === 0) {
      return 'love-all'
    }
    return ''
  }
}

module.exports = { Referee }
