import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { coat, panel } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, boardFence, gardenWall, pave, shrub } from '../placeParts'
import { stripe } from '../yardParts'
import {
  churchWalls,
  court,
  drive,
  ends,
  front,
  garage,
  gate,
  lane,
  north,
  south,
  yard,
  yards,
} from './plans/mawsonWest'

// Forecourt of King's Church on Tenison Road, the yard walls of Wilkin Street
// and the end of Tenison Court.
//
// Seen: the red wall with stone copings and piers, the block paving with its
// pale strip, the clipped bush and the handrail, October 2025.
// https://commons.wikimedia.org/wiki/File:Kings_Church,_Tenison_Road,_Cambridge_(October_2025)_(3).jpg
// https://commons.wikimedia.org/wiki/File:Kings_Church,_Tenison_Road,_Cambridge_(October_2025)_(4).jpg
// John Sutton, 28 May 2024. White roller door, barred gate, north pavement
// and yard wall. The skips, cones and rows of bins are passing obstructions.
// https://www.geograph.org.uk/photo/7784268
// Estimated: every distance from the buildings, the side boundaries, the size
// of the garage and the paving in Tenison Court.
const red = 'brick:#cfbdb2',
  gault = 'stock:#cfcbb7',
  coping = 'portland:#c9bda1',
  black = '#22252a'

/** Red wall with a weathered coping. A part in the middle stands higher. */
function forecourtWall(k: Kit, [a, b]: Vec2[]) {
  const d = length(a, b),
    at = (t: number): Vec2 => [a[0] + ((b[0] - a[0]) * t) / d, a[1] + ((b[1] - a[1]) * t) / d]
  for (const [from, to, high] of [
    [0.25, d * 0.42, 0.62],
    [d * 0.42, d * 0.72, 0.88],
    [d * 0.72, d - 0.25, 0.62],
  ])
    gardenWall(k, [at(from), at(to)], high, red, coping, 0.26)
  for (const t of [0.12, d - 0.12])
    terrain(k, () =>
      k.at(...([at(t)[0], 0, at(t)[1]] as const), yawOf(a, b), () => {
        k.box(0, 0.42, 0, 0.46, 1.24, 0.46, red)
        k.box(0, 1.08, 0, 0.54, 0.1, 0.54, coping)
      })
    )
}

// The white door starts close to the gate pier. Keep the old footprint and
// flat cap. The EA returns behind this corner reach about 2.5 m.
function wilkinGarage(k: Kit) {
  const half = (garage.to - garage.from) / 2,
    deep = garage.back - garage.front,
    left = -half + 0.64,
    right = left + 3.6,
    x = (left + right) / 2,
    brick = coat('gault:#ceba92:#89796a:0.79'),
    worn = coat('gault:#a08f74:#796b5e:0.88')
  panel(k, -half, left, -0.3, 1.98, 0, brick)
  panel(k, right, half, -0.3, 1.98, 0, brick)
  panel(k, -half, half, 1.98, 2.22, 0, worn)
  panel(k, -half, half, 2.22, 2.62, 0, brick)
  for (const side of [-1, 1]) {
    k.at(side * half, 0, -deep / 2, (side * Math.PI) / 2, () =>
      panel(k, -deep / 2, deep / 2, -0.3, 2.62, 0, brick)
    )
    k.box(x + side * 1.78, 0.88, -0.061, 0.053, 2.19, 0.132, 'enamel:#3b2a25')
  }
  k.at(0, 0, -deep, Math.PI, () => panel(k, -half, half, -0.3, 2.62, 0, brick))
  k.box(x, 2.012, -0.046, 3.94, 0.088, 0.238, 'honedStone:#a39b89')
  k.box(x, 0.903, -0.122, 3.53, 2.14, 0.04, 'enamel:#e1e4e4')
  for (let i = 1; i <= 20; i++) k.box(x, 0.095 * i, -0.1, 3.515, 0.012, 0.012, 'enamel:#a6aaad')
  k.box(0, 2.65, -deep / 2, 2 * half + 0.1, 0.075, deep + 0.1, 'enamel:#302f30')
}

function wilkinGate(k: Kit, w: number) {
  const iron = 'enamel:#232327'
  k.box(w / 2 - 0.113, 1.23, 0, 0.222, 2.84, 0.182, 'stock:#f0e3c6')
  for (const x of [-w / 2 + 0.047, w / 2 - 0.246]) k.box(x, 1.34, 0, 0.068, 2.64, 0.07, iron)
  for (const y of [0.16, 1.1, 2.05, 2.58]) k.box(-0.1, y, 0, w - 0.2, 0.045, 0.062, iron)
  for (let j = 1; j < 17; j++) {
    const x = -w / 2 + 0.047 + (j * (w - 0.293)) / 17
    k.box(x, 1.335, 0, 0.023, 2.57, 0.026, iron)
    k.cyl(x, 2.64, 0, 0.003, 0.019, 0.08, iron, 4)
  }
  // Only the ochre disc is legible from Wilkin Street.
  k.cyl(-0.57, 1.56, -0.028, 0.223, 0.223, 0.032, 'enamel:#bd9a4f', 20, Math.PI / 2)
}

function wilkinStreet(k: Kit) {
  const axis = [lane(0, 0), lane(69.33, 0)]
  // An old reddish strip of asphalt ends short of Tenison Road. Keep the
  // yellow strokes separate from the pale kerb and the white parking dashes.
  stripe(k, axis, [22, 42.4], -2.29, { wide: 1.4, y: -0.004, finish: 'asphalt:#b29584' })
  for (const r of [-2.85, -2.69])
    stripe(k, axis, [21.4, 65.5], r, { wide: 0.061, y: 0.002, finish: 'marking:#d8be69' })
  stripe(k, axis, [25.3, 32.4], 1.08, { wide: 0.044, dash: 0.55, gap: 0.82, finish: 'marking:#c6c0ae' })
  const cover = (radius: number) =>
    Array.from({ length: 18 }, (_, i) => {
      const a = (i * Math.PI) / 9
      return lane(32.65 + radius * Math.sin(a), -1.22 + radius * Math.cos(a))
    })
  pave(k, cover(0.34), -0.003, 'metal:#565656')
  pave(k, cover(0.303), 0.001, 'aggregate:#a4a092')

  gardenWall(k, yards, 1.945, 'stock:#bcb3a2:#89796a:0.7', 'brick:#976459', 0.24)
  along(k, yards, 4.48, (w, i) => {
    k.box(0, 1.823, 0, w, 0.173, 0.251, 'stock:#877667:#75675a:0.78')
    if (i) k.box(-w / 2, 0.912, 0, 0.227, 2.064, 0.3, 'stock:#b69e83')
  })
}

const place: Place = {
  *paint(k) {
    const strip = (u0: number, u1: number, v0: number, v1: number, y: number, finish: string) =>
      pave(k, [yard(u0, v0), yard(u1, v0), yard(u1, v1), yard(u0, v1)], y, finish)
    const out = front + 0.35
    strip(ends[0], 5.55, 0.02, front, -0.03, 'pavers:#b98f80')
    strip(7.05, ends[1], 0.02, front, -0.03, 'pavers:#b98f80')
    strip(5.75, 6.85, 0.02, out, -0.03, 'pavers:#d3bd98')
    for (const u of [5.55, 6.85]) strip(u, u + 0.2, 0.02, out, -0.03, 'pavers:#8a8d92')
    strip(drive[0], 5.55, front, out, -0.03, 'pavers:#b98f80')
    strip(7.05, drive[1], front, out, -0.03, 'pavers:#b98f80')
    yield
    for (const wall of churchWalls) forecourtWall(k, wall)
    gardenWall(k, north, 1.5, gault, 'stone:#a9a294')
    boardFence(k, south, 1.5)
    yield
    // Clipped bush, low planting and the rail of the ramp.
    for (const [u, v, size] of [
      [1.6, 1.1, 1.35],
      [9.5, 0.9, 1],
      [10.7, 0.8, 0.8],
      [13.2, 9.6, 1.1],
      [-2.2, 9.4, 0.9],
    ])
      shrub(k, ...yard(u, v), size, '#4d6a3a')
    along(k, [yard(9.8, 8.9), yard(13.2, 8.9)], 1.7, (size) => {
      for (const y of [0.6, 0.98]) k.box(0, y, 0, size, 0.045, 0.045, black)
      k.box(-size / 2, 0.48, 0, 0.045, 1.04, 0.045, black)
    })
    yield
    // Paving between the end of Tenison Court and its doors.
    pave(k, court, -0.03, 'pavers:#b98f80')
    wilkinStreet(k)
    yield
    along(k, gate, 3, (size) => wilkinGate(k, size))
    const middle = lane((garage.from + garage.to) / 2, garage.front)
    rigid(k, k.ground(...middle), () =>
      k.at(middle[0], 0, middle[1], yawOf(lane(1, 0), lane(0, 0)), () => wilkinGarage(k))
    )
  },
}
export default place
