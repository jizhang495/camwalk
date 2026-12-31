import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { climber } from '../climber'
import { glazed, houseDoor, pitched, stack } from './placeParts'
import { house } from './places/plans/ansteyFarm'

// Jo Edkins, 18 April 2019. The listed building has a two-storey
// entrance range set across two lower returns. The roadside one has
// its own steep pitch and sliding windows just above the grey plinth.
const lime = 'paintedStock:#f3efdc'
const white = '#e2ddc9'
const grey = '#878c79'
const plinth = 'paintedStock:#868878'
const slate = 'slate:#d3d5d4'
const brick = 'mixedStock:#e7d4bc:#918575:0.75'

function light(k: Kit, x: number, y: number, w: number, h: number, panes: number, tiers: number) {
  k.box(x, y + h / 2, 0.008, w + 0.129, h + 0.103, 0.041, '#6e6d5c')
  k.at(0, 0, 0.026, 0, () => {
    glazed(k, x, y, w, h, { lights: panes, frame: grey, glass: 'glass:#484a40', sill: '#989881' })
    for (let i = 1; i < tiers; i++) panel(k, x, y + (h * i) / tiers, 0.044, w - 0.094, 0.026, grey)
  })
}

// The north gable has a two-centred traceried window (NHLE 1081493).
// Two leaded lights rise into a point under a slender outer moulding.
function pointed(k: Kit) {
  const low = 4.92,
    spring = 5.83,
    top = 6.55
  const glass = 'glass:#484842'
  panel(k, 0, (low + spring) / 2, 0.024, 1.08, spring - low, glass)
  function lead(x: number, y: number, end: number) {
    const z = 0.042,
      width = 0.011,
      topY = y + 0.114
    k.tri([x - width, y, z], [x + width, y, z], [end + width, topY, z], '#817f70')
    k.tri([x - width, y, z], [end + width, topY, z], [end - width, topY, z], '#817f70')
  }
  for (const side of [-1, 1]) {
    const edge = (t: number) => [side * 0.54 * (1 - t * t), spring + (top - spring) * t] as const
    for (let i = 0; i < 6; i++) {
      const [x, y] = edge(i / 6)
      const [u, v] = edge((i + 1) / 6)
      if (side > 0) k.tri([0, spring, 0.024], [x, y, 0.024], [u, v, 0.024], glass)
      else k.tri([0, spring, 0.024], [u, v, 0.024], [x, y, 0.024], glass)
      k.rod(x, y, 0.06, u, v, 0.06, 0.039, grey, 5)
    }
    k.box(side * 0.54, (spring + low) / 2, 0.052, 0.071, spring - low, 0.069, grey)
    k.rod(0, spring, 0.06, side * 0.434, spring + 0.317, 0.06, 0.027, grey, 5)
    for (let row = 0; row < 4; row++) {
      const y = low + row * 0.228
      for (const x of [-0.405, -0.135, 0.135, 0.405]) {
        lead(x, y, x + side * 0.135)
        lead(x + side * 0.135, y + 0.114, x)
      }
    }
  }
  k.box(0, (top + low) / 2, 0.057, 0.047, top - low, 0.053, grey)
  k.box(0, low - 0.058, 0.048, 1.28, 0.09, 0.151, grey)
}

function roadside(k: Kit) {
  const [a, b, back, front] = house[1]
  k.at(0, 0, front, 0, () => {
    for (const x of [8.57, 12.79]) {
      light(k, x, 0.857, 1.52, 0.955, 4, 3)
      for (const side of [-1, 1]) k.rod(x, 1.96, 0.028, x + side * 0.88, 1.86, 0.028, 0.055, grey, 4)
    }
  })
  k.at(b, 0, (back + front) / 2, Math.PI / 2, () => {
    light(k, 0.06, 1.09, 2.03, 0.924, 6, 3)
    light(k, 0, 3.457, 1.062, 1.014, 2, 3)
    k.box(0, 4.53, 0.088, 1.242, 0.073, 0.196, grey)
    // Painted soil stack and horizontal runs over the kitchen light.
    k.cyl(-1.794, 2.69, 0.102, 0.06, 0.06, 5.62, white, 6)
    for (const [y, end] of [
      [2.28, 0.86],
      [2.413, 1.2],
      [2.85, 2.34],
      [3.19, 1.63],
    ])
      k.rod(-1.8, y, 0.11, end, y - 0.054, 0.11, 0.043, white, 6)
    // The trained vine leaves the two openings clear.
    climber(k, [
      [2.08, 0],
      [1.893, 1.339],
      [2.035, 2.371],
      [1.647, 3.924],
      [0.856, 4.838],
      [-0.073, 5.075],
      [-1.112, 4.741],
    ])
    climber(k, [
      [2.14, 0],
      [2.317, 1.412],
      [1.65, 2.548],
      [1.524, 3.109],
      [0.946, 3.355],
    ])
  })
  k.at((a + b) / 2, 0, back, Math.PI, () => {
    for (const x of [-3.687, 0.23, 4.13]) light(k, x, 0.88, 1.16, 1.27, 3, 4)
  })
}

export function farmhouse(k: Kit) {
  const [a, b, back, front] = house[0]
  const centre = (a + b) / 2
  for (const [i, [l, r, z0, z1]] of house.entries()) {
    const eaves = [5.17, 3.33, 5.19][i]
    const x = (l + r) / 2,
      z = (z0 + z1) / 2
    k.box(x, (eaves + 0.76) / 2, z, r - l, eaves - 0.76, z1 - z0, lime)
    k.box(x, 0.188, z, r - l, 1.144, z1 - z0, plinth)
    // Let both side pitches run into the main ridge to form two valleys.
    k.at(i ? (centre + r) / 2 : x, 0, z, i ? 0 : Math.PI / 2, () =>
      pitched(k, {
        w: i ? (r - centre) / 2 : (z1 - z0) / 2,
        d: i ? (z1 - z0) / 2 : (r - l) / 2,
        eaves,
        ridge: [7.16, 7.014, 7.12][i],
        finish: i === 1 ? 'agedClay:#5f5044' : slate,
        wall: lime,
        trim: white,
        over: 0.124,
        verge: 0.071,
      })
    )
  }
  k.at(centre, 0, front, 0, () => {
    pointed(k)
    light(k, 0, 0.846, 1.149, 1.52, 3, 4)
  })
  k.at(a, 0, (front + back) / 2, -Math.PI / 2, () => {
    houseDoor(k, 0, 0.09, '#585f4e', white, false)
    for (const x of [-4.381, 0, 4.381]) {
      if (x) light(k, x, 0.827, 1.238, 1.525, 3, 4)
      light(k, x, 3.287, 1.154, 1.473, 3, 4)
    }
  })
  roadside(k)
  const [, end, z0, z1] = house[2]
  k.at(end, 0, (z0 + z1) / 2, Math.PI / 2, () => {
    for (const u of [-1.048, 1.024]) {
      light(k, u, 0.856, 1.027, 1.681, 3, 5)
      light(k, u, 3.147, 0.956, 1.594, 3, 5)
    }
  })
  k.at(centre, 0, back, Math.PI, () => {
    for (const x of [-1.71, 1.71]) for (const y of [0.899, 3.18]) light(k, x, y, 1.092, 1.54, 3, 4)
  })
  k.at(14.131, 0.389, -5.992, Math.PI / 2, () => {
    k.box(0, 7.156, 0, 1.628, 2.78, 0.69, brick)
    k.box(0, 7.639, 0, 1.735, 0.106, 0.787, brick)
    k.box(0, 8.496, 0, 1.786, 0.205, 0.804, brick)
    for (const x of [-0.467, -0.09]) k.cyl(x, 8.807, 0, 0.115, 0.14, 0.527, '#915c45', 8)
  })
  stack(k, 4.879, -6.119, 5.53, 9.514, 'brick:#dfc2a4', 3)
  stack(k, 10.58, -14.751, 5.738, 8.149, brick, 2)
  stack(k, 5.273, -15.754, 5.634, 8.254, 'brick:#d5bba3', 2)
}
