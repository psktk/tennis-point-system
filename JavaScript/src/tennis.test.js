const score = require('./tennis')

describe('Tennis functions', () => {
  ;[
    { p1: 0, p2: 0, score: 'love-all' },
    { p1: 1, p2: 0, score: '15-love' },
    { p1: 0, p2: 1, score: 'love-15' },
    { p1: 1, p2: 1, score: '15-all' },
    { p1: 2, p2: 0, score: '30-love' },
    { p1: 2, p2: 1, score: '30-15' },
    { p1: 0, p2: 2, score: 'love-30' },
    { p1: 1, p2: 2, score: '15-30' },
    { p1: 2, p2: 2, score: '30-all' },
    { p1: 3, p2: 0, score: '40-love' },
    { p1: 3, p2: 1, score: '40-15' },
    { p1: 3, p2: 2, score: '40-30' },
    { p1: 0, p2: 3, score: 'love-40' },
    { p1: 1, p2: 3, score: '15-40' },
    { p1: 2, p2: 3, score: '30-40' },
    { p1: 3, p2: 3, score: 'deuce' },
    { p1: 4, p2: 3, score: 'ad-in' },
    { p1: 3, p2: 4, score: 'ad-out' },
  ].forEach((tc) => {
    it(`should return ${tc.score} when point ${tc.p1}-${tc.p2}`, () => {
      expect(score(tc.p1, tc.p2)).toBe(tc.score)
    })
  })
})
