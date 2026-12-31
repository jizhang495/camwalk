import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafSprays } from '../plants'
import {
  lights,
  opening,
  pitch,
  ridge,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, flat, sheet, type Point } from './homeFinish'
import { rooflight } from './norfolkCorners'
import { depth, type House } from './places/plans/grantchesterBays'

// No. 24 retains the street pitch. The high zinc dormer starts beyond
// the original ridge. The 2016 dimensions agree with the stepped rear
// roof and the taller stack in the EA 1 m composite (2022).
// https://democracy.cambridge.gov.uk/documents/s33957/160025FUL%20-%20Report.pdf#page=3
const zinc = '#62696d'
const metal: Bands = [[11, flat(zinc)]]
const brick = coat('gault:#c5ac82:#ab9677:.73')
const slate = coat('slate:#4d5054')
function dormer(k: Kit, s: Site, w: number, y: number) {
  const left = 0.3,
    right = w - 0.3
  const front = -depth / 2,
    crest = front - 1.25,
    end = crest - 1.623
  const high = y + 9.177,
    low = y + 8.427,
    back = y + 8.819
  slope(
    k,
    s,
    [
      [left, low, front],
      [right, low, front],
      [right, high, crest],
      [left, high, crest],
    ],
    slate,
    low
  )
  slope(
    k,
    s,
    [
      [left, back, end],
      [right, back, end],
      [right, high, crest],
      [left, high, crest],
    ],
    slate,
    back
  )
  ridge(k, [left, high, crest], [right, high, crest], zinc, 0.047)
  const base = y + 6.93
  const a: Vec2 = [left, end],
    b: Vec2 = [right, end]
  wall(k, s, a, [left, front], {
    base,
    bands: metal,
    tops: [
      [0, back],
      [crest - end, high],
      [front - end, low],
    ],
  })
  wall(k, s, [right, front], b, {
    base,
    bands: metal,
    tops: [
      [0, low],
      [front - crest, high],
      [front - end, back],
    ],
  })
  const panes = [1.018, right - left - 1.018].map((x) => opening(x, 1.327, y + 7.374, y + 8.652, 0.084))
  wall(k, s, b, a, { base, bands: metal, tops: back, ops: panes }, () => {
    for (const o of panes) lights(k, o, { frame: zinc, parts: 2 })
  })
  stack(k, { x: w / 2, z: end, wide: 0.58, long: 0.628, low: y + 6.839, top: y + 9.977, pots: 2, brick })
}

export function endWing(k: Kit, s: Site, h: House, y: number) {
  const { l, r, rear, width } = h
  dormer(k, s, width, y)
  const near = -depth,
    far = -rear,
    north = y + 3.66,
    south = y + 3
  const bands: Bands = [[y + 2.64, brick], ...metal]
  const pane = opening((rear - depth) / 2, rear - depth - 0.452, y + 0.236, y + 3.257, 0.081)
  wall(k, s, [l, far], [l, near], { bands: metal, tops: north, ops: [pane] }, () =>
    lights(k, pane, { parts: 5, frame: zinc })
  )
  wall(k, s, [r, near], [r, far], { bands, tops: south })
  wall(k, s, [r, far], [l, far], {
    bands,
    tops: [
      [0, south],
      [r - l, north],
    ],
  })
  slope(
    k,
    s,
    [
      [l, north, far],
      [r, south, far],
      [r, south, near],
      [l, north, near],
    ],
    flat('glass:#657379'),
    south
  )
  // The zinc-clad first-floor addition stands back from the main wall
  // to leave a light well over the glazing on the north side.
  const join = l + 1.75,
    end = near - 1.94,
    start = end - 3.25
  const top = y + 5.71,
    peak = y + 6.33,
    base = y + 3.17
  const c: Vec2 = [join, near],
    d: Vec2 = [r, near],
    a: Vec2 = [join, start],
    b: Vec2 = [r, start]
  wall(k, s, a, c, { bands, base, tops: peak })
  wall(k, s, d, b, { bands, base: y + 2.92, tops: top })
  wall(k, s, b, a, {
    bands,
    base: y + 2.92,
    tops: [
      [0, top],
      [r - join, peak],
    ],
  })
  pitch(k, s, d, b, { eaves: top, run: r - join, rise: peak - top, out: 0.046, paint: slate, trim: zinc })
  wall(k, s, [l, start], [l, end], { bands: metal, base, tops: top })
  for (const [p, q, open] of [
    [[join, start], [l, start], true],
    [[l, end], [join, end], false],
  ] as [Vec2, Vec2, boolean][]) {
    const o = opening(0.875, 1.421, y + 3.872, y + 5.512, 0.086)
    wall(
      k,
      s,
      p,
      q,
      {
        bands: metal,
        base,
        tops: [
          [0, open ? peak : top],
          [1.75, open ? top : peak],
        ],
        ops: [o],
      },
      () => lights(k, o, { parts: 2, frame: zinc })
    )
  }
  pitch(k, s, [l, start], [l, end], {
    eaves: top,
    run: 1.75,
    rise: peak - top,
    out: 0.041,
    paint: slate,
    trim: zinc,
  })
}

// The brass numbers, stained glass and trees in the Cheffins photograph
// place No. 34 beside the shop. The neighbouring black door is No. 32.
export function fanlight(k: Kit, o: Opening, no: number) {
  const { x, top, low, deep } = o
  const y = top - 0.607,
    z = 0.019 - deep
  const lead = '#c4c1b3'
  const line = (a: number, b: number, c: number, d: number) =>
    k.rod(x + a, y + b, z, x + c, y + d, z, 0.009, lead, 4)
  for (const side of [-1, 1]) {
    for (const dx of [0.232, 0.345]) line(side * dx, 0.005, side * dx, 0.102 + Math.sqrt(0.46 ** 2 - dx ** 2))
    line(0, 0.096, side * 0.254, 0.287)
    line(side * 0.254, 0.287, side * 0.384, 0.272)
    line(0, 0.228, side * 0.079, 0.345)
    line(side * 0.079, 0.345, 0, 0.448)
    line(0, 0.139, side * 0.173, 0.047)
    k.tri(
      [x, y + (side > 0 ? 0.254 : 0.418), z],
      [x + side * 0.054, y + 0.341, z],
      [x, y + (side > 0 ? 0.418 : 0.254), z],
      side > 0 ? '#923e42' : '#679693'
    )
  }
  line(-0.409, 0.125, 0.409, 0.125)
  if (no === 32) {
    k.box(x, low + 0.957, 0.054 - deep, 0.291, 0.119, 0.027, '#c4ad77')
    sheet(k, x - 0.107, x + 0.107, low + 0.93, low + 0.985, 0.071 - deep, '#534538')
    for (const side of [-1, 1]) {
      const u = x + side * 0.218
      for (const d of [-0.066, 0.066])
        sheet(k, u + d - 0.008, u + d + 0.008, low + 1.08, low + 1.915, 0.02 - deep, lead)
      for (const dy of [1.254, 1.637, 1.822])
        sheet(k, u - 0.143, u + 0.143, low + dy, low + dy + 0.019, 0.021 - deep, lead)
    }
  }
  k.sign(
    x + (no === 32 ? 0.286 : -0.293),
    low + 0.957,
    0.056 - deep,
    0.146,
    0.105,
    String(no),
    'transparent',
    no === 32 ? '#d7bd84' : '#4c4336',
    0,
    { height: 0.94, border: false, pixelsPerMetre: 676 }
  )
}

export function skylights(k: Kit, y: number, fall: number) {
  const offset = 2.288
  rooflight(k, 0.905, y + fall * offset, -offset, 0.936, 1.08, fall)
  k.at(1.711, 0, -depth, Math.PI, () => rooflight(k, 0, y + fall * offset, -offset, 0.936, 1.08, fall))
}

// Fine, spreading branch ends let light through to the two upper
// sashes. The published winter view shows most of the main branches.
export function streetTrees(k: Kit, y: number) {
  const rand = rng(1734)
  for (const olive of [true, false]) {
    const x = olive ? 2.69 : 4.437,
      z = olive ? 1.086 : 0.745
    const leaf = foliage(olive ? '#9ca780' : '#84a056')
    const trunk: Point = [x, y + 1.604, z + 0.048]
    k.rod(x, y, z, ...trunk, 0.053, '#685a47', 7)
    for (const side of [-1, 0, 1]) {
      const u = x + side * (olive ? 0.452 : 0.603) + (olive ? -0.108 : 0.583)
      // The branches lean out over the rail, clear of the projecting bay.
      const v = z + (side === 0 ? 0.382 : 0.188) + (olive ? 0.254 : 0.118)
      const h = y + (olive ? 3.382 : 2.922) - 0.171 * Math.abs(side)
      k.rod(...trunk, u, h, v, 0.024, '#756347', 6)
      leafSprays(k, [u, h, v], olive ? 0.483 : 0.571, leaf, rand, 45)
      for (const fork of [-1, 1]) {
        const tip: Point = [
          u + fork * (olive ? 0.224 : 0.353),
          h + (olive ? 0.986 : 0.468) + rand(0.498),
          v + 0.077 + rand(0.217),
        ]
        k.rod(u, h, v, ...tip, 0.012, '#725e48', 5)
        leafSprays(k, tip, olive ? 0.471 : 0.543, leaf, rand, 43)
      }
    }
  }
}
