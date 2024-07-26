package tennis

func score(p1, p2 int) string {
	if p1 == 1 && p2 == 0 {
		return "15-love"
	}
	if p1 == 0 && p2 == 1 {
		return "love-15"
	}
	return "love-all"
}
