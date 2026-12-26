import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { bush, flags, gardenWall, kerbside, pave } from './castleEndGround'
import { hoops, poundShrubs, poundWalls, type PoundPart } from './castlePoundPlan'
import { ringOf } from './castlePoundPlan'

// Paving, garden walls and shrubs round Pound Hill. Each building draws the ground before it.
// Seen from the street:
// https://capturingcambridge.org/castle/pound-hill/5-pound-hill/ (undated), forecourt of the
//   iron hall with its old wall and cycle stands
// https://www.geograph.org.uk/photo/492481 (4 July 2007), the gap in that wall
// https://www.geograph.org.uk/photo/6308642 (29 October 2019), brick wall at the corner of No. 1
// https://www.geograph.org.uk/photo/4434751 (18 April 2015), low wall and shrubs of No. 2
// https://capturingcambridge.org/castle/pound-hill/1-pound-hill/ (undated), garden of Nos. 1 and 2
// The map has grass here up to the houses. Widths follow the mapped walls and streets.
const peter = ['w148815880', 'w1113776312'],
  pound = ['w964993390', 'w1113776311'],
  tarmac = 'asphalt:#74757a',
  worn = 'asphalt:#8d8c88'

function walls(k: Kit, part: PoundPart) {
  for (const { line, h, depth, tint, cap } of poundWalls.filter((w) => w.part === part)) gardenWall(k, line, { h, depth, tint, cap, over: 0.05 })
  for (const { at: [x, z], r, h, tints } of poundShrubs.filter((b) => b.part === part)) bush(k, x, z, r, h, Math.round(Math.abs(x * 31 + z * 17)), tints)
}
/** Two steel posts and a bow, several in a row on one rail. */
function stands(k: Kit) {
  const steel = 'metal:#a9adb0'
  terrain(k, () => {
    for (const { from, to, n } of hoops)
      k.at((from[0] + to[0]) / 2, 0, (from[1] + to[1]) / 2, yawOf(from, to), () => {
        const d = length(from, to)
        k.box(0, 0.02, 0.26, d, 0.03, 0.05, steel)
        k.box(0, 0.02, -0.26, d, 0.03, 0.05, steel)
        for (let i = 0; i < n; i++) {
          const x = -d / 2 + (i * d) / (n - 1)
          for (const t of [-1, 1]) {
            k.rod(x, 0, t * 0.26, x, 0.62, t * 0.26, 0.024, steel, 6)
            k.rod(x, 0.62, t * 0.26, x, 0.74, t * 0.15, 0.024, steel, 6)
          }
          k.rod(x, 0.74, -0.15, x, 0.74, 0.15, 0.024, steel, 6)
        }
      })
  })
}

/** Ground before one of the buildings, for the street scene only. */
export function poundGround(k: Kit, part: PoundPart) {
  if (k.scope !== 'district') return
  if (part === 'mission') {
    const m = ringOf('w146205315')
    if (m.length !== 7) return
    kerbside(k, m.slice(2, 6), [...peter, ...pound])
    pave(k, [[-336.17, -839.63], [-335.75, -840.6], m[2]], -0.032, flags)
    // Corner of the two pavements, between two rays
    pave(k, [[-329.22, -853.72], [-328.3, -855.0], [-328.95, -855.85]], -0.032, flags)
  }
  if (part === 'hall') {
    const h = ringOf('w192248560'),
      m = ringOf('w146205315')
    if (h.length !== 8 || m.length !== 7) return
    kerbside(k, [h[0], h[5]], pound, tarmac, 14)
    pave(k, [h[5], [-336.17, -839.63], m[2]], -0.032, tarmac)
    stands(k)
    // Boarded gate between the hall and No. 4
    const [a, b]: Vec2[] = [[-348.42, -837.86], [-348.1, -838.4]]
    terrain(k, () => k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => k.box(0, 0.95, -0.06, length(a, b), 1.9, 0.05, '#1c1e21')))
  }
  if (part === 'shop') {
    const s = ringOf('w146196551'),
      w = ringOf('w146196548')
    if (s.length === 7 && w.length === 4) kerbside(k, [...s.slice(3, 6), w[2], w[3]], [...peter, ...pound], 'pavement:#aaa69c')
  }
  if (part === 'four') {
    const two = ringOf('w192248561'),
      four = ringOf('w147984446')
    if (two.length !== 8 || four.length !== 10) return
    kerbside(k, [two[2], four[2], four[7]], pound, worn)
    pave(k, [four[3], four[4], four[5], four[6]], -0.032, worn)
  }
  walls(k, part)
}

/** Flagged way from the gap in the low wall to the doors of Nos. 1 and 2. */
export function doorway(k: Kit) {
  if (k.scope === 'district') pave(k, [[-351.78, -810.2], [-351.2, -811.3], [-356.35, -815.3], [-357.35, -814.1]], -0.032, flags)
}
