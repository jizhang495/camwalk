import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar, box4, facade, lights, type Opening } from './kingstonTerraces'
import { gutter, inRow, lid, pavement, pipe, roof, run, slates, wallTo } from './romseyShopParts'
import { garageDoor, pave } from './placeParts'
import { as, band, black, gable, lead, ledge, slopeWall, white } from './philipsMillParts'
import { bakery, beech, beechwood, flats24, houseSix } from './philipsMillPlan'

// The buildings behind Mill Road: Beechwood House, 2 to 6 Cyprus Road and the Old Bakery.
// No photograph of them was found. Their outlines, roofs and heights are those of the map and of
// the 2019 height survey. Brick, windows and doors are estimates after their neighbours.
const foot = (k: Kit) => (k.scope === 'building' ? -0.12 : -0.45)
const frame = '#e9e8e3',
  stoneSill = 'stone:#bdb5a3'
const casement = (x: number, y: number, w = 1.2, h = 1.2, cols = 2): Opening => ({
  x,
  y,
  w,
  h,
  kind: 'lights',
  cols,
  frame,
  glass: ['glass:#4d5a62', 'glass:#4d5a62'],
  sill: stoneSill,
  depth: 0.08,
})

/** Flats behind the Royal Standard, joined to its rear wing. */
export function beechwoodHouse(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  inRow(k, site, beechwood, () => {
    const f = foot(k),
      buff = as('gault:#c6af82'),
      dark = as('render:#474c50'),
      { south, deep } = beech
    const mid = 2.1,
      ridge = 9.05,
      north = 8.05,
      eaves = 6.55
    const door = pavement(k, beechwood, 1.5) + 0.05
    gable(k, [0, 0], [south, 0], [f, north, eaves], [mid, ridge - 0.03], buff, [
      {
        x: 1.55,
        y: door,
        w: 1,
        h: 2.45,
        kind: 'door',
        leaf: 2.05,
        look: 'half',
        paint: '#3c4a52',
        frame,
        depth: 0.12,
      },
      casement(4.5, 0.95, 1.5, 1.25, 3),
      casement(1.55, 3.6, 0.9, 1.2, 1),
      casement(4.5, 3.6, 1.5, 1.2, 3),
      casement(2.6, 6.2, 1.2, 1.15),
    ])
    run(k, [0, 0], [south, 0], (w) => {
      k.box(w / 2, 3.05, 0.012, w, 0.075, 0.03, as('brick:#8d5a45'))
      k.box(1.55, door + 2.62, 0.4, 1.5, 0.09, 0.8, '#5c6164')
      pipe(k, w - 0.12, f, eaves - 0.1, black)
    })
    wallTo(k, [south, 0], [south, deep], [f, eaves], buff, [
      casement(1.9, 0.95),
      { x: 4, y: 0.06, w: 0.95, h: 2.1, kind: 'door', look: 'half', paint: '#3c4a52', frame },
      casement(6.1, 0.95),
      casement(1.9, 3.6),
      casement(4, 3.75, 0.6, 1, 1),
      casement(6.1, 3.6),
    ])
    gable(k, [south, deep], [0, deep], [f, eaves, north], [south - mid, ridge - 0.03], buff, [
      casement(2, 0.95),
      casement(2, 3.6),
      casement(4.4, 3.6, 0.9, 1.2, 1),
      casement(3.9, 6.2, 1.2, 1.15),
    ])
    wallTo(k, [0, deep], [0, 0], [f, north], buff)
    const o = 0.14,
      slope = (ridge - eaves) / (south - mid),
      out = 0.24
    roof(
      k,
      slates,
      [south + out, -o, eaves - out * slope],
      [south + out, deep + o, eaves - out * slope],
      [mid, deep + o, ridge],
      [mid, -o, ridge]
    )
    roof(
      k,
      slates,
      [-0.1, deep + o, north - 0.04],
      [-0.1, -o, north - 0.04],
      [mid, -o, ridge],
      [mid, deep + o, ridge]
    )
    k.box(mid, ridge + 0.03, -deep / 2, 0.2, 0.11, deep + 0.24, '#55575a')
    gutter(k, [south + 0.19, 0], [south + 0.19, deep], eaves - 0.08, black)
    // Two flat-roofed dormers with dark cheeks.
    for (const c of [2.05, 5.75]) {
      const half = 1.05,
        face = south - 0.35,
        top = 8.5,
        sill = eaves + (south - face) * slope - 0.05,
        back = mid + (ridge - top) / slope
      run(k, [face, c - half], [face, c + half], (w) => {
        panel(k, w / 2, (sill + top) / 2, 0, w, top - sill, dark)
        k.at(w / 2, sill + 0.22, 0.005, 0, () => lights(k, 1.6, top - sill - 0.42, frame, 3, 'glass:#4d5a62'))
      })
      for (const d of [c - half, c + half]) roof(k, dark, [face, d, sill], [face, d, top], [back, d, top])
      lid(
        k,
        [
          [face + 0.12, c - half - 0.1],
          [face + 0.12, c + half + 0.1],
          [back - 0.1, c + half + 0.1],
          [back - 0.1, c - half - 0.1],
        ],
        top + 0.1,
        lead
      )
      ledge(
        k,
        [
          [back, c - half],
          [face, c - half],
          [face, c + half],
          [back, c + half],
        ],
        [top - 0.02, top + 0.1],
        [-0.02, 0.1],
        '#3d4245'
      )
    }
    yard(k, f)
  })
  return true
}
/** Paved yard with a boarded store for bins and cycles. */
function yard(k: Kit, f: number) {
  const [a, c, b, d] = beech.store,
    board = '#7d6a55',
    top = 2.12
  const ring: Vec2[] = [
    [a, c],
    [b, c],
    [b, d],
    [a, d],
  ]
  for (let i = 0; i < 4; i++) {
    const [p, q] = [ring[i], ring[(i + 1) % 4]]
    run(k, p, q, (w) => {
      facade(k, box4([0, w], [f, top]), board)
      const n = Math.round(w / 0.16)
      for (let j = 1; j < n; j++) panel(k, (j * w) / n, (f + top) / 2, 0.006, 0.014, top - f, '#54483b')
    })
  }
  // Two leaves towards the flats.
  run(k, [a, c], [a, d], () => {})
  run(k, [a, d], [a, c], (w) => {
    for (const x of [w / 2 - 0.62, w / 2 + 0.62]) {
      panel(k, x, 1.02, 0.02, 1.16, 1.9, '#6a5947')
      for (const y of [0.35, 1.7]) k.box(x, y, 0.035, 1.1, 0.1, 0.03, '#5b4c3d')
    }
  })
  lid(
    k,
    [
      [a - 0.12, c - 0.12],
      [b + 0.12, c - 0.12],
      [b + 0.12, d + 0.12],
      [a - 0.12, d + 0.12],
    ],
    top + 0.1,
    '#5f6162'
  )
  ledge(
    k,
    [
      [a, d],
      [a, c],
      [b, c],
      [b, d],
      [a, d],
    ],
    [top - 0.04, top + 0.099],
    [-0.02, 0.12],
    '#4a4b4b'
  )
  if (k.scope === 'building') return
  pave(
    k,
    [
      [beech.south - 0.05, 0],
      [10.75, 0],
      [10.75, -beech.deep],
      [beech.south - 0.05, -beech.deep],
    ],
    0.012,
    'asphalt:#8f8c88'
  )
}

/** 2 and 4 Cyprus Road, two flats under one low roof. */
export function cyprusFlats(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  inRow(k, site, flats24, () => {
    const f = foot(k),
      brick = as('gault:#b3946c'),
      tiles = as('concrete:#54453c'),
      wide = 6.36,
      deep = 8.42,
      eaves = 5.02,
      ridge = 6.2,
      mid = wide / 2
    const door = pavement(k, flats24, mid) + 0.05
    const entry = (x: number, paint: string): Opening => ({
      x,
      y: door,
      w: 0.92,
      h: 2.1,
      kind: 'door',
      look: 'half',
      paint,
      frame,
      depth: 0.12,
    })
    gable(k, [0, 0], [wide, 0], [f, eaves, eaves], [mid, ridge - 0.02], brick, [
      casement(1.25, 0.95, 1.5, 1.25, 3),
      entry(mid - 0.52, '#7b2f2b'),
      entry(mid + 0.52, '#2e4a3f'),
      casement(wide - 1.25, 0.95, 1.5, 1.25, 3),
      casement(1.25, 3.4, 1.5, 1.2, 3),
      casement(mid, 3.6, 0.6, 1, 1),
      casement(wide - 1.25, 3.4, 1.5, 1.2, 3),
    ])
    run(k, [0, 0], [wide, 0], (w) => {
      k.box(w / 2, door + 2.24, 0.42, 2.5, 0.1, 0.84, white)
      k.box(w / 2, door + 2.24, 0.845, 2.52, 0.15, 0.03, '#5a5f60')
      // White boards up both verges.
      const rise = Math.atan2(ridge - eaves, mid)
      for (const s of [-1, 1])
        k.box(
          w / 2 + (s * mid) / 2,
          (eaves + ridge) / 2 - 0.05,
          0.05,
          Math.hypot(mid, ridge - eaves) + 0.12,
          0.17,
          0.06,
          white,
          0,
          0,
          -s * rise
        )
    })
    wallTo(k, [wide, 0], [wide, deep], [f, eaves], brick, [
      casement(2.4, 3.4),
      casement(5.9, 3.4),
      casement(5.9, 0.95),
    ])
    wallTo(k, [wide, deep], [0, deep], [f, eaves], brick, [
      casement(1.6, 3.4),
      casement(4.7, 3.4),
      casement(4.7, 0.95),
      casement(1.6, 0.95),
    ])
    wallTo(k, [0, deep], [0, 0], [f, eaves], brick, [casement(2.5, 3.4), casement(6, 3.4), casement(2.5, 0.95)])
    const slope = (ridge - eaves) / mid,
      o = 0.25,
      y = eaves - o * slope,
      hip = deep + o - (mid + o)
    roof(k, tiles, [-o, deep + o, y], [-o, -0.12, y], [mid, -0.12, ridge], [mid, hip, ridge])
    roof(k, tiles, [wide + o, -0.12, y], [wide + o, deep + o, y], [mid, hip, ridge], [mid, -0.12, ridge])
    roof(k, tiles, [wide + o, deep + o, y], [-o, deep + o, y], [mid, hip, ridge])
    k.rod(mid, ridge + 0.01, 0.1, mid, ridge + 0.01, -hip, 0.085, '#4d3f37', 6)
    for (const x of [-o, wide + o]) k.rod(x, y + 0.02, -deep - o, mid, ridge + 0.01, -hip, 0.075, '#4d3f37', 6)
    eavesOf(
      k,
      [
        [wide, 0],
        [wide, deep],
        [0, deep],
        [0, 0],
      ],
      eaves,
      o
    )
    pipe(k, 0.15, f, eaves - 0.1, black)
    pipe(k, wide - 0.15, f, eaves - 0.1, black)
    path(k, [mid - 1.15, mid + 1.15], 0, 6.2)
  })
  return true
}
/** Tarmac from a door or a garage out to the mapped footway, which covers its far edge. */
const path = (k: Kit, [l, r]: Vec2, near: number, far: number) => {
  if (k.scope === 'building') return
  pave(
    k,
    [
      [l, near - 0.05],
      [r, near - 0.05],
      [r, far],
      [l, far],
    ],
    -0.034,
    'asphalt:#a29c95'
  )
}
/** White soffit and black gutter along a line of eaves. */
function eavesOf(k: Kit, line: Vec2[], eaves: number, out: number) {
  ledge(k, line, [eaves - 0.2, eaves - 0.04], [-0.02, out - 0.03], white)
  band(k, line, [eaves - 0.11, eaves - 0.01], out + 0.06, '#2c2d2e')
  ledge(k, line, [eaves - 0.11, eaves - 0.02], [out - 0.03, out + 0.06], '#2c2d2e')
}

/** 6 Cyprus Road, a house of its own with a flat-roofed end and a long lean-to behind. */
export function sixCyprus(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  inRow(k, site, houseSix, () => {
    const f = foot(k),
      brick = as('gault:#a07f5d'),
      tiles = as('concrete:#5a483d'),
      long = 15.06,
      split = 5.1,
      depth = 5.2,
      eaves = 5.05,
      flat = 5.65,
      ridge = 7.15
    const door = pavement(k, houseSix, 8.9) + 0.05,
      drive = pavement(k, houseSix, 2.5) + 0.02
    // Flat-roofed end with the garage.
    wallTo(k, [0, 0], [split, 0], [f, flat], brick, [
      { x: 2.45, y: drive, w: 2.6, h: 2.15, kind: 'open', depth: 0.12 },
      casement(2.45, 3.4, 2.1, 1.2, 4),
    ])
    k.at(2.45, 0, -0.12, 0, () => garageDoor(k, 0, drive, 2.6, '#d9d8d1', frame))
    wallTo(k, [split, 0], [long, 0], [f, eaves], brick, [
      casement(1.6, 0.95, 1.8, 1.25, 3),
      { x: 3.85, y: door, w: 1, h: 2.1, kind: 'door', look: 'half', paint: '#2f4a5b', frame, depth: 0.12 },
      casement(5.9, 0.95, 1.2, 1.25),
      casement(8.4, 0.95, 1.8, 1.25, 3),
      casement(1.6, 3.4, 1.8, 1.2, 3),
      casement(3.85, 3.6, 0.75, 1, 1),
      casement(5.9, 3.4, 1.2, 1.2),
      casement(8.4, 3.4, 1.8, 1.2, 3),
    ])
    run(k, [split, 0], [long, 0], () => {
      k.box(3.85, door + 2.3, 0.45, 1.7, 0.1, 0.9, white)
      for (const s of [-0.75, 0.75])
        k.box(3.85 + s, (door + 2.25 + f) / 2, 0.82, 0.09, door + 2.25 - f, 0.09, white)
      k.box(3.85, door - 0.05, 0.42, 1.5, 0.1, 0.8, 'stone:#aaa395')
      pipe(k, 0.12, f, eaves - 0.1, black)
    })
    wallTo(k, [long, 0], [long, depth], [f, eaves], brick, [casement(2.6, 3.4)])
    wallTo(k, [long, depth], [0, depth], [2.6, eaves], brick, [
      casement(2.2, 3.5, 1.2, 1.1),
      casement(5.6, 3.5, 0.75, 1, 1),
      casement(8.4, 3.5, 1.2, 1.1),
      casement(12.6, 3.5, 1.2, 1.1),
    ])
    wallTo(k, [split, depth], [0, depth], [eaves - 0.01, flat], brick)
    wallTo(k, [0, depth], [0, 0], [f, flat], brick, [casement(2.6, 3.4)])
    wallTo(k, [split, 0], [split, depth], [eaves - 0.3, flat], brick)
    lid(
      k,
      [
        [0, 0],
        [split, 0],
        [split, depth],
        [0, depth],
      ],
      flat + 0.05,
      '#6c6e6e'
    )
    ledge(
      k,
      [
        [split, depth],
        [0, depth],
        [0, 0],
        [split, 0],
        [split, depth],
      ],
      [flat - 0.14, flat + 0.07],
      [-0.12, 0.05],
      '#e2e0d8'
    )
    // Hipped roof, its south end against the flat part.
    const o = 0.28,
      mid = depth / 2,
      slope = (ridge - eaves) / mid,
      y = eaves - o * slope,
      a = split + 0.06,
      e = long + o,
      [p, q] = [a + 2.3, e - mid - o]
    roof(k, tiles, [a, -o, y], [e, -o, y], [q, mid, ridge], [p, mid, ridge])
    roof(k, tiles, [e, depth + o, y], [a, depth + o, y], [p, mid, ridge], [q, mid, ridge])
    roof(k, tiles, [e, -o, y], [e, depth + o, y], [q, mid, ridge])
    roof(k, tiles, [a, depth + o, y], [a, -o, y], [p, mid, ridge])
    k.rod(p, ridge + 0.01, -mid, q, ridge + 0.01, -mid, 0.09, '#4d3f37', 6)
    for (const d of [-o, depth + o]) {
      k.rod(a, y + 0.02, -d, p, ridge + 0.01, -mid, 0.08, '#4d3f37', 6)
      k.rod(e, y + 0.02, -d, q, ridge + 0.01, -mid, 0.08, '#4d3f37', 6)
    }
    eavesOf(
      k,
      [
        [split + 0.06, 0],
        [long, 0],
        [long, depth],
        [split + 0.06, depth],
      ],
      eaves,
      o
    )
    path(k, [1, 3.9], 0, 6.2)
    path(k, [split + 3.2, split + 4.5], 0, 6.2)
    // Lean-to along the whole back.
    const back = 7.4,
      [up, down] = [3.3, 2.75]
    slopeWall(k, [long, depth], [long, back], f, [up, down], brick)
    slopeWall(k, [0, back], [0, depth], f, [down, up], brick)
    wallTo(k, [long, back], [0, back], [f, down], brick, [
      casement(2.4, 0.95, 1.6, 1.2, 3),
      { x: 5.4, y: 0.06, w: 1.6, h: 2.1, kind: 'lights', cols: 2, frame },
      casement(8.6, 0.95, 1.6, 1.2, 3),
      casement(12.4, 0.95),
    ])
    roof(
      k,
      tiles,
      [long + 0.1, back + 0.2, down - 0.03],
      [-0.1, back + 0.2, down - 0.03],
      [-0.1, depth, up + 0.04],
      [long + 0.1, depth, up + 0.04]
    )
    gutter(k, [long, back + 0.16], [0, back + 0.16], down + 0.01, black)
  })
  return true
}

/** The Old Bakery, one long low range with a flat-roofed end. */
export function oldBakery(k: Kit, site: Feature) {
  if (site.points.length !== 6) return false
  inRow(k, site, bakery, () => {
    const f = k.scope === 'building' ? -0.12 : -0.8,
      brick = as('gault:#ab9a72'),
      red = as('brick:#94543f'),
      paint = as('painted:#dcd8cb'),
      from = 6.36,
      to = 23.5,
      eaves = 2.35,
      ridge = 3.85,
      mid = 3,
      deep = 6
    const ground = pavement(k, bakery, 23.8, -3) + 0.03
    // East gable towards the lane, with the wide door of the bakery glazed.
    run(k, [23.53, 0], [23.3, 6.06], (w) => {
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, eaves],
          [mid, ridge - 0.02],
          [0, eaves],
        ],
        brick,
        [
          { x: 3.05, y: ground, w: 2.3, h: 2.2, arch: 0.16, kind: 'open', depth: 0.14, head: red },
          { x: 3.03, y: ground + 2.85, w: 0.62, h: 0.52, kind: 'lights', cols: 1, frame: '#465a55' },
        ]
      )
      k.at(3.05, ground, -0.14, 0, () => {
        const wood = '#465a55'
        panel(k, 0, 2.27, 0.02, 2.3, 0.2, wood)
        for (const s of [-1, 1]) {
          k.at(s * 0.57, 0, 0, 0, () => {
            lights(k, 1.13, 2.18, wood, 2, 'glass:#4d5a62', 1.2)
            bar(k, [-0.5, 0.5], [0.06, 0.62], [0, 0.045], wood, 't')
          })
          k.box(s * 0.08, 1.05, 0.09, 0.03, 0.3, 0.04, 'metal:#b9b6aa')
        }
      })
    })
    const window = (x: number): Opening => ({
      x,
      y: 0.72,
      w: 1.05,
      h: 1.08,
      arch: 0.09,
      kind: 'open',
      depth: 0.1,
      head: red,
      sill: 'stone:#aba391',
    })
    const side = (xs: number[]) => {
      for (const x of xs)
        k.at(x, 0.72, -0.1, 0, () => {
          lights(k, 1.05, 1.17, frame, 2, 'glass:#4d5a62', 0.78)
        })
    }
    const south = [8.3, 11.1, 16.9, 20.6]
    wallTo(k, [from, 0], [23.53, 0], [f, eaves], brick, [
      ...south.map((x) => window(x - from)),
      {
        x: 13.9 - from,
        y: 0.02,
        w: 0.95,
        h: 2.06,
        kind: 'door',
        look: 'half',
        paint: '#465a55',
        frame,
        head: red,
        shape: 'flat',
      },
    ])
    run(k, [from, 0], [23.53, 0], () => side(south.map((x) => x - from)))
    wallTo(k, [23.3, 6.06], [from, 5.91], [f, eaves], brick, [window(4.2), window(10.6)])
    run(k, [23.3, 6.06], [from, 5.91], () => side([4.2, 10.6]))
    gable(k, [from, deep - 0.09], [from, 0], [f, eaves, eaves], [deep - 0.09 - mid, ridge - 0.02], brick)
    const slope = (ridge - eaves) / mid,
      o = 0.18,
      y = eaves - o * slope
    roof(
      k,
      slates,
      [from - 0.08, -o, y],
      [to + 0.12, -o, y],
      [to + 0.12, mid, ridge],
      [from - 0.08, mid, ridge]
    )
    roof(
      k,
      slates,
      [to + 0.05, 6.06 + o, y],
      [from - 0.08, 5.95 + o, y],
      [from - 0.08, mid, ridge],
      [to + 0.12, mid, ridge]
    )
    k.box((from + to) / 2, ridge + 0.03, -mid, to - from + 0.2, 0.1, 0.2, '#7d4a38')
    gutter(k, [from, -o + 0.02], [23.55, -o + 0.02], y + 0.04, black)
    gutter(k, [23.4, 6.06 + o], [from, 5.93 + o], y + 0.04, black)
    // Roof lights on both slopes.
    const pitch = Math.atan2(ridge - eaves, mid)
    for (const [u, s] of [
      [9.6, 1],
      [13.9, 1],
      [18.8, 1],
      [12, -1],
      [17, -1],
      [21, -1],
    ]) {
      const t = 0.55,
        d = mid - s * mid * (1 - t),
        h = eaves + (ridge - eaves) * t
      k.box(u, h + 0.03, -d, 0.8, 0.07, 1, 'metal:#3b3e41', s * pitch)
      k.box(u, h + 0.075, -d, 0.66, 0.03, 0.84, 'glass:#5b6973', s * pitch)
    }
    // The lane runs up to the wide door.
    k.at(23.45, 0, 0, Math.PI / 2, () => path(k, [0.3, 5.7], 0, 4))
    // Lower end, painted, under a flat roof.
    const low = 2.72,
      a: Vec2 = [0, 0],
      b: Vec2 = [0.17, 4.93],
      c: Vec2 = [6.44, 4.81]
    wallTo(k, a, [from, 0], [f, low], paint, [
      casement(1.7, 0.85, 1.5, 1.2, 3),
      { x: 4.3, y: 0.24, w: 1.7, h: 2.08, kind: 'lights', cols: 2, frame },
    ])
    wallTo(k, b, a, [f, low], paint, [casement(2.5, 1, 1.1, 1.1)])
    wallTo(k, c, b, [f, low], paint)
    wallTo(k, [from, 4.82], [from, 0], [eaves - 0.4, low], paint)
    lid(k, [a, [from + 0.02, 0], [from + 0.02, 4.82], b], low + 0.05, '#6c6e6e')
    ledge(k, [[from - 0.02, 4.82], b, a, [from - 0.02, 0]], [low - 0.13, low + 0.07], [-0.12, 0.06], '#4d5052')
  })
  return true
}
