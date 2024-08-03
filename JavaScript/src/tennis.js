class Referee {
  score(p1, p2) {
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

module.exports = { Referee }
