import type { StreetStudy } from '../streetStudies'

// The road runs west. N Chadwick, 16 February 2019 (Geograph 6526407)
// shows the asphalt by Nos 2–4. Jo Edkins, 18 April 2019, and John Sutton,
// 14 March 2026 (Geograph 8270657) show it continuing along the cottages.
// Place the lamps just behind the kerb. The middle post has a 20 sign.
export default {
  walks: [
    [0, 1, 'asphalt:#a69d93'],
    [1, 1, 'asphalt:#a9a29a'],
    [2, 1, 'asphalt:#aaa298'],
  ],
  posts: [
    [1, 1, 6.54, 'lamp', 0.243, 5.398],
    // Stand beyond the dropped kerb and ramp at w4079966.
    [2, 1, 6.64, 'limit', 0.264, 5.62],
    [3, 1, 6.69, 'lamp', 0.274, 4.922],
  ],
} satisfies StreetStudy
