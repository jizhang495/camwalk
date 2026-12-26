import type { Vec2 } from '../../geo'
import { backFront, plot, side } from '../regional/fitzroyParts'
import { light, wall } from '../regional/fitzroySouthParts'
import { fronts, hanging, iron, letters, opening, pane, range, sooty, white } from '../regional/burleighParts'
import type { BuildingDetail } from './types'

// 51 Burleigh Street, the Vacuum Cleaner Centre: a narrow flat-roofed shop with a
// white wall of windows upstairs and a white board as wide as the front.
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, boards and window; to let then)
// https://www.geograph.org.uk/photo/6221764 (3 May 2019, front from the south)
// Heights follow the 2019 survey. The rear is an estimate.
const top = 6.35,
  head = 2.8,
  crimson = '#c0242f'

const model: BuildingDetail = {
  id: 'w172019945',
  name: '51 Burleigh Street',
  view: [1071.9, -202, 1066.6, -196.4, 3.8],
  wall: sooty,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 7) return false
    plot(k, site, 4, (p) => {
      const { w, ring: r, base } = p
      const [a, b]: Vec2[] = [[5.42, 18.6], [3.1, 18.6]]
      const side1 = light({ cols: 2, paint: white, jamb: sooty, glass: pane })
      range(k, { ring: [r[0], r[1], a, b, r[5], r[6]], low: (i) => (i === 2 ? 2.4 : base), top, tint: sooty, skip: [0], holes: { 1: [opening(1.5, 1.3, 4.3, 5.4, side1), opening(4.4, 1.1, 4.3, 5.4, side1)], 2: [opening(1.1, 1.1, 4, 5.2, side1)] } })
      wall(k, r[0], r[1], head, top, sooty, [{ l: 0.3, r: 4.3, b: 3.86, t: 5.85, paint: light({ cols: 4, rows: 2, paint: white, jamb: 'enamel:#e6e6e2', glass: 'glass:#8d9ba1', stile: 0.1, bar: 0.09, deep: 0.08 }) }])
      k.box(w / 2, 6.12, 0.03, w - 0.02, 0.42, 0.1, white)
      range(k, { ring: [b, a, r[2], r[3], r[4]], low: base, top: 2.6, tint: sooty, skip: [0] })
      side(k, r[3], r[4], (long) => backFront(k, long, base, 2.6, { every: 3 }))
      fronts(
        k,
        p,
        [
          { l: 0.35, r: 3.75, goods: 'home', trim: 'enamel:#4b4d4c', board: { low: 2.62, high: 3.78, tint: '#edeeee' }, over: [0.02, w - 0.02] },
          { l: 3.75, r: 4.75, goods: 'home', trim: 'enamel:#4b4d4c', board: { low: 2.64, high: 3.7, tint: '#edeeee' } },
        ],
        head,
        'matte:#6f6b63'
      )
      // Roller shutter over the door.
      for (let y = 0.1; y < 2.6; y += 0.1) k.box(4.25, y, -0.045, 0.96, 0.085, 0.05, 'metal:#5a5a52')
      letters(k, w / 2 + 0.1, 3.46, 0.128, 3.5, 0.4, 'THE VACUUM', crimson)
      letters(k, w / 2 + 0.1, 3.12, 0.128, 4, 0.4, 'CLEANER CENTRE', crimson)
      letters(k, w / 2 + 0.3, 2.83, 0.128, 2.6, 0.22, 'Repairs · Spares · Sales', crimson)
      hanging(k, 4.9, 4.2, 0.95, 0.5, 'enamel:#eceded')
      for (const x of [0.17, 4.93]) k.box(x, 1.5, 0.012, 0.24, 1.9, 0.02, 'enamel:#e9e4e2')
      k.box(w / 2, top - 0.02, 0, w, 0.06, 0.3, iron)
    })
    return true
  },
}
export default model
