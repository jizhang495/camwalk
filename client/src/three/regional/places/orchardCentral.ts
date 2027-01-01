import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { attic, buff, casement, frame, glassCanopy } from '../orchardAsterParts'
import { garage, gardenRails, pipe, slate } from '../orchardFacades'
import { bentRoof } from '../orchardSweetpeaBends'
import { keyed, trim, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { along, lampColumn, pitched, stack, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lamp, rails, wall } from './plans/orchardCentral'

const cream = coat('render:#e6dfd1')
const dark = 'enamel:#322d2a'
const zinc = 'metal:#696864'
const h = 5.607
const ridge = 9.245

function rooflight(k: Kit, x: number, d: number) {
  const a = Math.atan2(ridge - h, d / 2)
  const y = h + (ridge - h) * 0.465
  k.box(x, y + 0.074, -d * 0.232, 0.656, 0.126, 0.932, frame, a)
  k.box(x, y + 0.117, -d * 0.232 + 0.056, 0.519, 0.085, 0.834, 'glass:#79878d', a)
}

// The short square light changes sides at the end house. The tall
// two-light window and the dormer above it stay on the same axis.
function row(k: Kit, site: Feature) {
  const [a, back, front, r] = site.points
  const d = Math.hypot(a[0] - r[0], a[1] - r[1])
  const west = site.id === 'w262596806' || site.id === 'w869928373'
  const east = site.id === 'w869928371' || site.id === 'w262520961'
  const centre = !west && !east
  const red = site.id === 'w869928372'
  // The front and back differ in width. Carry the slate right to each
  // surveyed party line to keep the narrow wedges between houses closed.
  bentRoof(k, [front, r, a, back], h, ridge, buff.tint, slate, west ? 'left' : east ? 'right' : undefined)
  walls(k, site, h, ({ w }, b, i) => {
    if ((i === 1 && !west) || (i === 3 && !east)) return
    panel(k, -w / 2, w / 2, b, h, 0, buff)
    if (i === 0) {
      for (const x of [-1.771, 1.297]) {
        for (const y of [1.424, 4.106]) casement(k, x, y, 1.332, 1.171)
      }
    } else if (i === 1) {
      casement(k, 0.817, 3.582, 0.647, 0.984, 1)
      for (const u of [2.589, 3.262]) k.box(u, 1.147, 0.086, 0.407, 0.712, 0.175, '#e5e0cf')
    } else if (i === 2) {
      k.box(0, h + 0.046, 0.116, w + 0.012, 0.077, 0.079, frame)
      k.at(-w / 2, 0, 0, 0, () => {
        const door = west ? 1.786 : east ? 5.484 : red ? 1.583 : 2.021
        const bay = east ? 3.001 : centre ? (red ? 4.754 : 5.151) : 4.476
        glassCanopy(k, door, dark)
        casement(k, east ? 6.365 : door - 1.089, 1.913, 0.434, 0.582, 1)
        if (site.id === 'w262520961') k.box(6.364, 0.773, 0.081, 0.397, 0.59, 0.174, '#e9e5d9')
        keyed(k, door, 4.199, 1.079, 1.105)
        if (centre) {
          k.box(bay, 2.942, -0.04, 2.741, 6.223, 1.118, red ? 'render:#b76b50' : cream.tint)
          k.box(bay, 6.066, -0.039, 2.856, 0.106, 1.236, zinc)
          k.at(0, 0, 0.521, 0, () => {
            for (const y of [1.381, 4.134]) casement(k, bay, y, 1.181, 1.311)
          })
        } else {
          for (const y of [1.421, 4.116]) keyed(k, bay, y, 1.146, 1.323)
          verge(k, west ? 0.132 : w - 0.123, d, h, ridge)
        }
        attic(k, bay, h, ridge, d)
        rooflight(k, door, d)
        pipe(k, west ? 0.292 : w - 0.161, h)
        if (east) pipe(k, 0.156, h)
        stack(k, door, -d / 2, ridge - 0.463, ridge + 0.744, buff.tint, 1)
      })
    }
  })
}

// On the lower house there are stone heads and sills but no ground
// windows beside the door. Two broad render panels rise through the eaves.
function low(k: Kit, site: Feature) {
  const d = 6.925,
    low = 5.178
  walls(k, site, low, ({ w }, b, i) => {
    panel(k, -w / 2, w / 2, b, 2.691, 0, buff)
    panel(k, -w / 2, w / 2, 2.691, low, 0, cream)
    if (i === 0) {
      for (const x of [-4.427, -1.585, 1.432, 4.394]) {
        casement(k, x, 4.039, 1.113, 1.196)
        casement(k, x, 1.362, 1.164, 1.209)
      }
    }
    if (i !== 2) return
    k.at(0, 0, -d / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves: low,
        ridge: 7.276,
        finish: slate,
        wall: cream.tint,
        over: 0.153,
        verge: 0.029,
      })
    )
    k.at(-w / 2, 0, 0, 0, () => {
      glassCanopy(k, 6.483, dark)
      k.box(5.701, 0.863, 0.083, 0.438, 0.608, 0.174, '#e3e2db')
      for (const x of [2.583, 9.366]) {
        k.box(x, 4.213, -0.492, 5.074, 3.073, 1.243, cream.tint)
        k.box(x, 5.763, -0.573, 5.256, 0.122, 1.648, zinc)
        k.at(0, 0, 0.136, 0, () => {
          for (const s of [-1, 1]) {
            casement(k, x + 1.413 * s, 4.141, 1.124, 1.197)
            for (const y of [0.717, 2.308]) k.box(x + s * 1.413, y, -0.117, 1.273, 0.084, 0.097, trim)
          }
        })
      }
      for (const x of [5.176, w - 0.117]) pipe(k, x, 5.211)
    })
  })
}

// The lower pale gable has a projecting first-floor return, and a
// small boarded bay faces Central Avenue above the low garden wall.
function corner(k: Kit, site: Feature) {
  const h = 5.493
  walls(k, site, h, ({ w }, b, i) => {
    if (i === 0) return
    panel(k, -w / 2, w / 2, b, h, 0, cream)
    if (i === 1) {
      k.at(0, 0, -3.461, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 3.461,
          eaves: h,
          ridge: 7.967,
          finish: slate,
          wall: cream.tint,
          over: 0.166,
          verge: 0.041,
        })
      )
      k.at(-w / 2, 0, 0, 0, () => {
        k.box(9.026, 2.547, -0.319, 3.039, 5.448, 1.179, cream.tint)
        k.at(9.026, 0, -0.937, Math.PI / 2, () =>
          pitched(k, {
            w: 1.208,
            d: 1.519,
            eaves: 5.271,
            ridge: 6.302,
            finish: slate,
            wall: cream.tint,
            trim: '#e4dfd3',
            over: 0.116,
            verge: 0.076,
          })
        )
        verge(k, w - 0.147, 6.922, h, 7.967)
        k.at(0, 0, 0.271, 0, () => {
          for (const y of [1.368, 4.122]) casement(k, 9.021, y, 1.588, 1.184)
        })
        pipe(k, 10.842, h)
      })
    } else if (i === 2) {
      k.box(0, 1.313, 0.146, 2.371, 2.902, 0.521, '#dbd9cf')
      for (let j = 0; j < 14; j++) k.box(0, 0.165 + j * 0.18, 0.418, 2.376, 0.017, 0.033, '#b6aea2')
      k.box(0, 2.801, 0.201, 2.547, 0.109, 0.837, frame)
      k.at(0, 0, 0.437, 0, () => casement(k, 0, 1.379, 1.223, 1.281))
    } else {
      for (const x of [-2.96, 2.96]) for (const y of [1.377, 4.132]) casement(k, x, y)
      glassCanopy(k, 0, '#6d6457')
      casement(k, 0, 4.153, 0.681, 0.679, 1)
    }
  })
}

function side(k: Kit, site: Feature) {
  walls(k, site, 5.591, ({ w }, b, i) => {
    if (i === 4) return
    panel(k, -w / 2, w / 2, b, 5.591, 0, buff)
    if (i === 3) {
      k.at(0, 0, -3.462, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 3.462,
          eaves: 5.591,
          ridge: 8.284,
          finish: slate,
          wall: buff.tint,
          over: 0.137,
          verge: 0.045,
        })
      )
      glassCanopy(k, -2.259, '#3c4349')
      for (const x of [-4.515, 0.657, 4.077]) for (const y of [1.36, 4.138]) casement(k, x, y)
    } else if (i === 1) {
      k.at(0, 0, -4.547, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 4.547,
          eaves: 5.591,
          ridge: 8.977,
          finish: slate,
          wall: buff.tint,
          over: 0.128,
          verge: 0.045,
        })
      )
      for (const y of [1.379, 4.126]) for (const x of [-1.622, 1.653]) casement(k, x, y)
    } else if (i === 5) {
      for (const y of [1.482, 4.156]) casement(k, 0, y, 1.455, 1.165)
    }
  })
}

function small(k: Kit, site: Feature) {
  walls(k, site, 5.058, ({ w }, b, i) => {
    if (i === 3) return
    panel(k, -w / 2, w / 2, b, 5.058, 0, buff)
    if (i === 2) {
      k.at(0, 0, -3.773, 0, () =>
        pitched(k, {
          w: w / 2,
          d: 3.773,
          eaves: 5.058,
          ridge: 7.938,
          finish: slate,
          wall: buff.tint,
          over: 0.143,
          verge: 0.033,
        })
      )
      for (const x of [-1.567, 1.538]) casement(k, x, 4.017, 1.079, 1.123)
      glassCanopy(k, -1.448, '#473d31')
      casement(k, 1.376, 1.351, 1.287, 1.194)
    }
  })
}

export default {
  homes: {
    w262596806: row,
    w869928372: row,
    w869928371: row,
    w869928373: row,
    w869928374: row,
    w262520961: row,
    w262520960: low,
    w262520959: corner,
    w262520957: side,
    w262520958: (k, s) => garage(k, s, 2, 2),
    w262520964: small,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    for (const line of rails) along(k, line, 2.048, (w) => k.box(0, 0.043, 0, w + 0.017, 0.131, 0.135, trim))
    along(k, wall, 2.505, (w) => {
      k.box(0, 0.841, 0, w + 0.02, 1.986, 0.211, buff.tint)
      k.box(0, 1.849, 0, w + 0.021, 0.112, 0.244, 'brick:#91533b')
    })
    lampColumn(k, ...lamp, Math.atan2(-7.3, -9.4), 6.361, 'metal:#80827a')
  },
} satisfies Place
