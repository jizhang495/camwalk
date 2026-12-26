import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  brick,
  casement,
  frame,
  frontDoor,
  lantern,
  marginSash,
  onRow,
  pale,
  rect,
  rowLevel,
  rows,
  slate,
  stone,
  tri,
  wall,
  white,
  type Hole,
  type Row,
} from './fairsford'
import { sheet, stack, type P3 } from './placeParts'

// 1 Fairsford Place, the house at the corner to Abbey Walk. The photo of 2017 shows its
// north-east corner at the right edge: brick, cut back below a deep stone band, with a
// white boarded eaves and a hipped slate roof. https://www.geograph.org.uk/photo/5512027
// Roof heights, the lower range along the north side and the yard behind it follow the
// survey of 11 December 2019. All windows and the door are estimates.
const front: Row = { a: [1580.3, -165.8], b: [1577.5, -173.6], deep: 7.6 },
  side: Row = { a: [1577.5, -173.6], b: [1563.7, -169.3], deep: 3.9 }
const wide = 8.29,
  long = 14.45,
  deep = 7.6,
  eaves = 5.8,
  ridge = 8.25,
  over = 0.35,
  cut = 0.5
/** Ground in front of the door. */
export const cornerDoor = onRow(front, 2, 0.75)
/** How far the north wall has moved out at the back of the main block. */
const lean = 0.33
const band: Vec2 = [2.72, 3.12],
  wing = { eaves: 4.7, ridge: 6.15, deep: 3.9 }

function eave(k: Kit, l: number, r: number, y: number) {
  const c = (l + r) / 2,
    w = r - l
  k.box(c, y + 0.06, over, w, 0.17, 0.035, white)
  k.box(c, y - 0.015, over / 2, w, 0.03, over, white)
  k.cyl(c, y + 0.12, over + 0.06, 0.055, 0.055, w, '#26272a', 6, 0, 0, Math.PI / 2)
}

/** Lower walls keep off the cut corner. Above the band they meet. */
function face(k: Kit, [l, r]: Vec2, foot: number, top: number, holes: Hole[], start = l, end = r) {
  wall(
    k,
    [start, end],
    [foot, band[0]],
    holes.filter((h) => h.top < 2.7),
    brick
  )
  wall(
    k,
    [l, r],
    [band[1], top],
    holes.filter((h) => h.top > 2.7),
    brick
  )
  const w = r - l
  k.box((l + r) / 2, (band[0] + band[1]) / 2, -0.02, w, band[1] - band[0], 0.17, stone)
  k.box((l + r) / 2, band[1] + 0.02, 0.02, w + 0.03, 0.07, 0.25, 'stone:#d3c8b4')
}

export function paintCorner(k: Kit, site: Feature) {
  const alone = k.scope === 'building',
    level = rowLevel(rows.west),
    foot = alone ? -0.12 : -0.45,
    y = alone ? 0 : level - foundationLevel(site)
  const sash = (x: number): Hole => ({ x, w: 0.98, low: 3.6, top: 5.2 }),
    low = (x: number): Hole => ({ x, w: 0.98, low: 0.94, top: 2.5 })
  const within = (row: Row, paint: () => void) => {
    const f = frame(row)
    k.at(f.x, y, f.z, f.yaw, paint)
  }

  within(front, () => {
    const step = alone ? 0.02 : terrainHeight(...onRow(front, 2, 0.35)) - level + 0.03
    const door: Hole = { x: 2, w: 1.02, low: step, top: 2.5 }
    const upper = [2, 4.6, 6.9].map(sash),
      lower = [4.6, 6.6].map(low)
    face(k, [-0.12, wide], foot, eaves, [door, ...lower, ...upper], -0.12, wide - cut)
    frontDoor(k, door.x, step, 2.5, '#23392c')
    lantern(k, door.x + 1.02)
    for (const hole of lower) marginSash(k, hole)
    for (const hole of upper) marginSash(k, hole)
    // The cut corner and the underside of the stone over it
    k.at(wide - cut, 0, 0, Math.PI / 4, () => rect(k, 0, cut * Math.SQRT2, foot, band[0], 0, brick))
    tri(k, [wide - cut, band[0], 0], [wide, band[0], -cut], [wide, band[0], 0], stone)
    eave(k, -0.12, wide + over, eaves - 0.24)

    // Hipped roof, against the gable of number 2 at its south end
    const e = eaves - 0.22,
      mid = deep / 2
    const [a, b, c, d]: P3[] = [
      [-0.12, e, over + 0.05],
      [wide + over + 0.05, e, over + 0.05],
      [wide + lean + over + 0.05, e, -deep - over - 0.05],
      [-0.12, e, -deep - over - 0.05],
    ]
    const p: P3 = [-0.12, ridge, -mid],
      q: P3 = [wide - mid + 0.15, ridge, -mid]
    sheet(k, [a, b, q, p], slate)
    sheet(k, [b, c, q], slate)
    sheet(k, [c, d, p, q], slate)
    k.rod(...p, ...q, 0.07, 'matte:#585c60', 6)
    for (const corner of [b, c]) k.rod(...corner, ...q, 0.06, 'matte:#585c60', 6)
    stack(k, 0.75, -mid + 0.4, ridge - 0.6, 9.4, brick, 2)

    // West wall of the block above and beside the lower range
    k.at(0, 0, -deep, Math.PI, () => {
      rect(k, -wide - lean, 0.12, foot, eaves, 0, brick)
      casement(k, -1.6, 1.08, 1.7, 2.1)
      casement(k, -3.4, 1.7, 1.0, 1.15)
      casement(k, -1.6, 4.4, 1.15, 1.2)
      casement(k, -3.7, 4.4, 1.15, 1.2)
      eave(k, -wide - lean - over, 0.12, eaves - 0.24)
    })
  })

  within(side, () => {
    const upper = [2.1, 5.3].map(sash),
      lower = [2.1, 5.3, 9.4].map(low),
      door: Hole = { x: 11.9, w: 1.02, low: 0.04, top: 2.5 }
    // North side of the block, with the lower range in line behind it
    face(k, [0, deep], foot, eaves, [...lower.slice(0, 2), ...upper], cut)
    wall(k, [deep, long], [foot, wing.eaves], [lower[2], door], brick)
    for (const hole of [...lower, ...upper]) marginSash(k, hole)
    frontDoor(k, door.x, door.low, 2.5, '#23392c')
    const small = [9.4, 11.9]
    for (const x of small) {
      k.box(x, 3.82, 0.012, 0.8, 0.95, 0.05, white)
      k.box(x, 3.82, 0.035, 0.62, 0.77, 0.03, 'glass:#3a434e')
      k.box(x, 3.3, 0.04, 0.96, 0.08, 0.15, pale)
    }
    eave(k, -over, deep + over, eaves - 0.24)
    k.box((deep + long) / 2 + 0.2, wing.eaves - 0.08, 0.06, long - deep - 0.4, 0.1, 0.12, '#26272a')

    const mid = wing.deep / 2,
      r = long + 0.06,
      l = deep - 1.7,
      e = wing.eaves - 0.06
    sheet(
      k,
      [
        [deep, e, 0.08],
        [r, e, 0.08],
        [r, wing.ridge, -mid],
        [l, wing.ridge, -mid],
      ],
      slate
    )
    sheet(
      k,
      [
        [r, e, -wing.deep - 0.08],
        [deep - 0.1, e, -wing.deep - 0.08],
        [l, wing.ridge, -mid],
        [r, wing.ridge, -mid],
      ],
      slate
    )
    k.rod(l, wing.ridge, -mid, r, wing.ridge, -mid, 0.07, 'matte:#585c60', 6)
    // Garden side of the range, and its end towards Sturton Street
    k.at(0, 0, -wing.deep, Math.PI, () => {
      rect(k, -long, -deep + 0.3, foot, wing.eaves, 0, brick)
      for (const x of [-9.6, -12.4]) {
        casement(k, x, 1.7, 1.1, 1.15)
        casement(k, x, 3.8, 0.95, 0.95)
      }
      k.box(-(long + deep) / 2, wing.eaves - 0.08, 0.06, long - deep, 0.1, 0.12, '#26272a')
    })
    k.at(long, 0, 0, Math.PI / 2, () => {
      rect(k, 0, wing.deep, foot, wing.eaves, 0, brick)
      tri(k, [0, wing.eaves, 0], [wing.deep, wing.eaves, 0], [mid, wing.ridge, 0], brick)
      casement(k, mid, 3.8, 0.8, 0.95)
    })
  })

  // Garden wall on the outline from the range to the back of number 2
  k.at(0, y, 0, 0, () => {
    const points = site.points
    const start = onRow(side, long, -wing.deep)
    for (const [a, b] of [
      [start, points[0]],
      [points[0], [1571, -163.25]],
    ] as [Vec2, Vec2][]) {
      const run = Math.hypot(b[0] - a[0], b[1] - a[1]),
        yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
        k.box(0, (foot + 1.8) / 2, 0, run, 1.8 - foot, 0.22, brick)
        k.box(0, 1.83, 0, run + 0.04, 0.07, 0.28, pale)
      })
    }
  })
}
