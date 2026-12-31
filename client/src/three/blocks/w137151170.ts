import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { fronted, wall } from '../regional/regentShopParts'
import { band, body, front, gault, ink, stacks, stone, volume } from '../regional/regentTerraceParts'
import { panel } from './botolphMasonry'
import { princeRegent } from './regentBars'
import type { BuildingDetail } from './types'

// The Prince Regent, 91 Regent Street. The inn was the first building on this side of the
// street, from about the time of the Prince's visit in 1815. A low brick front was added later.
// Outline: OpenStreetMap. Heights: Environment Agency 1 m lidar, 11 December 2019.
// Front: Geograph 3764526, 2013, and 5654713, 2018. History: Historic Core Appraisal, Regent
// Street, 2016. Trading name: pub pages of 2026, https://pubs.cambridge-camra.org.uk/viewnode.php?id=1645
// White sign, grey joinery and lanterns: N Chadwick, Geograph 7199991, 24 December 2021.
// The two southern arches are compressed to fit the surveyed frontage.
// Estimated: window widths, the upper storey, sides and back.
const low = 'stock:#8c8071',
  round = '#635c56'

function pubSign(k: Kit) {
  const x = 4.15,
    brass = 'metal:#b7904c',
    white = '#f7f2e7'
  k.box(x, 2.89, 0.087, 2.04, 1.02, 0.174, round)
  panel(k, x, 2.89, 0.18, 1.96, 0.95, white)
  for (const [i, text] of ['PRINCE', 'REGENT'].entries())
    k.sign(x, 3.09 - i * 0.405, 0.188, 1.58, 0.38, text, 'transparent', ink, 0, {
      border: false,
      tracking: 0.071,
      height: 0.88,
    })
  k.box(x, 3.43, 0.28, 2.26, 0.054, 0.104, ink)
  k.box(x, 3.401, 0.28, 2.12, 0.018, 0.08, 'light:#ffe9b8')
  k.box(x, 2.38, 0.056, 1.42, 0.126, 0.224, round)
  k.box(x, 2.28, 0.23, 0.28, 0.078, 0.26, round)
  k.box(x, 2.24, 0.23, 0.18, 0.02, 0.18, 'light:#ffd990')
  for (const s of [-1, 1]) {
    const lamp = x + s * (s < 0 ? 1.42 : 1.047)
    k.box(x + s * 0.777, 2.21, 0.056, 0.302, 0.34, 0.108, round)
    k.box(x + s * 0.777, 2.03, 0.072, 0.334, 0.053, 0.146, round)
    k.box(x + s * 0.666, 1.02, 0.032, 0.08, 2.02, 0.068, round)
    k.box(lamp, 2.34, 0.12, 0.058, 0.28, 0.266, ink)
    k.cyl(lamp, 2.31, 0.284, 0.188, 0.125, 0.29, 'light:#ffdc9d', 6)
    k.cyl(lamp, 2.52, 0.284, 0.045, 0.25, 0.13, brass, 6)
    k.cyl(lamp, 2.152, 0.284, 0.162, 0.15, 0.036, ink, 6)
    k.rod(lamp + s * 0.094, 2.45, 0.445, lamp + s * 0.059, 2.17, 0.393, 0.014, ink, 5)
    k.rod(x + s * 0.76, 3.5, 0.053, x, 3.954, 0.053, 0.025, ink, 5)
  }
  // Double-sided projecting pub board. A gilt silhouette above the scarlet collar.
  k.rod(x, 3.5, 0.06, x, 4.69, 0.06, 0.04, ink)
  k.rod(x, 4.65, 0.06, x, 4.65, 1.13, 0.034, ink)
  k.box(x, 4.083, 0.699, 0.074, 1.09, 0.79, ink)
  for (const s of [-1, 1])
    k.at(x, 4.083, 0.699, (s * Math.PI) / 2, () => {
      panel(k, 0, 0, 0.04, 0.71, 1, '#cb9a4e')
      k.cyl(0, 0.127, 0.054, 0.157, 0.157, 0.02, ink, 12, Math.PI / 2)
      k.cyl(-0.043, 0.106, 0.07, 0.105, 0.105, 0.014, '#c57a50', 8, Math.PI / 2)
      k.box(0.086, -0.006, 0.064, 0.14, 0.17, 0.02, ink)
      k.tri([-0.29, -0.318, 0.08], [0.29, -0.318, 0.08], [0.024, 0, 0.08], '#742e2a')
      panel(k, 0, -0.39, 0.072, 0.67, 0.09, '#8c3336')
    })
}
const block: BuildingDetail = {
  id: 'w137151170',
  name: 'The Prince Regent',
  view: [634.4, 456.5, 641.2, 449.8, 3],
  eaves: 7.5,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 11) return false
    fronted(k, site, 10, (r, foot, lift) => {
      const w = r[0][0]
      const bays = [1.63, 5.96, 7.47]
      front(k, r[10], r[0], [foot, 3.5], low, {
        lift,
        floors: [
          {
            at: bays,
            w: 1.153,
            sill: 0.85,
            head: 2.55,
            look: [5, 4],
            clear: true,
            frame: round,
            over: 'arch',
            stone: low,
            ledge: stone,
          },
        ],
        doors: [{ x: 4.15, w: 1.25, paint: '#5b302b', head: 2.4, deep: 0.5, clear: true }],
        trim: () => {
          band(k, w, 3.5, 0.105, 0.2, round)
          pubSign(k)
          for (const x of bays) {
            k.box(x, 2.656, 0.048, 0.226, 0.386, 0.118, '#baa381')
            k.box(x, 1.7, -0.048, 1.077, 0.063, 0.056, round)
          }
          k.box(0.534, 1.52, 0.04, 0.718, 1.14, 0.074, '#ece6dd')
          k.sign(0.534, 1.93, 0.082, 0.571, 0.146, 'PRINCE REGENT', '#ece6dd', ink, 0, { border: false })
          for (let i = 0; i < 5; i++)
            panel(k, 0.53, 1.74 - i * 0.133, 0.083, i % 2 ? 0.32 : 0.47, 0.029, '#978877')
          k.box(2.97, 1.65, 0.049, 0.318, 0.48, 0.086, 'metal:#9b865c')
          panel(k, 2.97, 1.65, 0.096, 0.251, 0.394, '#ede3d4')
        },
      })
      k.at(0, 0.09, 0, 0, () => princeRegent(k))
      volume(k, { ring: [r[10], r[0], r[1], r[9]], low: foot, top: 3.5, finish: low, skip: [0, 2], cap: stone })
      // Two storeys behind, with a slate roof along the street
      const [a, b]: Vec2[] = [
        [0.6, -4.7],
        [13.5, -4.1],
      ]
      const c: Vec2 = [13, -12.6],
        d: Vec2 = [-0.55, -12.9],
        eaves = 7.5
      front(k, a, b, [3.08, eaves], gault, {
        lift,
        floors: [{ at: [1.8, 5, 8.2, 11.2], w: 1.05, sill: 4.6, head: 6.5, look: 3, over: 'splay' }],
        trim: (l) => band(k, l, eaves, 0.14, 0.26, ink),
      })
      // Leave a clear view through the internal junction of the two ranges.
      wall(k, [r[1][0], -4.34], b, [foot, 3.08], gault)
      body(k, {
        plan: [a, b, c, d],
        foot,
        roof: [
          [-0.03, eaves],
          [0.5, 9.4],
          [1, 7.4],
        ],
        side: gault,
        left: foot,
        right: foot,
        rear: [{ at: [2, 5.4, 9, 12], w: 1.05, sill: 4.5, head: 6.2, look: 2 }],
      })
      stacks(k, gault, [
        [1.1, 9, 8.4, 11.4, 4],
        [12.8, 8.6, 8.4, 11.2, 3],
      ])
      volume(k, {
        ring: [d, c, r[3], r[4], r[5], r[6], r[7], r[8]],
        low: foot,
        top: 3.7,
        finish: gault,
        skip: [0],
        cap: stone,
        trim: (i, l) => {
          if (l > 4) k.box(l / 2, 1.05, 0.02, 1, 2.1, 0.06, ink)
        },
      })
      wall(k, r[1], [r[1][0], -4.34], [foot, 3.5], low)
    })
    return true
  },
}
export default block
