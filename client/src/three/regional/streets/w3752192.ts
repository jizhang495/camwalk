import type { StreetStudy } from '../streetStudies'
import { endRooms, maisonette, sheds } from '../thorleyeEstate'
import { chalk } from '../whitehillRoad'

// Whitehill Close. The photographs show one principal door to each
// mapped frontage and separate side entrances. The number plates do
// not establish the internal division of the maisonettes. Keep the
// utility gaps behind gates. Use 3 and 4 to estimate the western pair.
// https://www.rightmove.co.uk/house-prices/details/f1f5c0e9-bc63-4520-827b-c1378f005bd3
// https://www.rightmove.co.uk/house-prices/details/57cae1cb-1fad-4d09-b6ff-77b2caf1cf9f
// https://www.rightmove.co.uk/house-prices/details/77f86121-2026-46c1-9f6b-9813d28e1e3e
// https://www.rightmove.co.uk/house-prices/details/28aca4a3-c7e3-41cd-b340-d10b2a5f7042
// https://www.rightmove.co.uk/house-prices/details/2ff73637-ce4d-44f5-800a-f82518f9ac45
export default {
  surface: 'asphalt:#938c86',
  tarmac: true,
  // The lamp at the corner of 9 is visible beyond the car in the view from 8a.
  posts: [[13, -1, 1.24, 'limit', 0.34]],
  homes: [
    {
      ...maisonette,
      edge: 0,
      depth: 8.16,
      homes: [
        ['w168714079', 'L', { garden: 'picket', add: endRooms(0, 8.16) }],
        [
          'w430080178',
          'R',
          { garden: 'open', add: [...endRooms(6.69, 8.16), ...sheds(10.05, 12.25, 3.01, 8.16)] },
        ],
      ],
    },
    {
      ...maisonette,
      edge: 0,
      depth: 8.03,
      homes: [
        ['w168714066', 'L', { porchFoot: 'near', add: endRooms(0, 8.03) }],
        [
          'w430080379',
          'R',
          {
            glazing: 'top',
            doorStyle: 'half',
            porchSize: [2.12, 0.76],
            drive: 'full',
            paving: 'gravel',
            add: [...endRooms(6.83, 8.03), ...sheds(10.02, 13.95, 2.82, 5.99)],
          },
        ],
      ],
    },
    // Four low hoods, two separate stacks and a covered passage below
    // the narrow stair windows. The car hides the door to 7 in the
    // June 2020 exposure advertised in October 2026. The other view
    // from the east shows a green door. Keep the shared entry closed.
    // https://www.rightmove.co.uk/house-prices/details/43c0fce8-eca6-4b00-9354-a2b593c042e4
    // https://www.rightmove.co.uk/house-prices/details/9852b16d-0806-4708-abd5-6b55cf4a8f3f
    {
      ...maisonette,
      edge: 3,
      depth: 7.91,
      door: 1.9,
      stackLong: 0.89,
      stackHigh: 0.95,
      doorStyle: 'half',
      porchSize: [1.85, 0.68],
      lower: [[0.657, 1.59, 2]],
      upperWindows: [
        [0.248, 0.54, 1],
        [0.657, 1.56, 2],
      ],
      heads: [2.33, 4.97],
      tall: [1.57, 1.26],
      hood: '#87755e',
      homes: [
        ['w168714078', 'L', { paint: chalk, add: endRooms(0, 7.91) }],
        [
          'w430080459',
          'L',
          {
            door: 3.87,
            paint: '#2a4872',
            stack: 'left',
            patches: [[0.953, 0.69, 0.04, 2.33, 'plank:#302b24']],
            upperWindows: [
              [0.12, 1.49, 2],
              [0.504, 0.57, 1],
              [0.827, 0.52, 1],
              [0.959, 0.49, 1],
            ],
            lower: [
              [0.12, 1.52, 2],
              [0.813, 0.76, 1],
            ],
            porchSize: [1.94, 0.77],
            hood: '#c9beaa',
          },
        ],
        [
          'w430080498',
          'R',
          {
            door: 3.86,
            paint: '#334b3c',
            stack: 'right',
            patches: [[0.953, 0.69, 0.04, 2.33, 'plank:#302b24']],
            upperWindows: [
              [0.12, 1.49, 2],
              [0.504, 0.57, 1],
              [0.827, 0.52, 1],
              [0.959, 0.49, 1],
            ],
            lower: [
              [0.12, 1.52, 2],
              [0.813, 0.76, 1],
            ],
          },
        ],
        [
          'w430080547',
          'R',
          {
            paint: '#24396a',
            drive: 'front',
            paving: 'gravel',
            add: endRooms(7.79, 7.91),
          },
        ],
      ],
    },
    {
      ...maisonette,
      edge: 3,
      depth: 7.61,
      homes: [
        [
          'w168714076',
          'L',
          { garden: 'picket', add: [...endRooms(0, 7.61), ...sheds(-5.29, -3.02, 0.64, 5.13)] },
        ],
        [
          'w430080009',
          'R',
          {
            porch: 'lean',
            porchSize: [1.91, 0.91],
            hood: 'concrete:#967d65',
            add: [...endRooms(6.76, 7.61), ...sheds(9.64, 11.57, 0.39, 6.31)],
          },
        ],
      ],
    },
    {
      ...maisonette,
      edge: 3,
      depth: 7.81,
      eaves: 5.07,
      homes: [
        ['w168714061', 'L', { garden: 'picket', add: endRooms(0, 7.81) }],
        [
          'w430080064',
          'R',
          {
            porchFoot: 'near',
            porchSize: [1.71, 0.76],
            hood: chalk,
            stepColour: '#9a3524',
            doorStyle: 'tall',
            glazing: 'top',
            add: [...endRooms(6.76, 7.81), ...sheds(10.3, 11.89, -1.22, 3.65)],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
