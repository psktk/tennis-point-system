const score = require('./tennis')

describe('Tennis functions', () => {
  it(`should score love-all when point 0-0`, () => {
    expect(score(0, 0)).toBe('love-all')
  })
})
