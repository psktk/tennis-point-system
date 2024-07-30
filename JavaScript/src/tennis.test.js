const score = require('./tennis')

describe('Tennis functions', () => {
  ;[
    { p1: 0, p2: 0, score: 'love-all' },
    { p1: 1, p2: 0, score: '15-love' },
    { p1: 0, p2: 1, score: 'love-15' },
    { p1: 1, p2: 1, score: '15-all' },
    { p1: 2, p2: 0, score: '30-love' },
  ].forEach((tc) => {
    it(`should return ${tc.score} when point ${tc.p1}-${tc.p2}`, () => {
      expect(score(tc.p1, tc.p2)).toBe(tc.score)
    })
  })
})
