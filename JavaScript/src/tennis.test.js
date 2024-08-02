const { score, Match, Player, Referee } = require('./tennis')

describe('Tennis functions', () => {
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
    it(`should score ${expected} when point ${p1}-${p2}`, () => {
      expect(score(p1, p2)).toBe(expected)
    })
  })
})

describe('class Match', () => {
  test('should score correctly', () => {
    const [player1, player2] = [new Player('A'), new Player('B')]
    const match = new Match(player1, player2, new Referee())
    match.server != player1 && match.switchServer()
    expect(match.player1WinPoint()).toBe('15-love')
    expect(match.player2WinPoint()).toBe('15-all')
    expect(match.player1WinPoint()).toBe('30-15')
    expect(match.player1WinPoint()).toBe('40-15')
    expect(match.player2WinPoint()).toBe('40-30')
    expect(match.player2WinPoint()).toBe('deuce')
    expect(match.player1WinPoint()).toBe('ad-in')
    expect(match.player2WinPoint()).toBe('deuce')
    expect(match.player2WinPoint()).toBe('ad-out')
  })

  test('should score correctly when server is player2', () => {
    const [player1, player2] = [new Player('A'), new Player('B')]
    const match = new Match(player1, player2, new Referee())
    match.server != player2 && match.switchServer()
    expect(match.player2WinPoint()).toBe('15-love')
  })
})
