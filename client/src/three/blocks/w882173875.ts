import type { Vec2 } from '../../geo'
import { walkHeight } from '../walkHeight'
import { coat, flat, panel } from '../regional/homeFinish'
import { toWorld, type Plane } from '../regional/homePlan'
import { deck as lid } from '../regional/millRoadWork'
import { door, eaves, opening, roof, window, type Light } from '../regional/perneHouses'
import { facing, frameOn, onPlan, wall } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// 88 De Freville Avenue, the last and tallest house of the row: narrow, four
// storeys of brown brick under a flat top. The trees across the road hide most
// of it on the only view found, the background of a garden picture of 89 in
// the particulars of 26 July 2025, looking only:
// https://www.rightmove.co.uk/properties/164982050
// It shows the flat top well above the neighbour, a wide window of several
// lights right below it, one white sash on the floor under that at the left,
// the edge of a second one at the right, and a wide white window on the first
// floor. The ground floor is hidden, so its window and door are an estimate.
// Flat top, the long slope behind it and the low rear range follow the 2019
// survey. U runs away from the avenue, V to the north.
const wide = 4.9,
  crown = 11.25,
  deck = 11.02,
  bend = 6.3,
  end = 10.3,
  far = 19.65
const brick = coat('gault:#927a56'),
  slates = 'slate:#6c6e71',
  white = '#eeece6',
  coping = '#6f695e'
const fall: Plane = [-0.6, 0, deck + 0.6 * bend],
  lean: Plane = [0, -0.65, 2.1]

const sash = (x: number, low: number, w: number, h: number): Light => ({
  x,
  low,
  w,
  h,
  lights: 1,
  glazing: 'top',
  frame: white,
})
const broad = (x: number, low: number, w: number, h: number, lights: number): Light => ({
  ...sash(x, low, w, h),
  lights,
  glazing: 'plain',
})
export const front: Light[] = [
  broad(2.1, 9.3, 2.2, 1.45, 3),
  sash(1.6, 6.4, 0.98, 1.7),
  sash(4.05, 6.4, 0.62, 1.7),
  broad(2.05, 3.55, 2.3, 1.5, 3),
  sash(4.05, 3.55, 0.62, 1.5),
  broad(1.75, 0.75, 2.1, 1.55, 3),
]
const back: Light[] = [sash(1.4, 6.5, 0.9, 1.5), sash(3.4, 6.5, 0.9, 1.5), sash(2.4, 5.35, 0.7, 0.9)]

const house: BuildingDetail = {
  id: 'w882173875',
  name: '88 De Freville Avenue',
  view: [941.8, -851.5, 956.6, -847.7, 4.6],
  mass(k, b) {
    const base = frameOn([956.7, -850], [976.3, -848.2])
    onPlan(k, b, base, 9, (bed) => {
      const step =
        k.scope === 'building'
          ? 0.05
          : Math.max(-0.2, walkHeight(...toWorld(base, [-0.5, -4.05] as Vec2)) - bed.level) + 0.12
      const entry = { x: 4.05, w: 1.02, low: step, top: step + 2.45, deep: 0.16 }
      wall(bed, [0, 0], [0, -wide], {
        brick,
        under: crown,
        openings: [...front.map(opening), entry],
        detail: (w) => {
          for (const o of front) {
            window(k, o)
            // A flat white band round the opening shows in the picture.
            for (const s of [-1, 1])
              k.box(o.x + s * (o.w / 2 + 0.05), o.low + o.h / 2, 0.012, 0.1, o.h + 0.1, 0.05, white)
            k.box(o.x, o.low + o.h + 0.07, 0.015, o.w + 0.2, 0.14, 0.06, white)
          }
          door(k, entry.x, step, entry.w, 2.45, -entry.deep, {
            paint: '#39454c',
            frame: white,
            glass: [1.15, 1.75],
            light: 0.36,
          })
          k.box(entry.x, step - 0.12, 0.22, 1.3, 0.24, 0.5, '#a9a497')
          for (const y of [3.05, 5.95, 8.85]) panel(k, 0, w, y, y + 0.15, 0.014, coat('brick:#9a5439'))
        },
      })
      wall(bed, [0, -wide], [bend, -wide], { brick, under: crown })
      wall(bed, [bend, -wide], [end, -wide], { brick, under: [fall] })
      wall(bed, [end, -wide], [end, 0], {
        brick,
        under: 8.62,
        openings: back.slice(0, 2).map(opening),
        detail: () => back.slice(0, 2).forEach((o) => window(k, o)),
      })
      wall(bed, [end, 0], [bend, 0], { brick, under: [fall] })
      wall(bed, [bend, 0], [0, 0], { brick, under: crown })
      // Flat top inside its low upstand.
      lid(k, 0.2, bend, -wide + 0.2, -0.2, deck, '#55585a')
      facing(bed, [bend, 0], [bend, -wide], (w) => panel(k, 0, w, deck - 0.05, deck + 0.02, 0, flat(coping)))
      for (const [u, v, du, dv] of [
        [0.13, -wide / 2, 0.36, wide + 0.12],
        [bend / 2, -0.1, bend, 0.32],
        [bend / 2, -wide + 0.1, bend, 0.32],
      ])
        k.box(u, crown + 0.02, -v, du, 0.09, dv, coping)
      for (const v of [-0.27, -wide + 0.27]) k.box(bend / 2, crown - 0.12, -v, bend, 0.28, 0.02, coping)
      k.box(0.3, crown - 0.12, wide / 2, 0.02, 0.28, wide - 0.4, coping)
      roof(
        k,
        [fall],
        [
          [bend, -wide - 0.05],
          [end + 0.22, -wide - 0.05],
          [end + 0.22, 0.05],
          [bend, 0.05],
        ],
        slates,
        5
      )
      eaves(k, [end + 0.2, -wide], [end + 0.2, 0], 8.58, 0.2, white, '#2c2d2e')
      // Low range behind, against the wall of the flats.
      wall(bed, [end, -wide + 0.12], [far, -wide + 0.12], { brick, under: 5.2 })
      wall(bed, [far, -wide + 0.12], [far, 0], { brick, under: [lean] })
      const low: Light[] = [broad(2, 0.7, 1.5, 1.1, 2), broad(6.6, 0.7, 1.1, 1.1, 2)]
      wall(bed, [far, 0], [end, 0], {
        brick,
        under: 2.1,
        openings: low.map(opening),
        detail: () => low.forEach((o) => window(k, o)),
      })
      roof(
        k,
        [lean],
        [
          [end, -wide + 0.06],
          [far + 0.08, -wide + 0.06],
          [far + 0.08, 0.16],
          [end, 0.16],
        ],
        slates,
        2
      )
      eaves(k, [far + 0.08, 0.14], [end, 0.14], 2.02, 0.14, white, '#2c2d2e')
      for (const u of [12.6, 15.6]) k.box(u, 3.86, 2.62, 0.8, 0.06, 1.1, 'glass:#46545f', 0.576)
    })
    return true
  },
}
export default house
