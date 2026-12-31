import { terrain, type Kit } from '../../kit'
import { noticeBoard, signal } from '../coleridgeRoadParts'
import { busStop } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { sapling, tuft } from '../ruralParts'
import { paintYard, stripe } from '../yardParts'
import {
  at,
  axis,
  boardAngle,
  crossing,
  heads,
  lamp,
  north,
  notices,
  path,
  stop,
  youngTree,
} from './plans/bartonRoad'

// John Sutton, 10 August 2024, https://www.geograph.org.uk/photo/7846398
// Two opposing green signal heads, a low lamp, double yellow edge and
// rectangular access covers on the approach. Spacing and wear estimated.
const angle = -Math.atan2(10.7, 111.9)
const east = angle + Math.PI / 2

// A short grass island separates the cycle path from the kerb. Keep the
// asphalt continuous beyond the tree where the two paths come together.
function island(k: Kit) {
  const point = (s: number, back: number): [number, number, number] => {
    const [x, z] = at(s, -4 - back)
    return [x, 0.041 + back * 0.019, z]
  }
  const rim = [
    point(11.8, 0.58),
    point(11.95, 0.32),
    point(12.23, 0.19),
    point(20.2, 0.19),
    point(20.55, 0.28),
    point(20.76, 0.56),
    point(20.83, 1.22),
    point(20.65, 1.79),
    point(12.03, 1.83),
    point(11.8, 1.55),
  ]
  terrain(k, () => {
    for (let i = 2; i < rim.length; i++) k.tri(rim[0], rim[i - 1], rim[i], 'grass:#a0aa68')
  })
  sapling(k, ...youngTree, 5.19, 3.57)
  for (let i = 0; i < 33; i++) {
    const side = i % 2 ? -4.39 : -5.54
    tuft(
      k,
      ...at(12.2 + i * 0.25, side + 0.13 * Math.sin(i * 4.3)),
      0.21 + (0.11 * (i % 3)) / 3,
      i % 4 ? '#8d9f42' : '#c3b571'
    )
  }
}

function covers(k: Kit) {
  for (const [s, r, wide, long] of [
    [8.7, -1.53, 0.69, 0.48],
    [10.4, 0.68, 0.91, 0.64],
    [11.6, -0.35, 0.65, 0.49],
  ]) {
    const [x, z] = at(s, r)
    k.at(x, 0, z, angle, () => {
      k.box(0, -0.015, 0, long + 0.07, 0.025, wide + 0.07, 'asphalt:#55514b')
      k.box(0, -0.008, 0, long, 0.019, wide, 'metal:#685f59')
      for (let i = -3; i <= 3; i++) k.box((i * long) / 8, 0.003, 0, 0.018, 0.004, wide * 0.88, 'metal:#534e48')
    })
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, north)
    noticeBoard(k, notices, boardAngle)
    stripe(k, path, [3.42, 33.4], -0.19, { wide: 0.064, finish: 'marking:#c6c3ac', y: 0.003 })
    terrain(k, () => covers(k))
    island(k)
    for (const r of [-3.805, -3.672]) stripe(k, axis, [0, 49.8], r, { wide: 0.05, finish: 'marking:#bca05f' })
    yield
    const faces = [east, east + Math.PI]
    for (const p of heads) signal(k, p, faces, true)
    lampColumn(k, ...lamp, angle, 6.2)
    terrain(k, () => busStop(k, ...stop, east))
    for (const side of [-1, 1]) {
      const s = crossing + side * 1.55
      stripe(k, [at(s, -3.91), at(s, 3.91)], [0, 7.82], 0, { dash: 0.105, gap: 0.44 })
      const line = crossing + side * 4.7
      stripe(k, [at(line, 0.1 * side), at(line, 3.89 * side)], [0, 3.79], 0, { wide: 0.2 })
    }
  },
} satisfies Place
