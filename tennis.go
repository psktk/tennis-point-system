package tennis

import "fmt"

// map of tennis score system
var m = map[int]string{
	0: "love",
	1: "15",
	2: "30",
	3: "40",
}

// score returns a scoring referred to the tennis point system
// [https://www.usta.com/en/home/improve/tips-and-instruction/national/tennis-scoring-rules.html]
// where p1 is the server's points and p2 is the receiver's points.
func score(p1, p2 int) string {
	if p1 >= 3 && p2 >= 3 {
		switch p1 - p2 {
		case 1:
			return "Ad-In"
		case -1:
			return "Ad-Out"
		default:
			return "deuce"
		}
	}

	if p1 == p2 {
		return fmt.Sprintf("%s-all", m[p1])
	}

	return fmt.Sprintf("%s-%s", m[p1], m[p2])
}
