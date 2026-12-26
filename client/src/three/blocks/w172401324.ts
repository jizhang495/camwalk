import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { sides } from '../regional/bridgeLaneParts'
import {
  black,
  brass,
  fronts,
  gaultArch,
  gutter,
  sectionEnd,
  sectionRoof,
  slate,
  stoop,
  trim,
  yellow,
  type Door,
  type Quad,
} from '../regional/portugalDoors'
import { fronts as plan, frontFrame } from '../regional/portugalPlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Calder House, Portugal Place: yellow gault brick between No. 18 and No. 19 on the
// north arm of the lane, with the white doorcase of the Hawks' Club under a
// flat lead hood. The lettering on its frieze is read in the first photograph.
// https://www.geograph.org.uk/photo/6224647 (30 July 2019)
// https://www.geograph.org.uk/photo/7373042 (28 December 2022), the lane beside it
// The roof follows the 2022 lidar surface. The upper windows beside the oriel
// of No. 19 are hidden in every photograph, so they are estimates, like the rear.
const eaves = 8.35,
  section: Vec2[] = [
    [0, eaves],
    [0.41, 10.5],
    [1, 8.2],
  ]

const model: BuildingDetail = {
  id: 'w172401324',
  name: 'Calder House, Portugal Place',
  view: [100.7, -637, 99.6, -632.6, 3],
  wall: yellow,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points,
      lane = frontFrame(plan.calder)
    if (p.length !== 4 || !lane) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12,
      level = foundationLevel(site),
      ground = (x: number, z = 0.6) => (inStreet ? walkHeight(...lane(x, z)) - level : 0)
    const quad: Quad = [p[1], p[2], p[3], p[0]],
      s = plan.calder.stoops[0]
    along(k, p[1], p[2], (w) => {
      const door: Door = { x: s.x, floor: s.floor, spring: 3.06, w: 1, paint: 'enamel:#efeee9' }
      fronts(
        k,
        base,
        eaves,
        [{ l: 0, r: w, tint: yellow, head: gaultArch }],
        [
          { x: 3.95, sill: 1.66, w: 0.72, h: 1.7, lights: 2 },
          { x: 1.5, sill: 4.45, w: 0.95, h: 1.5 },
          { x: 3.9, sill: 4.45, w: 0.95, h: 1.5 },
          { x: 1.5, sill: 6.75, w: 0.9, h: 1.15 },
          { x: 3.9, sill: 6.75, w: 0.9, h: 1.15 },
        ],
        [door]
      )
      // Doorcase: panelled pilasters, a frieze on consoles and the lead hood.
      for (const t of sides) {
        const x = s.x + t * 0.72
        k.box(x, (s.floor + 3.62) / 2, 0.06, 0.26, 3.62 - s.floor, 0.14, trim)
        k.box(x, s.floor + 0.14, 0.075, 0.32, 0.28, 0.19, trim)
        k.box(x, 2.3, 0.135, 0.14, 1.9, 0.014, '#dcdad3')
        k.box(x, 3.52, 0.14, 0.32, 0.12, 0.3, trim)
        k.box(x, 3.78, 0.17, 0.18, 0.4, 0.34, trim)
      }
      k.box(s.x, 3.76, 0.07, 1.78, 0.36, 0.16, trim)
      k.sign(s.x, 3.77, 0.158, 1.16, 0.2, 'HAWKS’ CLUB', '#ebe9e2', '#4a4a47', 0, {
        border: false,
        height: 0.72,
        font: 'Georgia, serif',
        pixelsPerMetre: 500,
      })
      k.box(s.x, 4, 0.28, 2.1, 0.09, 0.62, trim)
      k.box(s.x, 4.075, 0.29, 2.2, 0.06, 0.7, 'metal:#70797e')
      // Bars like rays in the light over the door.
      for (let i = 1; i < 6; i++) {
        const a = (Math.PI * i) / 6
        k.rod(
          s.x + 0.1 * Math.cos(a),
          3.06 + 0.1 * Math.sin(a),
          -0.32,
          s.x + 0.44 * Math.cos(a),
          3.06 + 0.44 * Math.sin(a),
          -0.32,
          0.011,
          trim,
          4
        )
      }
      k.box(2.86, 2.32, 0.02, 0.42, 0.3, 0.03, '#eceae4')
      k.box(2.86, 2.32, 0.037, 0.32, 0.03, 0.004, brass)
      stoop(k, s, ground(s.x, s.out - 0.1), yellow)
      gutter(k, 0, w, eaves + 0.02)
      downpipe(k, w - 0.14, ground(w), eaves - 0.1, black, 0.07)
    })
    along(k, p[3], p[0], (w) =>
      fronts(
        k,
        base,
        8.2,
        [{ l: 0, r: w, tint: yellow, head: gaultArch }],
        [1.4, 3.7].flatMap((x) => [
          { x, sill: 1.5, w: 0.95, h: 1.6 },
          { x, sill: 4.3, w: 0.95, h: 1.5 },
          { x, sill: 6.6, w: 0.9, h: 1.1 },
        ])
      )
    )
    sectionRoof(k, quad, section, slate)
    sectionEnd(k, p[1], p[0], section, base, yellow, false)
    sectionEnd(k, p[2], p[3], section, base, yellow, true)
    return true
  },
}
export default model
