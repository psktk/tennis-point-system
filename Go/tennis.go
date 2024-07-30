package tennis

import "fmt"

// array of tennis scores
var scores = [4]string{"love", "15", "30", "40"}

// score returns a scoring referred to the tennis point system
// [https://www.usta.com/en/home/improve/tips-and-instruction/national/tennis-scoring-rules.html]
// where p1 is the server's points and p2 is the receiver's points.
func score(p1, p2 uint8) string {
	if p1 >= 3 && p2 >= 3 {
		return scoreAfterDeuce(p1, p2)
	}

	if p1 == p2 {
		return fmt.Sprintf("%s-all", scores[p1])
	}

	return fmt.Sprintf("%s-%s", scores[p1], scores[p2])
}

func scoreAfterDeuce(p1 uint8, p2 uint8) string {
	switch int8(p1 - p2) {
	case 1:
		return "Ad-In"
	case -1:
		return "Ad-Out"
	case 0:
		return "Deuce"
	default:
		return "wrong points"
	}
}
