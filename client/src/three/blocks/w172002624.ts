import { pipe, plot } from '../regional/fitzroyParts'
import { cover } from '../regional/fitzroySouthParts'
import { at, black, cream, door, front, lean, main, otherWalls, sash, sooty, wall } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// 35 Paradise Street: a pale blue door under a white round arch, beside large
// white casements with splayed lintels.
// https://capturingcambridge.org/projects/the-kite/paradise-street/ (photograph of 35 and 36, May 2026)
// Heights follow the 2019 survey. The rear is an estimate.
const wide = sash({ cols: 2, rows: 2, jamb: cream, sill: 'stone:#b9b1a2', lintel: { kind: 'flared', tint: cream, h: 0.3 }, bar: 0.05 })

const model: BuildingDetail = {
  id: 'w172002624',
  name: '35 Paradise Street',
  view: [981.5, -196.1, 986.6, -185.3, 2.8],
  wall: 'stock:#cdbf9f',
  roof: 'slate:#77756f',
  eaves: 5.25,
  roofRise: 1.35,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 1, (p) => {
      const { w, base, grade } = p,
        tint = 'slate:#77736b',
        range = main({ s: [0, w], d: [0, 7], e: 5.25, ridge: 6.55, at: 3.6, rear: 5.3, tint, ends: [0, 0] }),
        wing = main({ s: [0, w - 0.1], d: [6.9, 10.6], e: 5.32, ridge: 5.6, at: 7.6, rear: 5, tint, ends: [0.02, 0.02], out: 0.1 }),
        low = lean([-0.15, w - 0.1], [10.5, 12.5], 3.4, 2.5, tint),
        top = cover([range, wing, low])
      for (const q of [range, wing, low]) q.paint(k, black, 'matte:#8d8475', 0.1)
      front(k, p, 0, w, top, sooty, [
        at(2, grade(2) + 0.62, 1.08, 1.6, wide),
        at(2, 3.05, 1, 1.6, wide),
        door(3.86, grade(3.86), 0.92, 2.1, { leaf: 'enamel:#9dbccb', face: 'six', jamb: cream, rise: 0.46, fill: 'enamel:#f3f1ea', arch: [cream, 0.24], number: '35' }),
      ])
      k.box(4.5, grade(4.5) + 1.45, 0.03, 0.2, 0.2, 0.05, cream)
      const window = sash({ cols: 2, rows: 2 })
      wall(k, [w - 0.1, 10.58], [-0.1, 10.58], 2.3, (q) => wing.height([q[0], 10.5]) ?? 5, sooty, [at(2.3, 3.7, 1, 1.15, window)])
      otherWalls(k, p, [0], top, sooty, undefined, { 2: [at(1.2, base + 0.05, 0.95, 2.05 - base, sash({ cols: 1, rows: 1, glass: 'enamel:#d8dad5' })), at(3, 0.9, 1.2, 1.15, window)] })
      pipe(k, 0.14, base, 5.1, 0.08, black)
    })
    return true
  },
}
export default model
