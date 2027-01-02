import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { deck, gutter, hipped, onSite, pipe, plan, rect, wall, type Opening } from '../hillsVillas'
import { coat } from '../homeFinish'
import { lamp, serviceWire, timberPole } from '../kerbPosts'
import type { Place } from '../placePainters'
import { hedge, pave, sheet, shrub } from '../placeParts'
import { palings } from '../yardParts'
import {
  bayDepth,
  bayHalf,
  bays,
  court,
  fencing,
  lamps,
  markers,
  poles,
  road,
  sapling,
  terrace,
  thickets,
  yaw,
} from './plans/hillsAvenueNorth'

const red = coat('brick:#924d38:#9e8670').tint
const cream = 'render:#dfd1b0'
const zinc = 'metal:#777978'
const pale = '#e2e0d4'
const dark = 'metal:#494441'

function casement(x: number, y: number, width: number, height: number, panes: number, frame = pale): Opening {
  return {
    ring: rect(x, y, width, height),
    cols: Array.from({ length: panes - 1 }, (_, i) => (i + 1) / panes),
    rows: height > 2 ? [] : [0.75],
    bar: 0.048,
    frame,
    glass: 'glass:#465565',
    sill: frame,
  }
}

// Homerton Court has three storeys and a projecting living-room bay
// on each wing. A ground-floor bay opens to the garden. The remaining
// apertures are estimates from the submitted flat plans (13/1685/FUL).
function homertonCourt(k: Kit) {
  const outline: Vec2[] = [
    [0, 0],
    [7.6, 0],
    [7.6, 7.7],
    [21.45, 7.7],
    [21.45, 0.32],
    [25.75, 0.32],
    [25.75, -16.26],
    [0, -16.26],
  ]
  const eaves = 8.6
  const centres = [
    [2, 5.4],
    [1.6],
    [7.25, 11.16],
    [1.34],
    [2.2],
    [2.03, 5.39, 8.95, 12.09, 14.94],
    [2.41, 5.73, 9.25, 12.41, 16.26, 19.76, 22.57],
    [6.68, 9.86, 13.51],
  ]
  onSite(k, court(0, 0), court(1, 0), () => {
    for (const [i, a] of outline.entries()) {
      const b = outline[(i + 1) % outline.length]
      onSite(k, a, b, () => {
        const width = Math.hypot(a[0] - b[0], a[1] - b[1])
        const lights: Opening[] = []
        for (const [j, x] of centres[i].entries()) {
          if (i === 6 && j === 3) {
            lights.push({ ...casement(x, 0.16, 2.44, 2.28, 3, dark), deep: 0.38 })
            k.box(x, 2.62, 0.34, 3.1, 0.18, 1.08, zinc)
          } else lights.push(casement(x, 0.98, 1.54, 1.36, 2))
          for (const y of [3.77, 6.55]) {
            lights.push({ ...casement(x, y, 1.54, 1.36, 2), blind: (j + i) % 5 === 2 && y < 4 ? 0.28 : 0 })
          }
        }
        wall(k, [0, width, -0.74, eaves], red, lights)
        pipe(k, 0.23, 0, eaves)
      })
    }
    const roof = { eaves, top: 10.61, run: 5.26, finish: 'plainClay:#715847', trim: pale }
    hipped(k, plan([0, 25.75], [-16.26, 0.32]), roof)
    hipped(k, plan([7.6, 21.45], [-6.8, 7.7]), { ...roof, top: 10.54, run: 5.81 })
  })
  const rim: Vec2[] = [
    [-bayHalf, -0.02],
    [-1, bayDepth],
    [1, bayDepth],
    [bayHalf, -0.02],
  ]
  for (const [i, at] of bays.entries()) {
    onSite(k, at(0, 0), at(1, 0), () => {
      for (const [j, a] of rim.slice(0, 3).entries()) {
        const b = rim[j + 1]
        onSite(k, a, b, () => {
          const width = Math.hypot(a[0] - b[0], a[1] - b[1])
          const opening = (y: number, h = 1.51) => casement(width / 2, y, width - 0.22, h, j === 1 ? 2 : 1)
          const ground = i === 1 && j === 1 ? opening(0.19, 2.11) : opening(0.85)
          wall(k, [0, width, -0.76, 8.44], red, [ground, opening(3.62), opening(6.43)])
          k.box(width / 2, 8.43, 0, width + 0.04, 0.085, 0.12, gutter)
        })
      }
      deck(k, rim, 8.46, zinc)
    })
  }
}

// Gary Johns Architects P18 and P19, revision C. A pair and a detached
// house face Hills Avenue. The narrow side passage is screened within
// the single mapped footprint. These are private cycle and bin stores.
function townhouses(k: Kit) {
  const eaves = 7.83,
    peak = 9.64,
    rear = 5.56,
    depth = 7.43
  onSite(k, terrace(0, 0), terrace(1, 0), () => {
    for (const [left, right, side] of [
      [0, 8.96, 1],
      [8.96, 17.92, -1],
      [19.37, 29.36, -1],
    ]) {
      const wide = right - left
      const centre = (right + left) / 2
      const pier = centre - side * (wide / 2 - 1.86)
      const panel = centre + side * 1.86
      const ext = (x: number, y: number, w: number, h: number, n: number) => casement(x, y, w, h, n, dark)
      wall(k, [pier - 1.86, pier + 1.86, -0.69, eaves], red, [
        ext(pier, 0.14, 2.16, 2.25, 3),
        ext(pier, 3.55, 1.93, 1.46, 2),
        ext(pier, 6.24, 1.93, 1.39, 2),
      ])
      const store = panel + side * 1.02
      const door = panel - side * 1.42
      const ground: Opening[] = [
        { ...ext(door, 0.14, 1.38, 2.24, 2), cols: [0.73], deep: 0.23 },
        { ...ext(store, 0.13, 2.12, 2.19, 1), deep: 0.18, glass: 'matte:#817973', rows: [] },
      ]
      const a = panel - (wide - 3.72) / 2,
        b = panel + (wide - 3.72) / 2
      wall(k, [a, b, -0.69, 2.76], red, ground)
      for (let i = 1; i < 12; i++) k.box(store, 0.13 + 0.18 * i, -0.155, 1.99, 0.022, 0.019, dark)
      k.box(door - 0.17, 0.98, -0.185, 0.32, 0.09, 0.04, zinc)
      k.box(door + 0.23, 1.28, -0.14, 0.032, 0.46, 0.13, zinc)
      k.box(door - 0.19, 2.45, 0.02, 0.31, 0.11, 0.09, 'enamel:#e1dbbe')
      wall(k, [a, b, 2.76, eaves], cream, [
        ext(panel, 2.88, 3.36, 2.17, 4),
        ext(panel - side * 0.39, 5.67, 1.86, 1.94, 2),
      ])
      k.box(panel, 2.77, 0.72, 3.74, 0.17, 1.55, cream)
      k.box(panel, 3.35, 1.43, 3.74, 1.02, 0.14, cream)
      for (const sign of [-1, 1]) k.box(panel + sign * 1.81, 3.35, 0.72, 0.12, 1.02, 1.43, cream)
      k.box(panel, 3.88, 1.43, 3.78, 0.064, 0.166, zinc)
      k.box(panel - side * 0.39, 6.13, 0.11, 2.23, 0.96, 0.18, cream)
      k.box(panel - side * 0.39, 6.63, 0.11, 2.26, 0.055, 0.22, zinc)
      pipe(k, side === 1 ? left + 0.12 : right - 0.12, 0, eaves)

      k.at(right, 0, -depth, Math.PI, () => {
        const finish = left > 19 ? red : 'render:#e2dbc6'
        wall(k, [0, wide, -0.79, rear], finish, [
          ext(1.94, 1.1, 1.62, 1.03, 2),
          ext(wide - 1.94, 1.1, 1.62, 1.03, 2),
          { ...ext(wide * 0.47, 3.5, 0.77, 1.29, 1), glass: 'glass:#89979a' },
        ])
        k.box(wide / 2, 0.36, 0.026, wide, 1.18, 0.075, red)
      })
      // The dormer runs along the shallow zinc pitch. The steep
      // garden slope is hung with red tiles and has a single rooflight.
      const dormer = centre - side * 0.67
      k.at(dormer, 0, -0.27, 0, () => {
        wall(k, [-3.19, 3.19, 7.86, 9.07], zinc, [{ ...ext(0, 8.04, 5.48, 0.88, 6), rows: [] }])
        k.box(0, 9.1, -1.57, 6.57, 0.14, 3.36, zinc)
        for (const s of [-1, 1]) k.box(3.13 * s, 8.49, -1.58, 0.11, 1.23, 3.16, zinc)
      })
      const angle = Math.atan2(peak - rear, depth - 4.6)
      k.box(panel, 7.58, -6.05, 0.96, 0.08, 1.21, dark, -angle)
      k.box(panel, 7.61, -6.09, 0.82, 0.07, 1.07, 'glass:#7f8c94', -angle)
    }
    for (const [l, r] of [
      [0, 17.92],
      [19.37, 29.36],
    ]) {
      sheet(
        k,
        [
          [l - 0.14, 7.73, 0.26],
          [r + 0.14, 7.73, 0.26],
          [r + 0.14, peak, -4.6],
          [l - 0.14, peak, -4.6],
        ],
        'ribbedMetal:#838588'
      )
      sheet(
        k,
        [
          [r + 0.14, 5.32, -7.6],
          [l - 0.14, 5.32, -7.6],
          [l - 0.14, peak, -4.6],
          [r + 0.14, peak, -4.6],
        ],
        'plainClay:#98543e'
      )
      for (const [z, h] of [
        [0.24, 7.72],
        [-4.6, peak],
        [-7.6, 5.32],
      ])
        k.box((l + r) / 2, h, z, r - l + 0.31, 0.14, 0.15, zinc)
      for (const sign of [-1, 1]) {
        k.at(sign === -1 ? l : r, 0, sign === -1 ? -depth : 0, (sign * Math.PI) / 2, () => {
          const ridge = sign === -1 ? depth - 4.6 : 4.6
          const lights =
            (l === 0 && sign === -1) || (r > 19 && sign === 1)
              ? [
                  casement(depth / 2 + sign * 1.8, 0.14, 1.85, 2.18, 2, dark),
                  casement(depth / 2 + sign * 1.8, 3.47, 1.85, 1.34, 2, dark),
                  casement(depth / 2 - sign * 1.8, 0.76, 0.74, 1.47, 1, dark),
                ]
              : []
          wall(
            k,
            [
              [0, -0.7],
              [depth, -0.7],
              [depth, sign === -1 ? eaves : rear],
              [ridge, peak],
              [0, sign === -1 ? rear : eaves],
            ],
            red,
            lights
          )
        })
      }
    }
    k.box(18.645, 0.875, -0.06, 1.45, 1.92, 0.13, 'weatheredOak:#796552')
  })
}

function* gardens(k: Kit) {
  // Two northward views on 22 October 2023. The pale patched walk
  // sits beyond the cycle strip, with a narrow grass channel in between.
  const path = (a: number, b: number, side: number) => {
    const strip = (lo: number, hi: number, finish: string) =>
      pave(k, [road(a, lo * side), road(b, lo * side), road(b, hi * side), road(a, hi * side)], -0.026, finish)
    strip(6.44, 7.49, 'asphalt:#b8ab9c')
    strip(7.49, 7.72, 'asphalt:#8c8376')
    strip(7.72, 8.21, 'asphalt:#ada293')
  }
  for (const [a, b] of [
    [-116, -105.1],
    [-100.27, -84.14],
    [-79.05, -23.44],
    [-13.19, 51.23],
    [56.68, 103.03],
  ])
    path(a, b, 1)
  for (const [a, b] of [
    [-115.1, -5.25],
    [5.35, 105.38],
  ])
    path(a, b, -1)
  yield
  const turn = yaw - Math.PI / 2
  for (const [s, e, height] of lamps) {
    const [x, z] = road(s, e)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, turn, () => lamp(k, { side: e > 0 ? -1 : 1, height, kind: 'lamp' }))
    )
  }
  for (const [
    i,
    {
      at: [x, z],
      height,
    },
  ] of poles.entries()) {
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, turn, () => timberPole(k, i, height)))
  }
  // The overhead wire crosses Hills Road south of Luard Road.
  const end = poles[1]
  absolute(k, () => serviceWire(k, poles[0], end.at, k.ground(...end.at) + end.height - 0.33))
  yield
  terrain(k, () => {
    for (const [x, z] of markers) {
      k.cyl(x, 0.16, z, 0.047, 0.052, 0.49, '#e9e6d9', 6)
      k.cyl(x, 0.422, z, 0.027, 0.047, 0.039, '#f0eee1', 6)
    }
    k.at(sapling[0], 0, sapling[1], yaw, () => {
      for (const side of [-1, 1]) k.cyl(0, 0.51, side * 0.25, 0.033, 0.036, 1.31, '#83745b', 6)
      k.box(0, 1.03, 0, 0.071, 0.071, 0.58, 'matte:#79684e')
    })
  })
  for (const [i, line] of thickets.entries()) {
    hedge(k, line, 2.04, 1.23, i % 2 ? '#4b5b2b' : '#45542f')
    yield
  }
  for (const line of fencing) {
    palings(k, line, 1.72, '#624d3c')
    yield
  }
  for (const [s, e, d] of [
    [-4.02, 11.42, 3.18],
    [2.6, 11.17, 3.06],
    [10.7, 10.92, 3.93],
    [17.41, 10.73, 3.18],
    [23.3, 11.12, 4.11],
    [29.55, 11.33, 3.53],
    [38.72, 10.76, 3.37],
    [43.21, 11.99, 3.62],
    [46.63, 11.12, 3.43],
    [63.23, 11.89, 3.36],
    [73.85, 11.66, 3.28],
    [79.95, 11.93, 3.65],
    [84.53, 11.93, 3.55],
    [89.4, 12.37, 3.11],
    [93.82, 12.48, 2.81],
    [98.02, 12.05, 3.76],
    [13.42, -11.24, 3.64],
    [25.33, -11.77, 3.26],
    [49.87, -10.9, 3.04],
    [51.87, -11.34, 3.82],
  ]) {
    const [x, z] = road(s, e)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.04, z], 1.22 * d, d, foliage(e < 0 ? '#4d632d' : '#49602d'), {
        seed: s,
        cards: 56,
        size: 0.58,
      })
    )
  }
  yield
  const gravel = (line: Vec2[]) => pave(k, line, -0.024, 'looseGravel:#b3a287')
  gravel([road(32.06, 8.18), road(36.09, 8.18), road(36.89, 14.65), road(31.78, 14.65)])
  // Follow the edge of the garden up to the shared drive. The
  // entrance is on the north side of the flats, behind the bay.
  gravel([
    road(66.47, 8.17),
    road(69.81, 8.17),
    road(69.59, 19.64),
    road(57.97, 19.62),
    road(57.43, 17.58),
    road(66.62, 17.65),
  ])
  gravel([road(61.84, 33.88), road(62.95, 37.1), court(15.06, -16.26), court(11.64, -16.26)])
  for (const [z, size] of [
    [-14.97, 1.52],
    [-10.44, 1.28],
    [-9.16, 1.6],
    [-5.37, 1.21],
    [-3.29, 1.57],
    [-1.96, 1.34],
  ])
    shrub(k, ...court(-1.02, z), size, '#49562d')
  for (const [start, edge, left, right] of [
    [1.94, 8.26, 1.94, 8.52],
    [12.02, 9.15, 9.38, 14.98],
    [20.42, 10.64, 19.66, 24.89],
  ]) {
    gravel([
      terrace(left, 0),
      terrace(right, 0),
      terrace(right, 2.31),
      terrace(start + 2.96, 3.48),
      terrace(start + 2.96, edge + 0.39),
      terrace(start, edge),
      terrace(start, 3.48),
      terrace(left, 2.31),
    ])
  }
  for (const [x, z, size] of [
    [6.7, 4.82, 1.92],
    [9.16, 4.72, 1.71],
    [16.95, 5.49, 2.05],
    [25.4, 5.6, 1.62],
    [27.42, 6.38, 2.34],
  ])
    shrub(k, ...terrace(x, z), size, '#456138')
}

export default { homes: { w172152119: homertonCourt, w212737164: townhouses }, paint: gardens } satisfies Place
