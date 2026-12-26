import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { broadTree } from '../castleEndTrees'
import { forecourt, frontYaw, gardenWall, hoops, houseAt, onFront, things, willow } from '../cromwellShopsPlan'
import { letterBox } from '../millFixtures'
import { cycleStand, lampColumn, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { masonry, paintYard, stand } from '../yardParts'

// Forecourt of the Cromwell Road shops on 17 January 2025: patched tarmac, a green cabinet, a dark
// blue box, the pillar box, an orange bin, a picnic table and hoops for cycles.
// https://www.geograph.org.uk/photo/7960360
const strip = (u0: number, u1: number, a: number, b: number): Vec2[] => [onFront(u0, a), onFront(u1, a), onFront(u1, b), onFront(u0, b)]
const at = ([u, out]: readonly number[]) => onFront(u, out)

function picnicTable(k: Kit) {
  const wood = '#6d5c4b'
  for (let i = 0; i < 5; i++) k.box(0, 0.74, (i - 2) * 0.145, 1.8, 0.045, 0.13, wood)
  for (const s of [-1, 1]) {
    for (const t of [0, 1]) k.box(0, 0.44, s * (0.62 + t * 0.14), 1.8, 0.045, 0.125, wood)
    for (const x of [-0.6, 0.6]) k.rod(x, 0, s * 0.62, x, 0.73, s * 0.2, 0.045, wood, 4)
  }
  for (const x of [-0.6, 0.6]) {
    k.box(x, 0.38, 0, 0.09, 0.09, 1.5, wood)
    k.box(x, 0.69, 0, 0.09, 0.07, 0.7, wood)
  }
}

export default {
  *paint(k) {
    pave(k, strip(-1.2, 24.6, 0, 6.2), 0.006, 'asphalt:#b5aca2')
    pave(k, strip(24.6, 28.5, 1.6, 6.2), 0.005, 'asphalt:#b5aca2')
    pave(k, strip(-1.2, 28.5, 6.2, 8.5), -0.004, 'asphalt:#a3a09b')
    pave(k, strip(-1.2, 24.6, 0, 0.9), 0.012, 'flags:#b8ab9e')
    // Patches of newer tarmac.
    pave(k, strip(7.5, 11.3, 2.2, 5.4), 0.011, 'asphalt:#8d8b88')
    pave(k, strip(16, 18.6, 3.8, 6.1), 0.011, 'asphalt:#96928d')
    yield
    pave(k, [houseAt(0.3, 0), houseAt(11.7, 0), houseAt(11.7, 4.9), houseAt(3.9, 4.9), houseAt(0.3, 4.1)], -0.002, 'grass:#87a35d')
    for (const [u, out] of [[4.75, 9.8], [7.01, 10.2]]) pave(k, [houseAt(u - 0.55, 0), houseAt(u + 0.55, 0), houseAt(u + 0.55, out), houseAt(u - 0.55, out)], 0.01, 'flags:#b5ab9d')
    // The map gives the roundabout no pavement. Join those of the two arms along its kerb.
    pave(k, [[2008.6, 221], [2008.3, 223.2], [2008.75, 225.4], [2006.95, 225.7], [2006.35, 223.3], [2006.65, 221.1]], -0.034, 'asphalt:#aaa6a0')
    yield
    yield* paintYard(k, forecourt)
    // Brick wall which falls towards the road.
    const [a, b] = gardenWall,
      long = Math.hypot(b[0] - a[0], b[1] - a[1])
    stand(k, a, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), () => {
      const red = masonry('brick:#94553f')
      const n = 6
      for (let i = 0; i < n; i++) {
        const w = long / n,
          top = i < 3 ? 1.35 : 1.35 - (i - 2) * 0.2
        k.box((i + 0.5) * w, top / 2 - 0.08, 0, w, top + 0.16, 0.22, red)
        k.box((i + 0.5) * w, top + 0.03, 0, w + 0.01, 0.06, 0.27, 'brick:#7d4938')
      }
    })
    yield
    const { cabinet, charity, letters, bin, lamp, table } = things
    stand(k, at(cabinet), frontYaw, () => {
      const green = '#2f9d53'
      k.box(0, 0.87, 0, 1.2, 1.76, 0.7, green)
      k.box(0, 1.77, 0, 1.26, 0.06, 0.76, '#2a8a49')
      k.box(0, 0.9, 0.353, 0.012, 1.6, 0.012, '#1f6e39')
      k.box(-0.42, 1.38, 0.355, 0.2, 0.14, 0.01, '#d6d9cf')
      k.box(0.13, 1.18, 0.355, 0.12, 0.2, 0.01, '#c9cbbd')
      k.box(0.08, 0.95, 0.37, 0.03, 0.16, 0.03, '#1c2a22')
    })
    stand(k, at(charity), frontYaw, () => {
      k.box(0, 0.42, 0, 0.7, 0.86, 0.7, '#2b2563')
      k.box(0, 0.88, 0, 0.74, 0.07, 0.74, '#35307a')
      k.cyl(0.02, 1.04, 0, 0.12, 0.17, 0.26, '#3a3591', 10)
    })
    stand(k, at(letters), frontYaw, () => letterBox(k, false))
    stand(k, at(bin), frontYaw, () => {
      k.box(0, 0.5, 0, 0.52, 0.86, 0.6, '#e0521c')
      k.box(0, 0.99, -0.02, 0.58, 0.12, 0.68, '#2d7d4c')
      for (const s of [-1, 1]) k.cyl(s * 0.2, 0.09, -0.24, 0.09, 0.09, 0.06, '#202224', 10, 0, 0, Math.PI / 2)
    })
    lampColumn(k, ...at(lamp), frontYaw, 6, 'metal:#8b9294')
    stand(k, at(table), frontYaw, () => picnicTable(k))
    for (const [u, out] of hoops) terrain(k, () => k.at(...(([x, z]: Vec2) => [x, 0, z] as const)(onFront(u, out)), frontYaw, () => cycleStand(k, 0, 0, 'metal:#a9aeb0')))
    yield
    broadTree(k, {
      at: willow,
      h: 7.6,
      clear: 2.2,
      r: 3.6,
      girth: 0.17,
      tints: ['#9aad62', '#879b52', '#a9b86f'],
      bark: '#6b6156',
      limbs: 15,
      sprays: 44,
      size: 0.6,
      weep: 1.1,
    })
  },
} satisfies Place
