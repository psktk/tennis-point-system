package tennis

import "fmt"

// map of tennis score system
var m = map[int]string{
	0: "love",
	1: "15",
	2: "30",
	3: "40",
}

func score(p1, p2 int) string {
	if p1 != p2 {
		return fmt.Sprintf("%s-%s", m[p1], m[p2])
	}
	if p1 == 3 && p2 == 3 {
		return "deuce"
	}

	return fmt.Sprintf("%s-all", m[p1])
}
