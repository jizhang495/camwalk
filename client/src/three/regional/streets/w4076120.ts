import { badminton } from '../badmintonClose'
import type { StreetStudy } from '../streetStudies'

// The paths on either side of the close are mapped independently.
// Leave the diagonal crossing to the hazels clear.
export default {
  tarmac: true,
  homes: badminton,
} satisfies StreetStudy
