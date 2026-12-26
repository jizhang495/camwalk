import type { Kit } from '../kit'
import {
  archRing,
  archTop,
  buttress,
  decorated,
  plate,
  pointedWindow,
  ribbon,
  tileSlope,
  windowHole,
  type Arch,
  type Pt,
} from '../regional/bodleyMasonry'
import { northPiers, southPiers, yaw } from '../regional/places/plans/barnwellAbbeyChurch'
import type { BuildingDetail } from './types'

// Barnwell Priory's former gate chapel, on the north of Newmarket Road.
// Cambridgeshire HER 05001 (RCHM inventory, 1959) gives the lancet count,
// continuous tiled roof, transomed south window and dates of the additions.
// https://capturingcambridge.org/wp-content/uploads/2023/01/CHER-enq.-2102.pdf#page=47
// Church Heritage Record 614028 describes the two weatherings, the bells
// within the west apex, the west door of the vestry and the closed porch.
// https://facultyonline.churchofengland.org/church-heritage-record-cambridge-christ-church-614028
// https://historicengland.org.uk/listing/the-list/list-entry/1126143
// Dimensions from OSM edge 0 and the EA eaves and ridge. Set out the two
// north gables from the offsets in the footprint. The porch, openings and
// levels of masonry courses are estimates. The churchyard plan holds the
// missing footprint of the porch and the projections of the buttresses.
const length = 24.42,
  span = 7.7,
  eaves = 6.2,
  ridge = 9.7,
  base = -0.55
const right = Math.PI / 2
const wall = 'rubble:#c9bfa9',
  stone = 'portland:#e1d6bc',
  mould = 'stone:#c6b99e'
const tiles = 'slate:#a16b56',
  iron = '#393836',
  bronze = 'metal:#827557'
const glass = 'leaded:#58646a'
type Opening = Arch & { kind?: 'east' | 'transom' | 'door' | 'closed' | 'bell' }
const lancet = (x: number): Opening => ({ x, w: 0.74, sill: 1.82, spring: 4.18, apex: 4.99 })
const small = (x: number): Opening => ({ x, w: 0.43, sill: 1.24, spring: 2.31, apex: 2.79 })
const doorway = (x: number): Opening => ({ x, w: 1.19, sill: 0.065, spring: 1.85, apex: 2.75, kind: 'door' })

function bell(k: Kit, a: Opening) {
  // The two bells nest behind the bevels in the gable, on short headstocks.
  const { x, sill } = a
  const y = sill + 0.22
  k.box(x, y + 0.45, -0.28, 0.52, 0.095, 0.16, '#514233')
  k.cyl(x, y + 0.34, -0.28, 0.068, 0.116, 0.17, bronze, 8)
  k.cyl(x, y + 0.16, -0.28, 0.116, 0.172, 0.24, bronze, 8)
  k.cyl(x, y, -0.28, 0.167, 0.223, 0.095, bronze, 8)
  k.cyl(x, y - 0.08, -0.28, 0.033, 0.049, 0.12, iron, 6)
}

function opening(k: Kit, a: Opening) {
  const timber = a.kind === 'door' || a.kind === 'closed'
  const double = a.kind === 'transom'
  const pane = a.kind === 'east' ? 'leaded:#414d62' : glass
  const depth = a.kind === 'bell' ? 0.58 : 0.29
  pointedWindow(
    k,
    a,
    double ? decorated(a, 2) : undefined,
    { stone, mould, glass: pane },
    { hood: timber || double, depth, drop: timber ? 0 : 0.18 }
  )
  const { x, w, sill, spring } = a
  if (!double) plate(k, archRing(a), [], -depth, timber ? '#694b36' : a.kind === 'bell' ? '#252527' : pane)
  if (a.kind === 'bell') return bell(k, a)
  if (timber) {
    for (let i = 1; i < 9; i++) {
      const u = x + w * (i / 9 - 0.5),
        h = archTop(a, u) - sill
      k.box(u, sill + h / 2, -0.28, 0.016, h, 0.022, '#372e25')
    }
    if (a.kind === 'closed') {
      for (const y of [0.56, 1.56]) k.box(x, y, -0.25, w - 0.02, 0.15, 0.065, '#856a4c')
    } else {
      for (const y of [0.41, 1.59]) k.box(x - w * 0.18, y, -0.26, w * 0.64, 0.06, 0.039, iron)
      k.cyl(x + w * 0.3, 1.04, -0.23, 0.059, 0.059, 0.086, bronze, 8, right)
    }
    k.box(x, sill - 0.045, 0, w + 0.38, 0.09, 0.57, mould)
    return
  }
  for (let y = sill + 0.58; y < spring - 0.1; y += 0.63)
    k.box(x, y, double ? -0.398 : -0.279, w - 0.01, 0.026, 0.017, iron)
  if (double) {
    // Embattled transom on the later, western window of the chancel.
    k.box(x, 3.13, -0.206, w + 0.07, 0.15, 0.24, stone)
    for (let j = -3; j <= 3; j++) k.box(x + j * 0.246, 3.25, -0.19, 0.126, 0.11, 0.16, stone)
  }
}

function elevation(k: Kit, w: number, h: number, lights: Opening[], peak?: number) {
  const outline: Pt[] = [
    [0, base],
    [w, base],
    [w, h],
  ]
  if (peak) outline.push([w / 2, peak])
  outline.push([0, h])
  plate(
    k,
    outline,
    lights.map((a) => windowHole(a, a.kind === 'door' || a.kind === 'closed' ? 0 : 0.18)),
    0,
    wall
  )
  for (const a of lights) opening(k, a)
  if (peak)
    ribbon(
      k,
      [
        [0, h],
        [w / 2, peak],
        [w, h],
      ],
      0.18,
      -0.18,
      0.075,
      mould
    )
  if (h === eaves) {
    const door = lights.find((a) => a.kind === 'door')
    const course = (l: number, r: number) => {
      k.box((l + r) / 2, 0.01, 0.012, r - l, 1.14, 0.096, 'stone:#afa48e')
      k.box((l + r) / 2, 1.51, 0.023, r - l, 0.13, 0.174, stone)
    }
    if (door) {
      course(0, door.x - 0.79)
      course(door.x + 0.79, w)
    } else course(0, w)
  }
}

function endWall(k: Kit, west: boolean) {
  const mid = span / 2
  if (!west) {
    elevation(
      k,
      span,
      eaves,
      [-1, 0, 1].map((i) => ({
        x: mid + i * 1.49,
        w: 0.82,
        sill: 1.82,
        spring: 4.74,
        apex: 5.72,
        kind: 'east',
      })),
      ridge
    )
    return
  }
  const slots: Opening[] = [-0.505, 0.505].map((offset) => ({
    x: mid + offset,
    w: 0.51,
    sill: 6.83,
    spring: 7.72,
    apex: 8.29,
    kind: 'bell',
  }))
  elevation(k, span, eaves, [lancet(1.56), lancet(span - 1.56), ...slots], ridge)
  k.box(mid, 6.59, 0.027, 2.15, 0.135, 0.28, mould)
  k.box(mid, ridge + 0.095, 0, 0.4, 0.29, 0.34, mould)
  k.box(mid, ridge + 0.63, 0, 0.15, 0.97, 0.17, stone)
  k.box(mid, ridge + 0.81, 0, 0.72, 0.15, 0.17, stone)
}

function nave(k: Kit) {
  // Looking from Newmarket Road, the chancel continues east to the right.
  elevation(k, length, eaves, [
    lancet(1.96),
    lancet(9.74),
    lancet(13.93),
    { x: 18.18, w: 1.67, sill: 1.82, spring: 4.21, apex: 5.45, kind: 'transom' },
    lancet(22.14),
  ])
  k.at(length, 0, -span, Math.PI, () => {
    elevation(k, length, eaves, [
      lancet(length - 1.66),
      lancet(length - 9.65),
      lancet(length - 11.63),
      lancet(length - 18.97),
      doorway(length - 21.73),
      lancet(length - 23.04),
    ])
  })
  k.at(0, 0, -span, -right, () => endWall(k, true))
  k.at(length, 0, 0, right, () => endWall(k, false))
  for (const south of [true, false]) {
    const l = south ? 0 : length,
      r = south ? length : 0
    const z = south ? 0.105 : -span - 0.105
    tileSlope(
      k,
      [l, eaves - 0.092, z],
      [r, eaves - 0.092, z],
      [r, ridge, -span / 2],
      [l, ridge, -span / 2],
      tiles
    )
    k.at(l, 0, south ? 0 : -span, south ? 0 : Math.PI, () => {
      for (const x of south ? southPiers : northPiers)
        buttress(
          k,
          south ? x : length - x,
          0.54,
          base,
          [
            [2.4, 0.49],
            [4.9, 0.26],
          ],
          wall,
          mould
        )
      k.box(length / 2, eaves - 0.114, 0.084, length, 0.12, 0.138, iron)
      const pipe = south ? 1.04 : 0.77
      for (const u of [pipe, length - pipe]) k.cyl(u, 2.98, 0.105, 0.055, 0.055, 6.15, iron, 7)
    })
  }
  k.box(length / 2, ridge, -span / 2, length, 0.125, 0.185, '#874936')
}

function wing(k: Kit, w: number, d: number, h: number, peak: number, use: 'porch' | 'vestry' | 'organ') {
  const mid = w / 2
  const front: Opening[] =
    use === 'porch' ? [{ ...doorway(mid), w: 1.45, kind: 'closed' }] : [small(mid - 0.58), small(mid + 0.58)]
  elevation(k, w, h, front, peak)
  // Right wall of the reversed vestry faces west, onto the returning walk.
  k.at(w, 0, 0, right, () => elevation(k, d, h, use === 'vestry' ? [doorway(d / 2)] : []))
  k.at(0, 0, -d, -right, () => elevation(k, d, h, use === 'organ' ? [small(d / 2)] : []))
  tileSlope(k, [w, h, 0], [w, h, -d], [mid, peak, -d], [mid, peak, 0], tiles)
  tileSlope(k, [0, h, -d], [0, h, 0], [mid, peak, 0], [mid, peak, -d], tiles)
  k.box(mid, peak, -d / 2, 0.16, 0.12, d, '#874936')
}

const model: BuildingDetail = {
  id: 'w118943804',
  name: 'St Andrew the Less',
  aliases: ['Abbey Church', 'Church of St Andrew the Less'],
  view: [1505.53, -531.58, 1512.59, -547.75, 5.35],
  wall,
  roof: tiles,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 12) return false
    k.at(points[0][0], 0, points[0][1], yaw, () => {
      nave(k)
      k.at(4, 0, 2.35, 0, () => wing(k, 3.2, 2.35, 3.15, 4.55, 'porch'))
      k.at(8.15, 0, -11.84, Math.PI, () => wing(k, 4.78, 4.14, 3.32, 5.12, 'vestry'))
      k.at(17.19, 0, -11.74, Math.PI, () => wing(k, 3.98, 4.04, 4.12, 5.94, 'organ'))
    })
    return true
  },
}
export default model
