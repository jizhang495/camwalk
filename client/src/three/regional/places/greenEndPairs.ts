import type { Place } from '../placePainters'
import { onGround } from '../brickWalls'
import { cycleStand } from '../placeParts'
import { wallIvy } from '../wallIvy'
import { paintYard } from '../yardParts'
import { gardens, hoopYaw, hoops, ivyFront, ivyYaw } from './plans/greenEndPairs'

export default {
  *paint(k) {
    yield* paintYard(k, gardens)
    for (const hoop of hoops) onGround(k, hoop, hoopYaw, () => cycleStand(k, 0, 0))
    yield

    // November 2021 shows the bare reddish stems at 109. In May 2022
    // leaves reach the eaves, leaving the door and casements clear.
    // https://www.rightmove.co.uk/house-prices/details/58ea6de5-5762-4e62-b6e3-85db17f18e3c
    // https://www.rightmove.co.uk/house-prices/details/64783bb4-0eea-4bd4-9499-2a2d6738bec0
    onGround(k, ivyFront, ivyYaw, () => {
      // The horizontal growth below and above the first-floor windows.
      wallIvy(
        k,
        109,
        [
          [0.081, 2.374],
          [5.618, 2.502],
          [5.642, 3.639],
          [0.154, 3.612],
        ],
        '#567333',
        { each: 2 }
      )
      wallIvy(
        k,
        110,
        [
          [0.05, 4.796],
          [5.546, 4.845],
          [5.642, 5.373],
          [2.94, 5.28],
          [0.194, 5.403],
        ],
        '#627738',
        { each: 2 }
      )
      wallIvy(
        k,
        111,
        [
          [0.052, 0.143],
          [0.747, 0.335],
          [0.979, 4.967],
          [0.181, 5.016],
        ],
        '#41612f',
        { each: 2 }
      )
      wallIvy(
        k,
        112,
        [
          [3.092, 0.088],
          [3.668, 0.157],
          [3.837, 4.918],
          [2.791, 5.012],
        ],
        '#4f672f',
        { each: 2 }
      )
      wallIvy(
        k,
        113,
        [
          [4.862, 2.472],
          [5.625, 2.251],
          [5.579, 5.094],
          [4.881, 4.954],
        ],
        '#455f33',
        { each: 2 }
      )
    })
  },
} satisfies Place
