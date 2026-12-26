import type { Feature, Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { broadTree } from './castleEndTrees'
import { closeBoards } from './closeBoards'
import { paintFlats, type FlatOptions } from './estateFlats'
import { coat } from './homeFinish'
import { paintWall } from './homeFronts'
import { homeTypes } from './homeTypes'
import { noWaiting } from './laidPavement'
import {
  westCars,
  westFences,
  westGarages,
  westKerb,
  westLines,
  westPaths,
  westPosts,
  westShrubs,
  westStub,
  westTarmac,
  westTrees,
} from './lichfieldWestPlan'
import { parkedCar } from './parking'
import { along, garageDoor, pave, shrub } from './placeParts'

const leaf = ['#6f8a55', '#5f7a49', '#7f9863', '#8ba073'],
  bark = '#665f53',
  tarmac = 'asphalt:#8d8a85',
  darkBoards = ['#5d554b', '#565046', '#655c50', '#4f493f']
// The brick of the flats
const buff = coat(homeTypes.estateRow.wall)

/** A line of even width as quads which meet in the middle of every bend. */
export function strip(line: Vec2[], wide: number): Vec2[][] {
  const sides = line.map((p, i) => {
    const a = line[Math.max(0, i - 1)],
      b = line[Math.min(line.length - 1, i + 1)]
    const unit = (q: Vec2, r: Vec2): Vec2 => {
      const d = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1
      return [(q[1] - r[1]) / d, (r[0] - q[0]) / d]
    }
    const m = unit(i ? a : p, i ? p : b),
      n = unit(i < line.length - 1 ? p : a, i < line.length - 1 ? b : p)
    const half = wide / 2 / Math.max(0.35, 1 + m[0] * n[0] + m[1] * n[1])
    const [x, z] = [(m[0] + n[0]) * half, (m[1] + n[1]) * half]
    return [
      [p[0] + x, p[1] + z],
      [p[0] - x, p[1] - z],
    ] as [Vec2, Vec2]
  })
  return sides.slice(1).map(([a, b], i) => [sides[i][0], a, b, sides[i][1]])
}

/** Flat-roofed brick garages under a dark board, with their doors to the yard. */
function garages(k: Kit) {
  const { ring, high, doors } = westGarages
  const [a, b, , d] = ring
  const x = (ring[0][0] + ring[2][0]) / 2,
    z = (ring[0][1] + ring[2][1]) / 2
  const long = Math.hypot(d[0] - a[0], d[1] - a[1]),
    deep = Math.hypot(b[0] - a[0], b[1] - a[1])
  rigid(k, k.ground(x, z), () =>
    // Local Z points away from the yard.
    k.at(x, 0, z, Math.atan2(b[0] - a[0], b[1] - a[1]), () => {
      for (let side = 0; side < 4; side++) {
        const [w, out] = side % 2 ? [deep, long / 2] : [long, deep / 2]
        k.at(0, 0, 0, (side * Math.PI) / 2, () =>
          k.at(-w / 2, 0, out, 0, () =>
            paintWall(k, {
              w,
              base: -0.3,
              tops: [
                [0, high - 0.1],
                [w, high - 0.1],
              ],
              paint: () => buff,
            })
          )
        )
      }
      k.box(0, high - 0.1, 0, long + 0.16, 0.22, deep + 0.16, '#35312e')
      k.box(0, high + 0.02, 0, long + 0.06, 0.03, deep + 0.06, 'asphalt:#8a8783')
      k.at(0, 0, -deep / 2, Math.PI, () => {
        for (const [i, paint] of doors.entries())
          garageDoor(k, ((i + 0.5) / doors.length - 0.5) * long, -0.06, 2.14, paint, '#4a443e')
      })
    })
  )
}

/** One of the eight blocks at the west end of the estate with the ground beside it. */
export function paintWest(k: Kit, site: Feature, options: FlatOptions) {
  paintFlats(k, site, options)
  if (k.scope === 'building') return true
  const own = <T extends { block: string }>(all: T[]) => all.filter(({ block }) => block === site.id)
  for (const { ring } of own(westTarmac)) pave(k, ring, 0.004, tarmac)
  for (const { line, wide } of own(westPaths))
    for (const quad of strip(line, wide)) pave(k, quad, 0.006, tarmac)
  if (westKerb.block === site.id)
    along(k, westKerb.line, 0.9, (size) => k.box(0, 0.01, 0, size + 0.01, 0.08, 0.12, 'concrete:#b9b4a8'))
  if (westLines.block === site.id) noWaiting(k, westLines.kerb)
  if (westStub.block === site.id)
    terrain(k, () =>
      k.box(westStub.at[0], westStub.high / 2 - 0.05, westStub.at[1], 0.1, westStub.high + 0.1, 0.1, '#7a7064')
    )
  terrain(k, () => {
    for (const { line, high } of own(westFences)) closeBoards(k, line, high, darkBoards)
  })
  if (westGarages.block === site.id) {
    garages(k)
    for (const [x, z] of westPosts)
      terrain(k, () =>
        k.at(x, 0, z, yawOf(westPosts[0], westPosts[5]), () => {
          k.box(0, 0.44, 0, 0.13, 0.98, 0.13, '#6b5a48')
          k.box(0, 0.94, 0, 0.1, 0.04, 0.1, '#7d6b57')
        })
      )
  }
  terrain(k, () => {
    for (const { at, h, r, clear, girth } of own(westTrees)) {
      const tall = h > 9
      broadTree(k, {
        at,
        h,
        r,
        clear,
        girth,
        tints: leaf,
        bark,
        stems: 2,
        limbs: tall ? 18 : 11,
        sprays: tall ? 60 : 40,
        size: 0.3 + h * 0.045,
      })
    }
    for (const { centre, yaw, paint } of own(westCars))
      parkedCar(k, { centre, yaw, paint, scale: 1, height: 1 })
  })
  for (const { at, size, tint } of own(westShrubs)) shrub(k, ...at, size, tint)
  return true
}
