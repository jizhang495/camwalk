import { backFront, plot, side } from '../regional/fitzroyParts'
import { light, wall } from '../regional/fitzroySouthParts'
import { fronts, iron, pane, range } from '../regional/burleighParts'
import type { BuildingDetail } from './types'

// 17 to 20 Burleigh Street, 1960s: a front of upright panels with one ribbon of
// windows from end to end under a deep concrete edge, over two wide shops.
// https://www.geograph.org.uk/photo/919198 (12 August 2008, whole front in stone colour)
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, painted pale lilac grey)
// Heights and rooflights follow the 2019 survey. The brick end wall shows above
// no. 21. The rear is an estimate. The boards are blank: both tenants of 2008 have gone.
const panel = 'plaster:#c9c8d3',
  brick = 'gault:#a8916f',
  frame = 'enamel:#dfdedd',
  top = 6.8,
  head = 3.1

const model: BuildingDetail = {
  id: 'w171152265',
  name: '17–20 Burleigh Street',
  view: [1041.2, -222.1, 1046.6, -228.8, 4.2],
  wall: panel,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 5) return false
    plot(k, site, 4, (p) => {
      const { w, ring: r, base } = p
      range(k, { ring: r, low: base, top, tint: brick, skip: [0] })
      wall(k, r[0], r[1], head, top, panel, [{ l: 0.55, r: w - 0.55, b: 4.98, t: 5.95, paint: light({ cols: 11, paint: frame, deep: 0.14, jamb: panel, glass: pane, stile: 0.09, bar: 0.11 }) }])
      // Deep roof edge, the sill of the ribbon and the joints of the panels.
      k.box(w / 2, top - 0.08, 0.12, w + 0.04, 0.24, 0.62, 'portland:#bdb7aa')
      k.box(w / 2, 4.95, 0.05, w - 0.9, 0.07, 0.16, frame)
      for (let x = 0.72; x < w - 0.3; x += 0.73) k.box(x, 4.42, 0.002, 0.022, 0.96, 0.012, 'matte:#8f8f98')
      k.box(w / 2, 6.3, 0.002, w - 0.02, 0.02, 0.012, 'matte:#8f8f98')
      fronts(
        k,
        p,
        [
          { l: 0.35, r: 7.75, goods: 'shelves', trim: 'enamel:#2b2e31', door: [4.1, 1.7], board: { low: 2.8, high: 3.92, tint: '#303338' } },
          { l: 8.25, r: 9.45, goods: 'home', trim: frame, door: [8.85, 1.1], board: { low: 2.82, high: 3.9, tint: '#d5d7d0' }, over: [8.27, 9.45] },
          { l: 9.45, r: w - 0.35, goods: 'fashion', trim: frame, door: [12.6, 1.5], board: { low: 2.8, high: 3.92, tint: '#d5d7d0' }, over: [8.25, w - 0.35] },
        ],
        head,
        panel
      )
      for (const d of [8, 12.4, 17]) for (const x of [3.5, 11]) {
        k.box(x, top + 0.02, -d, 3.4, 0.5, 1.4, 'metal:#8b8e90')
        k.box(x, top + 0.29, -d, 3.2, 0.05, 1.2, 'glass:#a7bac4')
      }
      k.box(13.6, top + 0.35, -21.5, 1.4, 1.1, 1.4, 'metal:#a4a8a8')
      side(k, r[2], r[3], (long) => backFront(k, long, base, top - 0.3, { every: 3.2 }))
      k.box(w / 2, top - 0.35, 0.02, w, 0.03, 0.05, iron)
    })
    return true
  },
}
export default model
