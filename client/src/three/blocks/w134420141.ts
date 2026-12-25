import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet } from '../regional/homeFinish'
import {
  door,
  onEdge,
  onFront,
  opening,
  pipe,
  slope,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { gates, stair } from '../regional/gwydirPlan'
import { concrete, frameWhite, gateLeaf, paintBlue, upperLight, workDoor, works } from '../regional/gwydirYard'
import type { BuildingDetail } from './types'

// Units 8 and 9 of the Gwydir Enterprise Centre, a flat-roofed block on the
// north side of the yard road. Red-brown brick with two pale concrete bands, an
// east side painted cream, and a boarded stair that climbs along it.
// Seen on: https://www.geograph.org.uk/photo/4825665 (29 November 2015), which
// shows the south end and the start of the east side and gives their openings.
// The roof stands 6 m up in the 2019 survey, the store at the north 2.9 m. The
// other sides repeat the windows and bands of the south end as an estimate.
const cream = coat('painted:#e4dfc3'),
  lead = coat('felt:#5d5f60')
const roof = 5.86,
  high = 6
const brick: Bands = [[99, works]]
const window = (x: number, w = 2.2) => opening(x, w, 3.86, 5.04, 0.09)

/** Concrete bands under and over the upper windows, and the coping. */
function bands(k: Kit, w: number, l = 0) {
  k.box((l + w) / 2, 3, 0.012, w - l, 0.5, 0.05, concrete)
  k.box((l + w) / 2, 5.27, 0.012, w - l, 0.42, 0.05, concrete)
  k.box((l + w) / 2, high + 0.02, -0.05, w - l + 0.1, 0.1, 0.32, '#827c70')
}
function side(k: Kit, s: Site, p: Vec2, q: Vec2, ups: Opening[], ops: Opening[] = [], doors: Opening[] = []) {
  wall(k, s, p, q, { tops: high, bands: brick, ops: [...ups, ...ops, ...doors] }, (w) => {
    bands(k, w)
    for (const o of ups) upperLight(k, o)
    for (const o of ops) {
      upperLight(k, o)
      k.box(o.x, o.top + 0.1, 0.012, o.w + 0.3, 0.2, 0.05, concrete)
    }
    for (const o of doors) {
      workDoor(k, o)
      k.box(o.x, o.top + 0.1, 0.012, o.w + 0.3, 0.2, 0.05, concrete)
    }
  })
}

function southEnd(k: Kit, s: Site) {
  const up = window(2.5, 2.26)
  const louvre = opening(1.98, 0.42, 1.15, 2.06, 0.1),
    white = opening(2.62, 0.72, s.grade(2.6, 0.3) + 0.03, 2.06, 0.12),
    blue = opening(4.02, 0.7, s.grade(4, 0.3) + 0.03, 2.06, 0.12)
  wall(k, s, [0, 0], [4.67, 0], { tops: high, bands: brick, ops: [up, louvre, white, blue] }, (w) => {
    bands(k, w)
    upperLight(k, up)
    // Top lights over the three casements.
    k.box(up.x, 4.68, -0.055, up.w - 0.1, 0.05, 0.06, frameWhite)
    sheet(k, louvre.x - 0.21, louvre.x + 0.21, louvre.low, louvre.top, -0.09, '#7f8483')
    for (let y = louvre.low + 0.06; y < louvre.top; y += 0.11)
      k.box(louvre.x, y, -0.05, 0.4, 0.012, 0.09, '#e6e8e6', 0.5)
    door(k, white, { paint: '#e4e6e4', frame: '#dcdedb', kind: 'plain', step: '#9a968d' })
    door(k, blue, { paint: paintBlue, frame: '#9fb0c0', kind: 'plain', step: '#9a968d' })
    k.box(2.3, 2.17, 0.014, 1.5, 0.2, 0.05, concrete)
    k.box(3.42, 2.42, 0.02, 0.4, 0.3, 0.02, '#e9eae8')
    // Pale duct down the corner, a cast-iron vent and a flood light.
    k.box(4.63, 3.05, 0.06, 0.16, 6, 0.12, '#a9b8c8')
    pipe(k, 4.42, 5.1, 6.75, 0.12, '#c6c1b3', 0.07)
    k.ball(4.42, 6.8, 0.12, 0.12, 0.12, 0.12, '#a9a28c')
    k.rod(4.42, 5.1, 0.12, 4.6, 4.95, 0.1, 0.06, '#c6c1b3', 7)
    k.box(0.1, 4.05, 0.2, 0.3, 0.14, 0.24, '#5a5c5e', 0.4)
    k.box(2.2, 2.68, 0.045, 4.2, 0.03, 0.03, '#2d2e30')
  })
  // Lead hood of a duct on the roof.
  k.box(0.75, 6.35, -1.1, 1.1, 0.8, 1.1, '#57595b')
  k.cyl(0.75, 6.9, -1.1, 0.12, 0.92, 0.32, '#4b4d4f', 4, 0, Math.PI / 4)
}

function eastSide(k: Kit, s: Site) {
  const ne = s.ring[4]
  const slit = opening(2.2, 2.2, 4.66, 5.04, 0.08)
  const more = [window(9.2, 1.7), window(13, 1.7), window(16.8, 1.7)]
  const landing = opening(stair.to - 0.75, 0.86, 3.12, 5.1, 0.1)
  wall(k, s, [stair.wall, 0], ne, { tops: high, bands: [[99, cream]], ops: [slit, ...more, landing] }, (w) => {
    k.box(w / 2, high + 0.02, -0.05, w + 0.1, 0.1, 0.32, '#827c70')
    for (const o of more) upperLight(k, o)
    k.box(slit.x, (slit.low + slit.top) / 2, -0.05, slit.w, slit.top - slit.low, 0.04, 'glass:#4d5254')
    for (const y of [slit.low, slit.top]) k.box(slit.x, y, -0.02, slit.w + 0.06, 0.06, 0.09, '#5a5c5d')
    k.box(slit.x + 0.3, slit.low - 0.05, 0.02, slit.w + 0.2, 0.05, 0.1, '#cfcab2')
    k.box(1.1, 3.9, 0.07, 0.28, 0.34, 0.14, '#59554c')
    door(k, landing, { paint: paintBlue, frame: '#9fb0c0', kind: 'plain', step: false })
  })
  // Covered stair. The roof and the boarded side rise together to a landing.
  const { from, to, out } = stair
  const top = 4.6,
    rise = 3.1
  k.at(stair.wall, 0, 0, Math.PI / 2, () => {
    const floor = s.grade(stair.wall + 0.7, -from)
    const up = (x: number) => floor + rise * Math.min(1, Math.max(0, (x - from) / (top - from)))
    const boards = paintBlue
    const [face, inner] = [out, out - 0.05]
    const quad = (a: number[], b: number[], c: number[], d: number[], tint: string) => {
      const p = [a, b, c, d] as [number, number, number][]
      k.tri(p[0], p[1], p[2], tint)
      k.tri(p[0], p[2], p[3], tint)
    }
    const clear = 2.3
    for (const [z, flip] of [
      [face, false],
      [inner, true],
    ] as const) {
      const [a, b, c] = [from + 0.05, top, to]
      const parts = [
        [a, b],
        [b, c],
      ]
      for (const [l, r] of parts) {
        const y = (x: number, n: number) => (x <= from + 0.06 ? floor + n : up(x) + n)
        const pts = [
          [l, y(l, 0.02), z],
          [r, y(r, -0.12), z],
          [r, y(r, clear), z],
          [l, y(l, clear), z],
        ]
        if (flip) quad(pts[1], pts[0], pts[3], pts[2], dim(boards, 0.7))
        else quad(pts[0], pts[1], pts[2], pts[3], boards)
      }
    }
    // Joints of the boards run with the stair.
    for (let i = 1; i < 14; i++) {
      const y = (i * clear) / 14
      quad(
        [from + 0.05, floor + y, face + 0.004],
        [top, floor + rise + y, face + 0.004],
        [top, floor + rise + y + 0.012, face + 0.004],
        [from + 0.05, floor + y + 0.012, face + 0.004],
        dim(boards, 0.8)
      )
      sheet(k, top, to, floor + rise + y, floor + rise + y + 0.012, face + 0.004, dim(boards, 0.8))
    }
    // Roof with a deep cream edge.
    const lid = '#d3cdb0'
    const [y0, y1] = [floor + clear - 0.1, floor + rise + clear]
    for (const [y, tint] of [
      [0.1, lid],
      [0, '#a9a58f'],
    ] as const) {
      const [a, b] = [from - 0.35, top]
      quad([a, y0 + y, face + 0.1], [b, y1 + y, face + 0.1], [b, y1 + y, 0], [a, y0 + y, 0], tint)
      quad([b, y1 + y, face + 0.1], [to + 0.1, y1 + y, face + 0.1], [to + 0.1, y1 + y, 0], [b, y1 + y, 0], tint)
    }
    quad(
      [from - 0.35, y0 - 0.06, face + 0.1],
      [top, y1 - 0.06, face + 0.1],
      [top, y1 + 0.1, face + 0.1],
      [from - 0.35, y0 + 0.1, face + 0.1],
      '#c9c7b4'
    )
    sheet(k, top, to + 0.1, y1 - 0.06, y1 + 0.1, face + 0.1, '#c9c7b4')
    k.box(from - 0.35, y0 + 0.02, face / 2 + 0.05, 0.05, 0.16, face + 0.1, '#c9c7b4')
    k.cyl(from - 0.2, (floor + y0) / 2, face + 0.02, 0.04, 0.04, y0 - floor, '#d9dad6', 8)
    k.box(to, floor + rise + clear / 2, face / 2, 0.05, clear + 0.1, face, boards)
    k.box((top + to) / 2, floor + rise - 0.06, face / 2, to - top, 0.1, face, '#4d5053')
    for (const x of [top + 0.1, to - 0.1])
      k.box(x, (floor + rise) / 2, face - 0.06, 0.1, floor + rise, 0.1, '#26282a')
    // Open steel treads.
    const n = 15
    for (let i = 1; i <= n; i++) {
      const x = from + ((i - 0.5) * (top - from)) / n
      k.box(x, floor + (i * rise) / n - 0.02, face / 2, 0.26, 0.04, face - 0.12, '#55585b')
    }
    for (const z of [0.07, face - 0.1])
      k.rod(from + 0.1, floor + 0.06, z, top, floor + rise - 0.08, z, 0.05, '#2b2d2f', 5)
  })
}

function rest(k: Kit, s: Site) {
  const [sw, inner, , , ne, notch, store, storeW, corner, nw] = s.ring
  const g = (x: number, z: number) => s.grade(x, z) + 0.03
  // West side of the long arm and the block across its north end.
  const arm = -inner[1]
  side(
    k,
    s,
    inner,
    [0, 0],
    [2.2, 6.4, 10.8].map((x) => window(x)),
    [opening(2.2, 2.2, 1, 2.2, 0.09), opening(10.8, 2.2, 1, 2.2, 0.09)],
    [opening(6.4, 1, g(-0.3, -arm + 6.4), 2.2, 0.12)]
  )
  side(
    k,
    s,
    sw,
    inner,
    [window(3.4, 2.6)],
    [opening(1.8, 1.8, 1, 2.2, 0.09)],
    [opening(4.8, 1.8, g(-2, -13.5), 2.3, 0.12)]
  )
  side(
    k,
    s,
    nw,
    sw,
    [window(2.2), window(5.9)],
    [opening(2.2, 2.2, 1, 2.2, 0.09), opening(5.9, 2.2, 1, 2.2, 0.09)]
  )
  side(k, s, corner, nw, [window(2.65)], [opening(2.65, 1.8, 1, 2.2, 0.09)])
  side(k, s, notch, corner, [window(2.4)])
  side(k, s, ne, notch, [])
  const flatRoof = (ring: Vec2[], y: number) =>
    slope(
      k,
      s,
      ring.map(([x, z]) => [x, y, z]),
      lead,
      y
    )
  flatRoof([[0, 0], [stair.wall, 0], ne, [0, ne[1]]], roof)
  // The north end runs at an angle behind the store.
  const bend: Vec2 = [0, corner[1] + ((notch[1] - corner[1]) * -corner[0]) / (notch[0] - corner[0])]
  flatRoof([sw, [0, sw[1]], bend, corner, nw], roof)
  flatRoof([[0, ne[1]], notch, bend], roof)
  // Low store at the north end.
  const low = 2.9
  const wide = opening(2.4, 2.4, g(0.7, store[1] - 0.3), 2.3, 0.1)
  wall(k, s, store, storeW, { tops: low, bands: brick, ops: [wide] }, () => {
    k.box(wide.x, (wide.low + wide.top) / 2, -0.07, wide.w, wide.top - wide.low, 0.05, paintBlue)
    for (let i = 1; i < 16; i++)
      sheet(
        k,
        wide.x - 1.2 + i * 0.15,
        wide.x - 1.192 + i * 0.15,
        wide.low,
        wide.top,
        -0.044,
        dim(paintBlue, 0.7)
      )
    k.box(wide.x, wide.top + 0.1, 0.012, wide.w + 0.4, 0.2, 0.05, concrete)
  })
  for (const [p, q] of [
    [storeW, corner],
    [notch, store],
  ] as [Vec2, Vec2][]) {
    const pane = opening(2.6, 1.6, 1.2, 2.15, 0.09)
    wall(k, s, p, q, { tops: low, bands: brick, ops: [pane] }, () => upperLight(k, pane))
  }
  for (const [p, q] of [
    [store, storeW],
    [storeW, corner],
    [notch, store],
  ] as [Vec2, Vec2][])
    onEdge(k, p, q, (w) => k.box(w / 2, low, -0.02, w + 0.12, 0.16, 0.24, '#8b867a'))
  flatRoof([notch, store, storeW, corner], low - 0.02)
  // Vents and roof lights.
  for (const [x, z] of [
    [2.3, -5.5],
    [2.3, -10.5],
    [-3.4, -17.8],
  ]) {
    k.box(x, roof + 0.16, z, 1.3, 0.32, 1.3, '#cfd0ca')
    k.box(x, roof + 0.34, z, 1.16, 0.06, 1.16, 'glass:#7f9298')
  }
}

const model: BuildingDetail = {
  id: 'w134420141',
  name: 'Offices of the Gwydir Enterprise Centre',
  partOf: 'w134420139',
  view: [1455.8, 36.1, 1447.6, 32.7, 3.2],
  mass(k, building) {
    onFront(k, building, 2, (s) => {
      southEnd(k, s)
      eastSide(k, s)
      rest(k, s)
      if (k.scope === 'district')
        for (const [a, b] of gates.block) gateLeaf(k, a, b, s.grade((a[0] + b[0]) / 2, a[1]))
    })
    return true
  },
}
export default model
