const { Referee } = require('./tennis')

describe('class Referee', () => {
  it(`should score love-all when points 0-0`, () => {
    const referee = new Referee()
    expect(referee.score(0, 0)).toBe('love-all')
  })

  it(`should score 15-love when points 1-0`, () => {
    const referee = new Referee()
    expect(referee.score(1, 0)).toBe('15-love')
  })

  it(`should score love-15 when points 0-1`, () => {
    const referee = new Referee()
    expect(referee.score(0, 1)).toBe('love-15')
  })

  it(`should score 15-all when points 1-1`, () => {
    const referee = new Referee()
    expect(referee.score(1, 1)).toBe('15-all')
  })
})
