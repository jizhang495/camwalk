import type { Feature, Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import { gauged } from '../bridgeLaneParts'
import { chimney } from '../cranmerParts'
import { pitch, plate, rect, wall } from '../magdaleneRiver'
import { pantiles } from '../memorialCourt'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { leaf, pierced, type Hole } from '../quaysideParts'
import { at, origin, pier, yaw } from './plans/dittonHighStreet'

// 38–48 High Street, Fen Ditton. Two views taken on 25 August 2022, looking east
// past the war memorial and across the drive beside the King's Head.
// https://www.geograph.org.uk/photo/7349960 and https://www.geograph.org.uk/photo/7350777
// The parish appraisal (§§7.24–25) identifies gault, plain tiles and the pantiled outshut.
// https://fenditton-pc.gov.uk/wp-content/uploads/simple-file-list/Other-Documents/Reports/Fen_Ditton_Conservation_Area.pdf#page=12
const brick = 'mixedStock:#c7c8c9:#a29885:0.37',
  header = 'stock:#cecbc3',
  dark = 'stock:#8b8781',
  whitewash = 'paintedStock:#eae8dc',
  white = 'enamel:#f0f0eb',
  black = 'enamel:#242423',
  lead = 'metal:#808486',
  tile = 'agedClay:#54443a'

type Light = 'bars' | 'plain' | 'transom' | 'open'
function casement(k: Kit, o: Hole, style: Light, seed: number) {
  const { x, sill, w, h, arch = 0 } = o
  const height = h - arch,
    y = sill + height / 2
  if (arch) gauged(k, o, header, 0.204)
  // Deep curtains in the reveals, with the right-hand leaf of No. 44 ajar.
  panel(k, x, y + arch / 2, -0.168, w + 0.016, h + 0.017, '#24252a')
  windowGlass(k, x, y, -0.113, w, height, seed, sill < 2)
  if (seed % 3 !== 1) {
    for (const s of [-1, 1]) {
      panel(k, x + s * w * 0.404, y, -0.104, w * 0.168, height, seed % 2 ? '#888983' : '#686262')
      panel(k, x + s * w * 0.365, y, -0.1, w * 0.028, height, '#545454')
    }
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.036), y, -0.068, 0.073, height, 0.085, white)
    k.box(x, y + s * (height / 2 - 0.033), -0.067, w - 0.137, 0.067, 0.082, white)
  }
  k.box(x, y, -0.062, 0.057, height - 0.115, 0.064, white)
  if (style === 'bars') {
    for (const sign of [-1, 1]) k.box(x, y + (sign * height) / 6, -0.082, w - 0.129, 0.022, 0.041, white)
  } else if (style === 'transom') {
    k.box(x, sill + height * 0.718, -0.074, w - 0.127, 0.063, 0.058, white)
  } else if (style === 'open') {
    panel(k, x + w * 0.23, y, -0.091, w * 0.44, height - 0.11, '#202129')
    const wide = w / 2 - 0.09
    k.at(x + w / 2 - 0.066, 0, -0.037, 0.78, () =>
      leaf(k, -wide / 2, y, 0, wide, height - 0.131, 1, 1, white, 0.038)
    )
  }
  k.box(x, sill - 0.028, 0.005, w + 0.131, 0.067, 0.248, white)
}

function entry(k: Kit, o: Hole, colour: string) {
  const { x, sill, w, h, arch = 0 } = o
  gauged(k, o, header, 0.211)
  const y = sill + h / 2
  panel(k, x, y, -0.165, w + 0.014, h + 0.008, '#34302a')
  k.box(x, y - arch / 2, -0.13, w - 0.058, h - arch, 0.067, colour)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.025), y - arch / 2, -0.099, 0.052, h - arch, 0.08, white)
    for (const level of [0.237, 0.714]) {
      const a = x + s * w * 0.209,
        b = sill + level * (h - arch)
      panel(k, a, b, -0.092, w * 0.321, h * 0.348, '#2c2c29')
      k.box(a, b, -0.084, w * 0.301, h * 0.336, 0.018, colour)
    }
  }
  k.box(x, sill + 0.937, -0.069, 0.221, 0.048, 0.048, 'metal:#b79b62')
  k.box(x + w * 0.376, sill + 1.053, -0.064, 0.044, 0.068, 0.071, 'metal:#9a8145')
  k.box(x, (sill - 0.282) / 2, 0.063, w + 0.163, sill + 0.271, 0.412, dark)
  k.box(x, sill - 0.029, 0.073, w + 0.221, 0.063, 0.428, 'stone:#ac9e86')
}

// Surveyed frontage divisions and projected casements, from west to east.
// The red door of No. 48 belongs to the splayed face of the outshut.
const divisions = [2.044, 4.113, 8.766, 12.925, 16.46, 20.037, 23.66]
const fronts: { x: number; w: number; lower: Light; upper: Light; door?: [number, string] }[] = [
  { x: 3.024, w: 0.973, lower: 'bars', upper: 'bars' },
  { x: 7.574, w: 1.045, lower: 'plain', upper: 'bars', door: [6.265, '#dedfd7'] },
  { x: 10.137, w: 1.097, lower: 'plain', upper: 'open', door: [11.771, '#455c52'] },
  { x: 14.948, w: 1.073, lower: 'transom', upper: 'transom', door: [13.524, '#e0e1da'] },
  { x: 17.393, w: 1.081, lower: 'bars', upper: 'bars', door: [19.053, '#5b3e35'] },
  { x: 22.364, w: 1.033, lower: 'bars', upper: 'plain', door: [20.961, '#bcb7ab'] },
]
function front(k: Kit, i: number, l: number, r: number) {
  const { x, w, lower, upper, door } = fronts[i]
  const down: Hole = { x, sill: i ? 1.002 : 1.09, w, h: i ? 1.17 : 1.089, arch: 0.064 }
  const up: Hole = { x: x - 0.052, sill: 3.459, w, h: 1.051 }
  const holes = [down, up]
  if (door) {
    const o = { x: door[0], sill: 0.147 + i * 0.024, w: 0.826, h: 2.012, arch: 0.072 }
    holes.push(o)
    entry(k, o, door[1])
  }
  if (i === 1) {
    const o = { x: 4.571, sill: 1.09, w: 0.771, h: 1.089, arch: 0.064 }
    holes.push(o)
    casement(k, o, 'bars', 9)
  }
  pierced(k, rect(l, -0.288, r, 4.916), holes, brick, 0.166)
  casement(k, down, lower, 4 + i)
  casement(k, up, upper, 2 * i + 3)
  const mid = (l + r) / 2
  // Repaired base courses and a cast-iron gutter running under the tiles.
  panel(k, mid, -0.049, 0.009, r - l, 0.398, 'stock:#999587')
  k.box(mid, 4.816, 0.101, r - l, 0.146, 0.176, '#503e34')
  k.box(mid, 4.824, 0.203, r - l, 0.111, 0.091, black)
  if (i === 0 || i === 2 || i === 4 || i === 5) {
    const u = i === 5 ? r - 0.062 : l + 0.056
    k.cyl(u, 2.393, 0.073, 0.044, 0.044, 4.805, black, 7)
    for (const y of [0.341, 2.571, 4.518]) k.box(u, y, 0.049, 0.124, 0.042, 0.151, black)
    k.rod(u, 4.669, 0.072, u, 4.799, 0.201, 0.045, black, 6)
  }
}

const back = -6.321,
  ridge = -3.14
function range(k: Kit, i: number, l: number, r: number) {
  k.at(0, 0, -0.053, 0, () => front(k, i, l, r))
  wall(k, [r, back], [l, back], (w) => {
    const light = { x: 0, sill: 3.314, w: 1.025, h: 0.916 }
    pierced(k, rect(-w / 2, -0.281, w / 2, 4.654), [light], brick, 0.165)
    casement(k, light, 'plain', i + 5)
    k.box(0, 4.498, 0.122, w, 0.113, 0.219, black)
  })
  for (const side of [-1, 1]) {
    const end = side === -1 ? l : r
    if (end === divisions[0] || end === divisions[6])
      k.at(end, 0, 0, (side * Math.PI) / 2, () => {
        const gable: Vec2[] = [
          [0.053 * side, -0.284],
          [-back * side, -0.284],
          [-back * side, 4.613],
          [-ridge * side, 6.75],
          [0.053 * side, 4.913],
        ]
        plate(k, gable, [], brick)
      })
  }
  const a = i === 0 ? l - 0.067 : l,
    b = i === 5 ? r + 0.066 : r
  for (const [eave, h] of [
    [0.147, 4.805],
    [back - 0.211, 4.481],
  ]) {
    pitch(
      k,
      [
        [a, h, eave],
        [b, h, eave],
        [b, 6.765, ridge],
        [a, 6.765, ridge],
      ],
      tile
    )
    if (i === 0 || i === 5) {
      const x = i === 0 ? a : b
      k.rod(x, h - 0.026, eave, x, 6.735, ridge, 0.058, '#8e7862', 5)
    }
  }
  k.rod(a, 6.765, ridge, b, 6.765, ridge, 0.074, '#845e4d', 7)
  // A few raised courses of lighter repairs stand proud towards the eaves.
  for (let j = 0; j < 2; j++) {
    const x = l + (r - l) * (0.211 + j * 0.519),
      t = 0.168 + ((i + j) % 3) * 0.039
    k.at(x, 4.805 + t * 1.96, 0.147 + t * (ridge - 0.147), 0, () =>
      pitch(
        k,
        [
          [-0.102, 0.032, 0],
          [0.102, 0.032, 0],
          [0.102, 0.093, -0.146],
          [-0.102, 0.093, -0.146],
        ],
        'agedClay:#75614a'
      )
    )
  }
  if (i === 1 || i === 3 || i === 5)
    chimney(
      k,
      [i === 5 ? r - 0.291 : r, ridge],
      [0.552, 1.031],
      [6.18, 7.663 - i * 0.03],
      brick,
      i === 1 ? 3 : 2
    )
}

// No. 48 has a lower return. Its brick cheek slopes up to the shared
// gable, while the eaves and whitewashed side turn through the drive.
function outshut(k: Kit) {
  const start: Vec2 = [0.032, -1.172],
    end: Vec2 = [divisions[0], -0.053]
  wall(k, start, end, (w) => {
    const window = { x: -0.544, sill: 1.064, w: 0.957, h: 1.142, arch: 0.067 }
    const door = { x: 0.583, sill: 0.158, w: 0.838, h: 2.045, arch: 0.074 }
    const ring: Vec2[] = [
      [-w / 2, -0.28],
      [w / 2, -0.28],
      [w / 2, 4.245],
      [-w / 2, 2.919],
    ]
    pierced(k, ring, [window, door], brick, 0.163)
    casement(k, window, 'bars', 6)
    entry(k, door, '#963732')
    k.rod(-w / 2, 2.922, 0, w / 2, 4.261, 0, 0.096, 'stone:#bdb296', 5)
    k.box(-w * 0.25, 0.002, 0.035, w / 2, 0.299, 0.075, '#353433')
    k.box(-w / 2, 2.772, 0, 0.286, 0.205, 0.289, header)
  })
  wall(k, [0.172, back], start, (w) => {
    k.box(0, 1.267, -0.115, w, 3.013, 0.23, whitewash)
    k.box(0, 0.012, 0, w, 0.303, 0.043, black)
    k.box(0, 2.682, 0.076, w + 0.16, 0.104, 0.171, black)
  })
  wall(k, [end[0], back], [0.172, back], (w) => {
    plate(
      k,
      [
        [-w / 2, 2.41],
        [w / 2, 2.41],
        [w / 2, 2.792],
        [-w / 2, 4.172],
      ],
      [],
      whitewash
    )
  })
  pantiles(
    k,
    [
      [-0.071, 2.696, back - 0.12],
      [-0.071, 2.696, -1.156],
      [2.056, 4.156, -0.053],
      [2.056, 4.156, back - 0.12],
    ],
    'pantile:#e99e7f'
  )
  k.box(1.989, 4.188, -3.257, 0.151, 0.141, 6.35, lead)
  k.box(pier[0], 1.087, pier[1], 0.36, 2.315, 0.398, whitewash)
  k.box(pier[0], 0.005, pier[1], 0.382, 0.328, 0.414, black)
  k.box(pier[0], 2.271, pier[1], 0.409, 0.052, 0.455, 'stone:#908271')
  // The two pots on this stack have visibly different colours and profiles.
  k.box(2.292, 6.986, ridge, 0.529, 1.521, 1.026, brick)
  for (const [y, w] of [
    [7.512, 0.596],
    [7.634, 0.666],
    [7.741, 0.726],
  ])
    k.box(2.292, y, ridge, w, 0.114, w + 0.489, header)
  k.cyl(2.292, 7.964, ridge - 0.267, 0.103, 0.131, 0.361, '#a05a41', 8)
  k.cyl(2.292, 8.121, ridge - 0.267, 0.126, 0.129, 0.047, '#8c503d', 8)
  k.box(2.292, 7.964, ridge + 0.267, 0.203, 0.337, 0.209, header)
  k.box(2.292, 8.131, ridge + 0.267, 0.229, 0.047, 0.239, '#735f50')
  k.rod(2.149, 6.909, ridge + 0.648, 2.149, 9.246, ridge + 0.648, 0.014, lead, 4)
  for (const y of [7.116, 7.296]) k.rod(2.149, y, ridge + 0.482, 2.149, y, ridge + 0.718, 0.014, lead, 4)
  k.rod(2.149, 9.246, ridge + 0.581, 2.149, 9.246, ridge + 1.128, 0.012, lead, 4)
  k.rod(2.149, 9.246, ridge + 0.813, 2.149, 9.158, ridge + 0.813, 0.018, black, 4)
  k.rod(1.964, 4.815, -4.645, 2.054, 4.815, -4.645, 0.068, whitewash, 8)
  k.rod(1.957, 4.815, -4.645, 2.061, 4.815, -4.645, 0.031, black, 7)
}

function rear(k: Kit, site: Feature, i: number, l: number, r: number) {
  // Low service ranges follow each surveyed tail. Their openings are estimates.
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  const ring: Vec2[] = [
    [r, back],
    ...site.points
      .slice(1, -1)
      .map(
        ([x, z]): Vec2 => [(x - origin[0]) * c - (z - origin[1]) * s, (x - origin[0]) * s + (z - origin[1]) * c]
      ),
    [i === 0 ? 0.172 : l, back],
  ]
  for (let j = 1; j < ring.length; j++) {
    wall(k, ring[j - 1], ring[j], (w) => {
      if (w > 2.75 && ring[j - 1][1] < -9 && ring[j][1] < -9) {
        const o = { x: 0, sill: 1.309, w: 1.136, h: 1.027 }
        pierced(k, rect(-w / 2, -0.164, w / 2, 2.829), [o], brick, 0.169)
        casement(k, o, 'plain', j)
      } else panel(k, 0, 1.315, 0, w, 3.03, brick)
      k.box(0, 2.799, 0, w + 0.035, 0.081, 0.119, lead)
    })
  }
  pitch(
    k,
    ring.map(([x, z]) => [x, 2.814, z]),
    'matte:#605e5b'
  )
}

function cottage(k: Kit, site: Feature, i: number) {
  // A common threshold datum keeps courses, ridge and gutter continuous
  // across the different foundation levels of these long plots.
  const lift = k.scope === 'building' ? 0 : k.ground(...at(11.654, 0)) - foundationLevel(site)
  k.at(origin[0], lift, origin[1], yaw, () => {
    const l = divisions[i],
      r = divisions[i + 1]
    range(k, i, l, r)
    rear(k, site, i, l, r)
    if (i === 0) outshut(k)
  })
}

export default {
  homes: {
    w677150663: (k, site) => cottage(k, site, 0),
    w677150664: (k, site) => cottage(k, site, 1),
    w677150665: (k, site) => cottage(k, site, 2),
    w677150666: (k, site) => cottage(k, site, 3),
    w677150667: (k, site) => cottage(k, site, 4),
    w677150668: (k, site) => cottage(k, site, 5),
  },
  *paint(k) {
    pave(
      k,
      [at(-6.94, -4.071), at(-3.978, -7.706), at(0.245, -7.87), at(0.076, -1.172), at(-1.919, -0.811)],
      -0.018,
      'looseGravel:#c3a989',
      gravelUV
    )
    yield
    pave(
      k,
      [
        at(-6.952, -4.068),
        at(-1.963, -0.978),
        at(0.053, -1.187),
        at(2.014, -0.12),
        at(23.694, -0.119),
        at(23.69, 1.94),
        at(2.432, 3.7),
        at(1.714, 3.187),
      ],
      -0.014,
      'asphalt:#aea9a2'
    )
  },
} satisfies Place
