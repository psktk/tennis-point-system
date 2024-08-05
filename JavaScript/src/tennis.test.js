const { Point, Score, score } = require('./tennis')

describe('class Point', () => {
  it('should constructor set fields correctly', () => {
    const p = new Point(1)
    expect(p.getValue()).toBe(1)
  })
})

describe('class Score', () => {
  it('should constructor set fields correctly', () => {
    const p1 = new Point()
    const p2 = new Point()
    const s = new Score(p1, p2)
    expect(s.p1).toBe(p1)
    expect(s.p2).toBe(p2)
  })
})

describe('Tennis functions', () => {
  it(`should score correctly`, () => {
    expect(score(0, 0)).toBe('')
  })
})
