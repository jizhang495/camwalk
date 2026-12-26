import type { Kit } from '../kit'
import {
  downpipe,
  eaves,
  gutter,
  ridge,
  roofFaces,
  roundDoor,
  sashWindow,
  white,
  pavedFoot,
} from '../regional/emmanuelRoadParts'
import { flatArch, paint } from '../regional/jesusLaneHouses'
import { bay } from '../regional/emmanuelRoadPlan'
import { elevation, masonry, opening, panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { crest, inset, out, top } from './w171463869'

// 18 Emmanuel Road, the white half of the house that it shares with No. 19.
// A two-storey canted bay to the road and a long side to Orchard Street.
// https://www.geograph.org.uk/photo/6556771 (2 August 2020, Orchard Street side)
// https://www.geograph.org.uk/photo/4390186 (17 February 2015, the bay)
// https://www.geograph.org.uk/photo/6671310 (24 September 2019, the bay in beige)
// The mapped outline ends at the garage. The real range runs on to the east,
// so the black door and the garage opening stand closer together here.
const beige = 'matte:#d9cdb9',
  dark = 'paintedStock:#35353a',
  plastic = '#e9e8e4',
  black = 'enamel:#1f2022'
const windows = { columns: 2, rows: 1, sill: '#e4e4e0' }

function orchardStreet(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const at = (s: number) => s - w / 2
  const upper = [
    opening(at(1.9), 0.82, 3.86, 5.5, 0.12),
    opening(at(4.6), 0.62, 4.2, 5.36, 0.12),
    opening(at(7.15), 0.95, 3.86, 5.5, 0.12),
    opening(at(10.35), 1.02, 3.8, 5.5, 0.12),
  ]
  const low = opening(at(7.15), 0.98, 0.82, 2.62, 0.12),
    arch = opening(at(4.6), 0.92, base, 2.66, 0.24),
    side = opening(at(9.2), 0.9, base, 2.42, 0.1),
    yard = opening(at(11.15), 2.1, base, 2.5, 0.5)
  masonry(k, w, base, top, white, [...upper, low, arch, side, yard], white)
  for (const o of [...upper, low]) sashWindow(k, o, { ...windows, columns: o.w < 0.7 ? 1 : 2 })
  flatArch(k, low, 0.25, 0.14, white, 0.014)
  roundDoor(k, arch.x, grade(arch.x) + 0.12, {
    a: 0.46,
    spring: 2.2,
    depth: 0.24,
    wall: white,
    lining: white,
    impost: white,
    tint: 'enamel:#26282b',
    ribs: 4,
  })
  // Black half-glazed door beside the garage.
  const foot = grade(side.x) + 0.1
  k.box(side.x, 2.36, -0.05, 0.9, 0.12, 0.12, paint)
  for (const s of [-1, 1]) k.box(side.x + s * 0.415, (2.36 + foot) / 2, -0.05, 0.08, 2.36 - foot, 0.12, paint)
  k.box(side.x, (2.3 + foot) / 2, -0.09, 0.76, 2.3 - foot, 0.05, black)
  for (const s of [-1, 1]) {
    panel(k, side.x + s * 0.17, 1.64, -0.062, 0.22, 1, 'glass:#66757a')
    k.box(side.x + s * 0.17, 0.66, -0.06, 0.22, 0.62, 0.012, '#0f1011')
  }
  k.box(side.x, foot - 0.03, 0.02, 1, 0.12, 0.3, dark)
  // Black boarded doors at the back of the garage opening.
  for (let i = 0; i < 14; i++)
    k.box(
      yard.x + ((i + 0.5) / 14 - 0.5) * yard.w,
      (2.5 + base) / 2,
      -0.47,
      yard.w / 14 - 0.01,
      2.5 - base,
      0.05,
      black
    )
  k.box(yard.x, 2.53, 0.01, yard.w + 0.3, 0.08, 0.05, '#3a3b3d')
  k.box(at(4.15), 3.68, 0.02, 8.3, 0.08, 0.07, white)
  for (const [l, r] of [
    [0, 4.1],
    [5.1, 8.72],
    [9.68, 10.1],
  ])
    k.box(at((l + r) / 2), (0.3 + base) / 2, 0.02, r - l, 0.3 - base, 0.07, dark)
  for (const s of [1.25, 1.75]) k.cyl(at(s), 2.98, 0.015, 0.075, 0.075, 0.04, '#26282b', 12, Math.PI / 2)
  // White soil pipe with its long branches, in front of the black downpipe.
  const x = at(8.22),
    z = 0.13,
    pipe = (a: [number, number], b: [number, number]) => {
      k.rod(a[0], a[1], z, b[0], b[1], z, 0.055, plastic, 10)
      k.ball(b[0], b[1], z, 0.062, 0.062, 0.062, plastic)
    }
  pipe([x - 0.32, 6.75], [x - 0.32, 5.98])
  pipe([x - 0.32, 5.98], [x, 5.86])
  pipe([x, 5.86], [x, 3.3])
  pipe([x, 3.3], [x - 0.62, 3.34])
  pipe([x - 0.62, 3.34], [x - 0.62, 3.52])
  pipe([x, 3.3], [at(9.78), 3.22])
  pipe([at(9.78), 3.22], [at(9.78), 2.66])
  pipe([at(9.78), 2.66], [w / 2, 2.62])
  for (const y of [5.4, 4.6, 3.8]) k.box(x, y, 0.07, 0.15, 0.05, 0.14, plastic)
  downpipe(k, at(8.52), top, base)
  for (const [s, y] of [
    [3.72, 1.5],
    [8.76, 1.5],
    [8.76, 1.05],
  ])
    k.box(at(s) - 0.02, y, 0.06, 0.26, 0.36, 0.11, black)
  eaves(k, -w / 2 - out, w / 2 + 0.24, top, out)
}

/** Canted bay of two storeys, rendered, with strings on small brackets. */
function west(k: Kit, w: number, base: number) {
  masonry(k, w, base, top, white)
  const { from, to, cant } = bay,
    reach = bay.out,
    mid = (from + to) / 2 - w / 2,
    wide = to - from,
    face = wide - 2 * cant,
    slant = Math.hypot(cant, reach),
    turn = Math.atan2(reach, cant)
  const sides: [x: number, z: number, yaw: number, w: number, light: number, columns: number][] = [
    [mid, reach, 0, face, 1.1, 2],
    [mid - (face + cant) / 2, reach / 2, -turn, slant, 0.44, 1],
    [mid + (face + cant) / 2, reach / 2, turn, slant, 0.44, 1],
  ]
  for (const [x, z, yaw, width, light, columns] of sides)
    k.at(x, 0, z, yaw, () => {
      const holes = [opening(0, light, 0.98, 2.66, 0.09), opening(0, light, 3.78, 5.46, 0.09)]
      masonry(k, width, base, top - 0.06, beige, holes, beige)
      for (const o of holes) sashWindow(k, o, { columns, rows: 1, sill: beige })
      for (const [y, h, d] of [
        [0.86, 0.11, 0.13],
        [3.12, 0.07, 0.07],
        [3.64, 0.13, 0.15],
        [5.6, 0.1, 0.08],
      ])
        k.box(0, y, d / 2 - 0.03, width + 0.06, h, d + 0.06, 'matte:#d0c3ad')
      const n = Math.max(2, Math.round(width / 0.45))
      for (const y of [0.74, 3.51])
        for (let i = 0; i < n; i++)
          k.box(((i + 0.5) / n - 0.5) * width, y, 0.04, 0.09, 0.13, 0.1, 'matte:#d0c3ad')
      k.box(0, (0.3 + base) / 2, 0.02, width + 0.03, 0.3 - base, 0.07, dark)
      k.box(0, top + 0.02, 0.07, width + 0.12, 0.14, 0.18, gutter)
    })
  // Flat lead top, level with the eaves.
  const l = mid - wide / 2,
    y = top + 0.085
  const plan: Point[] = [
    [l, y, 0],
    [l + cant, y, reach],
    [l + wide - cant, y, reach],
    [l + wide, y, 0],
  ]
  k.tri(plan[0], plan[1], plan[2], '#6f7376')
  k.tri(plan[0], plan[2], plan[3], '#6f7376')
  k.box(w / 4 + 0.62, 3.68, 0.02, w / 2 - 1.05, 0.08, 0.07, white)
  k.box(w / 4 + 0.62, (0.3 + base) / 2, 0.02, w / 2 - 1.05, 0.3 - base, 0.07, dark)
  eaves(k, mid + wide / 2 + 0.1, w / 2 + out, top, out)
}

/** The south half of the shared roof. In the frame of the Orchard Street wall,
 * u runs back from the west front and v runs from the party wall to the street. */
function roof(k: Kit, w: number, depth: number) {
  const y = top + 0.05
  const at = (u: number, v: number, h: number): Point => [u - w / 2, h, v - depth]
  const pitch = (crest - y) / (inset + out),
    edge = depth + out,
    crown = edge - (inset + out),
    wing = 2.7,
    peak = y + pitch * (edge - wing),
    north = 2 * wing - edge,
    yard = 5.6 + out,
    e = w + 0.25
  const hip = at(inset, crown, crest),
    // Where the ridge of the wing meets the slope over the yard.
    meet = at(inset + ((crest - peak) * (yard - inset)) / (crest - y), wing, peak),
    end = at(e - (edge - wing), wing, peak)
  roofFaces(k, [
    [at(-out, 0, y), at(-out, edge, y), hip, at(inset, 0, crest)],
    [at(-out, edge, y), at(e, edge, y), end, meet, hip],
    [at(yard, 0, y), at(yard, north, y), meet, hip, at(inset, 0, crest)],
    [at(e, north, y), at(yard, north, y), meet, end],
    [at(e, edge, y), at(e, north, y), end],
  ])
  ridge(k, at(inset, 0, crest), hip)
  ridge(k, hip, at(-out, edge, y))
  ridge(k, meet, end)
  ridge(k, hip, meet)
  for (const v of [edge, north]) ridge(k, end, at(e, v, y))
}

const model: BuildingDetail = {
  id: 'w172397104',
  name: '18 Emmanuel Road',
  view: [623.5, -238, 633.3, -234.4, 3.2],
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[5], p[0], (w, base, grade) => {
      orchardStreet(k, w, base, grade)
      roof(k, w, 4.11)
    })
    elevation(k, site, p[4], p[5], (w, base) => west(k, w, base))
    elevation(k, site, p[0], p[1], (w, base) => {
      masonry(k, w, base, top, white)
      eaves(k, -w / 2 - out, w / 2 + 0.2, top, 0.25)
    })
    elevation(k, site, p[1], p[2], (w, base) => {
      const o = opening(0.6, 0.9, 3.9, 5.3, 0.1)
      masonry(k, w, base, top, white, [o], white)
      sashWindow(k, o, windows)
      eaves(k, -w / 2, w / 2, top, 0.2)
    })
    elevation(k, site, p[2], p[3], (w, base) => {
      masonry(k, w, base, top, white)
      eaves(k, -w / 2, w / 2, top, out)
    })
    pavedFoot(k, p[4], p[5], [0, 1])
    pavedFoot(k, p[5], p[0], [0, 3])
    return true
  },
}
export default model
