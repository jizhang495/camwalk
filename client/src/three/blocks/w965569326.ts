import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { at, flatDormer, planes } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import {
  black,
  brass,
  cage,
  fronts,
  gault,
  gaultArch,
  gutter,
  mint,
  sash,
  stoop,
  streetName,
  tub,
} from '../regional/portugalDoors'
import { fronts as plan, frontFrame } from '../regional/portugalPlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// 28 and 29 Portugal Place, Grade II, list entry 1126101: a taller early C19 pair
// with a slate mansard and one dormer each. No. 29 is bare gault brick with
// a brick arch over its black door, No. 28 is painted a pale green white.
// https://commons.wikimedia.org/wiki/File:28-29_Portugal_Place,_Cambridge.jpg (31 October 2021)
// https://commons.wikimedia.org/wiki/File:Portugal_Place,_Cambridge.jpg (31 October 2021)
// https://www.geograph.org.uk/photo/7342551 (16 November 2022)
// The roof follows the 2022 lidar surface. The garden side is an estimate.
const eaves = 6.75,
  knee = 9.65,
  crown = 10.85,
  purple = 'slate:#8b8791',
  joint = 4.9,
  D = 7.02,
  floor = plan.pair.stoops[0].floor

const model: BuildingDetail = {
  id: 'w965569326',
  name: '28–29 Portugal Place',
  view: [67.5, -592.6, 65.1, -596.4, 3.4],
  wall: gault,
  roof: purple,
  eaves,
  mass(k: Kit, site) {
    const p = site.points,
      frame = frontFrame(plan.pair)
    if (p.length !== 4 || !frame) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12,
      level = foundationLevel(site),
      ground = (x: number, z = 0.6) => (inStreet ? walkHeight(...frame(x, z)) - level : 0)
    along(k, p[0], p[1], (w) => {
      fronts(
        k,
        base,
        eaves,
        [
          { l: 0, r: joint, tint: gault, head: gaultArch },
          { l: joint, r: w, tint: mint },
        ],
        [
          { x: 3.05, sill: 1.6, w: 1.12, h: 1.85, box: 'iron' },
          { x: 2.4, sill: 4.55, w: 1.12, h: 1.85 },
          { x: 6.5, sill: 1.6, w: 1.05, h: 1.85, box: 'iron' },
          { x: 6.6, sill: 4.55, w: 1, h: 1.8 },
        ],
        [
          { x: 1, floor, spring: 2.98, paint: 'enamel:#141617' },
          { x: 8.4, floor, spring: 2.98, w: 0.94, paint: 'enamel:#2b2f31' },
        ]
      )
      k.sign(1, floor + 1.72, -0.305, 0.16, 0.1, '29', '#141617', '#c9a869', 0, {
        border: false,
        height: 0.9,
        font: 'Georgia, serif',
        pixelsPerMetre: 700,
      })
      k.ball(1, floor + 1.42, -0.29, 0.05, 0.07, 0.03, brass)
      for (const s of plan.pair.stoops) stoop(k, s, ground(s.x, s.out - 0.1))
      for (const c of plan.pair.cages) cage(k, c, ground(c.x, 0.25))
      streetName(k, 1.32, 3.98, 1.5)
      // Dark soaked bricks along the foot of No. 29.
      k.box((1.7 + joint) / 2, 0.12, 0.004, joint - 1.7, 0.5, 0.012, 'stock:#6d6b69')
      for (const [x, z, size] of [
        [1.95, 0.3, 0.36],
        [4.7, 0.32, 0.4],
        [7.55, 0.32, 0.34],
      ])
        tub(k, x, z, ground(x, z), size)
      gutter(k, 0, w, eaves + 0.02)
      downpipe(k, 0.1, ground(0), eaves - 0.1, black, 0.07)
      const [f, b] = [0.95, D - 1.25]
      planes(
        k,
        [
          [at(0, eaves, -0.12), at(w, eaves, -0.12), at(w, knee, f), at(0, knee, f)],
          [at(0, knee, f), at(w, knee, f), at(w, crown, 3.35), at(0, crown, 3.35)],
          [at(0, crown, 3.35), at(w, crown, 3.35), at(w, knee, b), at(0, knee, b)],
          [at(0, knee, b), at(w, knee, b), at(w, eaves, D + 0.12), at(0, eaves, D + 0.12)],
        ],
        purple
      )
      k.box(w / 2, knee + 0.03, -f + 0.02, w, 0.06, 0.12, 'metal:#7f878d')
      k.box(w / 2, crown + 0.02, -3.35, w, 0.08, 0.22, 'metal:#7f878d')
      for (const x of [2.4, 6.6]) flatDormer(k, x, 7.15, -0.18, 1.36, 1.72, 1.9, '#d9dad6', 3)
      stack(k, joint - 0.1, -3.4, 0.7, 2.4, 9.6, 12.3, 'stock:#a39a88', 6)
    })
    const end = (a: Vec2, b: Vec2, from: number, tint: string, light: boolean) =>
      along(k, a, b, (w) => {
        const f = 0.95,
          far = 1.25,
          // The street side is on the left of the north end and on the right of the south end.
          line: [number, number][] = [
            [w, from],
            [w, eaves],
            [w - f, knee],
            [w - 3.35, crown],
            [far, knee],
            [0, eaves],
            [0, from],
          ]
        plate(k, light ? line.map(([x, y]): Vec2 => [w - x, y]).reverse() : line, [], tint)
        if (light)
          sash(k, { x: 1.55, sill: 8.75, w: 0.62, h: 0.72, lights: 1 }, 'plaster:#d9d6b4')
      })
    end(p[3], p[0], base, gault, false)
    end(p[1], p[2], 5.9, 'plaster:#d9d6b4', true)
    along(k, p[2], p[3], (w) =>
      fronts(
        k,
        base,
        eaves,
        [{ l: 0, r: w, tint: gault, head: gaultArch }],
        [2.2, 6.7].flatMap((x) => [
          { x, sill: 1.6, w: 1, h: 1.7 },
          { x, sill: 4.55, w: 1, h: 1.6 },
        ])
      )
    )
    return true
  },
}
export default model
