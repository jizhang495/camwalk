import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, pitched, sheet, walls, type P3 } from '../placeParts'

// Royal Albert Homes. Historic England 1349070, amended 1 March 2020.
// https://historicengland.org.uk/listing/the-list/list-entry/1349070
// The listing and the council's June 2013 Brooklands Avenue appraisal
// (pp. 41–42) give two levels and gabled upper lights despite the one
// level in the regional OSM tags. No EA fit here. Estimate ridge heights,
// door positions, secondary elevations and the tower cap. The clock is
// absent in the listing. These are private homes, with no search pin.
const gault = 'gault:#b8aa8b'
const red = 'brick:#93523e'
const blue = 'brick:#545560'
const slate = 'slate:#535864'
const stone = 'stone:#d9cdb4'
const frame = '#e6e2d7'
const glass = 'glass:#404c57'
const eaves = 4.95
const ridge = 8.64

/** Two pointed lights in the attic, three over three below. */
function opening(k: Kit, x: number, y: number, z: number, w: number, h: number, lights: number, door = false) {
  const rise = w * 0.34
  const half = w / 2
  const pane = door ? '#374548' : glass
  const top = y + h
  k.box(x, y + h / 2, z + 0.014, w, h, 0.036, pane)
  sheet(
    k,
    [
      [x - half, top, z + 0.032],
      [x + half, top, z + 0.032],
      [x, top + rise, z + 0.032],
    ],
    glass
  )
  const rake = Math.atan2(rise, half)
  for (const side of [-1, 1]) {
    k.box(x + side * (half + 0.045), y + h / 2, z + 0.043, 0.115, h, 0.114, red)
    k.box(
      x + (side * half) / 2,
      top + rise / 2 + 0.038,
      z + 0.052,
      Math.hypot(half, rise) + 0.15,
      0.15,
      0.119,
      red,
      0,
      0,
      -side * rake
    )
  }
  k.box(x, top - 0.025, z + 0.06, w, 0.055, 0.056, frame)
  if (door) {
    for (const s of [-1, 1])
      k.box(x + s * w * 0.225, y + h * 0.54, z + 0.048, w * 0.365, h * 0.71, 0.041, '#43565a')
    k.box(x + w * 0.36, y + 0.94, z + 0.095, 0.07, 0.07, 0.106, '#ac8c55')
  } else {
    for (let m = 1; m < lights; m++) {
      const at = w * (m / lights - 0.5)
      const up = (1 - Math.abs(at / half)) * rise
      k.box(x + at, y + (h + up) / 2, z + 0.06, 0.06, h + up, 0.065, frame)
    }
    if (lights === 3) k.box(x, y + h * 0.68, z + 0.06, w, 0.056, 0.07, frame)
    k.box(x, y - 0.05, z + 0.06, w + 0.29, 0.1, 0.204, stone)
  }
}

/** Short cross roofs die into the long pitch behind the street wall. */
function gable(k: Kit, x: number, wide: number, big: boolean, plain: boolean, hand: number) {
  const z = big ? 0.34 : 0.18
  const half = wide / 2 - 0.08
  const high = big ? 8.01 : 7.17
  const peak: P3 = [x, high, z]
  k.box(x, 4.045, z / 2, half * 2, 1.81, z, gault)
  sheet(k, [[x - half, eaves, z], [x + half, eaves, z], peak], gault)
  for (const side of [-1, 1]) {
    const edge: P3 = [x + side * half, eaves, z]
    const roof: P3[] = [edge, peak, [x, high, -4.1], [x + side * half, eaves, -4.1]]
    sheet(k, side === -1 ? roof : roof.reverse(), slate)
    const r = high - eaves
    k.box(
      x + (side * half) / 2,
      eaves + r / 2,
      z + 0.056,
      Math.hypot(half, r) + 0.07,
      0.162,
      0.159,
      plain ? stone : red,
      0,
      0,
      -side * Math.atan2(r, half)
    )
  }
  if (!plain) k.box(x, 3.25, z + 0.03, half * 2, 0.16, 0.076, red)
  opening(k, x, 4.03, z, big ? 1.34 : 1.05, big ? 1.76 : 1.43, 2)
  opening(k, x - hand * 0.68, 0.81, 0, big ? 1.86 : 1.58, 1.53, 3)
  if (hand) opening(k, x + hand * (wide * 0.32), 0.05, 0, 0.91, 2.07, 1, true)
}

function tower(k: Kit) {
  k.box(0, 7.09, -1.43, 3.32, 7.17, 3.85, gault)
  for (const y of [5.06, 7.7, 10.3]) k.box(0, y, -1.43, 3.55, 0.175, 4.09, red)
  for (const side of [-1, 1]) {
    k.box(side * 1.45, 7.15, 0.525, 0.21, 6.84, 0.18, stone)
    k.box(side * 0.72, 9.04, 0.532, 1.04, 1.8, 0.13, red)
    k.box(side * 0.72, 9.04, 0.59, 0.815, 1.58, 0.06, gault)
  }
  opening(k, 0, 5.58, 0.499, 1.36, 1.44, 2)
  opening(k, 0, 0.05, 0, 1.41, 2.3, 1, true)
  k.at(0, 0, -1.43, 0, () =>
    pitched(k, {
      w: 1.66,
      d: 1.93,
      eaves: 10.67,
      ridge: 13.19,
      wall: gault,
      finish: slate,
      hips: [1.6, 1.6],
      over: 0.13,
      trim: '#514e47',
    })
  )
}

function range(
  k: Kit,
  site: Feature,
  front: number,
  depth: number,
  profile: string,
  doors: string,
  stacks: number[]
) {
  const main = site.id === 'w105301820'
  const plain = site.id === 'w171039453'
  walls(k, site, eaves, ({ w }, base, i) => {
    k.box(0, (eaves + base) / 2, -0.08, w + 0.02, eaves - base, 0.16, gault)
    k.box(0, 0.39, 0.014, w, 0.135, 0.052, blue)
    k.box(0, 3.18, 0.01, w, 0.15, 0.046, plain ? stone : blue)
    if (i !== front) {
      const bays = Math.floor(w / 3.25)
      for (let b = 0; b < bays; b++) {
        const x = ((b + 0.5) / bays - 0.5) * w
        glazed(k, x, 0.91, 1.24, 1.43, { transom: 0.72, lintel: red })
        if (w > 12) glazed(k, x, 3.68, 1, 0.93)
      }
      return
    }
    const roof = {
      w: w / 2,
      d: depth / 2,
      eaves,
      ridge,
      wall: gault,
      finish: slate,
      over: 0.08,
      verge: 0.11,
      trim: '#76675d',
    }
    k.at(0, 0, -depth / 2, 0, () => pitched(k, roof))
    if (main) {
      // Two deep rear returns on the Hills Road range, edges 4 and 6.
      for (const [x, width, deep] of [
        [-w / 2 + 4.76, 9.52, 14.68],
        [w / 2 - 4.14, 8.28, 15.06],
      ])
        k.at(x, 0, -(depth / 2 + deep) / 2, Math.PI / 2, () =>
          pitched(k, { ...roof, w: (deep - depth / 2) / 2, d: width / 2, ridge: 8.42 })
        )
    }
    const step = w / profile.length
    for (let index = 0; index < profile.length; index++) {
      if (profile[index] === 'T') tower(k)
      else
        gable(
          k,
          (index + 0.5) * step - w / 2,
          step,
          profile[index] === 'L',
          plain,
          doors[index] === 'L' ? -1 : doors[index] === 'R' ? 1 : 0
        )
    }
    for (const at of stacks) {
      const x = step * at - w / 2
      k.box(x, ridge - 0.15, -depth / 2, 1.17, 2.73, 0.72, gault)
      k.box(x, ridge + 1.11, -depth / 2, 1.34, 0.2, 0.88, red)
      for (const s of [-1, 1]) k.cyl(x + 0.29 * s, ridge + 1.4, -depth / 2, 0.127, 0.15, 0.43, '#895844', 6)
    }
  })
}

export default {
  homes: {
    w105301820: (k, site) => range(k, site, 5, 9.29, 'LSSLSSTSSLSSL', 'RLRLRL.RLRLRL', [1, 3, 5, 8, 10, 12]),
    w171038691: (k, site) => range(k, site, 0, 9.14, 'LSSSLLSSSL', 'RLRL..RLRL', [1, 3, 5, 7, 9]),
    w171039453: (k, site) => range(k, site, 0, 8.67, 'SSSSS', 'LRLRL', [1, 3, 4.8]),
  },
} satisfies Place
