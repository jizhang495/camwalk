import type { Kit } from '../kit'
import { terrain } from '../kit'
import { length, yawOf } from '../streetPlan'
import { bush } from './castleEndGround'
import { broadTree } from './castleEndTrees'
import { brownTile, dormer, entrance, gutter, oldGault, sashes, white } from './castleStreetHouses'
import { greenRail, greenShrubs, greenTree } from './castleStreetPlan'
import { downpipe, plane, side } from './catharineParts'
import { eavesBoard, stack, type Site } from './gwydirParts'

// 4 and 5 Bell's Court, one gault front under a tiled mansard with the two doors
// side by side below one arch. The map has a building for each half.
// Seen: https://www.geograph.org.uk/photo/4449032 (26 April 2015) and
// https://commons.wikimedia.org/wiki/File:Bells_Court_from_Whymans_Lane,_Cambridge.jpg
// (31 October 2021). The left door is yellow and the right one red in both.
// Measured: eaves and roof in the Environment Agency 1 m survey of 11 December
// 2019. The back is an estimate.
export function courtHouse(k: Kit, s: Site, half: 'left' | 'right') {
  const w = s.width,
    // Both halves take their level at the shared wall.
    y = s.grade(half === 'left' ? w : 0, 0.5),
    eaves = y + 5.2,
    [knee, ridge] = [y + 7.65, y + 8.15],
    low = y + 4.7,
    bands: [number, typeof oldGault][] = [[99, oldGault]],
    left = half === 'left',
    [bl, , , br] = s.ring
  const at = left ? 1.9 : 2.08,
    door = left ? w - 0.46 : 0.46,
    depth = -(bl[1] + br[1]) / 2
  side(k, s, [0, 0], [w, 0], {
    tops: eaves,
    bands,
    items: [
      entrance(door, 0.8, y + 2.02, left ? '#e3c81e' : '#c3202a'),
      sashes(at, 0.9, y + 0.62, y + 2.3, { head: 'arch' }),
      sashes(at, 0.9, y + 3.02, y + 4.72),
    ],
  })
  side(k, s, [bl[0], bl[1]], [0, 0], {
    tops: [[0, low], [depth - 1.9, ridge], [depth - 0.75, knee], [depth, eaves]], // prettier-ignore
    bands,
  })
  side(k, s, [w, 0], [br[0], br[1]], {
    tops: [[0, eaves], [0.75, knee], [1.9, ridge], [depth, low]], // prettier-ignore
    bands,
  })
  side(k, s, br, bl, {
    tops: low,
    bands,
    items: [sashes(w / 2, 0.8, y + 0.9, y + 2.1), sashes(w / 2, 0.8, y + 3.2, y + 4.3, { rows: 1 })],
  })
  const [a, b] = left ? [-0.08, w] : [0, w + 0.08]
  plane(
    k,
    s,
    brownTile,
    eaves,
    [a, eaves - 0.12, 0.2],
    [b, eaves - 0.12, 0.2],
    [b, knee, -0.8],
    [a, knee, -0.8]
  )
  plane(k, s, brownTile, knee, [a, knee, -0.8], [b, knee, -0.8], [b, ridge, -1.9], [a, ridge, -1.9])
  plane(k, s, brownTile, low, [b, low - 0.1, -depth - 0.18], [a, low - 0.1, -depth - 0.18], [a, ridge, -1.9], [b, ridge, -1.9]) // prettier-ignore
  eavesBoard(k, [0, 0], [w, 0], eaves, { trim: gutter, out: 0.22, drop: 0.06 })
  k.rod(a, ridge + 0.03, -1.9, b, ridge + 0.03, -1.9, 0.09, '#6a4f43', 6)
  dormer(k, at + (left ? 0.2 : 0), { y: y + 5.75, w: 0.86, h: 1.3, set: 0.22, deep: 1.1, bars: 3 })
  stack(k, { x: left ? 0.3 : w - 0.3, z: -2.6, wide: 0.55, long: 0.9, low: y + 6.6, top: y + 9.3, pots: 2, brick: oldGault }) // prettier-ignore
  k.cyl(left ? w - 1.05 : 1.12, y + 2.62, 0.05, 0.1, 0.1, 0.09, '#1c1d1e', 12, Math.PI / 2)
  if (left) return
  downpipe(k, w - 0.12, y, eaves - 0.1)
  // The white arch over both doors and the post between them.
  const half2 = 0.98,
    n = 8
  const arc = (i: number) => {
    const t = i / n - 0.5
    return [t * 2 * half2, y + 2.36 - 1.1 * t * t] as const
  }
  for (let i = 0; i < n; i++) {
    const [x, v] = arc(i),
      [u, q] = arc(i + 1)
    k.tri([x, y + 2.02, 0.012], [u, y + 2.02, 0.012], [u, q, 0.012], white)
    k.tri([x, y + 2.02, 0.012], [u, q, 0.012], [x, v, 0.012], white)
    k.box((x + u) / 2, (v + q) / 2 + 0.03, 0.03, 0.27, 0.05, 0.08, white, 0, 0, Math.atan2(q - v, u - x))
    for (const f of [0.17, 0.5, 0.83])
      k.box(x + (u - x) * f, v + (q - v) * f + 0.17, 0.008, 0.07, 0.21, 0.02, '#a08a66', 0, 0, Math.atan2(q - v, u - x)) // prettier-ignore
  }
  k.box(0, y + 1.05, 0.015, 0.14, 2.1, 0.07, white)
  for (const t of [-1, 1]) k.box(t * 0.92, y + 1.0, 0.01, 0.1, 2.05, 0.06, white)
  k.sign(0.02, y + 2.82, 0.03, 1.12, 0.16, 'BELL’S COURT', '#ece8da', '#2a2a28', 0, { height: 0.72, border: false, weight: 600 }) // prettier-ignore
}

/**
 * The lawn before the houses, with a leaning willow, laurels and an iron rail on
 * posts along the lane and Castle Street.
 * Seen: both views of 31 October 2021 on Commons, and the rail in
 * https://www.geograph.org.uk/photo/2838483 (March 2012). Positions are estimates.
 */
export function courtGreen(k: Kit) {
  const iron = 'enamel:#20231f'
  broadTree(k, {
    ...greenTree,
    h: 9.5,
    clear: 2.1,
    r: 5.2,
    lean: [0.9, 0.5],
    tints: ['#cfd98c', '#bcc97a', '#dce39b', '#c5cf80'],
    bark: '#5f5243',
    limbs: 14,
    sprays: 190,
    size: 0.5,
    weep: 1.15,
  })
  for (const [i, { at, r, h }] of greenShrubs.entries()) bush(k, at[0], at[1], r, h, 510 + i)
  terrain(k, () => {
    greenRail.slice(1).forEach((b, i) => {
      const a = greenRail[i],
        n = Math.round(length(a, b) / 1.9)
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n
        k.at(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, yawOf(a, b), () => {
          const w = length(a, b) / n
          k.box(0, 0.82, 0, w, 0.05, 0.05, iron)
          for (const x of j === n - 1 ? [-w / 2, w / 2] : [-w / 2]) {
            k.cyl(x, 0.45, 0, 0.055, 0.065, 1.0, iron, 8)
            k.ball(x, 1.0, 0, 0.075, 0.075, 0.075, iron)
          }
        })
      }
    })
  })
}
