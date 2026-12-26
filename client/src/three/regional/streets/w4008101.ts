import type { StreetStudy } from '../streetStudies'

// Maltsters Way, the small mirrored pair inside the bend. Single storey
// mapped on the eastern half. No EA reading here. Roof profile, covered
// entrances and garden treatment estimated from the two matching plans.
export default {
  homes: [
    {
      type: 'lowBungalow',
      edge: 2,
      eaves: 2.83,
      ridge: 4.49,
      depth: 6.11,
      roof: 'hip',
      wall: 'gault:#c2a77f',
      cover: 'concrete:#674f41',
      gutter: '#51483e',
      glazing: 'top',
      frame: '#ece9e0',
      porch: 'hood',
      lower: [
        [0.39, 0.86, 1],
        [0.71, 2.21, 3],
      ],
      garden: 'beds',
      divider: 'hedge',
      drive: 'none',
      paving: 'flags',
      bins: false,
      homes: [
        ['w135695834', 'R', { paint: '#3a5953' }],
        ['w135695826', 'L', { paint: '#5a4540', frame: '#f2efe9' }],
      ],
    },
  ],
} satisfies StreetStudy
