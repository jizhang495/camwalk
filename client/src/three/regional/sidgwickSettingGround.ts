import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { plant } from './hawkingTrees'
import {
  forecourtLamp,
  gardenWall,
  patches,
  settingTrees,
  yards,
  type Part,
  type Patch,
} from './sidgwickSetting'

// Grass, paving, garden wall and trees between the buildings of the Sidgwick Site.
// Figures, sources and estimates stand in sidgwickSetting.ts.

// The mapped lawns lie 46 mm below the terrain datum and the paths 21 to 27 mm. This
// ground stays just below both, so that every mapped path crosses it in one piece.
const under = -0.048,
  yard = -0.04
const finishes: Record<Patch['ground'], string> = {
  lawn: 'grass:#78a556',
  drive: 'asphalt:#c6c1b7',
  setts: 'setts:#9b9c9d',
  slabs: 'flags:#c4c4bb',
}
const brick = 'stock:#b7a089',
  capping = 'stock:#9a8371'

/** The outline in the order that shows its face from above. */
function facingUp(ring: Vec2[]) {
  const area = ring.reduce((s, [x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return s + x * v - z * u
  }, 0)
  return area > 0 ? ring.slice().reverse() : ring
}

/** What lies between the buildings beside one model. A single exported building has none. */
export function settingGround(k: Kit, part: Part) {
  if (k.scope === 'building') return
  terrain(k, () => {
    for (const [list, y] of [
      [patches, under],
      [yards, yard],
    ] as const)
      for (const p of list) if (p.part === part) k.convexGround(facingUp(p.ring), y, finishes[p.ground])
  })
  if (part !== 'halls') for (const p of settingTrees[part]) plant(k, p)
  if (part === 'economics') wall(k)
  if (part === 'lectures') lamp(k)
}

/** Brown brick in level bays of three metres, with a course on edge and a flat pier at each end. */
function wall(k: Kit) {
  const { line, high, deep } = gardenWall
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      w = length(a, b),
      n = Math.round(w / 3),
      bay = w / n
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (let j = 0; j < n; j++) {
        const x = (j + 0.5) * bay
        rigid(k, Math.max(k.ground(j * bay, 0), k.ground((j + 1) * bay, 0)), () => {
          k.box(x, high / 2 - 0.2, 0, bay + 0.01, high + 0.2, deep - 0.06, brick)
          k.box(x, high - 0.05, 0, bay + 0.01, 0.11, deep, capping)
          if (j % 2 === 0) k.box(x - bay / 2, high / 2 - 0.2, 0, 0.45, high + 0.18, deep + 0.05, brick)
        })
      }
    })
  }
}

/** Plain post with a flat round head. */
function lamp(k: Kit) {
  const [x, z] = forecourtLamp,
    black = 'enamel:#202427'
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.35, z, 0.07, 0.07, 0.9, black, 10)
    k.cyl(x, 2.3, z, 0.042, 0.05, 3.2, black, 10)
    k.cyl(x, 3.98, z, 0.2, 0.09, 0.2, 'enamel:#dfe3e0', 14)
    k.cyl(x, 4.11, z, 0.12, 0.24, 0.08, black, 14)
  })
}
