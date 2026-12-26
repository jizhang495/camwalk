import { pipe, plot } from '../regional/fitzroyParts'
import { cover } from '../regional/fitzroySouthParts'
import { at, black, cream, door, front, main, otherWalls, sash, sooty, stack } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// 36 Paradise Street: a grey door in brickwork below a white round arch, narrow
// white windows and a broad stack on the west gable.
// https://capturingcambridge.org/projects/the-kite/paradise-street/ (photograph of 35 and 36, May 2026)
// Heights follow the 2019 survey. The rear is an estimate.
const pane = sash({ cols: 1, rows: 2, jamb: cream, sill: 'stone:#b9b1a2', lintel: { kind: 'flared', tint: cream, h: 0.3 } })

const model: BuildingDetail = {
  id: 'w172002628',
  name: '36 Paradise Street',
  view: [976.6, -198, 981.6, -187.4, 2.8],
  wall: 'stock:#cdbf9f',
  roof: 'slate:#77756f',
  eaves: 5.25,
  roofRise: 1.35,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 1, (p) => {
      const { ring: r, w, base, grade } = p,
        range = main({ s: [0, w], d: [0, r[2][1]], e: 5.25, ridge: 6.55, at: 3.6, rear: 4.6, tint: 'slate:#77736b', ends: [0, 0.05] }),
        top = cover([range])
      range.paint(k, black, 'matte:#8d8475', 0.1)
      front(k, p, 0, w, top, sooty, [
        door(0.92, grade(0.92), 0.92, 2.1, { leaf: 'enamel:#4d5158', face: 'six', jamb: cream, rise: 0.46, fill: sooty, arch: [cream, 0.24], number: '36' }),
        at(1, 3.15, 0.84, 1.5, pane),
        at(3.95, 3.15, 0.84, 1.5, pane),
        at(3.95, grade(3.95) + 0.68, 0.86, 1.62, pane),
      ])
      pipe(k, 1.98, base, 5.1, 0.08, black)
      const window = sash({ cols: 2, rows: 2 })
      otherWalls(k, p, [0], top, sooty, undefined, {
        2: [at(1.2, base + 0.05, 0.95, 2.05 - base, sash({ cols: 1, rows: 1, glass: 'enamel:#d8dad5' })), at(3.6, 0.9, 1.2, 1.15, window), at(1.4, 3.1, 0.95, 1.15, window), at(4.3, 3.1, 0.95, 1.15, window)],
      })
      stack(k, w - 0.36, 3.6, 5.2, 7.75, 0.62, 1.35, 0)
    })
    return true
  },
}
export default model
