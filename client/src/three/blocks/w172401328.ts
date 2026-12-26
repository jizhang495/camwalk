import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { sides } from '../regional/bridgeLaneParts'
import { area, bay, fronts, sectionEnd, type Quad } from '../regional/portugalDoors'
import { eaves, frame, framed, render, section, shell } from '../regional/portugalHelix'
import { fronts as plan, frontFrame } from '../regional/portugalPlan'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// 19 Portugal Place, once part of the home of Francis Crick: brown brick with
// one dark-framed sash below, and a canted oriel two storeys high in grey-white
// render above it. No photograph shows a door of its own in this front.
// https://www.geograph.org.uk/photo/6224647 (30 July 2019)
// https://www.geograph.org.uk/photo/7373042 (28 December 2022)
const brown = 'stock:#b3a48f'

const model: BuildingDetail = {
  id: 'w172401328',
  name: '19 Portugal Place',
  partOf: 'w172401331',
  view: [106.6, -636.5, 103.6, -632, 4],
  wall: render,
  roof: 'slate:#8f959b',
  eaves,
  mass(k: Kit, site) {
    const p = site.points,
      lane = frontFrame(plan.nineteen)
    if (p.length !== 4 || !lane) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12,
      level = foundationLevel(site),
      ground = (x: number, z = 0.6) => (inStreet ? walkHeight(...lane(x, z)) - level : 0)
    const quad: Quad = [p[1], p[2], p[3], p[0]]
    along(k, p[1], p[2], (w) => {
      const first = 3.05,
        o = { x: 1.55, sill: 1.55, w: 1, h: 1.45, lights: 1 as const, paint: '#e9e7e0' }
      fronts(k, base, first, [{ l: 0, r: w, tint: brown }], [])
      // Sash set forward in its dark frame under a white painted lintel.
      k.box(o.x, o.sill + o.h / 2, 0.012, o.w, o.h, 0.024, 'glass:#354153')
      framed(k, o)
      for (const s of sides) k.box(o.x + s * (o.w / 2 - 0.03), o.sill + o.h / 2, 0.035, 0.06, o.h, 0.03, o.paint)
      for (const y of [0.03, o.h / 2, o.h - 0.03]) k.box(o.x, o.sill + y, 0.035, o.w - 0.1, 0.06, 0.028, o.paint)
      k.box(o.x, 0.35, 0.02, 1.1, 0.6, 0.04, '#e8e6df')
      k.box(o.x, 0.35, 0.044, 0.9, 0.44, 0.012, 'glass:#2e3643')
      fronts(k, first, eaves, [{ l: 0, r: w, tint: render }], [])
      const [b] = plan.nineteen.bays
      bay(
        k,
        b,
        [3.35, eaves - 0.05],
        [
          { sill: 4.2, h: 1.7, cheek: 0.62, pane: 1.12, lights: 1 },
          { sill: 6.95, h: 1.5, cheek: 0.62, pane: 1.12, lights: 1 },
        ],
        { tint: render, frame, under: 'plaster:#cfd4d4' }
      )
      const [l, r, out] = plan.nineteen.areas[0]
      area(k, l, r, out, ground(1.7, out), true)
    })
    shell(k, quad, base)
    const line = section as Vec2[]
    sectionEnd(k, p[1], p[0], line, base, brown, false)
    sectionEnd(k, p[2], p[3], line, base, brown, true)
    return true
  },
}
export default model
