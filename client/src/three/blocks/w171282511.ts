import {
  door,
  eavesGutter,
  house,
  pierced,
  redPot,
  sash,
  scanOf,
  stack,
  trough,
  wallOn,
} from '../regional/johnStreetParts'
import { rearSash, wing } from '../regional/johnStreetRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { box, slate } from '../regional/tramYardParts'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// 12 John Street stands by itself, with a narrow gap to the houses on both sides. Three
// sashes over a window, a pale blue door and a window, under a white board, with blue
// flower boxes on all five sills.
// https://www.geograph.org.uk/photo/6455910 (27 April 2020, front and both stacks)
// https://www.geograph.org.uk/photo/7251767 (10 August 2022, geraniums and the climber)
// The rear is an estimate. The height survey has a low wing at its west side.
const eaves = 6.25,
  ridge = 8.3,
  deep = 9.35,
  brick = 'gault:#b6aa82',
  grey = 'stone:#a7a297',
  blue = '#6d98bf'
const model: BuildingDetail = {
  id: 'w171282511',
  name: '12 John Street',
  view: [988.4, -83.8, 991.6, -90.8, 3],
  wall: scanOf(brick),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    const f = axes(p[5], p[0]),
      w = f.w
    house(k, site, f, [0, 0, w, deep], { eaves, ridge }, (side, wall) => {
      const { base, ground, ring } = wall
      if (side === 'front') {
        const low = [1.75, 6.65],
          high = [1.9, 4.2, 6.75],
          foot = ground(3.65) + 0.1
        pierced(k, ring, brick, [
          ...low.map((x) => sash(x, 0.95, 1, 1.72, { stone: 0.3 })),
          ...high.map((x) => sash(x, 3.72, 0.98, 1.68, { stone: 0.36 })),
          door(3.65, foot, 0.88, 2.66 - foot, '#91abc6', { light: 0.02, stone: 0.3, small: true }),
        ])
        for (const x of low) trough(k, x, 0.97, 0.98, blue, '#b8242c')
        for (const x of high) trough(k, x, 3.74, 0.98, blue, '#b8242c')
        // Rendered band between the floors, and the white board under the gutter.
        k.box(w / 2, 3.14, 0.016, w, 0.2, 0.032, grey)
        k.box(w / 2, eaves - 0.17, 0.02, w, 0.34, 0.04, '#e8e5dc')
        downpipe(k, 4.98, ground(4.98), eaves - 0.12, 'metal:#26292c', 0.09)
        k.box(4.98, 0.35, 0.03, 0.02, 0.02, 0.02, 'metal:#26292c')
        wallIvy(
          k,
          1207,
          [
            [5.02, ground(5) + 0.05],
            [5.6, ground(5) + 0.05],
            [5.5, 1.3],
            [5.42, 2.7],
            [5.3, 3.6],
            [5.02, 3.7],
          ],
          '#6d7f47',
          { close: false, size: 0.3, each: 3 }
        )
        eavesGutter(k, [-0.03, w + 0.03], eaves)
        void base
      } else if (side === 'rear') {
        pierced(k, ring, brick, [rearSash(1.9, 3.75), rearSash(6.4, 3.75), rearSash(2.6, 0.95, 1.5, 1.4)])
        eavesGutter(k, [0, wall.w], eaves)
      } else pierced(k, ring, brick, [])
    })
    wing(k, site, f, [0, 4.33], [deep, 17.1], [2.75, 4.2], brick, {
      right: [door(5.2, 0.1, 0.85, 2.05, '#6d7f86', { light: 0.5 }), rearSash(2.4, 0.95, 1.2, 1.2)],
      end: [rearSash(2.1, 0.95, 1.1, 1.2)],
    })
    for (const s of [0.42, w - 0.42])
      stack(k, f, [s, deep / 2], [7.4, 9.5], [0.74, 1.35], 'gault:#94886c', [redPot, redPot, redPot], 3)
    // Walls that close the gaps to 11 and 13 at the pavement, each with a boarded door.
    for (const [a, b] of [
      [-0.92, 0],
      [w, w + 0.98],
    ])
      wallOn(k, site, f, [a, 0.22], [b, 0.22], ({ w: wide, base, ground }) => {
        const foot = ground(wide / 2) + 0.05
        pierced(k, box(0, base, wide, 2.55), 'gault:#a4977a', [
          {
            x: wide / 2,
            sill: foot,
            w: wide - 0.16,
            h: 2.02,
            deep: 0.12,
            fill(kit, o) {
              kit.box(o.x, o.sill + o.h / 2, -0.12, o.w, o.h, 0.05, '#4b5358')
              for (let i = 1; i < 6; i++) kit.box(o.x + (i / 6 - 0.5) * o.w, o.sill + o.h / 2, -0.092, 0.012, o.h, 0.006, '#343b40')
              kit.box(o.x + o.w * 0.36, o.sill + 1, -0.07, 0.03, 0.14, 0.04, 'metal:#26292c')
            },
          },
        ])
        k.box(wide / 2, 2.58, -0.08, wide, 0.07, 0.24, grey)
      })
    return true
  },
}
export default model
