import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { threshold, walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The glazed cut in the drum faces New Street. The three narrow windows
// wrap round its right jamb onto the wall bearing the arms. Geograph 732666,
// 1633204, 3988239 and 7711002. See the site record for dates and estimates.
const eaves = 15.3,
  zinc = 'metal:#68727b',
  steel = 'metal:#34393e',
  charcoal = 'enamel:#23272a',
  buff = coat('gault:#d4b892'),
  baseBrick = coat('gault:#cdab80'),
  joint = '#93785d'

// Shadow lines at six brick courses. Draw the joints in the plane of the
// wall, with the same metre coordinates on either side of a window.
function masonry(k: Kit, left: number, right: number, base: number, top: number) {
  if (right <= left) return
  let low = base
  for (let i = Math.floor((base + 0.001) / 0.45) + 1; low < top - 0.001; i++) {
    const y = Math.min(top, i * 0.45)
    const line = Math.max(low, y - 0.024)
    if (line > low) panel(k, left, right, low, line, 0, y < 2.3 ? baseBrick : buff)
    sheet(k, left, right, line, y, 0, joint)
    low = y
  }
}

function light(k: Kit, x: number, y: number, width: number, height: number, glass: string, panes: number) {
  k.box(x, y, -0.17, width + 0.04, height, 0.06, glass)
  for (const side of [-1, 1]) {
    k.box(x, y + side * (height / 2 - 0.028), -0.065, width, 0.056, 0.18, steel)
    k.box(x + side * (width / 2 - 0.036), y, -0.067, 0.072, height, 0.17, charcoal)
  }
  for (let j = 1; j < panes; j++) k.box(x + (j / panes - 0.5) * width, y, -0.096, 0.065, height, 0.09, charcoal)
}

// Projecting slats over the ribbons of glazing on the two upper arcs.
function shade(k: Kit, x: number, y: number, width: number) {
  for (const s of [-1, 1]) k.box(x + s * (width / 2 - 0.1), y - 0.09, 0.42, 0.09, 0.1, 1.07, steel)
  for (const z of [0.11, 0.43, 0.75]) k.box(x, y - 0.04, z, width + 0.25 * z, 0.065, 0.26, steel, 0.16)
}

function doors(k: Kit, x: number, base: number, glazed = false) {
  const w = glazed ? 2.45 : 1.73
  if (glazed) k.box(x, base + 1.13, -0.066, w + 0.095, 2.28, 0.18, steel)
  k.box(x, base + 1.11, 0.022, w + 0.16, 2.32, 0.08, '#14191d')
  k.box(x, base - 0.035, 0.06, w + 0.18, 0.15, 0.35, 'stone:#948b79')
  for (const side of [-1, 1]) {
    const centre = x + side * (w / 4)
    k.box(centre, base + 1.12, 0.073, w / 2 - 0.02, 2.16, 0.055, charcoal)
    if (glazed) {
      k.box(centre, base + 1.18, 0.105, w / 2 - 0.15, 1.89, 0.025, 'glass:#293738')
      k.box(x + side * 0.14, base + 1.09, 0.167, 0.037, 0.65, 0.058, zinc)
    } else k.box(centre, base + 1.56, 0.111, 0.23, 0.095, 0.024, '#bfcac3')
  }
}

// A small silver outline in relief. The quartered shield, crown and two
// supporters are simplified to strokes at the scale seen from the road.
function arms(k: Kit) {
  const silver = 'metal:#f2f5f6'
  function line(points: Vec2[], width = 0.065) {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1],
        [x, y] = points[i]
      const u = (a + x) / 2,
        v = (b + y) / 2,
        length = Math.hypot(x - a, y - b),
        angle = Math.atan2(y - b, x - a)
      // Dark cut edges under the polished face, following each stroke.
      k.box(u, v - 0.022, 0.04, length + 0.063, width + 0.067, 0.08, steel, 0, 0, angle)
      k.box(u, v, 0.099, length + 0.022, width, 0.045, silver, 0, 0, angle)
    }
  }
  k.at(0, 5.3, 0, 0, () => {
    for (const s of [-1, 1]) {
      line([
        [0, 0.23],
        [s * 0.51, 0.6],
        [s * 0.56, 1.47],
        [0, 1.47],
      ])
      line(
        [
          [s * 0.23, 0.1],
          [s * 0.98, 0.39],
          [s * 1.27, 1.24],
          [s * 1.16, 1.79],
          [s * 0.91, 1.58],
          [s * 1.16, 1.46],
          [s * 0.54, 1.15],
        ],
        0.082
      )
      line([
        [s * 1.12, 0.05],
        [s * 0.9, 0.71],
        [s * 1.15, 1.29],
        [s * 0.55, 0.82],
      ])
      line([
        [s * 1.23, 0.89],
        [s * 1.48, 1.33],
        [s * 1.4, 1.57],
      ])
      line([
        [0, 1.64],
        [s * 0.28, 1.72],
        [s * 0.44, 2.12],
        [s * 0.14, 1.95],
        [0, 2.37],
      ])
    }
    line([
      [1.14, 1.72],
      [0.78, 2.23],
    ])
    line(
      [
        [-1.21, 0.06],
        [0, -0.02],
        [1.21, 0.06],
      ],
      0.1
    )
    line([
      [-0.5, 0.98],
      [0.5, 0.98],
    ])
    line([
      [0, 0.24],
      [0, 1.74],
    ])
    line([
      [-0.28, 1.84],
      [0.28, 1.84],
    ])
  })
  k.sign(0, 4.73, 0.092, 2.95, 0.59, 'Crown Court', 'transparent', '#34404c', 0, {
    font: 'Arial,sans-serif',
    height: 0.84,
    raised: true,
  })
}

export default {
  id: 'w48204301',
  name: 'Cambridge Crown Court',
  view: [1335.318, -346.83, 1324.751, -339.466, 6.8],
  eaves,
  roofRise: 3.5,
  mass(k, site) {
    // The whole outline is visible from the centre of the flat inner roof.
    site.points.forEach(([x, z], i) => {
      const [u, v] = site.points[(i + 1) % site.points.length]
      k.tri([x, eaves, z], [u, eaves, v], [1322, eaves, -317], '#666767')
    })
    walls(k, site, eaves, (face, base, edge) => {
      const { w } = face,
        half = w / 2
      k.box(0, eaves, -0.07, w, 0.12, 0.21, steel)
      if (edge === 15) {
        // Full-height glazed lobby behind a single high cantilever.
        light(k, 0, (eaves + base) / 2, w, eaves - base, 'glass:#465260', 5)
        for (let i = 0; i <= 7; i++) k.box(0, 2.55 + i * 1.74, -0.077, w, 0.077, 0.11, charcoal)
        k.box(0, 14.58, 1.31, w + 0.24, 0.28, 3.04, steel)
        k.box(0, 14.416, 1.32, w + 0.08, 0.06, 2.88, '#ded6c5')
        doors(k, 0, threshold(k, site, face, 0), true)
        return
      }
      let low = base
      function opening(x: number, width: number, start: number, count: number, panes: number, glass: string) {
        const bottom = start * 0.45,
          top = (start + count) * 0.45
        masonry(k, -half, half, low, bottom)
        masonry(k, -half, x - width / 2, bottom, top)
        masonry(k, x + width / 2, half, bottom, top)
        light(k, x, (bottom + top) / 2, width, top - bottom, glass, panes)
        low = top
      }
      if (edge === 0) {
        for (const row of [4, 11, 19, 27]) {
          opening(0.22, 3.05, row, 1, 2, 'glass:#313d46')
          if (row > 4) opening(0.22, 3.05, row + 2, 1, 2, 'glass:#46525a')
        }
      } else if (edge >= 2 && edge <= 10) {
        const inset = edge === 2 ? 1.83 : edge === 10 ? 2.44 : 0
        const x = edge === 2 ? inset / 2 : -inset / 2,
          width = w - inset
        const rows = edge <= 5 ? [3, 10, 18] : edge === 6 ? [10, 18] : [10, 18, 26]
        for (const row of rows) {
          opening(
            x,
            width,
            row,
            3,
            Math.round(width / 1.53),
            row === 3 ? 'glass:#708381' : row === 10 ? 'glass:#394952' : 'glass:#495964'
          )
          if (row !== 3) shade(k, x, (row + 3) * 0.45, width)
        }
      } else if (edge === 16) {
        for (const row of [6, 14, 22]) opening(2 - half, 4, row, 1, 2, 'glass:#34414c')
      } else if (edge === 12 || edge === 13) {
        opening(0, w, 16, 6, 3, 'glass:#222b34')
        for (let i = 0; i < 8; i++) k.box(0, 7.39 + 0.33 * i, 0.17, w + 0.055, 0.05, 0.51, steel, 0.39)
      }
      masonry(k, -half, half, low, eaves)
      if (edge === 17) arms(k)
      if (edge === 19 || edge === 7) doors(k, 0, threshold(k, site, face, 0))
    })
    // Set back behind the brick parapet, the metal roof follows a smaller arc.
    k.cyl(1322, 17, -317, 11.8, 11.8, 3.48, zinc, 40)
    k.cyl(1322, 18.74, -317, 11.97, 11.97, 0.12, steel, 40)
    for (let i = 0; i < 40; i++) {
      const a = (i * Math.PI) / 20
      k.box(1322 + 11.8 * Math.sin(a), 17, -317 + 11.8 * Math.cos(a), 0.051, 3.39, 0.065, steel, 0, a)
    }
    return true
  },
} satisfies BuildingDetail
