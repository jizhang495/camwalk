import type { Kit } from '../../kit'
import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import {
  casement,
  court,
  door,
  eight,
  extension,
  garage,
  passage,
  rails,
  row,
  terrace,
  yard,
} from './plans/stanesfieldGardens'

function fixtures(k: Kit) {
  for (const [frame, u] of [
    [eight, 6.15],
    [garage, 0.43],
    [row, 6.44],
    [passage, 6.36],
    [passage, 6.93],
    [door, 0.67],
    [casement, 6.06],
    [terrace, 6.38],
    [terrace, 6.86],
  ] as const) {
    const [x, z] = frame(u, 0.121)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, frame.yaw, () => {
        k.box(0, 0.641, 0, 0.431, 0.497, 0.19, 'enamel:#e1dfd4')
        k.box(0, 0.627, 0.097, 0.363, 0.011, 0.013, '#b2ac9a')
        k.cyl(-0.114, 0.225, 0.038, 0.021, 0.021, 0.471, '#c7b6a3', 6)
      })
    )
  }
  // One short flush roof window on each of the two later additions.
  for (const [frame, u, v, y, pitch, w, d] of [
    [garage, -0.81, -0.97, 2.832, 0.419, 0.78, 0.84],
    [extension, 7.11, 0.46, 2.818, 0.471, 0.86, 0.54],
  ] as const) {
    const [x, z] = frame(u, v)
    rigid(k, k.ground(x, z), () =>
      k.at(x, y, z, frame.yaw, () => {
        k.box(0, 0.058, 0, w, 0.109, d, 'metal:#463e37', pitch)
        k.box(0, 0.128, 0, w - 0.095, 0.031, d - 0.123, 'glass:#58636b', pitch)
      })
    )
  }
}

// Narrow horizontal timber boards under the eaves between 44 and 46.
function boards(k: Kit) {
  const [x, z] = court(4.91, 0)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, court.yaw, () => {
      for (let i = 0; i < 18; i++) {
        const y = 2.486 + i * 0.141
        const tint = i % 3 === 0 ? '#967c65' : '#b09173'
        const spans =
          y > 3.47 && y < 4.65
            ? [
                [-1.373, -1.082],
                [-0.438, 0.436],
                [1.113, 1.4],
              ]
            : [[-1.373, 1.4]]
        for (const [a, b] of spans) k.box((a + b) / 2, y, 0.035, b - a, 0.135, 0.043, tint)
      }
      k.box(0.003, 3.79, 0.081, 0.067, 2.594, 0.074, 'metal:#3a332d')
    })
  )
}

function frontRails(k: Kit) {
  const wood = 'board:#e5deca'
  for (const [a, b, v] of rails) {
    const [x, z] = court((a + b) / 2, v)
    const span = b - a
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, court.yaw, () => {
        k.box(0, 0.535, 0, span, 0.084, 0.075, wood, 0.13)
        for (const u of [-span / 2, 0, span / 2]) {
          k.box(u, 0.21, 0, 0.084, 0.665, 0.083, wood)
          k.box(u, 0.53, 0, 0.091, 0.096, 0.089, 'metal:#b3b3a7')
        }
      })
    )
  }
}

export default {
  *paint(k) {
    fixtures(k)
    boards(k)
    frontRails(k)
    yield* paintYard(k, yard)
  },
} satisfies Place
