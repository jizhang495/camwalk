import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { sashes } from '../regional/castleStreetHouses'
import { course, side, type Item } from '../regional/catharineParts'
import { ridged } from '../regional/clareCourtParts'
import { hillGrey, nightSlate, paleBand, soot } from '../regional/clareStreetHouses'
import { crowned } from '../regional/clareWhiteHouses'
import { door } from '../regional/clareDoor'
import { onFront, stack, wall, type Bands, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// Hillside, 13 Chesterton Lane, a villa of the 19th century on the bank above the lane.
// Read: grey brick with brown bands, slate and two storeys in the Cambridge Historic Core Appraisal 2016,
// https://www.greatercambridgeplanning.org/media/1488/historic-core-appraisal-2016-chesterton-lane.pdf .
// Measured: the hipped roof with its flat top in the Environment Agency 1 m survey of
// 11 December 2019.
// Estimates: windows, doors, stacks, the places of the bands and the whole north-west wing,
// where trees cover the survey.
const brown = coat('brick:#6f5145')

function paint(k: Kit, s: Site) {
  const { ring: p, width: w } = s,
    y = s.grade(7.1, 1) + 0.55,
    eaves = y + 6.7,
    top = y + 9.6,
    bands: Bands = [
      [y + 0.05, brown],
      [99, hillGrey],
    ]
  const up = (x: number, wide = 1.05) => sashes(x, wide, y + 4.0, y + 5.75, { lights: 2 }),
    down = (x: number, wide = 1.05) => sashes(x, wide, y + 0.7, y + 2.7, { lights: 2 })
  const band = (n: number) => {
    for (const v of [3.05, 3.45, 6.25]) course(k, 0, n, y + v, y + v + 0.15, brown, 0.012)
  }
  const front: Item[] = [
    ...[1.8, 4.3, 9.9, 12.4].flatMap((x) => [up(x), down(x)]),
    up(7.1),
    {
      from: 6.55,
      to: 7.65,
      top: y + 2.7,
      deep: 0.22,
      paint: (kit, o) => {
        door(kit, o, { paint: '#24382f', over: 0.45 })
        for (const t of [-1, 1])
          kit.box(o.x + t * 0.68, (o.low + o.top) / 2, 0.05, 0.22, o.top - o.low, 0.14, paleBand)
        kit.box(o.x, o.top + 0.16, 0.08, 1.75, 0.3, 0.26, paleBand)
      },
    },
  ]
  side(k, s, p[3], p[4], { tops: eaves, bands, items: front }, band)
  side(k, s, p[4], p[5], { tops: eaves, bands, items: [up(2.4), down(2.4)] }, band)
  side(k, s, p[5], p[6], { tops: eaves, bands })
  side(k, s, p[6], p[7], { tops: eaves, bands, items: [up(3), down(3)] }, band)
  const back = p[8][1]
  side(k, s, p[7], p[8], { tops: eaves, bands, items: [up(2), down(2), up(5.2), up(8), { from: 4.7, to: 5.7, top: y + 2.5, deep: 0.12, paint: (kit, o) => door(kit, o, { paint: '#39423f', kind: 'glazed', over: 0.3 }) }] }, band) // prettier-ignore
  side(k, s, p[8], p[9], { tops: eaves, bands })
  side(k, s, p[9], p[10], { tops: eaves, bands, items: [up(2.8), down(2.8)] }, band)
  side(k, s, p[10], [p[10][0], -3.5], { tops: eaves, bands, items: [up(6.6, 0.9)] })
  side(k, s, p[1], p[2], { tops: eaves, bands })
  side(k, s, p[2], p[3], { tops: eaves, bands })
  side(k, s, [p[0][0], p[0][1]], p[1], { tops: eaves, bands })
  crowned(k, s, {
    base: { l: -0.32, r: w + 0.32, near: 0.32, far: back - 0.5 },
    eaves: [eaves - 0.05, eaves - 0.05],
    crown: { l: 2.4, r: w - 2.1, near: -2.6, far: -7.7 },
    top,
    paint: nightSlate,
    cap: '#5a5c61',
  })
  k.box(w / 2, eaves - 0.08, 0.36, w + 0.7, 0.12, 0.12, soot)
  k.box(w / 2, eaves - 0.16, 0.16, w + 0.4, 0.1, 0.3, '#d9d3c4')
  k.box(w / 2, eaves - 0.08, back - 0.53, w + 0.7, 0.12, 0.12, soot)
  k.box(w / 2, eaves - 0.12, back - 0.05, w + 0.5, 0.06, 0.95, '#d9d3c4')
  for (const x of [-0.36, w + 0.36]) k.box(x, eaves - 0.08, (back - 0.4) / 2, 0.12, 0.12, -back + 1.1, soot)
  // Flat lead over the shallow part at the east corner.
  k.box((w + p[6][0]) / 2 + 0.05, eaves + 0.03, (p[6][1] + p[7][1]) / 2, p[6][0] - w + 0.25, 0.12, p[6][1] - p[7][1] + 0.2, 'metal:#8d949a') // prettier-ignore

  // Lower wing.
  const low = y + 5.3
  const small = (x: number) => [sashes(x, 0.95, y + 1.5, y + 2.9, { lights: 2 }), sashes(x, 0.95, y + 3.75, y + 4.95, { lights: 2 })] // prettier-ignore
  side(k, s, p[13], p[0], { tops: low, bands, items: [...small(1.8), ...small(5.2)] })
  side(k, s, p[12], p[13], { tops: low, bands, items: small(3.5) })
  side(k, s, p[11], p[12], { tops: low, bands, items: [...small(2), ...small(6)] })
  wall(k, s, p[10], p[11], { tops: low, bands })
  ridged(k, s, { from: p[12][0], to: 0.8, near: p[0][1], far: p[12][1], eaves: low, ridge: y + 7.6, hips: [3, 0], over: [0.24, 0], out: 0.24, paint: nightSlate, trim: '#d9d3c4', gutter: soot, cap: '#5a5c61' }) // prettier-ignore
  for (const x of [2.7, w - 2.6]) stack(k, { x, z: -5.2, wide: 0.75, long: 1.7, low: top - 0.6, top: top + 1.6, pots: 4, brick: hillGrey }) // prettier-ignore
}

export default {
  id: 'w137995628',
  name: 'Hillside',
  partOf: 'w137995633',
  aliases: ['13 Chesterton Lane'],
  view: [-79, -866, -90.5, -878.4, 4.5],
  wall: hillGrey.tint,
  roof: nightSlate.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 14) return false
    onFront(k, b, 3, (s) => paint(k, s))
    return true
  },
} satisfies BuildingDetail
