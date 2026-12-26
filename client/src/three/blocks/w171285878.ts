import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { offset, type Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import {
  block,
  blue,
  box,
  crest,
  doors,
  eachWall,
  gutter,
  iron,
  scanOf,
  sill,
  slopes,
  walling,
  type Light,
} from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// 1 Dover Street: three storeys of offices on the corner of East Road, of about
// 1986 to 2000. Orange-brown brick on a blue brick plinth, brown timber windows
// under blue arches, a dark string under the top floor and a red tiled hip.
// https://www.geograph.org.uk/photo/3998310 (20 April 2014, Dover Street side)
// https://www.geograph.org.uk/photo/5915223 (27 August 2018, roof and yard side)
// https://www.geograph.org.uk/photo/4982748 (12 March 2016, narrow stair windows by the Tram Shed)
// https://www.geograph.org.uk/photo/4926951 (8 January 2016, doors and top windows of the corner)
// The occupier of 2016 is not known to be there now, so the doorway carries no name.
// Eaves and ridge follow the height survey of 2019. The yard side is an estimate.
const brick = 'clay:#94705a',
  frame = 'matte:#4d3329',
  tile = 'tiles:#7e594a',
  eaves = 9.2,
  ridge = 11.75,
  band = 6.2

const office = (x: number, low: number, w = 1.5, cols = 2): Light => ({
  x,
  sill: low,
  w,
  h: 1.6,
  arch: 0.17,
  leaves: cols,
  paint: frame,
  rim: 0.07,
  head: blue,
  high: 0.23,
  ledge: sill,
  glass: 'glass:#5a646b',
})
/** Gridded windows of the top floor, close under the eaves. */
const top = (x: number, w = 1.7, cols = 2): Light => ({
  x,
  sill: 7,
  w,
  h: 1.85,
  leaves: cols,
  rows: 3,
  rails: [0.34, 0.67],
  paint: frame,
  rim: 0.07,
  ledge: 'brick:#8f5f49',
  glass: 'glass:#5a646b',
})

function shell(k: Kit, w: number, base: number, lights: Light[], high = eaves) {
  walling(k, box(0, base, w, high), brick, lights)
}
/** Blue plinth cut round doors, and the string under the top floor. */
function courses(k: Kit, w: number, base: number, plinth: number, gap?: Vec2) {
  for (const [l, r] of gap
    ? [
        [0, gap[0]],
        [gap[1], w],
      ]
    : [[0, w]]) {
    if (r - l < 0.05) continue
    block(k, (l + r) / 2, (base + plinth) / 2, 0.015, r - l, plinth - base, 0.05, blue)
    block(k, (l + r) / 2, plinth + 0.035, 0.012, r - l, 0.07, 0.07, 'clay:#3b3d45')
  }
  block(k, w / 2, band, 0.03, w + 0.04, 0.09, 0.08, 'clay:#5f463a')
  block(k, w / 2, band - 0.1, 0.015, w + 0.02, 0.07, 0.05, 'clay:#7b5a43')
}

const model: BuildingDetail = {
  id: 'w171285878',
  name: '1 Dover Street',
  view: [1070.6, -37.8, 1063.4, -47.4, 4.6],
  wall: scanOf(brick),
  roof: scanOf(tile),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 7) return false
    const f = axes(p[3], p[4])
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = ground(w / 2),
        plinth = g + 0.92
      if (i === 0) {
        shell(k, w, base, [office(w / 2, g + 1.1, 1.2), office(w / 2, 4.1, 1.2), top(w / 2, 1.4)])
        courses(k, w, base, plinth)
      } else if (i === 1) {
        // The corner door, a wide round-headed opening with small panes.
        const foot = g + 0.04
        shell(k, w, base, [
          {
            x: w / 2,
            sill: foot,
            w: 1.5,
            h: 2.75,
            arch: 0.55,
            head: blue,
            deep: 0.22,
            fill: (kit, o) => doors(kit, o, { leaves: 2, paint: frame, glass: 0.24, cols: 2, rows: 4 }),
          },
          office(w / 2, 4.1, 1.3),
          top(w / 2, 1.5),
        ])
        courses(k, w, base, plinth, [w / 2 - 0.77, w / 2 + 0.77])
        k.box(w / 2, foot - 0.05, 0.15, 1.7, 0.12, 0.4, sill)
      } else if (i === 2) {
        shell(k, w, base, [office(w / 2, 4.1, 0.75, 1), top(w / 2, 0.8, 1)])
        courses(k, w, base, plinth)
      } else if (i === 3) {
        // The last two metres stand lower and hold the stair.
        const stair = (low: number, h: number): Light => ({
          x: 8.15,
          sill: low,
          w: 0.6,
          h,
          rows: 1,
          paint: frame,
          head: blue,
          ledge: 'brick:#6d6e72',
          glass: 'glass:#5a646b',
        })
        shell(k, w, base, [
          ...[1.55, 3.7, 5.85].flatMap((x) => [office(x, g + 1.1), office(x, 4.1), top(x)]),
          stair(g + 1.5, 1.45),
          stair(6.65, 1.1),
        ])
        courses(k, 7.1, base, plinth)
        k.at(7.1, 0, 0, 0, () => courses(k, w - 7.1, base, plinth))
        block(k, 7.12, (base + eaves) / 2, 0.04, 0.3, eaves - base, 0.12, brick)
        downpipe(k, 7.42, g, eaves - 0.2, iron, 0.1)
      } else if (i === 4) shell(k, w, base, [])
      else if (i === 5) {
        shell(k, w, base, [
          ...[2.2, 5.1, 8, 10.6].flatMap((x) => [office(x, 4.1, 1.3), top(x, 1.4)]),
          office(2.2, g + 1.1, 1.3),
          office(5.1, g + 1.1, 1.3),
          office(8, g + 1.1, 1.3),
          {
            x: 10.7,
            sill: g + 0.04,
            w: 1,
            h: 2.2,
            arch: 0.12,
            head: blue,
            fill: (kit, o) => doors(kit, o, { paint: frame }),
          },
        ])
        courses(k, w, base, plinth, [10.18, 11.22])
        downpipe(k, 6.55, g, eaves - 0.2, iron, 0.1)
      } else {
        const wide = [1.75, 4.55]
        shell(k, w, base, [
          ...wide.flatMap((x) => [office(x, g + 1.15, 1.6), office(x, 4.1, 1.6), top(x, 1.9)]),
        ])
        courses(k, w, base, plinth)
        block(k, 0.62, (base + eaves) / 2, 0.03, 0.12, eaves - base, 0.08, brick)
        k.box(0.95, 3.55, 0.05, 0.22, 0.32, 0.1, '#cbb27a')
        downpipe(k, 0.2, g, eaves - 0.2, iron, 0.09)
      }
      gutter(k, w, eaves - 0.12, 0.36, iron, 0.2)
      k.box(w / 2, eaves - 0.1, 0.17, w + 0.3, 0.04, 0.34, 'matte:#4a3a33')
    })
    const o = offset(p, () => 0.4)
      .map(f.local)
      .map(([s, d]): Point => [s, d, eaves - 0.02])
    const a: Point = [1.4, 5.4, ridge],
      b: Point = [4.6, 5.5, ridge]
    slopes(
      k,
      f,
      [
        [o[0], o[1], a],
        [o[1], o[2], a],
        [o[2], o[3], a],
        [o[3], o[4], b, a],
        [o[4], o[5], b],
        [o[5], o[6], a, b],
        [o[6], o[0], a],
      ],
      tile
    )
    crest(k, f, a, b, 'matte:#80584a', 0.1)
    for (const [m, n] of [
      [o[0], a],
      [o[2], a],
      [o[4], b],
      [o[5], b],
      [o[6], a],
    ] as const)
      crest(k, f, m, n, 'matte:#80584a', 0.085)
    return true
  },
}
export default model
