import type { StreetLife } from '../districtRoster'

// The walkway between the University Library and its drive. Everybody keeps to
// the library side of the white line.
export default {
  walks: [
    [1, -2.88, 32, 98, 0.42, 1.24, 1],
    [1, -2.25, 97, 40, 1.28, 1.16, 1],
  ],
  stops: [
    // In front of the bronze books.
    [1, -2.6, 99.4, 'photo', -64],
  ],
} satisfies StreetLife
