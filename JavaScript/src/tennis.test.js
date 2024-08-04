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
    { p1: 4, p2: 4, expected: 'deuce' },
    { p1: 5, p2: 4, expected: 'ad-in' },
    { p1: 4, p2: 5, expected: 'ad-out' },
  ].forEach(({ p1, p2, expected }) => {
    it(`should score ${expected} when points ${p1}-${p2}`, () => {
      const referee = new Referee()
      expect(referee.score(p1, p2)).toBe(expected)
    })
  })

  test('there should not be winner when both points < 4', () => {
    const referee = new Referee()
    expect(referee.isThereGameWinner(2, 3)).toBeFalsy()
  })

  test('there should not be winner when one points = 4', () => {
    const referee = new Referee()
    expect(referee.isThereGameWinner(2, 4)).toBeTruthy()
  })
})

describe('class Player', () => {
  test('constructor', () => {
    const player = new Player()
    expect(player.getPoints()).toBe(0)
  })

  test('method winPoint should add 1 point', () => {
    const player = new Player()
    player.winPoint()
    expect(player.getPoints()).toBe(1)
  })
})

describe('class Match', () => {
  let ref, player1, player2, match

  beforeEach(() => {
    ref = new Referee()
    player1 = new Player()
    player2 = new Player()
    match = new Match(ref, player1, player2)
  })

  test('constructor', () => {
    expect(match.referee).toBe(ref)
    expect(match.player1).toBe(player1)
    expect(match.player2).toBe(player2)
  })

  test('method startGame: referee should declare love-all', () => {
    expect(match.startGame()).toBe('love-all')
  })

  test('method player1WinPoint should add point to player1 and referee score 15-love', () => {
    match.player1WinPoint()
    expect(player1.getPoints()).toBe(1)
    expect(match.getScore()).toBe('15-love')
  })

  test('method player2WinPoint should add point to player2 and referee score love-15', () => {
    match.player2WinPoint()
    expect(player2.getPoints()).toBe(1)
    expect(match.getScore()).toBe('love-15')
  })

  test('should be no winner when point 0-0', () => {
    expect(match.gameWinner()).toBe(null)
  })

  test('should player1 win a game when point 4-2', () => {
    match.player1WinPoint()
    match.player1WinPoint()
    match.player1WinPoint()
    match.player2WinPoint()
    match.player2WinPoint()
    match.player1WinPoint()
    expect(match.gameWinner()).toBe(player1)
  })
})
