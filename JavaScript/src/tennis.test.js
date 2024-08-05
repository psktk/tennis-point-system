const { Point, score } = require('./tennis')

describe('class Point', () => {
  it('should constructor set fields correctly', () => {
    const p = new Point(1)
    expect(p.getValue()).toBe(1)
  })
})

describe('Tennis functions', () => {
  it(`should score correctly`, () => {
    expect(score(0, 0)).toBe('')
  })
})
