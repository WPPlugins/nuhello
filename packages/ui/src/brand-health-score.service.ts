export const SCORE_GOOD_THRESHOLD = 80
export const SCORE_FAIR_THRESHOLD = 60

const SCORE_GREEN = '#4fb848'
const SCORE_AMBER = '#e08a1e'
const SCORE_RED = '#e04b4b'

export function scoreColor(score: number) {
  if (score >= SCORE_GOOD_THRESHOLD) {
    return SCORE_GREEN
  }
  return score >= SCORE_FAIR_THRESHOLD ? SCORE_AMBER : SCORE_RED
}
