import { bay } from './sidgwickRailingsPlan'
import type { Scenery } from './scenery'

// Black railings hung with posters, between the tall pier of the south gate and the brick
// wall on Sidgwick Avenue. The university gave the map the 2 square metres behind them as a
// plant enclosure with the number S064 in October 2011:
// https://www.openstreetmap.org/way/135449871
// Two photographs show the bay from the avenue, and nothing above the railings but a tree:
// https://www.geograph.org.uk/photo/5011540 (30 April 2016, both piers and the posters)
// https://www.geograph.org.uk/photo/4055322 (28 May 2014, the foot of the railings)
// The posters changed every few weeks, so they carry colours and no words. The steel cabinet
// behind them stands for the plant, which no photograph shows. Its size is an estimate.
const iron = '#1d2023',
  brick = 'brick:#b48570',
  steel = 'metal:#69736c'
/** Middle along the railings, middle above the ground, size and colours of the sheet and its picture. */
const posters: [x: number, y: number, w: number, h: number, sheet: string, picture: string][] = [
  [0.13, 1.5, 0.2, 0.3, '#e9e4da', '#d4683a'],
  [0.36, 1.5, 0.2, 0.3, '#8f2f2a', '#5b1f20'],
  [0.59, 1.51, 0.21, 0.3, '#b9cdd6', '#c98f3c'],
  [0.81, 1.5, 0.2, 0.31, '#ece9e2', '#b7a8c0'],
  [1.05, 1.5, 0.22, 0.31, '#2f6fa3', '#a8d3e4'],
  [1.33, 1.49, 0.22, 0.33, '#3a3035', '#594a50'],
  [1.62, 1.49, 0.21, 0.33, '#2b4c97', '#dfe4ee'],
  [0.24, 1.14, 0.17, 0.3, '#e6ddd2', '#b2443f'],
  [0.62, 1.09, 0.22, 0.32, '#e4e2c8', '#8fae5c'],
  [0.86, 1.15, 0.13, 0.22, '#7fb9d2', '#d7e9ee'],
  [1.1, 1.12, 0.22, 0.3, '#d9952f', '#efe3cf'],
  [1.6, 1.13, 0.17, 0.26, '#a5522f', '#d8b05a'],
  [0.36, 0.79, 0.21, 0.31, '#b457a5', '#d99acb'],
  [0.66, 0.74, 0.19, 0.29, '#6a63a8', '#e7e4ec'],
  [1.12, 0.66, 0.23, 0.32, '#d9c24a', '#4f8ea0'],
  [1.45, 0.76, 0.19, 0.24, '#c98a35', '#ead9b8'],
  [1.74, 0.82, 0.2, 0.36, '#2b2628', '#b54f7c'],
]

export const sidgwickRailings: Scenery = {
  id: 'w135449871',
  paint(k) {
    const { origin, yaw, wide, height, pier } = bay
    k.at(origin[0], 0, origin[1], yaw, () => {
      // The same pier as on the other side of the gate, in sidgwickBoundary.ts.
      const { at, size: s, height: y } = pier
      k.box(at, (y - 0.22) / 2, -0.03, s, y + 0.22, s, brick)
      k.box(at, y - 0.084, -0.03, s + 0.048, 0.102, s + 0.052, 'brick:#855d4d')
      k.box(at, y + 0.049, -0.03, s + 0.092, 0.102, s + 0.088, 'stone:#cfbda4')
      for (const rail of [0.14, 0.92, height - 0.09]) k.box(wide / 2, rail, -0.06, wide, 0.04, 0.02, iron)
      const n = 17
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) * wide) / n
        k.box(x, height / 2 + 0.03, -0.06, 0.018, height - 0.06, 0.018, iron)
        k.box(x, height + 0.01, -0.06, 0.03, 0.05, 0.03, iron)
      }
      posters.forEach(([x, py, w, h, sheet, picture], i) => {
        const z = -0.034 + (i % 2) * 0.004
        k.box(x, py, z, w, h, 0.006, sheet)
        k.box(x, py + h * 0.1, z + 0.006, w * 0.78, h * 0.5, 0.006, picture)
      })
      // Cabinet on a concrete base, with louvres towards both sides.
      const [w, d, top] = [1.6, 0.72, 1.3]
      k.box(wide / 2, -0.04, -0.62, wide - 0.06, 0.24, 1.02, 'stone:#a7a39a')
      k.box(wide / 2, (0.08 + top) / 2, -0.64, w, top - 0.08, d, steel)
      k.box(wide / 2, top + 0.02, -0.64, w + 0.08, 0.05, d + 0.08, steel)
      for (const side of [-1, 1])
        for (let i = 0; i < 6; i++)
          k.box(wide / 2, 0.62 + i * 0.09, -0.64 + side * (d / 2 + 0.008), 0.9, 0.05, 0.02, 'metal:#505953')
      k.box(wide / 2, 0.7, -0.64 - d / 2 - 0.004, 0.014, top - 0.2, 0.012, 'metal:#454d48')
    })
  },
}
