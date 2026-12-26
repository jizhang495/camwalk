import type { StreetLife } from '../districtRoster'

// The paving between the station and the bus stops. Travellers wait by the shelters or cross to
// the trains. Numbers and pace are estimates.
export default {
  walks: [
    [25, 1.9, 1, 57.3, 0.69, 1.17, 2],
    [53, 0.8, 42.5, 1, 1.1, 1.33, 1],
    [35, 1.2, 5.4, 30.4, 1.46, 1.27, 1],
  ],
  stops: [
    [51, 0.6, 1, 'wait', -35],
    [49, 0.7, 1, 'wait', -56],
    [47, 0.6, 1, 'wait', -46],
  ],
} satisfies StreetLife
