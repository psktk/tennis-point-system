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

  const testCases = [
    { p1: 0, p2: 0, expected: 'love-all' },
    { p1: 1, p2: 0, expected: '15-love' },
    { p1: 0, p2: 1, expected: 'love-15' },
    { p1: 1, p2: 1, expected: '15-all' },
    { p1: 2, p2: 0, expected: '30-love' },
  ]

  testCases.forEach(({ p1, p2, expected }) => {
    it(`method toString should return ${expected} when points ${p1}-${p2}`, () => {
      const s = new Score(new Point(p1), new Point(p2))
      expect(s.toString()).toBe(expected)
    })
  })
})

describe('Tennis functions', () => {
  it(`should score correctly`, () => {
    expect(score(0, 0)).toBe('')
  })
})
