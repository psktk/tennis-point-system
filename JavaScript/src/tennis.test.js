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
    expect(s.getPoints()).toStrictEqual([p1, p2])
  })

  it('should score love-all when points 0-0', () => {
    const s = new Score(new Point(0), new Point(0))
    expect(s.toString()).toBe('love-all')
  })

  it('should score 15-love when points 1-0', () => {
    const s = new Score(new Point(1), new Point(0))
    expect(s.toString()).toBe('15-love')
  })
})

describe('Tennis functions', () => {
  it(`should score correctly`, () => {
    expect(score(0, 0)).toBe('')
  })
})
