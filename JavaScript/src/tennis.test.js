const { Referee, Player, Match } = require('./tennis')

describe('class Referee', () => {
  ;[
    { p1: 0, p2: 0, expected: 'love-all' },
    { p1: 1, p2: 0, expected: '15-love' },
    { p1: 0, p2: 1, expected: 'love-15' },
    { p1: 1, p2: 1, expected: '15-all' },
    { p1: 2, p2: 0, expected: '30-love' },
    { p1: 2, p2: 1, expected: '30-15' },
    { p1: 0, p2: 2, expected: 'love-30' },
    { p1: 1, p2: 2, expected: '15-30' },
    { p1: 2, p2: 2, expected: '30-all' },
    { p1: 3, p2: 0, expected: '40-love' },
    { p1: 3, p2: 1, expected: '40-15' },
    { p1: 3, p2: 2, expected: '40-30' },
    { p1: 0, p2: 3, expected: 'love-40' },
    { p1: 1, p2: 3, expected: '15-40' },
    { p1: 2, p2: 3, expected: '30-40' },
    { p1: 3, p2: 3, expected: 'deuce' },
    { p1: 4, p2: 3, expected: 'ad-in' },
    { p1: 3, p2: 4, expected: 'ad-out' },
  ].forEach(({ p1, p2, expected }) => {
    it(`should score ${expected} when points ${p1}-${p2}`, () => {
      const referee = new Referee()
      expect(referee.score(p1, p2)).toBe(expected)
    })
  })
})

describe('class Player', () => {
  test('constructor', () => {
    const player = new Player()
    expect(player.points).toBe(0)
  })

  test('method winPoint should add 1 point', () => {
    const player = new Player()
    player.winPoint()
    expect(player.points).toBe(1)
  })
})

describe('class Match', () => {
  test('constructor', () => {
    const ref = new Referee()
    const player1 = new Player()
    const player2 = new Player()
    const match = new Match(ref, player1, player2)
    expect(match.referee).toBe(ref)
    expect(match.player1).toBe(player1)
    expect(match.player2).toBe(player2)
  })

  test('method startGame: referee should declare love-all', () => {
    const ref = new Referee()
    const match = new Match(ref)
    expect(match.startGame()).toBe('love-all')
  })

  test('method player1WinPoint should add point to player1 and referee score 15-love', () => {
    const ref = new Referee()
    const player1 = new Player()
    const player2 = new Player()
    const match = new Match(ref, player1, player2)
    const score = match.player1WinPoint()
    expect(player1.points).toBe(1)
    expect(score).toBe('15-love')
  })
})
