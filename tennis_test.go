package tennis

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestScore(t *testing.T) {
	t.Run("when score is 0-0 should return love-all", func(t *testing.T) {
		assert.Equal(t, "love-all", score(0, 0))
	})
}
