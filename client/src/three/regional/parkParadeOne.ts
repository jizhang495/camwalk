import type { Feature, Vec2 } from '../../geo'
import { sashWindow } from '../blocks/sashWindow'
import type { Pitch } from '../blocks/roofPitches'
import { roofHeight } from '../blocks/roofPitches'
import { foundationLevel, roofProfiles } from '../foundations'
import { rigid, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { yawOf } from '../streetPlan'
import { brickwork, dormer, iron, lead, red, slates, white } from './parkParade'
import {
  apron,
  bay,
  bush,
  depth,
  frontAt,
  garden,
  gardenWalls,
  house,
  sideApron,
  stack as flue,
  terrace,
  wallFrame,
} from './parkParadeOnePlan'
import { gardenWall, pave } from './placeParts'
import { door, onFace, skin } from './richmondParts'
import { cut, downpipe, reveal, ring, stack, type Hole } from './tenisonMasonry'
import { rooflight } from './tenisonTerraces'

// The painters of 1 Park Parade. Sources and dates are in parkParadeOnePlan.ts.
type P3 = [number, number, number]
const both = [-1, 1] as const
/** Front eaves and ridge are those of the terrace. The back is a storey and a half to its own eaves. */
const eaves = 6,
  ridge = 9.6,
  crestAt = 4,
  rearEaves = 6.9,
  over = 0.2
const pitch = (ridge - eaves) / (crestAt + over),
  rearPitch = (ridge - rearEaves) / (depth - crestAt + over)
const wingEaves = 4.9,
  wingRidge = 7
// Greyer than the rest of the row, as in the photographs of 2025.
const gault = 'stock:#eff6fb',
  stone = 'stone:#e4e9f6',
  brown = 'slate:#cdbfb5'
const paint = 'paintedStock:#f3f1ea',
  yellow = 'stock:#dbe3ea',
  timber = 'matte:#6b5a4f',
  recess = 0.12
const block = 2
/** Stone with the brightness of the flat ashlar beside it. */
const ashlar = (k: Kit, line: Vec2[], holes: Vec2[][] = [], z = 0) => cut(k, line, holes, stone, z, block)
function moulding(k: Kit, x: number, y: number, z: number, w: number, h: number, d: number) {
  k.box(x, y, z, w, h, d, stone)
  const [l, r] = [x - w / 2, x + w / 2]
  ashlar(
    k,
    [
      [l, y - h / 2],
      [r, y - h / 2],
      [r, y + h / 2],
      [l, y + h / 2],
    ],
    [],
    z + d / 2 + 0.004
  )
}
const box = (l: number, r: number, low: number, high: number): Vec2[] => [
  [l, low],
  [r, low],
  [r, high],
  [l, high],
]
/** Sash in a cut opening, with its lining and sill. Returns the opening. */
function sash(
  k: Kit,
  x: number,
  w: number,
  sill: number,
  head: number,
  { lights = 2 as 1 | 2, lining = gault, ledge = true, tint = white } = {}
) {
  const o: Hole = { x, w, sill, head }
  reveal(k, ring(o), 0, -recess - 0.02, lining, white)
  sashWindow(k, x, (sill + head) / 2, -recess, w, head - sill, lights, white)
  if (ledge) k.box(x, sill - 0.05, 0.03, w + 0.18, 0.1, 0.15, tint)
  return ring(o)
}

// Curved outline of the front gable: quarter circles over the wall, stone blocks, then a round top.
const mid = 2.55,
  shoulder = { y: 6.97, x: 1.27, up: 1.33 },
  round = { r: 0.92, y: 8.55 }
function gableLine(): Vec2[] {
  // From the outer end of the shoulder to its top, then the block and the arc.
  const side: Vec2[] = []
  const reach = mid - shoulder.x
  for (let i = 0; i <= 8; i++) {
    const t = (i * Math.PI) / 16
    side.push([mid - (shoulder.x + reach * Math.cos(t)), shoulder.y + shoulder.up * Math.sin(t)])
  }
  side.push([mid - shoulder.x, round.y], [mid - round.r, round.y])
  for (let i = 1; i <= 10; i++) {
    const t = (i * Math.PI) / 20
    side.push([mid - round.r * Math.cos(t), round.y + round.r * Math.sin(t)])
  }
  return side
}

function front(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const side = gableLine(),
    other = side
      .slice(0, -1)
      .reverse()
      .map(([x, y]): Vec2 => [2 * mid - x, y])
  const top = [...side, ...other],
    rim = eaves + 0.1,
    [l, r] = [bay.x - bay.w / 2, bay.x + bay.w / 2]
  const attic = sash(k, mid, 0.86, 7.02, 8.26, { tint: stone })
  moulding(k, mid, 8.4, 0.012, 1.22, 0.24, 0.05)
  const holes = [attic]
  for (const x of [5.62, 6.95]) holes.push(sash(k, x, 0.88, 3.72, 5.32, { tint: stone }))
  holes.push(sash(k, 5.5, 0.88, 0.75, 2.45, { tint: stone }))
  const floor = grade(garden.door),
    o = door(k, garden.door, floor, '#1f3b30', 'plain', { w: 0.95, high: floor + 2.5 })
  const way = ring(o)
  reveal(k, way, 0, -o.depth, stone)
  holes.push(way)
  brickwork(
    k,
    [
      [0, base],
      [l, base],
      [l, 6.2],
      [r, 6.2],
      [r, base],
      [w, base],
      [w, rim],
      [2 * mid, rim],
      ...top.slice().reverse(),
    ],
    holes
  )
  // One stone beam over the two upper sashes, and one over the door and the window beside it.
  for (const [a, b, y] of [
    [r + 0.75, w - 0.02, 5.47],
    [r + 0.75, w - 0.02, 2.63],
  ])
    moulding(k, (a + b) / 2, y, 0.012, b - a, 0.28, 0.06)
  const strip = (a: number, b: number, y: number, h: number, d: number, tint: string, z = 0) =>
    k.box((a + b) / 2, y, z, b - a, h, d, tint)
  for (const [a, b] of [
    [0, l],
    [r, w],
  ])
    for (const [y, h] of [
      [3.02, 0.075],
      [3.4, 0.075],
      [5.18, 0.075],
    ])
      if (!a || y < 5) strip(a + (a ? 0 : 0.01), b, y, h, 0.03, red)
  // Red courses and the gutter between the gable and the party wall.
  const e = 2 * mid
  strip(e, w, 5.72, 0.1, 0.06, red, 0.02)
  strip(e, w, 5.9, 0.15, 0.17, red, 0.06)
  for (let i = 0; i < 12; i++) k.box(e + ((i + 0.5) * (w - e)) / 12, 5.8, 0.03, 0.11, 0.09, 0.07, red)
  strip(e, w, 6, 0.11, 0.12, iron, 0.2)
  downpipe(k, r + 0.28, 5.95, grade(r + 0.28) + 0.02, 'enamel:#24272a')
  downpipe(k, 0.12, 6.6, grade(0.12) + 0.02, 'enamel:#24272a')
  k.box(0.12, 6.68, 0.1, 0.2, 0.2, 0.17, iron)

  // Back and coping of the gable, which stands free above the slates.
  cut(k, [[0, 6], ...top, [2 * mid, 6]].reverse() as Vec2[], [], gault, -0.34, 1)
  for (let i = 1; i < top.length; i++) {
    const [a, b] = [top[i - 1], top[i]],
      long = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (long < 0.01) continue
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2 + 0.01,
      -0.15,
      long + 0.03,
      0.06,
      0.44,
      '#8f8672',
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
  for (const s of both) {
    // Stone blocks between the curves, and small ones where the shoulders start.
    moulding(k, mid + s * (shoulder.x - 0.17), round.y - 0.17, -0.13, 0.42, 0.36, 0.42)
    moulding(k, mid + s * (mid - 0.1), shoulder.y - 0.02, -0.12, 0.26, 0.13, 0.42)
    k.box(mid + s * (mid - 0.02), 6.5, -0.17, 0.02, 0.9, 0.34, gault)
  }
  const tip = round.y + round.r
  k.cyl(mid, tip + 0.1, -0.12, 0.05, 0.09, 0.18, stone, 8)
  k.ball(mid, tip + 0.32, -0.12, 0.16, 0.17, 0.16, '#a59c86')
}

/** Square bay of stone through two storeys, three sashes to the street and one in each side. */
function stoneBay(k: Kit, base: number) {
  const { x, w, out } = bay,
    faces: [Vec2, Vec2, boolean][] = [
      [[x - w / 2, 0], [x - w / 2, out], false],
      [[x - w / 2, out], [x + w / 2, out], true],
      [[x + w / 2, out], [x + w / 2, 0], false],
    ]
  for (const [a, b, wide] of faces)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      const l = wide ? w : out,
        lights = wide
          ? ([
              [0.58, 0.58, 1],
              [w / 2, 1.2, 2],
              [w - 0.58, 0.58, 1],
            ] as const)
          : ([[l / 2 + (a[1] ? -0.04 : 0.04), 0.42, 1]] as const)
      const row = (sill: number, head: number) =>
        lights.map(([c, size, n]) => sash(k, c, size, sill, head, { lights: n, lining: stone, ledge: false }))
      brickwork(k, box(0, l, base, 0.5))
      ashlar(k, box(0, l, 0.5, 3.02), row(0.68, 2.62))
      brickwork(k, box(0, l, 3.02, 3.5))
      ashlar(k, box(0, l, 3.5, 6.42), row(3.74, 5.76))
      const m = l / 2,
        far = l + 0.09
      k.box(m, 0.3, 0.012, l + 0.02, 0.075, 0.03, red)
      moulding(k, m, 0.6, 0.03, far, 0.13, 0.12)
      moulding(k, m, 2.98, 0.02, far - 0.03, 0.08, 0.09)
      k.box(m, 3.53, 0.03, far, 0.08, 0.13, '#7d4a3c')
      moulding(k, m, 3.63, 0.025, far, 0.11, 0.11)
      moulding(k, m, 5.98, 0.015, far - 0.05, 0.07, 0.08)
      // Sunk panels in the parapet.
      for (const [c, size] of lights)
        for (const [y, h, d] of [
          [6.13, 0.018, 0.02],
          [6.31, 0.018, 0.02],
        ])
          k.box(c, y, 0.006, Math.min(size + 0.12, l - 0.1), h, d, '#a99c80')
      moulding(k, m, 6.45, 0.05, l + 0.16, 0.12, 0.17)
      k.box(m, 6.53, 0.02, l + 0.12, 0.04, 0.2, '#7f7868')
    })
  // Lead flat behind the parapet.
  k.box(x, 6.36, out / 2 - 0.02, w - 0.02, 0.06, out - 0.02, lead)
}

function sides(k: Kit, site: Feature, level: number) {
  // White end wall towards Lower Park Street with the stack at its front corner.
  onFace(k, site, level, house.side, house.left, (w, base) => {
    const holes = [
      sash(k, 2.3, 0.84, 3.75, 5.2, { lining: paint }),
      sash(k, 2.45, 0.84, 1, 2.4, { lining: paint }),
    ]
    cut(
      k,
      [
        [0, base],
        [w, base],
        [w, eaves + 0.5],
        [w - 0.34, eaves + 0.5],
        [w - 0.34, eaves + (0.34 + over) * pitch - 0.05],
        [w - crestAt, ridge - 0.05],
        [0, rearEaves + over * rearPitch - 0.05],
      ],
      holes,
      paint
    )
    const m = w - (flue.from + flue.to) / 2,
      wide = flue.to - flue.from,
      top = 10.35
    k.box(m, (base + top - 0.5) / 2, flue.out / 2 - 0.05, wide, top - 0.5 - base, flue.out + 0.1, paint)
    // Above the slates the back of the stack shows as well.
    k.box(m, (6.3 + top) / 2, flue.out / 2 - 0.12, wide, top - 6.3, flue.out + 0.2, paint)
    for (const [y, grow, h] of [
      [top - 0.62, 0.06, 0.09],
      [top - 0.2, 0.09, 0.09],
      [top - 0.09, 0.17, 0.14],
    ])
      k.box(m, y, flue.out / 2 - 0.12, wide + grow, h, flue.out + 0.2 + grow, paint)
    k.box(m, top, flue.out / 2 - 0.12, wide - 0.06, 0.06, flue.out + 0.1, '#8b867b')
    for (const s of both) {
      k.cyl(m + s * 0.24, top + 0.24, flue.out / 2 - 0.12, 0.1, 0.12, 0.46, '#c9a57a', 9)
      k.cyl(m + s * 0.24, top + 0.46, flue.out / 2 - 0.12, 0.125, 0.125, 0.06, '#c9a57a', 9)
    }
    k.cyl(m - 0.7, 10.35, 0.1, 0.018, 0.018, 1.8, iron, 5)
    for (const y of [10.85, 11.05]) k.box(m - 0.7, y, 0.1, 0.62, 0.014, 0.014, iron)
  })
  // Party wall, plain above the house next door.
  onFace(k, site, level, house.party, house.right, (w, base) => {
    const from = w - depth
    brickwork(k, [
      [0, base],
      [w, base],
      [w, eaves + 0.1],
      [w - crestAt, ridge - 0.05],
      [from, rearEaves + over * rearPitch - 0.05],
      [from, wingRidge],
      [0, wingRidge],
    ])
  })
  // White back, with the wing against its left half.
  onFace(k, site, level, house.rear, house.side, (w, base) => {
    const holes = [
      sash(k, 3.25, 0.8, 5.72, 6.66, { lining: paint }),
      sash(k, 5.4, 0.72, 3.9, 5.2, { lining: paint }),
      sash(k, 5.7, 0.9, 0.95, 2.25, { lining: paint }),
    ]
    cut(k, box(0, w, base, rearEaves + 0.1), holes, paint)
    k.box(w / 2, rearEaves - 0.02, 0.15, w, 0.11, 0.13, iron)
    for (const x of [w - 0.62, w - 0.46]) downpipe(k, x, rearEaves - 0.1, 0.05, 'enamel:#24272a')
  })
}

function mainRoof(k: Kit, site: Feature, level: number) {
  const front = wallFrame(house.left, house.right),
    w = Math.hypot(house.right[0] - house.left[0], house.right[1] - house.left[1])
  const pitches: Pitch[] = []
  // The end walls are not quite square to the front.
  const slant = (p: Vec2) => {
    const d = [(house.right[0] - house.left[0]) / w, (house.right[1] - house.left[1]) / w]
    return (p[0] - house.left[0]) * d[0] + (p[1] - house.left[1]) * d[1]
  }
  const [sl, sr] = [slant(house.side) / depth, (slant(house.rear) - w) / depth]
  const at = (x: number, d: number, y: number): P3 => [x + d * (sl + ((sr - sl) * x) / w), y, -d]
  const map = ([x, y, z]: P3): P3 => {
    const [u, v] = front(x, z)
    return [u, y, v]
  }
  onFace(k, site, level, house.left, house.right, () => {
    const face = (points: P3[], hint: P3, tint = slates) => {
      skin(k, points, hint, tint)
      const m = points.map(map)
      for (let i = 2; i < m.length; i++) pitches.push([m[0], m[i - 1], m[i]])
    }
    const y = (d: number) => eaves + (d + over) * pitch,
      end = -0.08,
      cross = { half: 1.75, top: 8.62, foot: 7 }
    const reach = (h: number) => (h - eaves) / pitch - over
    const g = 0.33
    face(
      [at(end, g, y(g)), at(2 * mid, g, y(g)), at(2 * mid, crestAt, ridge), at(end, crestAt, ridge)],
      [0, 1, 1]
    )
    face(
      [at(2 * mid, -over, eaves), at(w, -over, eaves), at(w, crestAt, ridge), at(2 * mid, crestAt, ridge)],
      [0, 1, 1]
    )
    face(
      [
        at(end, depth + over, rearEaves),
        at(w, depth + over, rearEaves),
        at(w, crestAt, ridge),
        at(end, crestAt, ridge),
      ],
      [0, 1, -1],
      brown
    )
    k.box(2 * mid + 0.01, 6.35, -0.06, 0.03, 0.5, 0.6, lead)
    // Roof of the attic room behind the gable.
    for (const s of both)
      face(
        [
          at(mid + s * cross.half, g, cross.foot),
          at(mid, g, cross.top),
          at(mid, reach(cross.top), cross.top),
          at(mid + s * cross.half, reach(cross.foot), cross.foot),
        ],
        [s, 1, 0]
      )
    // Dark tiles with a low comb along the ridge.
    k.box((w + end) / 2, ridge + 0.03, -crestAt, w - end, 0.11, 0.22, '#5d534d')
    for (let i = 0; i < 24; i++)
      k.box(end + ((i + 0.5) * (w - end)) / 24, ridge + 0.12, -crestAt, 0.16, 0.09, 0.05, '#5d534d')
    dormer(k, 6.05, { eaves, ridge, crest: crestAt }, 'stone')
    // Rooflights to the back.
    for (const x of [2.2, 4.75, 6.85]) {
      const d = crestAt + 1.75
      const [px, , pz] = at(w - x, d, 0)
      k.at(px, 0, pz, Math.PI, () =>
        rooflight(k, 0, ridge - (d - crestAt) * rearPitch + 0.03, 0, Math.atan(rearPitch), 1.02, 0.95)
      )
    }
    stack(k, w - 0.42, -crestAt - 0.05, ridge - 0.9, ridge + 1.3, 0.8, 0.95, gault, 2, '#cba878', red)
    k.box(w - 0.42, ridge + 0.72, -crestAt - 0.05, 0.86, 0.09, 1.01, red)
  })
  if (k.scope === 'district') roofProfiles.set(site, roofHeight(foundationLevel(site), pitches))
}

/** Rear wing under half a gable, whose ridge lies on the party wall. */
function wing(k: Kit, site: Feature, level: number) {
  onFace(k, site, level, house.wing, house.jog, (w, base) => {
    const holes = [
      sash(k, 1.4, 0.8, 3.35, 4.55, { lining: paint }),
      sash(k, w - 1, 0.8, 1, 2.3, { lining: paint }),
    ]
    k.box(3.1, 3.75, 0.02, 0.86, 1.95, 0.05, white)
    k.box(3.1, 3.72, 0.04, 0.66, 1.75, 0.03, 'glass:#354153')
    cut(k, box(0, w, base, wingEaves + 0.05), holes, paint)
    k.box(w / 2, wingEaves - 0.02, 0.12, w, 0.1, 0.12, iron)
  })
  onFace(k, site, level, house.party, house.wing, (w, base) => {
    cut(
      k,
      [
        [0, base],
        [w, base],
        [w, wingEaves],
        [0, wingRidge],
      ],
      [],
      paint
    )
    const run = Math.hypot(w, wingRidge - wingEaves)
    k.box(
      w / 2,
      (wingRidge + wingEaves) / 2 + 0.05,
      -0.06,
      run + 0.06,
      0.07,
      0.3,
      '#4c4d50',
      0,
      0,
      -Math.atan2(wingRidge - wingEaves, w)
    )
    // Brick stack and the end of the party wall beside it.
    k.box(0.1, (terrace.floor + wingRidge + 0.4) / 2, -0.16, 0.36, wingRidge + 0.4 - terrace.floor, 0.36, gault)
    stack(k, 0.62, -0.34, terrace.floor, wingRidge + 1.35, 0.62, 0.72, gault, 1, '#cba878', gault)
    k.box(0.62, wingRidge + 0.75, -0.34, 0.68, 0.09, 0.78, gault)
  })
  onFace(k, site, level, house.wing, house.jog, (w) => {
    const [px, pz] = house.party,
      u = [(house.jog[0] - house.wing[0]) / w, (house.jog[1] - house.wing[1]) / w]
    const place = ([x, z]: Vec2): Vec2 => [
      (x - house.wing[0]) * u[0] + (z - house.wing[1]) * u[1],
      (x - house.wing[0]) * u[1] - (z - house.wing[1]) * u[0],
    ]
    const [a, da] = place([px, pz]),
      [b, db] = place(house.rear)
    const fall = (wingRidge - wingEaves) / da
    skin(
      k,
      [
        [-0.02, wingEaves - 0.14 * fall, 0.14],
        [w, wingEaves - 0.14 * fall, 0.14],
        [b, wingRidge, -db],
        [a, wingRidge, -da],
      ],
      [0, 1, 1],
      slates
    )
  })
}

/** Garage of 1 Park Parade with a roof terrace behind upright posts, and the wall of the yard. */
function garage(k: Kit, site: Feature, level: number) {
  const { street, end, side, wing: outer } = house,
    { long, floor, wall, low, gate } = terrace
  const flat = (y: number, tint: string, ...points: Vec2[]) => {
    for (let i = 2; i < points.length; i++) {
      const [a, b, c] = [points[0], points[i - 1], points[i]].map(([x, z]): P3 => [x, y, z])
      const up = (b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0]) < 0
      k.tri(a, up ? b : c, up ? c : b, tint)
    }
  }
  onFace(k, site, level, end, street, (w, base, grade) => {
    const o: Hole = { x: 2.5, w: 3, sill: grade(2.5) + 0.01, head: 2.17 }
    const ground = Math.min(base, o.sill - 0.02)
    reveal(k, ring(o), 0, -0.2, yellow)
    cut(
      k,
      [
        [0, ground],
        [w, ground],
        [w, wall],
        [1.35, wall],
        [1.35, wall - 0.12],
        [0, wall - 0.12],
      ],
      [ring(o)],
      yellow
    )
    k.box(o.x, (o.sill + o.head) / 2, -0.17, o.w, o.head - o.sill, 0.05, '#5b3a2b')
    for (let i = 1; i < 20; i++) k.box(o.x + (i / 20 - 0.5) * o.w, 1.1, -0.142, 0.012, 2.1, 0.012, '#3b251b')
    k.box(o.x + 0.05, 2.32, 0.02, 3.5, 0.26, 0.08, '#8d8f8e')
    k.box(w / 2, wall + 0.02, -0.12, w + 0.04, 0.06, 0.34, '#6f6a60')
    k.box(w - 0.17, 2.62, 0.12, 0.27, 0.18, 0.2, '#d9d8d2')
    downpipe(k, w - 0.17, 2.6, grade(w - 0.17) + 0.02, '#d9d8d2', 0.1)
    k.box(w - 0.25, 2.92, 0.06, 0.16, 0.12, 0.12, iron)
    k.box(w / 2, (floor + wall) / 2, -0.23, w - 0.4, wall - floor, 0.02, yellow)
  })
  onFace(k, site, level, street, side, (w, base, grade) => {
    const panes: Hole[] = [
      { x: 1.3, w: 0.85, sill: 0.85, head: 2.15 },
      { x: 3.32, w: 0.8, sill: 0.85, head: 2.13 },
      { x: 5.85, w: 0.5, sill: 1.38, head: 1.72 },
      { x: 6.85, w: 0.46, sill: 1.38, head: 1.7 },
    ]
    const g: Hole = {
      x: (gate[0] + gate[1]) / 2,
      w: gate[1] - gate[0],
      sill: grade(8.5) - 0.02,
      head: low - 0.06,
    }
    const foot = Math.min(base, g.sill - 0.05)
    for (const o of panes) {
      reveal(k, ring(o), 0, -0.14, yellow)
      k.box(o.x, (o.sill + o.head) / 2, -0.13, o.w, o.head - o.sill, 0.03, 'glass:#1d242b')
      k.box(o.x, o.head - 0.02, -0.1, o.w, 0.04, 0.05, iron)
    }
    cut(
      k,
      [
        [0, foot],
        [w, foot],
        [w, low],
        [long, low],
        [long, wall],
        [0, wall],
      ],
      [...panes, g].map((o) => ring(o)),
      yellow
    )
    reveal(k, ring(g), 0, -0.24, yellow)
    k.box(g.x, (g.sill + g.head) / 2, -0.12, g.w, g.head - g.sill, 0.05, '#2c2f33')
    for (let i = 1; i < 6; i++)
      k.box(g.x + (i / 6 - 0.5) * g.w, (g.sill + g.head) / 2, -0.09, 0.012, g.head - g.sill, 0.012, '#15171a')
    // Inner faces and copings.
    k.box((long + w) / 2, low / 2, -0.24, w - long, low, 0.01, yellow)
    k.box(long / 2, (floor + wall) / 2, -0.24, long, wall - floor, 0.01, yellow)
    k.box(long, (low + wall) / 2, -0.12, 0.02, wall - low, 0.24, yellow)
    k.box(long / 2, wall + 0.02, -0.12, long, 0.06, 0.34, '#6f6a60')
    k.box((long + w) / 2, low + 0.02, -0.12, w - long, 0.06, 0.34, '#6f6a60')
    for (let i = 0; i < 13; i++) {
      const x = 0.14 + (i * (long - 0.3)) / 12
      k.box(x, 3.68, 0.09, 0.085, 2.25, 0.17, timber)
    }
    // Pots along the terrace.
    for (const [i, x] of [0.5, 1.15, 1.9, 2.5, 3.25, 3.9, 4.6].entries()) {
      k.cyl(x, floor + 0.2, -0.6, 0.19, 0.14, 0.4, i % 2 ? '#8f8b84' : '#a5654a', 8)
      leafyShrub(
        k,
        [x, floor + 0.35, -0.6],
        0.55,
        0.75 + (i % 3) * 0.18,
        foliage(['#66803f', '#7b8a4a', '#5a7347'][i % 3]),
        {
          seed: i,
          cards: 26,
        }
      )
    }
  })
  // Terrace, the wall at its end, and the paved yard between it and the house.
  const run = wallFrame(street, side)
  const near = run(long, 0),
    inner = wallFrame(house.wing, house.jog)
  const q = (() => {
    // Straight across from the end of the posts to the wing.
    for (let t = 0; t < 5; t += 0.05) {
      const p = inner(t, 0),
        d = [near[0] - p[0], near[1] - p[1]],
        [ux, uz] = [side[0] - street[0], side[1] - street[1]]
      if (d[0] * ux + d[1] * uz < 0) return p
    }
    return house.jog
  })()
  flat(floor, 'pavement:#9b968c', end, street, near, q, outer, house.party)
  onFace(k, site, level, near, q, (w, base) => {
    cut(
      k,
      [
        [0, base],
        [w, base],
        [w, floor + 0.25],
        [0, floor + 0.25],
      ],
      [],
      yellow
    )
    k.box(w / 2, floor + 0.28, -0.1, w, 0.06, 0.24, '#6f6a60')
    for (let i = 0; i <= 10; i++) k.box(0.05 + (i * (w - 0.1)) / 10, floor + 0.7, -0.1, 0.02, 0.85, 0.02, iron)
    k.box(w / 2, floor + 1.12, -0.1, w, 0.04, 0.04, iron)
  })
  onFace(k, site, level, house.party, end, (w, base) => {
    cut(k, box(0, w, base, wall - 0.12), [], yellow)
    k.box(w / 2, (floor + wall) / 2 - 0.06, -0.24, w, wall - floor - 0.12, 0.01, yellow)
    k.box(w / 2, wall - 0.1, -0.12, w, 0.06, 0.34, '#6f6a60')
  })
  if (k.scope === 'district') pave(k, [near, side, house.jog, q], 0.015, 'pavement:#aaa294')
}

/** Gravel, tiled path, low wall and the evergreen at the corner. */
function frontGarden(k: Kit) {
  const w = Math.hypot(house.right[0] - house.left[0], house.right[1] - house.left[1])
  for (const line of gardenWalls)
    gardenWall(k, line, garden.h - 0.08, 'stock:#fbfff0', 'brick:#c98f7c', garden.d)
  pave(k, apron, -0.03, 'pavement:#cbc5b9')
  pave(k, sideApron, -0.03, 'asphalt:#aeaaa2')
  const quad = (l: number, r: number, a: number, b: number, y: number, tint: string) =>
    pave(k, [frontAt(l, a), frontAt(r, a), frontAt(r, b), frontAt(l, b)], y, tint)
  const [l, r] = [garden.door - 0.5, garden.door + 0.5]
  quad(-0.95, l, 0.01, 1.2, 0.012, 'aggregate:#b3a48c')
  quad(r, w, 0.01, 1.2, 0.012, 'aggregate:#b3a48c')
  quad(l, r, 0.01, 1.35, 0.022, 'pavement:#b9a08c')
  rigid(k, k.ground(...bush.at), () =>
    leafyShrub(k, [bush.at[0], -0.03, bush.at[1]], bush.w, bush.h, foliage('#4a6338'), { seed: 3, sides: 8 })
  )
  for (const [x, z, size] of [
    [4.75, 0.5, 0.75],
    [5.6, 0.65, 0.55],
    [1.4, 1, 0.45],
  ]) {
    const [u, v] = frontAt(x, z)
    rigid(k, k.ground(u, v), () => leafyShrub(k, [u, -0.03, v], size, size, foliage('#6a7f45'), { seed: x }))
  }
}

export function paintHouse(k: Kit, site: Feature) {
  if (site.points.length !== 6) return false
  const level = foundationLevel(site)
  onFace(k, site, level, house.left, house.right, (w, base, grade) => {
    front(k, w, base, grade)
    stoneBay(k, base)
  })
  sides(k, site, level)
  mainRoof(k, site, level)
  wing(k, site, level)
  garage(k, site, level)
  if (k.scope === 'district') frontGarden(k)
  return true
}
