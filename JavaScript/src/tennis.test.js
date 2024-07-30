const score = require('./tennis')

describe('Tennis functions', () => {
  it(`should score correctly`, () => {
    expect(score(0, 0)).toBe('')
  })
})
