import type { Kit } from '../kit'
import { lights, onEdge, opening, wall, type Opening, type Site } from '../regional/gwydirParts'
import { coat, panel, sheet } from '../regional/homeFinish'
import { shopDoors } from '../regional/newmarketStores'
import { aluminium, curtain, facultyBlock } from './aruCampus'
import { lectureWing } from './aruAshcroft'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// Two projecting lecture rooms, each with its own colour of glazed tile.
// The long horizontal openings continue around the bends in the survey.
// https://www.cambridge2000.com/cambridge2000/html/2011/P81653087e.html
const planks = ['#b28b6f', '#cab092', '#be9773', '#b79980', '#907259', '#b99272', '#d2b594']
const tile = ['#d06335', '#c64941']

function seats(k: Kit, o: Opening) {
  lights(k, o, { frame: aluminium, parts: Math.ceil(o.w / 1.57), glass: clearPane })
  k.at(o.x, o.low, 0, 0, () => {
    const h = o.top - o.low
    k.box(0, h / 2, -1.89, o.w + 0.19, h + 0.18, 0.1, '#433a32')
    for (const end of [-1, 1]) k.box(end * (o.w / 2 + 0.035), h / 2, -0.955, 0.07, h + 0.17, 1.83, '#595045')
    for (const y of [-0.045, h + 0.045]) k.box(0, y, -0.955, o.w, 0.09, 1.83, '#736050')
    const n = Math.max(1, Math.floor(o.w / 0.68))
    for (let i = 0; i < n; i++) {
      const x = (i + (1 - n) / 2) * 0.65
      k.box(x, 0.151, -0.66, 0.406, 0.317, 0.083, '#b2442b', -0.12)
      k.box(x, 0.072, -0.846, 0.39, 0.057, 0.31, '#924633')
    }
  })
}

function drum(k: Kit, s: Site, edge: number) {
  const a = s.ring[edge],
    b = s.ring[edge + 1],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const east = edge > 7,
    red = tile[Number(east)]
  const low = east ? 4.38 : 4.03,
    top = east ? 5.28 : 5.82
  let gap: Opening | undefined
  if (edge === 3 || edge === 8 || edge === 10)
    gap = opening((w + 1.13) / 2, w - 1.25, low, top, 0.147, aluminium)
  if (edge === 4 || edge === 9) gap = opening(w / 2 - 0.07, w - 0.27, low, top, 0.147, aluminium)
  if (edge === 11) gap = opening(0.53, 0.92, low, top, 0.147, aluminium)
  const windows: Opening[] = []
  if ([3, 4, 5, 8, 9].includes(edge))
    windows.push(opening(w * 0.43, Math.min(1.27, w * 0.59), 0.05, 2.395, 0.098, aluminium))
  wall(
    k,
    s,
    a,
    b,
    {
      tops: 7.72,
      bands: [
        [2.42, coat('board:' + red)],
        [7.75, coat('plank:#a6866b')],
      ],
      ops: gap ? [...windows, gap] : windows,
    },
    () => {
      for (const o of windows)
        lights(k, o, { parts: 2, frame: aluminium, transom: 2.05, glass: 'glass:#3d5555' })
      // Keep the tile courses out of the glazing.
      const l = windows[0]
      for (let j = 1; j < 12; j++) {
        const y = j * 0.2
        sheet(k, 0, l ? l.x - l.w / 2 : w, y, y + 0.015, 0.008, '#833f34')
        if (l) sheet(k, l.x + l.w / 2, w, y, y + 0.015, 0.008, '#833f34')
      }
      const n = Math.round(w / 0.121)
      for (let j = 0; j < n; j++) {
        const x = (j * w) / n,
          end = x + (0.93 * w) / n
        const tint = planks[(edge + j * 3 + Math.floor(j / 3)) % planks.length]
        if (!gap || end <= gap.x - gap.w / 2 || x >= gap.x + gap.w / 2)
          sheet(k, x, end, 2.42, 7.72, 0.011, tint)
        else {
          sheet(k, x, end, 2.42, low, 0.011, tint)
          sheet(k, x, end, top, 7.72, 0.011, tint)
        }
      }
      if (gap) seats(k, gap)
      k.box(w / 2, 2.436, 0.035, w + 0.036, 0.069, 0.138, '#724636')
      k.box(w / 2, 7.732, -0.04, w + 0.051, 0.119, 0.269, 'metal:#9c3f32')
    }
  )
}

function foyer(k: Kit, s: Site) {
  const p = s.ring[7],
    q = s.ring[8]
  onEdge(k, p, q, (w) => {
    const foot = s.foot(p, q)
    sheet(k, 0, w, foot, 0.067, 0, '#6e7473')
    sheet(k, 0, w, 2.811, 3.07, 0, '#626362')
    const o = opening(w / 2 + 0.29, 4.47, 0.048, 2.811, 0.099)
    // Concrete jambs stop at the sill of the first teaching floor.
    const l = o.x - o.w / 2,
      r = o.x + o.w / 2
    for (const [a, b] of [
      [0, l],
      [r, w],
    ]) {
      k.box((a + b) / 2, 1.591, 0.01, b - a, 3.047, 0.249, 'render:#b9b3a9')
      lights(k, opening((a + b) / 2, b - a - 0.407, 0.068, 2.81, -0.152), { frame: aluminium, parts: 1 })
    }
    shopDoors(k, o, aluminium, 2.235)
    k.box(o.x, 0.013, -2.41, o.w + 0.27, 0.07, 4.87, '#a4937b')
    k.box(o.x, 2.884, -2.41, o.w + 0.27, 0.142, 4.87, '#cdc9be')
    k.box(o.x, 1.407, -4.79, o.w + 0.23, 2.92, 0.17, '#857c6e')
    for (const x of [l - 0.056, r + 0.056]) k.box(x, 1.398, -2.37, 0.121, 2.93, 4.88, '#c6bfae')
    for (const x of [o.x - 1.18, o.x + 1.18]) {
      k.box(x, 2.787, -1.57, 0.55, 0.069, 0.55, 'light:#ffe9c2')
      k.box(x, 1.356, -4.67, 1.65, 2.586, 0.14, '#323f43')
    }
    k.box(w / 2, 2.997, 0.239, w + 0.04, 0.144, 0.726, aluminium)
    curtain(k, w, 5, 4.08, 6.19, 3.057)
    sheet(k, 0, w, 6.188, 7.73, 0, 'metal:#77787a')
  })
}

export default {
  id: 'w135077616',
  name: 'Lord Ashcroft Building',
  view: [1133.548, 40.399, 1143.716, 12.94, 5.18],
  mass(k, site) {
    return facultyBlock(
      k,
      site,
      14,
      Array.from({ length: 12 }, (_, i) => i),
      (s) => {
        // The OSM arcs are the footprint of the low rooms, not the wall
        // above. Use the three high bars of the Broad Street plan here.
        const west = 41.03,
          east = 11,
          z = -24.67
        onEdge(k, [west, z], [east, z], (w) => lectureWing(k, w, 19))
        onEdge(k, [east, z], s.ring[12], (w) => lectureWing(k, w, 5))
        onEdge(k, s.ring[1], [west, z], (w) => lectureWing(k, w, 3))
        onEdge(k, s.ring[0], s.ring[1], (w) => {
          panel(k, 0, w, s.foot(s.ring[0], s.ring[1]), 15.27, 0, coat('gault:#dfd4bb'))
          k.at(w - 4.75, 0, 0.031, 0, () => {
            curtain(k, 4.75, 3, 0.13, 3.1, 0)
            curtain(k, 4.75, 3, 4.09, 6.97, 3.1)
            lectureWing(k, 4.75, 3, 6.97)
          })
        })
        for (let i = 1; i < 12; i++) if (i !== 7) drum(k, s, i)
        foyer(k, s)
      },
      true
    )
  },
} satisfies BuildingDetail
