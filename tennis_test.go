package tennis

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestScore(t *testing.T) {
	t.Run("when score is 0-0 should return love-all", func(t *testing.T) {
		assert.Equal(t, "love-all", score(0, 0))
	})

	t.Run("when score is 1-0 should return 15-love", func(t *testing.T) {
		assert.Equal(t, "15-love", score(1, 0))
	})

	t.Run("when score is 0-1 should return love-15", func(t *testing.T) {
		assert.Equal(t, "love-15", score(0, 1))
	})
}
