import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { coat, panel as masonry } from '../homeFinish'
import type { Place } from '../placePainters'
import { pitched, pave, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { corner, gardens, positions, returnBay, yaw } from './plans/stanleyAvenue'

const buff = coat('gault:#d7be8c')
const iron = 'metal:#777c78'
const white = 'enamel:#ece9df'
const stone = 'castConcrete:#ccba9e'
const plaster = 'render:#e8e2d5'
const gutter = 'metal:#353739'
const eaves = 8.268
const ridge = 11.683

function light(k: Kit, x: number, y: number, w = 1.29, h = 1.199, door = false) {
  const mid = y + h / 2
  k.box(x, mid, 0.035, w + 0.108, h + 0.108, 0.09, '#766955')
  k.box(x, mid, 0.083, w, h, 0.068, white)
  for (const side of [-1, 1])
    windowGlass(k, x + side * (w / 4 - 0.012), mid, 0.123, w / 2 - 0.119, h - 0.151, 17)
  k.box(x, y - 0.063, 0.098, w + 0.191, 0.108, 0.273, door ? white : stone)
}

// A shallow circular slab. The support position also drives walking.
function gallery(k: Kit, u: number) {
  k.cyl(u, 2.733, 1.064, 0.047, 0.049, 5.725, iron, 8)
  const point = (i: number, y: number): P3 => {
    const a = 1.38 * (i / 6 - 1)
    return [u + 1.317 * Math.sin(a), y, 1.317 * (Math.cos(a) - Math.cos(1.38))]
  }
  for (const y of [2.773, 5.533]) {
    light(k, u, y + 0.037, 1.416, 2.101, true)
    for (let i = 0; i < 12; i++) {
      const l = point(i, y),
        r = point(i + 1, y)
      sheet(k, [[u, y, 0], l, r], iron)
      sheet(k, [[u, y - 0.169, 0], point(i + 1, y - 0.169), point(i, y - 0.169)], '#605f57')
      sheet(k, [point(i, y - 0.169), point(i + 1, y - 0.169), r, l], iron)
      for (const j of [i, i + 0.5]) {
        const [x, , z] = point(j, y)
        k.box(x, y + 0.511, z, 0.027, 1.036, 0.027, iron)
      }
      k.rod(...point(i, y + 1.035), ...point(i + 1, y + 1.035), 0.034, iron, 5)
    }
    const [x, , z] = point(12, y)
    k.box(x, y + 0.514, z, 0.029, 1.03, 0.029, iron)
  }
}

function projection(k: Kit, u: number, w: number, blind = false, single = false) {
  k.box(u, 4.359, 0.193, w, 9.146, 0.427, plaster)
  k.box(u, 8.967, 0.191, w + 0.142, 0.113, 0.541, stone)
  k.at(u, 0, 0.406, 0, () => {
    for (const side of single ? [0] : [-1, 1]) {
      const x = w * 0.243 * side
      if (blind) k.box(x, 1.476, 0.016, 1.203, 1.315, 0.041, '#d4cfc2')
      else light(k, x, 0.854, 1.179)
      for (const y of [3.603, 6.364]) light(k, x, y, 1.261)
    }
  })
}

function roof(k: Kit, x: number, v: number, angle: number, w: number, d: number, low = eaves, high = ridge) {
  k.at(x, 0, -v, angle, () =>
    pitched(k, {
      w: w / 2,
      d: d / 2,
      eaves: low,
      ridge: high,
      finish: 'slate:#58575a',
      wall: buff.tint,
      over: 0.073,
      trim: white,
    })
  )
}

function pipe(k: Kit, u: number, h = eaves) {
  k.box(u, h / 2, 0.082, 0.089, h + 0.18, 0.084, gutter)
}

const turn = Math.PI / 2
const [cx, cz] = corner(0, 0)
const link: Vec2[] = [
  corner(19.08, -16.96),
  corner(19.11, -20.986),
  corner(10.54, -20.986),
  corner(10.53, -17.02),
]
const houses: Vec2[] = [
  corner(19.11, -20.986),
  corner(19.13, -29.58),
  corner(10.57, -29.64),
  corner(10.54, -20.986),
]

export default {
  homes: {
    w869928303(k, site) {
      walls(k, site, eaves, ({ w }, base, i) => {
        masonry(k, -w / 2, w / 2, base, eaves, 0, buff)
        if (i === 2 || i === 3) {
          const count = Math.round(w / 3.046)
          for (let j = 0; j < count; j++) {
            const x = w * ((j + 0.5) / count - 0.5)
            for (const y of [0.864, 3.607, 6.374]) light(k, x, y)
          }
        }
      })
      k.at(cx, 0, cz, yaw, () => {
        roof(k, 9.55, 3.923, 0, 19.097, 7.846)
        roof(k, 14.809, 10.526, turn, 12.912, 8.566, 8.224, 11.474)
        // Thin buff copings along the stepped verge above the return.
        for (const u of [-0.026, 19.129]) {
          for (const side of [-1, 1]) {
            const run = 3.936
            k.box(
              u,
              (eaves + ridge) / 2 + 0.113,
              -3.923 + (side * run) / 2,
              0.204,
              0.154,
              Math.hypot(run, ridge - eaves),
              stone,
              side * Math.atan2(ridge - eaves, run)
            )
          }
          k.box(u, eaves + 0.17, 0.024, 0.204, 0.321, 0.307, buff.tint)
          k.box(u, eaves + 0.361, 0.024, 0.257, 0.117, 0.35, stone)
        }
        projection(k, 6.49, 5.286, true)
        projection(k, 12.269, 5.398)
        for (const x of positions) gallery(k, x)
        light(k, positions[1], 0.057, 1.417, 2.091, true)
        for (const x of [0.164, 9.387, 18.839]) pipe(k, x)
        // The second panel is the bay on the street returning to Chieftain Way.
        k.at(19.093, 0, 0, turn, () => {
          projection(k, 4.773, 2.958, false, true)
          for (const y of [0.838, 3.601, 6.351]) light(k, 8.749, y, 0.984)
          projection(k, 13.447, 5.233)
          pipe(k, 10.444)
        })
      })
    },
    w869928302(k, site) {
      walls(k, site, 8.224, ({ w }, base) => masonry(k, -w / 2, w / 2, base, 8.224, 0, buff), link)
      walls(k, site, 5.347, ({ w }, base) => masonry(k, -w / 2, w / 2, base, 5.347, 0, buff), houses)
      k.at(cx, 0, cz, yaw, () => {
        roof(k, 14.824, 18.973, turn, 4.026, 8.556, 8.224, 11.474)
        roof(k, 14.84, 25.304, turn, 8.636, 8.572, 5.347, 8.632)
        k.at(19.111, 0, 0, turn, () => {
          gallery(k, returnBay)
          light(k, returnBay, 0.044, 1.376, 2.131, true)
          pipe(k, 20.791)
          for (const x of [22.248, 26.661]) {
            light(k, x, 0.826, 1.374)
            light(k, x, 3.516, 1.374)
            const door = x + 1.914
            light(k, door, 3.582, 0.875)
            k.box(door, 1.119, 0.037, 1.056, 2.218, 0.122, white)
            k.box(door, 1.084, 0.111, 0.918, 2.084, 0.068, 'enamel:#50635e')
            k.box(door, 2.273, 0.352, 1.53, 0.095, 0.782, white)
          }
        })
        k.at(10.539, 0, -29.61, -turn, () => {
          for (const x of [1.92, 5.22, 9.08, 11.792]) for (const y of [0.835, 3.548]) light(k, x, y)
        })
      })
    },
  },
  *paint(k) {
    for (const v of [24.162, 28.575])
      pave(
        k,
        [
          corner(19.033, -v - 0.63),
          corner(21.518, -v - 0.63),
          corner(21.518, -v + 0.63),
          corner(19.033, -v + 0.63),
        ],
        -0.014,
        'flags:#b8b1a3'
      )
    yield
    yield* paintYard(k, gardens)
  },
} satisfies Place
