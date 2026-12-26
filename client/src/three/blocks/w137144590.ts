import type { Vec2 } from '../../geo'
import { dark, door, front, glazing, paving, section, site, tiles, type Pane } from '../regional/graftonParts'
import { coat, flat, sheet } from '../regional/homeFinish'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The Tea House, a restaurant at the foot of Napier Street: one storey under a
// broad hipped roof of small slates. The west end has black boards over a brick
// plinth, and the rest is white. Black metal dormers face west and east.
// The north side was not photographed, and its windows are an estimate.
// https://www.geograph.org.uk/photo/8142784 (west and south, July 2025)
// https://www.geograph.org.uk/photo/5630947 (west front, August 2017)
// https://www.geograph.org.uk/photo/5941881 (east and south, May 2018)
const brick = coat('brick:#b27558'),
  white = coat('painted:#ece7da'),
  boards = '#41454a',
  zinc = '#464b50'
const plinth = 1.15,
  eave = 3.95

export default {
  id: 'w137144590',
  name: 'Tea House',
  aliases: ['Tea House restaurant', '11 Napier Street'],
  view: [1118.5, -375.5, 1130.9, -381.4, 3],
  mass(k, b) {
    const p = b.points
    if (p.length !== 4) return false
    const s = site(k, b)
    /** Weatherboard between brick and eaves, from x0 to x1, with windows let into it. */
    const boarded = (x0: number, x1: number, low: number) => {
      sheet(k, x0, x1, low, eave, 0.03, boards)
      const n = Math.round((eave - low) / 0.2)
      for (let i = 0; i < n; i++)
        k.box((x0 + x1) / 2, low + ((i + 0.5) * (eave - low)) / n, 0.035, x1 - x0, 0.17, 0.035, boards, 0.13)
    }
    const win = (pane: Pane) =>
      k.at(0, 0, 0.09, 0, () => glazing(k, { frame: '#3c4043', ...pane, deep: 0 }, 0.08))
    // West front to Napier Street.
    front(s, p[3], p[0], { brick, top: plinth + 0.2 }, (w) => {
      const g = paving(s, p[3], p[0], 5)
      boarded(0, w, plinth + g)
      win({ x: 0.7, w: 2, low: g + 1.35, top: g + 2.55, cols: 2, glass: 'glass:#8b9296' })
      win({ x: 9.2, w: 2.4, low: g + 1.3, top: g + 2.7, cols: 2, rows: 2, glass: 'glass:#9aa0a2' })
      k.box(3.95, g + 1.2, 0.1, 2, 2.5, 0.12, dark)
      for (const x of [3.48, 4.42]) {
        k.box(x, g + 1.15, 0.17, 0.88, 2.25, 0.05, '#24272a')
        k.box(x, g + 1.55, 0.2, 0.5, 1.05, 0.02, 'glass:#4b5a62')
      }
      for (const x of [0.12, 5.4, w - 0.12]) k.box(x, 1.9, 0.12, 0.13, 3.9, 0.13, '#17191a')
      // The board over the windows, photographed in July 2025.
      k.box(7.2, 3.25, 0.1, 3.1, 0.72, 0.08, '#1b1d1f')
      k.sign(7.45, 3.25, 0.15, 2.4, 0.5, 'TEA HOUSE', 'transparent', '#ffd77a', 0, {
        border: false,
        height: 0.66,
        font: 'Georgia,serif',
      })
      k.box(3.95, 3.2, 0.1, 1.7, 0.6, 0.08, '#1b1d1f')
      k.box(11.1, g + 0.75, 0.04, 0.9, 0.36, 0.04, '#e8e7e1')
    })
    // South side along the paved lane: boards at the corner, then white brick.
    const seam = 8.4
    const mid = ([x, z]: Vec2, [u, v]: Vec2, d: number): Vec2 => {
      const l = Math.hypot(u - x, v - z)
      return [x + ((u - x) * d) / l, z + ((v - z) * d) / l]
    }
    const turn = mid(p[0], p[1], seam)
    front(s, p[0], turn, { brick, top: plinth + 0.2 }, (w) => {
      const g = paving(s, p[0], turn, 4)
      boarded(0, w, plinth + g)
      for (const x of [1, 3.2, 5.4])
        win({ x, w: 1.1, low: g + 1.4, top: g + 2.6, cols: 1, glass: 'glass:#69767c' })
      for (const x of [2.8, 7.2]) k.box(x, 1.9, 0.12, 0.12, 3.9, 0.12, '#17191a')
    })
    front(
      s,
      turn,
      p[1],
      {
        brick: white,
        top: eave,
        panes: [1.6, 3.9, 9.4, 12.2].map((x) => ({ x, w: 1, low: 1.65, top: 2.55, cols: 1, frame: '#3c4043' })),
      },
      (w) => {
        const g = paving(s, turn, p[1], 7)
        door(k, 7.4, 1, g, 2.1, '#3b3f42')
        k.box(w - 1.6, 2, 0.04, 0.9, 1.2, 0.05, '#3a2d28')
      }
    )
    front(
      s,
      p[1],
      p[2],
      {
        brick: white,
        top: eave,
        panes: [
          { x: 0.6, w: 2, low: 1.2, top: 2.6, cols: 2, frame: '#2b2e31' },
          { x: 6.2, w: 1.6, low: 1.5, top: 2.5, cols: 2, frame: '#2b2e31' },
          { x: 10.6, w: 1.5, low: 1.3, top: 2.5, cols: 2, frame: '#2b2e31' },
        ],
      },
      () => {
        const g = paving(s, p[1], p[2], 9)
        door(k, 9.2, 1.7, g, 2.2, '#2b2e31')
        k.box(1.7, 3.2, 0.05, 2.7, 0.6, 0.07, '#4b2d29')
        k.sign(1.7, 3.2, 0.095, 2.2, 0.42, 'TEA HOUSE', 'transparent', '#ffdc85', 0, {
          border: false,
          height: 0.68,
          font: 'Georgia,serif',
        })
      }
    )
    front(s, p[2], p[3], {
      brick: white,
      top: eave,
      panes: [3, 8, 13, 19].map((x) => ({ x, w: 1.1, low: 1.6, top: 2.6, cols: 2, frame: '#3c4043' })),
    })
    section(
      k,
      p,
      [
        [-0.05, eave + 0.02],
        [0.55, eave - 0.1, flat('#2b2d2e')],
        [0.55, eave + 0.1, flat('#1f2122')],
        [-6.38, 8.65, tiles],
      ],
      true
    )
    // Dormers of black metal on both ends of the roof.
    const dormer = (a: Vec2, c: Vec2, at: number) =>
      along(k, a, c, () => {
        const [w, low, top, z] = [5.6, 4.9, 7.75, -1.05]
        k.at(at, 0, 0, 0, () => {
          const back = -6.2
          k.box(0, (low + top) / 2, (z + back) / 2, w, top - low, z - back, 'matte:' + zinc)
          k.box(0, top + 0.05, (z + back) / 2 + 0.06, w + 0.2, 0.12, z - back + 0.2, '#2c3033')
          for (let i = 0; i <= 11; i++)
            k.box(-w / 2 + (w * i) / 11, (low + top) / 2, z + 0.015, 0.045, top - low, 0.05, '#2c3033')
          for (const e of [-1, 1])
            for (let i = 1; i < 7; i++)
              k.box(e * (w / 2 + 0.01), (low + top) / 2, z - i * 0.6, 0.05, top - low, 0.045, '#2c3033')
          k.at(-1, 0, z + 0.07, 0, () =>
            glazing(
              k,
              { x: 0, w: 2, low: 5.75, top: 7.1, cols: 2, frame: '#484d50', glass: 'glass:#9aa4a8', deep: 0 },
              0.08
            )
          )
        })
      })
    dormer(p[3], p[0], 6.1)
    dormer(p[1], p[2], 6.6)
    // Skylights towards the lane.
    along(k, p[0], p[1], () => {
      for (const x of [9.5, 12.6, 15.4]) {
        k.at(x, 5.55, -1.86, 0, () => {
          k.box(0, 0.05, 0.05, 0.9, 1.15, 0.08, '#4b5054', -0.98)
          k.box(0, 0.1, 0.09, 0.74, 0.98, 0.02, 'glass:#8fa0a8', -0.98)
        })
      }
    })
    return true
  },
} satisfies BuildingDetail
