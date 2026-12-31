import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { coat, panel as masonry } from '../homeFinish'
import type { Place } from '../placePainters'
import { lampColumn, pitched, pave, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  cabinet,
  corner,
  gardens,
  lamp,
  plate,
  positions,
  priority,
  redFront,
  redYaw,
  returnBay,
  verge,
  yaw,
} from './plans/stanleyAvenue'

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

const red = coat('brick:#a85a3d')
const buffLintel = 'castConcrete:#d0b589'
const slateBrown = 'slate:#6b5441'
const blue = 'metal:#294252'

// Cream cills and flared stone lintels. The upper light by the stack
// is open in the photograph, projecting a little over the pavement.
function redCasement(k: Kit, x: number, y: number, w: number, h: number, wide: boolean, ajar = false) {
  k.box(x, y, 0.042, w + 0.086, h + 0.087, 0.099, '#805c40')
  k.box(x, y, 0.085, w, h, 0.072, white)
  if (wide) {
    for (const side of [-1, 1])
      windowGlass(
        k,
        x + side * (w / 4 - 0.011),
        y,
        0.125,
        w / 2 - 0.111,
        h - 0.126,
        Math.round(8 * y + x * side)
      )
    if (ajar)
      k.at(x - w / 2, 0, 0.135, -0.265, () => {
        k.box(w / 4, y, 0, w / 2, h, 0.048, white)
        windowGlass(k, w / 4, y, 0.027, w / 2 - 0.093, h - 0.139, 6)
      })
  } else windowGlass(k, x, y, 0.124, w - 0.126, h - 0.139, 12)
  const r = w / 2 + 0.038,
    head = y + h / 2 + 0.025
  k.box(x, y - h / 2 - 0.077, 0.084, w + 0.237, 0.122, 0.264, buffLintel)
  if (y < 5.218)
    sheet(
      k,
      [
        [x - r, head, 0.084],
        [x + r, head, 0.084],
        [x + r + 0.113, head + 0.201, 0.084],
        [x - r - 0.113, head + 0.201, 0.084],
      ],
      buffLintel
    )
}

function redGable(k: Kit, u: number) {
  // A raised brick verge at each end of the row, well above the
  // brown tile slope. The coping follows it round the short step.
  for (const s of [-1, 1]) {
    const end = -2.702 + s * 2.835
    k.box(u, 8.734, end - 0.143 * s, 0.359, 1.093, 0.321, red.tint)
    k.box(u, 9.311, end - 0.143 * s, 0.456, 0.114, 0.431, buffLintel)
    const a: P3 = [u, 9.287, end],
      b: P3 = [u, 11.388, -2.702]
    k.rod(...a, ...b, 0.198, red.tint, 4)
    k.rod(u, 9.387, end, u, 11.488, -2.702, 0.213, buffLintel, 4)
  }
  k.at(u, 0, -2.702, u < 0.5 ? -turn : turn, () => {
    sheet(
      k,
      [
        [-2.707, 8.166, 0],
        [2.707, 8.166, 0],
        [2.707, 9.29, 0],
        [0, 11.36, 0],
        [-2.707, 9.29, 0],
      ],
      red.tint
    )
  })
}

function number24(k: Kit, site: Feature) {
  const eave = 8.201
  walls(k, site, eave, ({ w }, base, i) => {
    masonry(k, -w / 2, w / 2, base, eave, 0, red)
    // The two ranks of narrow lights carry round to Stanley Avenue.
    if (i === 0)
      for (const x of [-0.877, 0.924])
        for (const y of [1.344, 4.179, 6.997]) redCasement(k, x, y, 0.814, 1.311, false)
    else if (i === 2)
      for (const x of [-1.04, 1.14])
        for (const y of [1.382, 4.292, 7.06]) redCasement(k, x, y, 1.14, 1.309, true)
  })
  const [x, z] = redFront(0, 0)
  k.at(x, 0, z, redYaw, () => {
    k.at(4.383, 0, -2.693, 0, () =>
      pitched(k, {
        w: 4.33,
        d: 2.704,
        eaves: eave,
        ridge: 10.85,
        over: 0.124,
        verge: 0.02,
        finish: slateBrown,
        trim: '#e3dbce',
        wall: red.tint,
      })
    )
    for (const x of [0.051, 8.724]) redGable(k, x)
    k.box(1.725, 10.623, -2.512, 0.606, 1.37, 0.694, red.tint)
    for (let j = 0; j < 4; j++)
      k.box(
        1.725,
        11.23 + j * 0.111,
        -2.512,
        0.642 + j * 0.063,
        0.108,
        0.737 + j * 0.062,
        j === 3 ? buffLintel : '#90503b'
      )
    k.cyl(1.726, 11.771, -2.51, 0.131, 0.141, 0.239, '#cda374', 10)
    for (const u of [1.826, 7.037]) {
      redCasement(k, u, 1.347, 1.204, 1.448, true)
      redCasement(k, u, 4.233, 1.204, 1.378, true)
      redCasement(k, u, 7.112, 1.204, 1.25, true, u < 2)
    }
    redCasement(k, 4.573, 4.313, 0.671, 1.143, false)
    k.box(8.37, 4.038, 0.067, 0.073, 8.256, 0.084, gutter)
    // Flush white door below a short metal brow, letterplate, number
    // and the little inset square of dark glass above it.
    k.box(4.465, 1.117, 0.058, 1.096, 2.251, 0.12, '#aa9479')
    k.box(4.465, 1.103, 0.117, 1.008, 2.182, 0.067, white)
    k.box(4.465, 1.079, 0.151, 0.876, 2.077, 0.036, 'enamel:#dfdcd1')
    k.box(4.465, 1.736, 0.184, 0.221, 0.277, 0.062, white)
    windowGlass(k, 4.465, 1.736, 0.218, 0.167, 0.234, 2)
    k.sign(4.465, 1.521, 0.195, 0.144, 0.114, '24', '#dfdcd1', '#464336', 0)
    k.box(4.465, 0.918, 0.173, 0.32, 0.055, 0.056, iron)
    k.box(4.097, 1.007, 0.209, 0.106, 0.05, 0.111, iron)
    k.box(4.465, 2.32, 0.297, 1.288, 0.082, 0.699, 'metal:#67635b')
    k.box(4.465, 0.042, 0.256, 1.175, 0.088, 0.537, stone)
    k.box(3.672, 1.874, 0.152, 0.223, 0.227, 0.246, 'enamel:#e1d4b2')
    k.box(5.966, 0.898, 0.116, 0.462, 0.676, 0.243, 'enamel:#cfcebf')
    k.box(5.964, 0.258, 0.173, 0.048, 0.56, 0.053, '#a49e91')
  })
}

// Blue lamp, street board and the give-way sign on the receding
// arm of Stanley Avenue in the May 2026 photograph.
function waymarks(k: Kit) {
  lampColumn(k, ...lamp, redYaw, 6.762, blue)
  onGround(k, cabinet, redYaw, () => {
    k.box(0, 0.472, 0, 0.426, 1.043, 0.397, 'metal:#415734')
    k.box(0, 0.995, 0, 0.465, 0.08, 0.424, 'metal:#535f39')
    for (let i = 0; i < 4; i++) k.box(0, 0.106 + i * 0.043, 0.203, 0.264, 0.022, 0.017, 'metal:#283621')
  })
  onGround(k, plate, redYaw, () => {
    for (const x of [-0.683, 0.683]) k.box(x, 0.459, 0, 0.081, 1.017, 0.085, gutter)
    k.box(0, 0.823, 0, 1.347, 0.197, 0.071, iron)
    k.sign(0, 0.823, 0.039, 1.314, 0.174, 'STANLEY AVENUE', '#efece0', '#252524', 0, {
      weight: 600,
      border: true,
    })
  })
  onGround(k, priority, redYaw, () => {
    k.cyl(0, 1.284, 0, 0.041, 0.052, 2.712, iron, 8)
    k.cyl(0, 2.691, 0.055, 0.31, 0.31, 0.065, '#a63b2b', 20, turn)
    k.cyl(0, 2.691, 0.097, 0.249, 0.249, 0.029, white, 20, turn)
    for (const sign of [-1, 1]) {
      const x = -sign * 0.084,
        y = 2.691 + sign * 0.106
      const shade = sign > 0 ? '#a63b2b' : '#292b27'
      k.box(x, 2.691, 0.117, 0.039, 0.313, 0.037, shade)
      k.tri([x - 0.073 * sign, y, 0.139], [x + 0.073 * sign, y, 0.139], [x, y + sign * 0.101, 0.139], shade)
    }
    k.box(0, 2.113, 0.044, 0.89, 0.424, 0.059, white)
    for (const [i, s] of ['Give way to', 'oncoming', 'vehicles'].entries())
      k.sign(0, 2.236 - i * 0.123, 0.077, 0.78, 0.108, s, '#edece3', '#282823', 0, { weight: 600 })
  })
}

export default {
  homes: {
    w262605782: number24,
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
          for (const y of [3.601, 6.351]) light(k, 8.749, y, 0.984)
          // A narrow entrance in the brick recess behind the street tree.
          k.box(8.749, 1.046, 0.058, 1.151, 2.147, 0.126, white)
          for (const x of [8.528, 8.97]) windowGlass(k, x, 1.346, 0.128, 0.383, 1.271, 13)
          k.box(8.749, 0.568, 0.148, 0.287, 0.051, 0.042, iron)
          k.box(9.512, 1.95, 0.076, 0.124, 0.239, 0.167, white)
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
    for (const v of [8.749, 24.162, 28.575])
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
    yield* paintYard(k, verge)
    waymarks(k)
  },
} satisfies Place
