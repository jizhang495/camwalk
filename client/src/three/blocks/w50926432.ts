import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { coat, dim, flat, sheet, type Coat } from '../regional/homeFinish'
import {
  door,
  lights,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  slope,
  verge,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { linnett, linnettPoint } from '../regional/sturtonHallsPlan'
import { boxAlong, casement, soffit } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// Linnett House, sheltered flats on the east side of Sturton Street. Two golden
// brown brick fronts with white casements stand either side of a deep notch. The
// north one hangs over a recessed ground floor and the open way to the yard.
// A higher storey steps up in the middle of the roof and a wing runs east.
// Seen on: https://www.geograph.org.uk/photo/6035220 (28 January 2019),
// https://www.geograph.org.uk/photo/4813588 (20 June 2015) and
// https://www.geograph.org.uk/photo/5810768 (17 June 2018).
// Eaves, roof slopes and the step come from the 2019 survey. No photograph
// shows the rear or the wing, so their windows and doors are estimates.
const brick = coat('gault:#b1966a'),
  tiles = coat('concrete:#57524e'),
  white = '#eceeea',
  joint = '#c7b592',
  dark = '#2c2a29'
const { north, notch, south, inset, door: entry, depth, rear, wing } = linnett
const all: [number, Coat][] = [[99, brick]]
const eaves = 5.5,
  step = 7.4,
  slant = 0.46,
  high = 10.85
/** Height of the front roof and of the rear roof, by metres behind the street. */
const front = (d: number) => eaves + slant * d,
  behind = (d: number) => high - slant * (d - step)

const upper = (u: number, w: number) => opening(u, w, 4.06, 5.28, 0.08)
const lower = (u: number, w: number) => opening(u, w, 1.38, 2.6, 0.08)
const narrow = 0.76,
  broad = 1.5

/** Wall with casements in every opening. */
function flats(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  tops: number | Vec2[],
  ops: Opening[],
  base?: number,
  more?: (w: number) => void
) {
  wall(k, s, p, q, { tops, bands: all, ops, base, phase: p[0] - p[1] }, (w) => {
    ops.forEach((o, i) => {
      if (o.top - o.low < 1.9) casement(k, o, white, i % 4 === 1)
    })
    more?.(w)
  })
}

function streetSide(k: Kit, s: Site) {
  const [n, S] = notch
  // First floor over the recess.
  const over = [upper(-0.74, narrow), upper(1.6, broad), upper(4.65, broad), upper(6.8, narrow)].map((o) => ({
    ...o,
    x: o.x - north,
  }))
  flats(k, s, [north, 0], [n, 0], eaves, over, linnett.soffit, (w) => {
    k.box(w / 2, 3.15, 0.012, w, 0.05, 0.045, joint)
    k.box(w / 2, linnett.soffit + 0.035, 0.012, w, 0.07, 0.03, '#8d6f4b')
    sheet(k, 5.4, 5.415, 2.56, 3.12, 0.003, dim(joint, 0.9))
  })
  const under = flat('#cfc6b2', 0.8)
  soffit(
    k,
    [
      [north, 0],
      [n, 0],
      [n, -inset],
      [north, -inset],
    ],
    linnett.soffit,
    under
  )
  soffit(
    k,
    [
      [north, -inset],
      [0, -inset],
      [0, -depth],
      [north, -depth],
    ],
    linnett.soffit,
    flat('#c2b9a5', 0.62)
  )

  // Recessed ground floor with the noticeboard. No photograph shows what it says.
  const g = s.grade(4.5, -inset + 0.3) + 0.04
  const pane = opening(2.3, broad, 1.0, 2.24, 0.08),
    way = opening(4.5, 1.16, g, 2.24, 0.12)
  wall(k, s, [0, -inset], [n, -inset], { tops: linnett.soffit, bands: all, ops: [pane, way] }, () => {
    casement(k, pane, white)
    door(k, way, { paint: white, frame: white, kind: 'glazed', step: '#9b978e' })
    k.box(6.5, 1.72, 0.03, 0.8, 0.74, 0.05, white)
    k.box(6.5, 1.72, 0.057, 0.68, 0.62, 0.006, '#d8dad4')
    // Lamps under the overhang, and two ribbed bins by the north end.
    for (const x of [3.5, 6.0]) {
      k.box(x, 2.22, 0.08, 0.16, 0.22, 0.14, '#28292b')
      k.box(x, 2.16, 0.085, 0.12, 0.1, 0.145, '#e8e2cd')
    }
    pipe(k, 0.12, g, linnett.soffit, 0.07, '#8e8a80', 0.04)
    for (const x of [0.42, 1.12]) {
      const y = s.grade(x, -inset + 0.4)
      k.box(x, y + 0.42, 0.42, 0.6, 0.84, 0.62, '#84766c')
      k.box(x, y + 0.87, 0.42, 0.65, 0.07, 0.67, '#94867b')
      for (let i = 1; i < 6; i++) k.box(x, y + i * 0.14, 0.42, 0.63, 0.03, 0.65, '#6f635b')
    }
  })

  // Back of the notch: the glazed entrance with a stair window above it.
  const e = s.grade(9.1, -entry + 0.3) + 0.05
  const enter = opening(1, 1.5, e, 2.32, 0.1),
    stair = opening(1, 0.9, 3.7, 5.6, 0.08)
  wall(k, s, [n, -entry], [S, -entry], { tops: front(entry), bands: all, ops: [enter, stair] }, () => {
    lights(k, enter, { frame: white, parts: 2, transom: 1.98 + e, glass: 'glass:#39474c' })
    k.box(1 + 0.12, e + 1.02, 0, 0.03, 0.4, 0.05, '#c3c5c2')
    k.box(1, e - 0.05, 0.12, 1.7, 0.12, 0.5, '#9b978e')
    lights(k, stair, { frame: white, parts: 2, transom: 4.4 })
  })
  // Its two cheeks. The north one starts under the first floor.
  const line: Vec2[] = [
    [0, front(entry)],
    [entry, eaves],
  ]
  wall(k, s, [S, -entry], [S, 0], { tops: line, bands: all, phase: 1 }, () => verge(k, line, 0.03, white, 0.14))
  const cheek: Vec2[] = [
    [0, eaves],
    [entry, front(entry)],
  ]
  wall(k, s, [n, 0], [n, -entry], { tops: cheek, bands: all, base: linnett.soffit, phase: 2 }, () =>
    verge(k, cheek, 0.03, white, 0.14)
  )
  wall(k, s, [n, -inset], [n, -entry], { tops: linnett.soffit, bands: all })

  // South part, with pale string course and joints.
  const at = [
    [11.75, narrow],
    [13.9, broad],
    [16.87, broad],
    [18.9, narrow],
    [21.3, broad],
    [23.24, narrow],
  ]
  const ops = [...at.map(([u, w]) => lower(u - S, w)), ...at.map(([u, w]) => upper(u - S, w))]
  flats(k, s, [S, 0], [south, 0], eaves, ops, undefined, (w) => {
    k.box(w / 2, 3.4, 0.012, w, 0.07, 0.045, joint)
    for (const u of [14.85, 15.75, 20.2]) k.box(u - S, 1.62, 0.004, 0.022, 3.5, 0.012, joint)
    const g = s.grade(17, 0.3)
    pipe(k, 0.1, g + 0.05, eaves - 0.1, 0.07, '#b9b3a5', 0.04)
    // White swan neck into a grey pipe at the south end.
    pipe(k, w - 0.12, g + 0.05, 4.72, 0.07, '#7e7b76', 0.045)
    k.rod(w - 0.12, 4.7, 0.07, w - 0.12, 4.98, 0.12, 0.045, white, 7)
    k.rod(w - 0.12, 4.98, 0.12, w - 0.2, 5.12, 0.22, 0.045, white, 7)
    k.rod(w - 0.2, 5.12, 0.22, w - 0.2, 5.36, 0.24, 0.045, white, 7)
  })
}

function roofs(k: Kit, s: Site) {
  const [n, S] = notch
  const over = { paint: tiles, trim: white, gutter: white }
  // Street slopes. Between them the roof starts behind the notch.
  for (const [a, b] of [
    [north, n],
    [S, south],
  ])
    pitch(k, s, [a, 0], [b, 0], { ...over, eaves, run: step, rise: slant * step, out: 0.2, ends: [0.06, 0.06] })
  pitch(k, s, [n, -entry], [S, -entry], {
    ...over,
    eaves: front(entry),
    run: step - entry,
    rise: slant * (step - entry),
    out: 0.12,
  })
  // Upright wall where the rear storey rises over the front roof.
  wall(k, s, [north, -step], [south, -step], { tops: high, bands: all, base: front(step) - 0.05 }, (w) => {
    k.box(w / 2, high + 0.03, 0.03, w + 0.16, 0.16, 0.22, dark)
  })
  const down = (a: number, b: number, d: number) =>
    slope(
      k,
      s,
      [
        [a, high + 0.02, -step],
        [a, behind(d + 0.2) + 0.02, -d - 0.2],
        [b, behind(d + 0.2) + 0.02, -d - 0.2],
        [b, high + 0.02, -step],
      ],
      tiles,
      behind(d)
    )
  down(wing.north, south + 0.06, rear)
  down(north - 0.06, wing.north, depth)
  // Ends of the building, below the front roof and below the rear one.
  const lead: Vec2[] = [
    [0, eaves],
    [step, front(step)],
  ]
  wall(k, s, [south, 0], [south, -step], { tops: lead, bands: all }, () => {
    verge(k, lead, 0.05, white, 0.17)
    // Bricks oversail under the end of the gutter.
    for (let i = 0; i < 3; i++)
      k.box(0.09 - i * 0.03, 5.3 - i * 0.09, 0.02, 0.3 - i * 0.07, 0.09, 0.05, '#97764c')
  })
  const tail: Vec2[] = [
    [0, high],
    [rear - step, behind(rear)],
  ]
  wall(k, s, [south, -step], [south, -rear], { tops: tail, bands: all, phase: step }, () =>
    verge(k, tail, 0.04, dark, 0.16)
  )
  const end: Vec2[] = [
    [0, behind(depth)],
    [depth - step, high],
  ]
  wall(k, s, [north, -depth], [north, -step], { tops: end, bands: all, base: linnett.soffit }, () =>
    verge(k, end, 0.04, dark, 0.16)
  )
  const lean: Vec2[] = [
    [0, front(step)],
    [step, eaves],
  ]
  wall(
    k,
    s,
    [north, -step],
    [north, 0],
    { tops: lean, bands: all, base: linnett.soffit, phase: depth - step },
    () => {
      verge(k, lean, 0.05, white, 0.17)
      k.box(step / 2, 3.15, 0.012, step, 0.05, 0.045, joint)
      for (let i = 0; i < 3; i++)
        k.box(step - 0.09 + i * 0.03, 5.3 - i * 0.09, 0.02, 0.3 - i * 0.07, 0.09, 0.05, '#97764c')
    }
  )
  // Aerial on the front slope and three roof vents.
  k.cyl(19.6, front(5.4) + 1, -5.4, 0.02, 0.02, 2, '#8b8d8e', 6)
  k.box(19.6, front(5.4) + 1.9, -5.4, 1.3, 0.025, 0.025, '#8b8d8e', 0, 0.35)
  for (let i = -3; i < 4; i++)
    k.box(19.6 + i * 0.19, front(5.4) + 1.9, -5.4 - i * 0.07, 0.02, 0.02, 0.5, '#8b8d8e', 0, 0.35)
  for (const u of [3, 12, 20]) k.cyl(u, behind(11) + 0.2, -11, 0.07, 0.07, 0.5, '#55534f', 8)
}

function yardSide(k: Kit, s: Site) {
  const floors = (xs: number[], w: number, levels: number[]) =>
    levels.flatMap((y) => xs.map((x) => opening(x, w, y, y + 1.22, 0.08)))
  const three = [1.0, 3.78, 6.3]
  // Way to the yard and the three storeys behind it.
  wall(k, s, [0, -depth], [0, -inset], { tops: linnett.soffit, bands: all, phase: 3 }, (w) => {
    const g = s.grade(-0.4, -10) + 0.04
    k.box(w - 4, g + 1, 0.02, 0.96, 2.0, 0.05, '#dfe0da')
    k.box(w - 4, g + 1, 0.05, 0.84, 1.92, 0.03, '#5a6b72')
    for (const x of [2, 6.4, 10.6]) k.box(x, 2.2, 0.06, 0.26, 0.14, 0.12, '#e9e6d8')
  })
  flats(k, s, [wing.north, -depth], [0, -depth], behind(depth), [
    ...floors([2.2, 6.6], broad, three),
    ...floors([4.4, 8.8], narrow, three),
  ])
  flats(k, s, [0, -depth], [north, -depth], behind(depth), floors([1], narrow, three.slice(1)), linnett.soffit)
  const g = s.grade(20, -rear - 0.4) + 0.04
  flats(
    k,
    s,
    [south, -rear],
    [wing.near, -rear],
    behind(rear),
    [
      ...floors([1.6, 6.2], broad, three),
      ...floors([3.9, 9.3], narrow, three),
      opening(8.0, 0.96, g, 2.2, 0.1),
    ],
    undefined,
    () => door(k, opening(8.0, 0.96, g, 2.2, 0.1), { paint: '#47606b', frame: white, kind: 'glazed' })
  )
  flats(k, s, [wing.near, -rear], [wing.north, -rear], behind(rear), [], eaves - 0.15)
  wall(k, s, [wing.north, -rear], [wing.north, -depth], { tops: behind(depth), bands: all, base: eaves - 0.15 })
  for (const [a, b, d] of [
    [wing.north, north, depth],
    [south, wing.near, rear],
  ])
    boxAlong(k, [a, -d], [b, -d], behind(d) - 0.2, 0.13, 0.24, 0.1, dark, 0.05)

  // East wing of two storeys. Its first part has only the north half.
  const top = 7.36,
    half = (wing.south - wing.north) / 2,
    rise = top - eaves,
    mid = wing.north + half
  const bays = [2.6, 6.9, 11.2, 15.5, 19.8, 24]
  const two = [1.0, 3.72]
  flats(k, s, [wing.north, -wing.end], [wing.north, -depth], eaves, [
    ...floors(
      bays.filter((_, i) => i % 2 === 0),
      broad,
      two
    ),
    ...floors(
      bays.filter((_, i) => i % 2 === 1),
      narrow,
      two
    ),
  ])
  const h = s.grade(wing.south + 0.4, -30) + 0.04
  const doors = [opening(6.2, 0.96, h, 2.16, 0.1), opening(14.4, 0.96, h, 2.16, 0.1)]
  flats(
    k,
    s,
    [wing.south, -wing.from],
    [wing.south, -wing.end],
    eaves,
    [...floors([2.4, 10.3, 17.6], broad, two), ...floors([6.2, 14.4], narrow, two.slice(1)), ...doors],
    undefined,
    () => doors.forEach((o) => door(k, o, { paint: '#47606b', frame: white, kind: 'glazed' }))
  )
  const gable: Vec2[] = [
    [0, eaves],
    [half, top],
    [2 * half, eaves],
  ]
  flats(
    k,
    s,
    [wing.south, -wing.end],
    [wing.north, -wing.end],
    gable,
    floors([half], broad, two),
    undefined,
    () => verge(k, gable, 0.05, white, 0.16)
  )
  // South side of the first part, a lean-to that ends under the ridge of the wing.
  const near = eaves + (rise * (wing.near - wing.north)) / half
  flats(
    k,
    s,
    [wing.near, -rear],
    [wing.near, -wing.from],
    near,
    floors([2.2, 5.2], narrow, two),
    undefined,
    (w) => k.box(w / 2, near + 0.02, 0.02, w, 0.14, 0.18, dark)
  )
  const west: Vec2[] = [
    [0, near],
    [mid - wing.near, top],
    [wing.south - wing.near, eaves],
  ]
  wall(k, s, [wing.near, -wing.from], [wing.south, -wing.from], { tops: west, bands: all }, () =>
    verge(k, west, 0.05, white, 0.16)
  )
  const over = { eaves, rise, out: 0.18, paint: tiles, trim: white, gutter: white }
  pitch(k, s, [wing.north, -wing.end], [wing.north, -wing.from], { ...over, run: half, ends: [0.06, 0] })
  pitch(k, s, [wing.north, -wing.from], [wing.north, -rear], {
    ...over,
    run: wing.near - wing.north,
    rise: near - eaves,
  })
  pitch(k, s, [wing.south, -wing.from], [wing.south, -wing.end], { ...over, run: half, ends: [0.06, 0.06] })
  ridge(k, [mid, top, -wing.from], [mid, top, -wing.end - 0.05], '#4d4945', 0.1)
  for (const [x, z] of [
    [wing.north - 0.07, -depth - 0.2],
    [wing.north - 0.07, -wing.end + 0.2],
    [wing.south + 0.07, -wing.end + 0.2],
  ])
    k.cyl(x, eaves / 2, z, 0.04, 0.04, eaves - 0.3, '#8a867e', 7)
}

/** Paving of the recess, the way through and the notch. */
function floor(k: Kit) {
  terrain(k, () => {
    const lay = (u: Vec2, d: Vec2, finish: string) =>
      k.convexGround(
        [
          [u[0], -d[0]],
          [u[1], -d[0]],
          [u[1], -d[1]],
          [u[0], -d[1]],
        ],
        0.028,
        finish
      )
    lay([north, 0], [0, depth], 'asphalt:#b5b1a9')
    lay([0, notch[0]], [0, inset], 'flags:#bdb8ac')
    lay([notch[0], notch[1]], [0, entry], 'flags:#bdb8ac')
  })
}

const model: BuildingDetail = {
  id: 'w50926432',
  name: 'Linnett House',
  view: [...linnettPoint(20.5, -8.6), ...linnettPoint(9, 0.6), 3.4],
  mass(k, building) {
    onFront(k, building, 11, (s) => {
      streetSide(k, s)
      roofs(k, s)
      yardSide(k, s)
      if (k.scope === 'district') floor(k)
    })
    return true
  },
}
export default model
