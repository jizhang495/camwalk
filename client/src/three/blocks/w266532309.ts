import type { Vec2 } from '../../geo'
import { plot, rect, side } from '../regional/fitzroyParts'
import { glazing, level, outside, wall } from '../regional/fitzroySouthParts'
import { pitch, plate } from '../regional/magdaleneRiver'
import { kiosk, pane } from './fitzSouthRooms'
import type { BuildingDetail } from './types'

// 2 Fitzroy Street, a kiosk of one storey against the west end of 4 to 14,
// with a rounded front under a dark roof that reaches past it.
// Only its edge shows on https://www.geograph.org.uk/photo/3815342
// (26 October 2013). Its height is measured. The windows, the door and the
// colours below the roof are estimates, and it has no name board.
const grey = 'metal:#4b5257',
  frame = 'metal:#6d757a',
  wallTint = 'enamel:#b9bdbb'

const model: BuildingDetail = {
  id: 'w266532309',
  name: '2 Fitzroy Street',
  view: [813.5, -299.5, 820, -289.6, 2.2],
  wall: wallTint,
  roof: grey,
  eaves: 3.5,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 8) return false
    plot(k, site, 1, (p) => {
      const { ring: r, base, grade } = p,
        y = grade(1)
      // The wall runs round from the street to the back in six short lengths.
      for (let i = 0; i < 6; i++)
        side(k, r[i], r[i + 1], (w) => {
          k.box(w / 2, (base + y + 0.4) / 2, -0.06, w, y + 0.4 - base, 0.12, frame)
          glazing(k, w, i === 2 ? [y + 0.12, 2.3, 2.95] : [y + 0.4, 2.3, 2.95], i === 2 ? 2 : Math.max(1, Math.round(w / 0.95)), frame, { z: -0.02, glass: pane })
          if (i === 2) for (const s of [-1, 1]) k.box(w / 2 + s * 0.12, y + 1.15, 0.05, 0.035, 0.5, 0.05, 'metal:#c2c5c4')
        })
      kiosk(k, r, y + 0.082)
      wall(k, r[6], r[7], base, 3, wallTint)
      wall(k, r[7], r[0], base, 3, wallTint)
      // The roof plate: a deep dark edge on a rounded plan.
      const path = r.slice(0, 7),
        rim = outside(path, 0.42)
      rim[0] = [rim[0][0], rim[0][1]]
      const ring: Vec2[] = [r[7], ...rim]
      for (let i = 1; i < rim.length; i++)
        side(k, rim[i - 1], rim[i], (w) => {
          plate(k, rect(0, 2.95, w, 3.55), [], grey)
          k.box(w / 2, 3.53, 0.02, w + 0.02, 0.07, 0.06, frame)
        })
      side(k, rim[6], r[7], (w) => plate(k, rect(0, 2.95, w, 3.55), [], grey))
      side(k, r[7], rim[0], (w) => plate(k, rect(0, 2.95, w, 3.55), [], grey))
      const mid: Vec2 = [2, 2.6]
      for (let i = 0; i < ring.length; i++) level(k, [mid, ring[i], ring[(i + 1) % ring.length]], 2.95, 'metal:#767d80', -1)
      pitch(k, ring.map(([s, d]) => [s, 3.55, -d]), 'metal:#6a7074')
      k.box(2, 3.75, -3, 1.1, 0.4, 0.8, 'metal:#a7abab')
    })
    return true
  },
}
export default model
