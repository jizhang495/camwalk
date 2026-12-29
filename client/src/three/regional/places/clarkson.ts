import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { windowGlass } from '../../wallPanel'
import { finish, path } from '../adamsRoadParts'
import { leafDrift } from '../groveParts'
import type { Place } from '../placePainters'
import {
  boardFence,
  gardenWall,
  glazed,
  gravelUV,
  hedge,
  pave,
  sheet,
  shrub,
  walls,
  type P3,
} from '../placeParts'
import plan, { annexe, screen } from './plans/clarkson'

// Clarkson Close, Cockcroft Place and the school grounds between Clarkson Road, Grange Road and the Old
// Field of Trinity College: hedges, drives, terraces and the house of 1958 at the corner of the close.
//
// Seen: the hedge, the grass and the trees along Clarkson Road, 2012, 2022 and 2026:
//   https://www.geograph.org.uk/photo/2851735 https://www.geograph.org.uk/photo/7058818
//   https://www.geograph.org.uk/photo/8297971
//   The lawns, fences and paths of Cockcroft Place, about 2025: https://www.rightmove.co.uk/properties/174693254
//   3 Clarkson Road by Trevor Dannatt, 1958, listed grade II, October 2021 and undated:
//   https://commons.wikimedia.org/wiki/File:3_Clarkson_Road,_Cambridge.jpg
//   https://www.modernism-in-metroland.co.uk/clarkson-road.html
//   https://britishlistedbuildings.co.uk/101390957-3-clarkson-road-cambridge-newnham-ward
// Measured: trees, tall hedges and the outbuildings, height survey of 11 December 2019.
// Estimates: heights and gaps of the other hedges, every drive, the shrubs, the chimney and the garden
// sides of the house of 1958, which the photographs do not show.
const gravel = 'aggregate:#c2ad8a',
  tarmac = 'asphalt:#a9a6a0',
  flags = 'flags:#cbc4b5',
  under = -0.034
const boards = finish('plank:#8d877e'),
  blocks = 'concreteBlock:#707679',
  white = 'concreteBlock:#f1eee3',
  lead = 'matte:#6d7072',
  dark = '#3a3430',
  pale = '#d9d3c6'

// Smb1001, 16 October 2021. The entrance face is silvered, the narrow
// return darker. Estimate 125 mm boards from the high horizontal window.
function cladding(k: Kit, w: number, bottom: number, top: number, east: boolean) {
  const n = Math.round(w / 0.125)
  const palette = east
    ? ['#655e5c', '#494345', '#706968', '#585252']
    : ['#c8c5bd', '#bab8b3', '#c1c2c1', '#c7c4bb', '#b5b1a7']
  // A dark backing shows through the gaps. The grain runs vertically,
  // with irregular staining at the feet of the boards.
  k.box(0, (bottom + top) / 2, -0.06, w, top - bottom, 0.12, east ? '#2e2928' : '#817e76')
  for (let i = 0; i < n; i++) {
    const x = w * (i / n - 0.5) + 0.003,
      r = x + w / n - 0.006,
      a: P3 = [x, bottom, 0.007],
      b: P3 = [r, bottom, 0.007],
      c: P3 = [r, top, 0.007],
      d: P3 = [x, top, 0.007]
    const tint = 'weatheredOak:' + palette[Math.floor(i * 1.618) % palette.length]
    const foot = 0.7 + 0.17 * Math.sin(i * 8.67),
      head = 1.12 + 0.11 * Math.cos(i * 5.03)
    k.tri(a, b, c, tint, undefined, [foot, foot + 0.08, head])
    k.tri(a, c, d, tint, undefined, [foot, head, head - 0.06])
  }
}

// The two tall windows on the darker east return have narrow opening
// lights above and below the main panes. The white frame clears the fascia.
function eastLight(k: Kit, x: number, glass: string) {
  const white = '#f3ebdc'
  k.box(x, 4.08, 0.024, 1.02, 2.55, 0.034, dark)
  for (const s of [-1, 1]) k.box(x + 0.431 * s, 4.08, 0.073, 0.064, 2.46, 0.082, white)
  for (const y of [2.89, 3.34, 4.9, 5.27]) k.box(x, y, 0.076, 0.81, 0.068, 0.087, white)
  windowGlass(k, x, 3.115, 0.049, 0.81, 0.426, 2, true, 'glass:#a6b2b3')
  windowGlass(k, x, 4.12, 0.049, 0.81, 1.54, 3, false, glass)
  windowGlass(k, x, 5.085, 0.049, 0.81, 0.35, 4, false, 'glass:#c5d3d2')
  k.box(x, 2.83, 0.09, 1, 0.032, 0.14, 'metal:#8c8270')
}

// The bronze-framed link reflects the garden on the east and the lighter
// drive on the north. The high strip continues round the upper corner.
const glassTints = {
  link: ['#465751', '#3b4742', '#5e6964'],
  entry: ['#80958b', '#647977', '#958e78'],
  high: ['#9baca9', '#abb5aa', '#a2aa9c'],
}
function ribbon(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  lights: number,
  side: keyof typeof glassTints = 'high'
) {
  const low = side !== 'high',
    bar = low ? 0.052 : 0.06,
    pitch = (w - bar) / lights,
    frame = low ? '#9f8b78' : dark,
    panes = glassTints[side]
  for (const v of [y + bar / 2, y + h - bar / 2]) k.box(x, v, 0.033, w, bar, 0.068, frame)
  for (let j = 0; j <= lights; j++) {
    const u = x + (j - lights / 2) * pitch
    k.box(u, y + h / 2, 0.032, bar, h - 2 * bar, 0.065, frame)
    if (low) k.box(u, y + h / 2, 0.073, 0.024, h - 2 * bar, 0.017, '#4b4035')
    if (j < lights)
      windowGlass(k, u + pitch / 2, y + h / 2, 0.021, pitch, h - bar, j + 2, low, 'glass:' + panes[j % 3])
  }
}

// From the gap in the roadside hedge, round the lawn to the entrance.
// Both surfaces share the bend. Keep the gravel running to the white wall.
const border: Vec2[] = [
  [-899.4, -543.8],
  [-900.2, -541.8],
  [-900.75, -540.1],
  [-901.85, -537.4],
  [-903.15, -534.8],
  [-905.1, -532.7],
]
const lawn: Vec2[] = [
  [-921.6, -536.2],
  [-914, -537.3],
  [-909.1, -536.7],
  [-907.4, -537],
  [-906.6, -537.35],
  [-906.15, -537.7],
  [-905.9, -538.15],
  [-905.7, -538.9],
  [-905.65, -540.1],
  [-905.85, -541.45],
  [-905.9, -542.8],
  [-905.75, -544.1],
  [-904.95, -545.3],
  [-903.2, -546],
]
function entranceDrive(k: Kit) {
  pave(
    k,
    [
      [-902.8, -547.7],
      [-897.2, -546.6],
      ...border,
      [-905.4, -530.85],
      [-912.15, -531.95],
      [-912.38, -530.18],
      [-914.2, -530.5],
      [-914.1, -533.1],
      [-921, -534.45],
      ...lawn,
    ],
    under,
    'looseGravel:#b6a27e',
    gravelUV
  )
  pave(k, [...lawn, [-922.4, -553.3], [-926, -551.2], [-928.4, -537.1]], under, 'grass:#a2cc52')
  terrain(k, () => {
    leafDrift(k, border, 0.6, under + 0.005)
    leafDrift(k, lawn.slice(2, -1), 0.42, under + 0.005)
  })
}

const drives: [finish: string, outline: Vec2[]][] = [
  // West side of the close
  [
    tarmac,
    [
      [-937, -522.2],
      [-937.8, -517.8],
      [-951.7, -515.4],
      [-950.9, -520.4],
    ],
  ],
  [
    gravel,
    [
      [-939.7, -507.4],
      [-940.7, -501.6],
      [-953.1, -499.4],
      [-951.8, -505.8],
    ],
  ],
  // Forecourt of the new house at the end
  [
    gravel,
    [
      [-936.6, -486.4],
      [-940.4, -488],
      [-944, -488.8],
      [-954, -487.4],
      [-956.1, -480],
      [-957.4, -473.9],
      [-953.6, -472.9],
      [-952, -478.4],
      [-945.8, -476.8],
    ],
  ],
  [
    gravel,
    [
      [-929, -483.8],
      [-923, -482.5],
      [-923.5, -471.1],
      [-929, -471.9],
    ],
  ],
  [
    gravel,
    [
      [-913.3, -480.5],
      [-909.9, -479.7],
      [-909.4, -469.5],
      [-912.8, -470],
    ],
  ],
  // Along the flats beside the cars
  [
    tarmac,
    [
      [-896, -448.5],
      [-894, -478.5],
      [-889.7, -478.6],
      [-891, -448.5],
    ],
  ],
  [
    tarmac,
    [
      [-893.4, -486.4],
      [-892.8, -496.6],
      [-886.8, -496.8],
      [-887.4, -486.6],
    ],
  ],
]
const paths: [line: Vec2[], wide: number][] = [
  // Doors of the stairs to the path across the lawn
  [
    [
      [-876, -497.3],
      [-872.4, -497.1],
    ],
    1.7,
  ],
  [
    [
      [-879.2, -473.3],
      [-875.2, -473.1],
    ],
    1.7,
  ],
  [
    [
      [-880.2, -455.7],
      [-876.9, -455.6],
    ],
    1.7,
  ],
  [
    [
      [-881.6, -439.6],
      [-881.5, -441.2],
    ],
    1.7,
  ],
  [
    [
      [-893.9, -436.8],
      [-894.2, -441.7],
    ],
    1.7,
  ],
  [
    [
      [-809.7, -475.7],
      [-811.3, -475.8],
    ],
    1.7,
  ],
  [
    [
      [-809.8, -459.7],
      [-813.3, -459.9],
    ],
    1.7,
  ],
  // Byron House
  [
    [
      [-798.8, -445.6],
      [-801.6, -434.4],
      [-811.5, -432.6],
    ],
    1.8,
  ],
  [
    [
      [-817.8, -446.1],
      [-818.1, -448.5],
    ],
    2,
  ],
]

/** The house of 1958: boards over painted blocks, under a flat roof. */
function house(k: Kit, site: Feature) {
  const split = 2.5,
    top = 5.75,
    back = -0.22
  walls(k, site, top, ({ w }, base, i) => {
    k.box(0, (base + split) / 2, back - 0.1, w - 0.44, split - base, 0.2, blocks)
    cladding(k, w, split, top, i === 0)
    k.box(0, top + 0.04, -0.08, w + 0.08, 0.1, 0.28, lead)
    const at = (t: number) => (t - 0.5) * w
    const low = (paint: () => void) => k.at(0, 0, back, 0, paint)
    const plain = { frame: pale, sill: '' }
    if (i === 1) {
      // Entrance front, from its east end
      low(() => {
        glazed(k, at(0.085), 0.85, 0.55, 1.35, { ...plain, lights: 1 })
        const door = at(0.4)
        k.box(door, 1.16, 0.03, 1.15, 2.38, 0.08, dark)
        for (const s of [-1, 1]) k.box(door + s * 0.53, 1.17, 0.09, 0.074, 2.33, 0.06, '#58504b')
        for (let j = 0; j < 19; j++) k.box(door, 0.116 + j * 0.12, 0.09, 0.99, 0.073, 0.055, '#746d65', 0.3)
        k.box(door + 0.4, 1.07, 0.145, 0.025, 0.27, 0.045, 'metal:#b8b8ad')
        glazed(k, at(0.49), 1.05, 0.3, 1.1, { frame: dark, sill: '', lights: 1 })
      })
      glazed(k, at(0.285), split + 0.42, 0.22, 2.15, { frame: dark, sill: '', lights: 1 })
      ribbon(k, at(0.46), split + 1.55, 1.5, 0.8, 1)
      k.box(at(0.46), split + 1.95, 0.039, 1.42, 0.05, 0.057, dark)
      ribbon(k, at(0.885), split + 0.5, 2.96, 0.9, 3)
    } else if (i === 0) {
      eastLight(k, at(0.44), 'glass:#879f9e')
      eastLight(k, at(0.73), 'glass:#596760')
    } else if (i === 2) {
      // The strip runs on round the corner
      ribbon(k, at(0.13), split + 0.5, 2, 0.9, 1)
      low(() => glazed(k, at(0.6), 0.15, 3, 2.15, { ...plain, lights: 3 }))
    } else {
      low(() => {
        glazed(k, at(0.3), 0.15, 5, 2.15, { ...plain, lights: 5 })
        glazed(k, at(0.78), 0.85, 2.4, 1.4, { ...plain, lights: 3 })
      })
      for (const t of [0.17, 0.5, 0.83]) glazed(k, at(t), split + 0.7, 2.6, 1.6, { ...plain, lights: 3 })
    }
  })
  const flat = (ring: Vec2[], y: number): P3[] => ring.map(([x, z]) => [x, y, z])
  sheet(k, flat(site.points, top + 0.03), lead)
  // The upper floor oversails the blocks
  sheet(k, flat([...site.points].reverse(), split), boards)
  k.box(-917.2, top + 1.05, -526.5, 0.8, 2.2, 0.8, white, 0, 0.17)
  // Sides of the blocks, from the east round to the south, which another building covers
  const covered: Record<string, number[]> = {
    link: [2, 3],
    'link-south': [0],
    'annexe-north': [3],
    'annexe-south': [1],
  }
  for (const [name, ring, high] of annexe)
    walls(
      k,
      site,
      high,
      ({ w }, base, i) => {
        if (covered[name]?.includes(i)) return
        if (name.startsWith('annexe')) {
          k.box(0, high - 0.025, 0.02, w + 0.06, 0.09, 0.12, lead)
          cladding(k, w, base, high - 0.07, i === 0)
          // Towards the garden
          if (i === 2 && name !== 'annexe-north')
            glazed(k, 0, 0.15, 3.2, 2.1, { frame: pale, sill: '', lights: 4 })
          return
        }
        k.box(0, high - 0.14, 0.02, w + 0.06, 0.32, 0.12, 'matte:#9eabad')
        k.box(0, (base + 0.12) / 2, -0.05, w, 0.12 - base, 0.1, blocks)
        const front = name === 'link' && i === 1
        ribbon(k, 0, 0.12, w, high - 0.42, front ? 3 : Math.round(w / 0.85), front ? 'entry' : 'link')
      },
      ring
    )
  for (const [, ring, high] of annexe) sheet(k, flat(ring, high), lead)
}

// In the October 2021 view the two low boughs frame a gap above the roof.
// Their stems are out of shot. Root them inside the two roadside hedges,
// leaving the surveyed crowns and the open drive between the hedges alone.
function driveBoughs(k: Kit) {
  const next = rng(195810),
    bark = 'bark:#524536'
  const at = (x: number, y: number, z: number): P3 => [x, k.ground(x, z) + y, z]
  function fork(root: Vec2, bend: P3, split: P3, high: P3, low: P3, tip: P3, tint: string) {
    const [x, z] = root,
      elbow = at(x, 3.3, z),
      { tints, light = 1 } = foliage(tint)
    k.rod(...at(x, -0.06, z), ...elbow, 0.084, bark, 4)
    k.rod(...elbow, ...bend, 0.062, bark, 4)
    function spray(a: P3, b: P3, radius: number, count: number) {
      k.rod(...a, ...b, radius, bark, 4)
      // Even the outer triangle corner (along = 1.56) clears the drive.
      const floor = Math.max(k.ground(a[0], a[2]), k.ground(b[0], b[2])) + 2.76
      for (let i = 0; i < count; i++) {
        const t = (i + next()) / count,
          u = a[0] + t * (b[0] - a[0]),
          y = a[1] + t * (b[1] - a[1]),
          v = a[2] + t * (b[2] - a[2]),
          angle = 2.4 * i + next(0.75),
          c = Math.cos(angle),
          s = Math.sin(angle),
          reach = (0.62 + next(0.46)) * (1 - 0.24 * t),
          rise = Math.max((floor - y) / 1.56, next(1.21) - 0.53),
          roll = next(0.14) - 0.07
        leafCard(
          k,
          (across, along) => {
            // The stem enters the cutout left of centre. Set its foot on the rod.
            const side = across + 0.43 * (1 - along)
            return [
              u + reach * (c * along - s * side * 0.26),
              y + rise * along + roll * side,
              v + reach * (s * along + c * side * 0.26),
            ]
          },
          tints[i % tints.length],
          [0.55 * light, (0.86 + 0.23 * t) * light]
        )
      }
    }
    spray(bend, split, 0.044, 22)
    spray(bend, high, 0.027, 20)
    spray(split, low, 0.024, 20)
    spray(split, tip, 0.021, 26)
  }
  fork(
    [-904.55, -546.27],
    at(-904.1, 3.74, -544.65),
    at(-903.82, 3.63, -543.3),
    at(-904.75, 4.28, -543.26),
    at(-904.5, 3.1, -542.76),
    at(-902.98, 3.88, -542.5),
    '#51713d'
  )
  fork(
    [-896.9, -544.6],
    at(-899.08, 3.85, -541.1),
    at(-899.9, 3.54, -540.9),
    at(-900.62, 4.12, -541.2),
    at(-900.63, 3.15, -540.55),
    at(-901.39, 3.84, -541.55),
    '#759747'
  )
}

// The taller evergreen stands past the corner. Leave the louvred door
// and the path beside the end of the white screen clear.
function entranceBeds(k: Kit) {
  const shrubs: [x: number, z: number, w: number, h: number, tint: string][] = [
    [-915.45, -532, 2.55, 2.28, '#6a9b59'],
    [-916.9, -532.15, 1.98, 2.1, '#668859'],
    [-918.7, -532.9, 3.3, 2.85, '#d9c559'],
    [-918.6, -533.75, 2.05, 1.03, '#709447'],
    [-920.6, -533.1, 1.95, 1.58, '#8a9e45'],
    [-923.95, -533.3, 2.05, 3.78, '#365e40'],
    [-903.15, -531.05, 1.47, 1.6, '#6d875b'],
  ]
  absolute(k, () => {
    driveBoughs(k)
    // Uneven crowns on the garden side of the 2 m hedge beside Clarkson Close.
    for (const [x, z, w, h, tint] of [
      [-928.35, -531.1, 3.4, 3.8, '#4d6e3e'],
      [-927.85, -534.3, 3.2, 3.23, '#638048'],
    ] as const)
      leafyShrub(k, [x, k.ground(x, z) + 1.45, z], w, h, foliage(tint), { seed: z, cards: 64 })
    for (const [x, z, w, h, tint] of shrubs)
      leafyShrub(k, [x, k.ground(x, z) - 0.04, z], w, h, foliage(tint), { seed: x, cards: w > 3 ? 164 : 96 })
    // Arching straw-coloured clumps on the inside of the planting bed.
    const next = rng(113148068)
    for (let i = 1; i < border.length; i++) {
      const [x, z] = border[i - 1],
        [u, v] = border[i],
        n = Math.ceil(Math.hypot(u - x, v - z) / 0.52)
      for (let j = 0; j < n; j++) {
        const t = (j + 0.28 + next(0.44)) / n,
          a = x + (u - x) * t + 0.23 + next(0.41),
          b = z + (v - z) * t + next(0.28),
          h = 0.39 + next(0.32)
        clump(k, [a, k.ground(a, b) - 0.04, b], h, 0.78 + next(0.28), j % 2 ? '#f6e6bf' : '#ddcda5', {
          cards: 13,
          seed: next(6.28),
          spikes: j % 4 === 1,
          light: 1.35,
        })
      }
    }
    // Sparse fallen leaves on the lawn beyond the denser drift at its edge.
    const leaves = ['#cbb264', '#79512d', '#9e8038', '#a58652']
    for (let i = 0; i < 72; i++) {
      const x = -914 + next(7.55),
        z = -544.6 + next(6.6),
        y = k.ground(x, z) + under + 0.006,
        angle = next(2 * Math.PI),
        r = 0.033 + next(0.035),
        u = r * Math.cos(angle),
        v = r * Math.sin(angle)
      const a: P3 = [x - u, y, z - v],
        b: P3 = [x + u, y + 0.012, z + v],
        tint = leaves[i % leaves.length]
      k.tri(a, [x - 0.6 * v, y, z + 0.6 * u], b, tint)
      k.tri(a, b, [x + 0.5 * v, y, z - 0.5 * u], tint)
    }
  })
}

const greens = ['#5d7f45', '#6d8a4a', '#4f7140']
/** Evergreens along the foot of a wall. */
const beds: [from: Vec2, to: Vec2, n: number][] = [
  [[-876.2, -487], [-876, -490], 3],
  [[-879.8, -463.6], [-879.6, -466.4], 3],
  [[-880, -478], [-879.6, -476], 2],
  [[-868.8, -534], [-862.4, -533.8], 5],
  [[-845.4, -487], [-842, -486.4], 3],
  [[-796, -468], [-795, -477], 6],
  [[-801, -511], [-800.2, -523], 7],
  [[-845.6, -451.6], [-822, -448.4], 11],
  [[-874.5, -491.6], [-874.2, -495.1], 4],
  [[-877.6, -467.8], [-877.4, -471], 4],
  [[-878.5, -451.2], [-878.5, -453.8], 3],
]

// Five courses on the face seen from the drive. The vertical joint runs
// through every course a little past the middle of the white screen.
function screenWall(k: Kit) {
  const [, line, depth, height] = screen,
    [a, b] = line,
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    joint = w * 0.62,
    rise = height / 5
  gardenWall(k, line, height, 'concreteBlock:#bcb3a5', white, depth)
  absolute(k, () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      const point = (x: number, y: number): P3 => [x, k.ground(x, 0) + y, depth / 2 + 0.006]
      const next = rng(1958)
      for (const [start, end] of [
        [0, joint - 0.007],
        [joint + 0.007, w],
      ]) {
        for (let row = 0; row < 5; row++) {
          const bottom = row ? row * rise + 0.005 : -0.055,
            top = (row + 1) * rise - 0.005
          for (let x = start; x < end - 0.02; ) {
            const r = Math.min(end, x + (x === start && row % 2 ? 0.21 : 0.42)),
              p = point(x + 0.004, bottom),
              q = point(r - 0.004, bottom),
              s = point(r - 0.004, top),
              t = point(x + 0.004, top)
            const paint = 'castConcrete:#fbf5e7',
              light = 0.87 + next(0.17),
              foot = row ? light : 0.54 + next(0.25)
            k.tri(p, q, s, paint, undefined, [foot, foot, light])
            k.tri(p, s, t, paint, undefined, [foot, light, light])
            x = r
          }
        }
      }
    })
  )
}

const place: Place = {
  homes: { w113148068: house },
  *paint(k) {
    entranceDrive(k)
    yield
    entranceBeds(k)
    yield
    for (const [tint, outline] of drives) {
      pave(k, outline, under, tint)
      yield
    }
    // Two mapped ribbons end here at an angle. This squares off the tarmac before the gravel.
    pave(
      k,
      [
        [-937.4, -487.7],
        [-943.2, -488.7],
        [-943.6, -486.6],
        [-937.8, -485.6],
      ],
      under + 0.004,
      tarmac
    )
    path(
      k,
      [
        [-939.4, -489.1],
        [-950, -491.6],
        [-963.6, -494.2],
        [-972.6, -491],
        [-974.2, -483.6],
      ],
      2.8,
      under,
      gravel
    )
    yield
    for (const [line, wide] of paths) path(k, line, wide, under, flags)
    yield
    for (const [name, line, depth, height] of plan.walls) {
      const kind = name.split('-')[0]
      if (kind === 'fence') boardFence(k, line, height, '#87725a')
      else if (kind === 'white') screenWall(k)
      else hedge(k, line, height, depth, kind === 'beech' ? '#7f8f4a' : '#6a9150')
      yield
    }
    // House number, and the low block in front of the door
    const [a, b] = screen[1]
    rigid(k, k.ground(...b), () =>
      k.at(b[0], 0, b[1], yawOf(a, b), () => {
        k.sign(-0.35, 0.82, 0.13, 0.24, 0.32, '3', 'transparent', '#26282a', 0, {
          height: 0.88,
          border: false,
        })
        k.box(0.2, 0.16, 0.9, 2.6, 0.4, 0.35, white)
      })
    )
    yield
    for (const [[x, z], [X, Z], n] of beds) {
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1)
        shrub(k, x + (X - x) * t, z + (Z - z) * t, 0.62 + ((i * 5) % 4) * 0.12, greens[i % 3])
      }
      yield
    }
  },
}
export default place
