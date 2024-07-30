const score = require('./tennis')

describe('Tennis functions', () => {
  it(`should return love-all when point 0-0`, () => {
    expect(score(0, 0)).toBe('love-all')
  })

  it(`should return 15-love when point 1-0`, () => {
    expect(score(1, 0)).toBe('15-love')
  })

  it(`should return love-15 when point 0-1`, () => {
    expect(score(0, 1)).toBe('love-15')
  })

  it(`should return 15-all when point 1-1`, () => {
    expect(score(1, 1)).toBe('15-all')
  })
})
