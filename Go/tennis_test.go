package tennis

import (
	"fmt"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestScore(t *testing.T) {
	for _, tc := range []struct {
		p1, p2 uint8
		score  string
	}{
		{p1: 0, p2: 0, score: "love-all"},
		{p1: 1, p2: 0, score: "15-love"},
		{p1: 0, p2: 1, score: "love-15"},
		{p1: 1, p2: 1, score: "15-all"},
		{p1: 2, p2: 0, score: "30-love"},
		{p1: 2, p2: 1, score: "30-15"},
		{p1: 0, p2: 2, score: "love-30"},
		{p1: 1, p2: 2, score: "15-30"},
		{p1: 2, p2: 2, score: "30-all"},
		{p1: 3, p2: 0, score: "40-love"},
		{p1: 3, p2: 1, score: "40-15"},
		{p1: 3, p2: 2, score: "40-30"},
		{p1: 0, p2: 3, score: "love-40"},
		{p1: 1, p2: 3, score: "15-40"},
		{p1: 2, p2: 3, score: "30-40"},
		{p1: 3, p2: 3, score: "Deuce"},
		{p1: 4, p2: 3, score: "Ad-In"},
		{p1: 3, p2: 4, score: "Ad-Out"},
	} {
		t.Run(fmt.Sprintf("when score is %d-%d should return %s", tc.p1, tc.p2, tc.score), func(t *testing.T) {
			assert.Equal(t, tc.score, score(tc.p1, tc.p2))
		})
	}
}
