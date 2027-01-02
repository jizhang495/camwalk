import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { signal, zigzag } from './coleridgeRoadParts'
import { kerb, zebra } from './graftonFittingsParts'
import { busStop } from './huntingdonFurniture'
import { cycle } from './madingleyFurniture'
import { blisters, part, strip } from './madingleyRoad'
import { letterBox } from './millFixtures'
import { beacon } from './parkerFurniture'
import { pave } from './placeParts'
import type { Frame } from './solidSpans'
import { stand, stripe } from './yardParts'

// Paint follows the terrain. The two cycle tracks on the north half of
// Green End Road are independent mapped ribbons, unlike the by-pass
// beside the floating stop south of Frank's Lane.
export const track = 'asphalt:#a67064'
export const pavement = 'asphalt:#a69f96'
export const yellow = 'marking:#c6aa5a'

/** The two one-way cycle tracks are on different levels. The eastern
 * one has its own walk on the left. The western one shares the crown
 * of the raised pavement in places. Taper back at each side road. */
export function cycleTrack(k: Kit, way: Vec2[], from: number, to: number, east: boolean) {
  const pieces = Math.ceil((to - from) / 4)
  const samples = Array.from({ length: pieces - 1 }, (_, i) => from + ((i + 1) * (to - from)) / pieces)
  const line = part(way, from, to, [...samples, from + 1.25, to - 1.25], 0.12)
  terrain(k, () => {
    if (east) {
      strip(k, line, -1, 1, 0.006, 0.006, track)
      strip(k, line, -2.64, -1.04, 0.004, 0.004, pavement)
      strip(k, line, -1.04, -0.96, 0.013, 0.013, 'castConcrete:#b3aa9b')
    } else {
      const rise = line.map((_, i) => (i === 0 || i === line.length - 1 ? 0.006 : 0.071))
      strip(k, line, -1, 1, rise, rise, track)
      strip(k, line, -1.081, -1, -0.018, rise, pavement)
      strip(k, line, 1, 1.081, rise, -0.018, pavement)
    }
  })
}

export function platform(k: Kit, ring: Vec2[], top = 0.073, finish = pavement) {
  pave(k, ring, top, finish)
  kerb(k, [...ring, ring[0]], top + 0.008, 'castConcrete:#aaa49b')
}

export function tactile(k: Kit, a: Vec2, b: Vec2, depth: number, height = 0.085, buff = false) {
  terrain(k, () =>
    k.at(0, height - 0.012, 0, 0, () => blisters(k, a, b, depth, buff ? 'tactile:#cdb78c' : 'tactile:#be786a'))
  )
}

/** Bicycle points towards increasing local X unless reversed. */
export function stencil(k: Kit, [x, z]: Vec2, yaw: number, reverse = false, height = 0.009) {
  terrain(k, () => k.at(x, height, z, yaw, () => cycle(k, 0, 0, reverse ? Math.PI / 2 : -Math.PI / 2)))
}

export function flag(k: Kit, p: Vec2, yaw: number) {
  stand(k, p, yaw, () => busStop(k))
}

export function postbox(k: Kit, p: Vec2, yaw: number, george = false) {
  stand(k, p, yaw, () => {
    letterBox(k, !george)
    if (george) k.sign(0, 0.608, 0.237, 0.136, 0.086, 'G R', '#ad3026', '#df9175', 0, { height: 0.82 })
  })
}

export function zebraCrossing(k: Kit, at: Frame, posts: Vec2[], half: number, approach: Frame = at) {
  zebra(k, at(0, -half), at(0, half), 2.85, 0.004)
  for (const p of posts) beacon(k, p, 0)
  for (const side of [-1, 1]) {
    tactile(k, at(-1.4, side * (half + 0.18)), at(1.4, side * (half + 0.18)), side * 0.81)
    const start = side * 2.65
    const end = side * 18.65
    const axis = [approach(start, 0), approach(end, 0)]
    for (const r of [0, half - 0.49, 0.49 - half]) zigzag(k, axis, [0, 16], r)
    stripe(k, [at(start, side * (half - 0.1)), at(start, side * 0.15)], [0, half - 0.25], 0, {
      dash: 0.42,
      gap: 0.3,
      wide: 0.18,
    })
  }
}

/** Put a pair of white-studded lines between the signals. Keep the
 * push buttons at the footway edges, clear of the walking line. */
export function pelican(k: Kit, at: Frame, yaw: number, poles: Vec2[]) {
  for (const [i, p] of poles.entries()) signal(k, p, [yaw + ((i < 2 ? -1 : 1) * Math.PI) / 2], true)
  for (const s of [-1, 1]) {
    stripe(k, [at(1.43 * s, -3.88), at(1.43 * s, 3.88)], [0, 7.76], 0, { wide: 0.114, dash: 0.114, gap: 0.42 })
    tactile(k, at(-1.51, s * 4.18), at(1.51, s * 4.18), s * 0.86)
    stripe(k, [at(3.03 * s, 3.84 * s), at(3.03 * s, 0)], [0, 3.84], 0, { wide: 0.21 })
  }
}
