const scores = ['love', '15', '30', '40']

function score(p1, p2) {
  if (p1 >= 3 && p2 >= 3) {
    return scoreAfterDeuce(p1, p2)
  }

  const [s1, s2] = [scores[p1], scores[p2]]
  if (p1 == p2) {
    return `${s1}-all`
  }
  return `${s1}-${s2}`
}

function scoreAfterDeuce(p1, p2) {
  if (p1 == p2) {
    return 'deuce'
  }
  if (p1 > p2) {
    return 'ad-in'
  }
  return 'ad-out'
}

class Match {
  constructor(player1, player2, referee) {
    this.player1 = player1
    this.player2 = player2
    this.referee = referee
  }

  player1WinPoint() {
    this.player1.winPoint()
    return this.score()
  }

  player2WinPoint() {
    this.player2.winPoint()
    return this.score()
  }

  score() {
    return this.referee.score(this.player1.points, this.player2.points)
  }
}

class Player {
  constructor(name) {
    this.name = name
    this.points = 0
    this.games = 0
  }

  winPoint() {
    this.points++
  }
}

class Referee {
  score(p1, p2) {
    return score(p1, p2)
  }
}

module.exports = { score, Match, Player, Referee }
