import type { Feature } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { coat, face, panel } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, gardenWall, glazed, pave, pitched, sheet, walls, type P3 } from '../placeParts'
import plan, { front, piers, radius, yaw } from './plans/royalAlbertHomes'

// Royal Albert Homes. Historic England 1349070, amended 1 March 2020.
// https://historicengland.org.uk/listing/the-list/list-entry/1349070
// The listing and the council's June 2013 Brooklands Avenue appraisal
// (pp. 41–42) give two levels and gabled upper lights despite the one
// level in the regional OSM tags. No EA fit here. Heights, colours, bond,
// secondary elevations and the rear range are estimates. Private homes.
// The clock described as missing is visible in Keith Edkins, 13 Nov 2007
// https://www.geograph.org.uk/photo/611563 and N Chadwick, 3 Mar 2023
// https://www.geograph.org.uk/photo/7646207. Details, also N Chadwick:
// https://www.geograph.org.uk/photo/6462947 28 Oct 2018, bay and arches
// https://www.geograph.org.uk/photo/6729488 29 Nov 2019, north end
// https://www.geograph.org.uk/photo/7915168 29 Jul 2023, Brooklands Avenue
const gault = coat('gault:#b5ae96:#928b79:0.63')
const returns = 'stock:#fffef4:#908876:0.63'
const red = 'brick:#ca876a'
const blue = 'stock:#5e6b88'
const slate = 'slate:#a1acbf'
const stone = 'portland:#dfddcd'
const frame = '#cfbf9f'
const glass = 'glass:#354252'
const eaves = 4.25
const ridge = 7.72

/** Two pointed lights in the attic, three over three below. */
function opening(k: Kit, x: number, y: number, z: number, w: number, h: number, lights: number, door = false) {
  const rise = w * 0.24
  const half = w / 2
  const pane = door ? '#18264b' : glass
  const top = y + h
  k.box(x, y + h / 2, z + 0.044, w, h, 0.04, pane)
  // Two shallow curves rise to a point. Alternate dark and red groups
  // of voussoirs above the pale inner dressings.
  const crown = (t: number) => rise * (1 - t * (0.54 + 0.46 * t))
  for (const side of [-1, 1]) {
    k.box(x + side * (half + 0.035), y + h / 2, z + 0.068, 0.086, h, 0.155, stone)
    const at = (t: number, out: number, dz: number): P3 => [
      x + side * t * (half + out * 0.82),
      top + crown(t) + out * (1 - 0.51 * t),
      z + dz,
    ]
    for (let i = 0; i < 4; i++) {
      const a = i / 4,
        b = (i + 1) / 4
      k.tri([x, top, z + 0.064], at(a, 0, 0.064), at(b, 0, 0.064), pane)
      sheet(k, [at(a, 0, 0.064), at(b, 0, 0.064), at(b, 0, 0.145), at(a, 0, 0.145)], stone)
      sheet(k, [at(a, 0, 0.145), at(b, 0, 0.145), at(b, 0.09, 0.12), at(a, 0.09, 0.12)], stone)
      sheet(k, [at(a, 0.09, 0.12), at(b, 0.09, 0.12), at(b, 0.31, 0.04), at(a, 0.31, 0.04)], i % 2 ? blue : red)
    }
  }
  if (door) {
    for (const s of [-1, 0, 1]) k.box(x + s * w * 0.25, y + h / 2, z + 0.068, 0.025, h, 0.01, '#101935')
    k.box(x + w * 0.36, y + 0.94, z + 0.095, 0.07, 0.07, 0.106, 'metal:#ac8c55')
  } else {
    for (let m = 1; m < lights; m++) {
      const at = w * (m / lights - 0.5)
      const up = crown(Math.abs(at / half))
      k.box(x + at, y + (h + up) / 2, z + 0.092, 0.06, h + up, 0.065, frame)
    }
    if (lights === 3) k.box(x, y + h * 0.78, z + 0.094, w, 0.056, 0.07, frame)
    k.box(x, y - 0.05, z + 0.06, w + 0.29, 0.1, 0.204, stone)
  }
}

/** The smaller gables sit on the cornice. Larger ones project forward. */
function gable(k: Kit, x: number, half: number, high: number, z: number, foot: number) {
  const shoulder = high - half * 1.48
  const l = x - half,
    r = x + half
  const wall: P3[] = [
    [l, foot, z],
    [r, foot, z],
    [r, shoulder, z],
    [x, high, z],
    [l, shoulder, z],
  ]
  // Keep horizontal courses and the same phase on both sides of a window.
  face(
    k,
    wall,
    gault,
    wall.map(([u, y]) => [u, y])
  )
  const back = -Math.min(4.5, ((high - eaves) * 4.5) / (ridge - eaves))
  for (const s of [-1, 1]) {
    const edge = x + s * half
    // Fan from the front shoulder so a deep projecting wall never
    // triangulates across the return at the foot of the roof.
    const cheek: P3[] = [
      [edge, shoulder, z],
      [edge, foot, z],
      [edge, foot, 0],
      [edge, eaves, 0],
      [edge, shoulder, back],
    ]
    face(
      k,
      cheek,
      gault,
      cheek.map(([, y, v]) => [edge + s * (z - v), y])
    )
    // Run the slate courses parallel to the short eaves, up to the ridge.
    const roof: P3[] = [
      [edge, shoulder, back],
      [edge, shoulder, z],
      [x, high, z],
      [x, high, back],
    ]
    sheet(k, s < 0 ? roof : [roof[1], roof[0], roof[3], roof[2]], slate)
    k.box(
      x + (s * half) / 2,
      (shoulder + high) / 2,
      z + 0.028,
      Math.hypot(half, high - shoulder) + 0.06,
      0.083,
      0.105,
      '#61564c',
      0,
      0,
      -s * Math.atan(1.48)
    )
  }
  if (foot > 0)
    sheet(
      k,
      [
        [l, foot, 0],
        [r, foot, 0],
        [r, foot, z],
        [l, foot, z],
      ],
      stone
    )
  if (high > ridge)
    sheet(
      k,
      [
        [l, shoulder, back],
        [x, high, back],
        [r, shoulder, back],
      ],
      returns
    )
}

/** Clock and steep square cap, just north of the paired doors. */
function tower(k: Kit) {
  const dial = 6.72
  k.box(1.55, 4.08, -0.7, 2.3, 8.48, 2.3, returns)
  panel(k, 0.4, 2.7, -0.13, 8.32, 0.462, gault)
  for (const y of [2.2, 3.57, 5.35, 7.7]) k.box(1.55, y, -0.7, 2.34, 0.102, 2.34, red)
  k.box(1.55, 7.86, -0.7, 2.58, 0.14, 2.58, stone)
  k.at(1.55, 0, -0.7, 0, () =>
    pitched(k, {
      w: 1.16,
      d: 1.16,
      eaves: 8.37,
      ridge: 12.82,
      wall: returns,
      finish: slate,
      hips: [1.15, 1.15],
      over: 0.09,
      trim: '#413f3a',
    })
  )
  const iron = 'metal:#423f3a'
  k.box(1.55, 13.35, -0.7, 0.043, 1.16, 0.043, iron)
  k.box(1.55, 13.46, -0.7, 0.74, 0.04, 0.04, iron)
  k.box(1.55, 3.09, 0.54, 0.41, 6.18, 0.26, stone)
  k.cyl(1.55, dial, 0.55, 0.59, 0.59, 0.21, stone, 24, Math.PI / 2)
  k.cyl(1.55, dial, 0.66, 0.48, 0.48, 0.023, '#f4f3ef', 24, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * i) / 6
    k.box(1.55 + 0.41 * Math.sin(a), dial + 0.41 * Math.cos(a), 0.68, 0.045, 0.116, 0.01, '#292932', 0, 0, -a)
  }
  k.box(1.72, dial - 0.09, 0.7, 0.41, 0.034, 0.02, '#191c25', 0, 0, -0.49)
  k.box(1.69, dial - 0.04, 0.72, 0.32, 0.055, 0.02, '#191c25', 0, 0, -0.28)
}

function entrance(k: Kit) {
  const x = -1.45,
    z = 0.58
  gable(k, x, 2.1, 9.4, z, -0.12)
  for (const side of [-1, 1]) opening(k, x + 1.04 * side, 0.04, z, 1.24, 2.13, 1, true)
  for (const [y, w] of [
    [2.25, 4.2],
    [3.57, 4.2],
    [5.35, 4.2],
    [7.2, 2.91],
    [8.42, 1.25],
  ])
    k.box(x, y, z + 0.014, w, 0.11, 0.04, red)
  // The three-sided oriel projects over the pier between the two doors.
  k.box(x, 3.46, z + 0.32, 1.56, 0.2, 0.81, stone)
  k.cyl(x, 3.06, z + 0.51, 0.37, 0.37, 0.15, stone, 16, Math.PI / 2)
  k.cyl(x, 3.06, z + 0.59, 0.24, 0.24, 0.04, 'metal:#aa8647', 16, Math.PI / 2)
  k.box(x, 4.39, z + 0.35, 1.53, 1.74, 0.68, stone)
  k.at(x, 0, z + 0.7, 0, () => glazed(k, 0, 3.62, 1.34, 1.52, { frame, transom: 0.71 }))
  for (const s of [-1, 1])
    k.at(x + s * 0.775, 0, z + 0.35, (s * Math.PI) / 2, () =>
      glazed(k, 0, 3.62, 0.62, 1.52, { frame, lights: 1, transom: 0.71 })
    )
  k.at(x, 0, z + 0.36, 0, () =>
    pitched(k, {
      w: 0.83,
      d: 0.42,
      eaves: 5.36,
      ridge: 6.75,
      hips: [0.53, 0.53],
      finish: slate,
      wall: returns,
      over: 0.035,
      trim: '#514e47',
    })
  )
  tower(k)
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
    panel(k, -w / 2, w / 2, base, eaves, 0, gault, 0, 0.79, 1)
    k.box(0, 0.59, 0.014, w, 0.19, 0.052, red)
    k.box(0, 3.57, 0.01, w, 0.15, 0.046, plain ? stone : red)
    if (!plain) {
      k.box(0, 2.22, 0.01, w, 0.09, 0.046, red)
      k.box(0, 2.31, 0.01, w, 0.09, 0.046, blue)
      k.box(0, 3.7, 0.01, w, 0.09, 0.046, blue)
    }
    // The south end of the long range faces Brooklands Avenue across
    // the narrow courtyard entrance. Two gables continue around the turn.
    if (main && i === 4) {
      for (const x of [-2.42, 2.42]) {
        gable(k, x, 2.03, 8.39, 0.29, 3.52)
        opening(k, x, 3.73, 0.29, 1.15, 1.58, 2)
        opening(k, x, 0.77, 0, 1.54, 1.42, 3)
      }
      return
    }
    if (i !== front) {
      const bays = Math.floor(w / 3.25)
      for (let b = 0; b < bays; b++) {
        const x = ((b + 0.5) / bays - 0.5) * w
        k.at(x, 0, 0.032, 0, () => {
          glazed(k, 0, 0.91, 1.24, 1.43, { transom: 0.72, lintel: red })
          if (w > 12) glazed(k, 0, 3.26, 1, 0.77)
        })
      }
      return
    }
    const roof = {
      w: w / 2,
      d: depth / 2,
      eaves,
      ridge,
      wall: returns,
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
      const kind = profile[index]
      if (kind === 'T') {
        entrance(k)
        continue
      }
      const x = (index + 0.5) * step - w / 2 - (main ? 0.78 : 0)
      const big = kind === 'L'
      if (kind !== '-') {
        const z = big ? 0.39 : 0.24
        gable(k, x, big ? 1.85 : 0.87, big ? 8.53 : 6.22, z, 3.52)
        opening(k, x, 3.73, z, big ? 1.15 : 0.91, big ? 1.58 : 1.08, 2)
      }
      opening(k, x, 0.77, 0, 1.54, 1.42, 3)
      const hand = doors[index] === 'L' ? -1 : doors[index] === 'R' ? 1 : 0
      if (hand) opening(k, x + hand * step * (main ? 0.49 : 0.32), 0.04, 0, 1.03, 2.08, 1, true)
    }
    for (const at of stacks) {
      const x = step * at - w / 2
      k.box(x, ridge - 0.15, -depth / 2, 1.17, 2.73, 0.72, returns)
      k.box(x, ridge + 1.11, -depth / 2, 1.34, 0.2, 0.88, red)
      for (const s of [-1, 1]) k.cyl(x + 0.29 * s, ridge + 1.4, -depth / 2, 0.127, 0.15, 0.43, '#895844', 6)
    }
  })
}

// Match the two edges of the existing path w171039454 and the back
// of the Hills Road walk w1472002915 on either side of its bend.
// The two gates are visible in 611563. The curve around the trees
// and the extent of gravel hidden behind parked cars are estimates.
function drive(k: Kit) {
  const path = (u: number) => front(u, 1.962489 + 0.022578 * u)
  const inner = (u: number) => front(u, 0.322071 + 0.022578 * u)
  const walk = (u: number) => front(u, u < 3.73 ? 11.521057 + 0.026113 * u : 11.719564 - 0.027099 * u)
  pave(
    k,
    [
      walk(-10.12),
      front(-10.12, 8.1),
      front(-8.15, 4.03),
      path(-7.95),
      path(8.72),
      walk(8.72),
      walk(5.76),
      front(5.66, 6.1),
      front(4.92, 5.45),
      front(-5.35, 5.45),
      front(-6.91, 7.19),
      walk(-7.24),
    ],
    -0.023,
    'aggregate:#b7a48b'
  )
  // The existing path already reaches the paired doors and the two
  // southernmost doors. Bridge just the four remaining grass gaps.
  for (const u of [-7.61, 6.05, 15.23, 24.4]) {
    const a = u - 0.68,
      b = u + 0.68
    pave(k, [front(a, 0), front(b, 0), inner(b), inner(a)], -0.023, 'pavers:#cec3b2')
  }
}

export default {
  *paint(k) {
    drive(k)
    yield
    const rail = 'metal:#312f2c'
    for (const [, line, depth, height] of plan.walls) {
      gardenWall(k, line, 0.54, 'stock:#c1b9aa:#80796b:0.68', 'brick:#a77358', depth)
      along(k, line, 2.45, (size, i, last) => {
        for (const h of [0.74, 0.97]) k.box(0, h, 0, size, 0.034, 0.034, rail)
        const post = (x: number) => {
          k.box(x, 0.825, 0, 0.045, 0.45, 0.045, rail)
          k.box(x, height - 0.055, 0, 0.078, 0.078, 0.045, rail, 0, 0, Math.PI / 4)
        }
        // Set the finials just inside the ends, clear of the gate piers.
        post(-size / 2 + (i === 0 ? 0.07 : 0))
        if (last) post(size / 2 - 0.07)
      })
      yield
    }
    for (const p of piers) {
      const [x, z] = front(...p)
      terrain(k, () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, 0.48, 0, 2 * radius, 1.32, 2 * radius, stone)
          for (const a of [-radius, radius]) {
            k.tri([-a, 1.14, a], [a, 1.14, a], [0, 1.5, a], stone)
            sheet(
              k,
              [
                [a, 1.14, a],
                [a, 1.14, -a],
                [0, 1.5, -a],
                [0, 1.5, a],
              ],
              'stone:#847e71'
            )
          }
        })
      )
    }
  },
  homes: {
    w105301820: (k, site) => range(k, site, 5, 9.29, '-LSSSSTSSSSL-', '.L.L.L.R.R.R.', [1, 3, 5, 8, 10, 12]),
    w171038691: (k, site) => range(k, site, 0, 9.14, 'LSSSLLSSSL', 'RLRL..RLRL', [1, 3, 5, 7, 9]),
    w171039453: (k, site) => range(k, site, 0, 8.67, 'SSSSS', 'LRLRL', [1, 3, 4.8]),
  },
} satisfies Place
