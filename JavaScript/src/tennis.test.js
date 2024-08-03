const { Referee } = require('./tennis')

describe('class Referee', () => {
  it(`should score correctly`, () => {
    const referee = new Referee()
    expect(referee.score(0, 0)).toBe('')
  })
})
