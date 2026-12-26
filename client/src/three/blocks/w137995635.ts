import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, side, type Item } from '../regional/catharineParts'
import { redTile, ridged } from '../regional/clareCourtParts'
import { cased, tar, whiteBrick, whiteStack } from '../regional/clareWhiteHouses'
import { door } from '../regional/clareDoor'
import { onFront, wall, type Bands, type Site } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Ethelreda, 3 Chesterton Lane, a low range of two storeys behind the garden wall. It
// belongs to Castle Court of Clare College.
// Known: painted brick and a tiled roof, Cambridge Historic Core Appraisal 2016,
// https://www.greatercambridgeplanning.org/media/1488/historic-core-appraisal-2016-chesterton-lane.pdf .
// Measured: the hipped roof with its two short back wings and the low room at the west end, in
// the Environment Agency 1 m survey of 11 December 2019.
// Estimates: all windows and doors. No photograph of the house was found. They follow
// Braeside, its neighbour on the green.
const trim = '#e5e2d9',
  gutter = '#26282a'

function paint(k: Kit, s: Site) {
  const { ring: p, width: w } = s
  const y = s.grade(9, 0.8) + 0.12,
    bands: Bands = [
      [y + 0.42, tar],
      [99, whiteBrick],
    ],
    eaves = y + 5.1
  const pair = (at: number, wide = 1.1): Item[] => [
    cased(at, wide, y + 0.85, y + 2.35),
    cased(at, wide, y + 3.45, y + 4.75),
  ]
  const run = (a: Vec2, b: Vec2, items: Item[] = [], tops = eaves) => side(k, s, a, b, { tops, bands, items })
  run(
    p[4],
    p[5],
    [1.7, 4.6, 7.6, 10.45, 13.45, 16.35].flatMap((x) => pair(x))
  )
  run(p[5], p[6], pair(4.1))
  run(p[6], p[7])
  run(p[7], p[8])
  run(p[8], p[9], pair(1.7))
  run(p[9], p[10])
  run(p[10], p[11])
  run(p[11], p[12])
  // The way in lies between the back wings.
  run(p[12], p[13], [
    ...[1.1, 5].flatMap((x) => pair(x, 0.95)),
    cased(3.05, 0.95, y + 3.45, y + 4.75),
    {
      from: 2.55,
      to: 3.55,
      top: y + 2.45,
      deep: 0.14,
      paint: (kit, o) => door(kit, o, { paint: '#2f4a3a', frame: trim, over: 0.35 }),
    },
  ])
  k.at(p[13][0] + 3.03, y + 2.7, p[12][1] - 0.35, 0, () => k.box(0, 0, 0, 1.7, 0.1, 0.8, trim))
  run(p[13], p[14])
  run(p[14], p[15])
  run(p[15], p[16])
  run(p[16], p[17], pair(2.2))
  run(p[17], p[0], pair(1.7, 0.95))
  run(p[3], p[4])
  // Low room at the west end, under a roof that leans on the house.
  const low = y + 2.45,
    high = y + 3.3,
    [a, b, c, d] = [p[0], p[1], p[2], p[3]]
  const deep = a[0] - b[0]
  wall(k, s, a, b, { tops: [[0, high], [deep, low]], bands }) // prettier-ignore
  side(k, s, b, c, { tops: low, bands, items: [cased(1.8, 1.0, y + 0.9, y + 2.1, { casement: 2 })] })
  wall(k, s, c, d, { tops: [[0, low], [deep, high]], bands }) // prettier-ignore
  wall(k, s, a, d, { tops: eaves, bands, base: high - 0.05 })
  ridged(k, s, { turn: true, from: a[1], to: d[1], near: -0.02, far: b[0], at: -0.03, eaves: [high, low], ridge: high, boards: 'far', paint: redTile, trim, gutter, out: 0.2 }) // prettier-ignore

  const roof = { paint: redTile, trim, gutter, eaves, out: 0.3 }
  ridged(k, s, {
    ...roof,
    from: 0,
    to: w,
    near: 0,
    far: -7.25,
    ridge: y + 7.3,
    hips: [3.5, 3.5],
    over: [0.3, 0.3],
  })
  ridged(k, s, { ...roof, turn: true, from: p[16][1], to: -4, near: 4.38, far: -0.02, ridge: y + 6.75, hips: [2.4, 0], over: [0.3, 0] }) // prettier-ignore
  ridged(k, s, { ...roof, turn: true, from: p[8][1], to: -4, near: w - 0.05, far: 12, ridge: y + 6.95, hips: [2.9, 0], over: [0.3, 0] }) // prettier-ignore
  for (const [x, z] of [
    [4.1, -3.6],
    [13.9, -3.6],
  ])
    whiteStack(k, x, z, y + 6.4, y + 8.9, { w: 0.9, d: 0.6 })
  for (const x of [0.2, w - 0.2]) downpipe(k, x, s.grade(x, 0.4), eaves - 0.3, 0.08, gutter)
}

export default {
  id: 'w137995635',
  name: 'Ethelreda',
  partOf: 'w137995633',
  aliases: ['Etheldreda'],
  view: [-145.8, -841.8, -138.4, -831.5, 3.5],
  wall: whiteBrick.tint,
  roof: redTile.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 18) return false
    onFront(k, b, 4, (s) => paint(k, s))
    return true
  },
} satisfies BuildingDetail
