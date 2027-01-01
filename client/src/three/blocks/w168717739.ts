import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import type { Hole } from '../regional/homeFronts'
import { bar, framed, onPlot, opening, pitch, rect, slope, wall, type Plot } from '../regional/millRoadWork'
import { sheet, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Holyoake Court, Whitehill and Elfleda Roads. The haart listing was
// updated in August 2026. The two photographs have no date. They show
// the three-storey projecting bay, eaves step, deep tiled canopy and
// close-set top lights under the broad grey cladding.
// https://www.rightmove.co.uk/properties/160835864
const stock = coat('gault:#cdae7b:#d2bd92:0.43')
const chalk = '#ebe9df'
const red = 'metal:#913e33'
const pipe = 'metal:#58352b'
const trim = 'metal:#594640'
const roof = 'slate:#62544a'
const change = 19.23
const face = 0.94

// The southern block has casements with opening lights at the head.
// The northern block changes from tripartite lower windows to slender
// unbroken lights. Each entrance sits inside a deep brick opening.
function joinery(k: Kit, o: Hole) {
  const tall = o.top - o.low
  if (o.deep > 0.39) {
    framed(k, o, {
      paint: '#cfbd9d',
      glass: 'glass:#453937',
      lights: [1, 0.38],
      bars: [0.42, 1.91],
      bar: 0.084,
    })
    k.box(o.x + 0.113, 1, -o.deep + 0.104, 0.053, 0.38, 0.053, 'metal:#d3c2a6')
    k.box(o.x, o.low - 0.021, -o.deep / 2, o.w, 0.054, o.deep + 0.105, 'stone:#a69d91')
  } else {
    const broad = o.w > 1.55
    const upper = o.low > 6.6
    framed(k, o, {
      paint: chalk,
      glass: upper ? 'glass:#b5b9b8' : undefined,
      lights: broad ? [0.86, 1, 1, 0.86] : [1],
      bars: !broad && o.w > 0.83 && !upper ? [tall * 0.51] : [],
      bar: broad ? 0.061 : 0.069,
      seed: o.x + o.low,
    })
    k.box(o.x, o.low - 0.032, -0.015, o.w + 0.074, 0.068, 0.19, upper ? red : 'stone:#bcaa97')
  }
}

function elevation(
  plot: Plot,
  p: Vec2,
  q: Vec2,
  tops: number | Vec2[],
  holes: Hole[] = [],
  from?: number,
  paint = stock
) {
  wall(plot, {
    p,
    q,
    tops,
    holes,
    paint,
    from,
    dress: () => {
      for (const o of holes) joinery(plot.k, o)
    },
  })
}

function casements(xs: number[]) {
  return [2.28, 5.05, 7.66].flatMap((h, i) =>
    xs.map((x) => opening(x, i === 0 ? 0.97 : 0.934, h - 1.139, h, 0.137))
  )
}

function south(plot: Plot) {
  const { k } = plot
  // The hipped end cuts back at the drive. The near return is visible
  // behind the six-window bay in the view up Whitehill Road.
  elevation(plot, [1.68, face], [2.8, face], 8.12)
  elevation(plot, [2.8, face], [2.8, 0], 8.12)
  elevation(plot, [2.8, 0], [8.32, 0], 8.12, casements([1.76, 3.82]))
  elevation(plot, [8.32, 0], [8.32, face], 8.12)
  elevation(plot, [8.32, face], [change, face], 8.12, [
    opening(0.936, 1.47, 0.004, 2.16, 0.537),
    opening(4.54, 2.31, 0.708, 2.14, 0.132),
    opening(8.68, 2.27, 0.708, 2.14, 0.132),
    ...[5.07, 7.62].flatMap((h) => [2.85, 4.83, 6.81, 8.79].map((x) => opening(x, 0.88, h - 1.126, h, 0.14))),
  ])
  elevation(plot, [-0.39, 13.24], [1.68, face], 8.12, casements([2.31, 4.39, 8.83]))
  elevation(plot, [change, 12.52], [-0.39, 13.24], 8.12, casements([2.19, 4.42, 8.23, 10.36, 14.64, 16.71]))
  elevation(plot, [change, 8.94], [change, 12.52], 8.12)
  for (const x of [2.903, 8.191, 10.64, 18.77]) {
    const z = x < 8.32 ? 0.057 : -face + 0.067
    k.cyl(x, 3.94, z, 0.044, 0.044, 8.31, pipe, 7)
  }
  // A short hip over the end, under the taller cladding at the join.
  const left: P3 = [1.615, 8.12, 0.17],
    right: P3 = [change, 8.12, 0.17]
  const end: P3 = [-0.59, 8.12, -13.43],
    back: P3 = [change, 8.12, -12.72]
  const a: P3 = [5.75, 9.66, -6.43],
    b: P3 = [change, 9.66, -6.43]
  sheet(k, [left, right, b, a], roof)
  sheet(k, [back, end, a, b], roof)
  sheet(k, [end, left, a], roof)
  sheet(k, [right, back, b], roof)
  k.box(10.428, 8.038, -0.399, 17.627, 0.174, 1.169, trim)
  k.box(10.428, 7.993, 0.19, 17.627, 0.097, 0.094, pipe)
  bar(k, [[1.615, -0.17], 8.076], [[-0.59, 13.43], 8.076], 0.2, 0.138, pipe)
  bar(k, [[-0.59, 13.43], 8.076], [[change, 12.72], 8.076], 0.2, 0.138, pipe)
  k.rod(...a, ...b, 0.065, trim)
}

// The upper storey projects from the brickwork, with the glass narrowly
// recessed behind the red uprights so it is visible from both ends.
// Their rails run only across each opening. Two slimmer courses run
// continuously in the brickwork below.
function upperFront(k: Kit, xs: number[]) {
  for (const x of xs) {
    for (const side of [-1, 1]) k.box(x + 0.681 * side, 7.418, -0.082, 0.11, 2.36, 0.327, red)
    k.box(x, 6.397, -0.46, 1.461, 0.164, 0.756, red)
    k.box(x, 6.522, -0.46, 1.41, 0.101, 0.73, 'metal:#482f29')
    k.box(x, 6.317, -0.472, 1.453, 0.061, 0.764, '#deb18b')
  }
  for (const y of [3.386, 6.094, 6.28]) k.box(31.55, y, -0.915, 24.586, 0.052, 0.134, 'brick:#885744')
  k.box(31.617, 8.626, -0.451, 24.79, 0.129, 1.092, '#332c2a')
  k.box(31.617, 9.473, -0.471, 24.79, 1.73, 1.156, 'slate:#9d9899')
  for (let i = 1; i < 13; i++) k.box(31.617, 8.604 + i * 0.132, 0.113, 24.81, 0.014, 0.022, '#777171')
  k.box(31.616, 10.344, -0.436, 24.861, 0.08, 1.22, 'metal:#827874')
}

function northernBlock(plot: Plot) {
  const { k } = plot
  const first = Array.from({ length: 11 }, (_, i) => 21.55 + i * 1.978)
  const top = Array.from({ length: 11 }, (_, i) => 20.86 + i * 2.026)
  elevation(plot, [change, face], [43.76, face], 6.303, [
    ...[20.74, 25.16, 32.64, 40.82].map((x) => opening(x - change, 2.263, 0.677, 2.137, 0.14)),
    ...[22.983, 28.835, 36.817].map((x) => opening(x - change, 1.733, 0.095, 2.126, 0.987)),
    ...first.map((x) => opening(x - change, 0.707, 4.29, 5.724, 0.104)),
  ])
  const upper = 0.227
  elevation(
    plot,
    [change, upper],
    [43.76, upper],
    8.665,
    top.map((x) => opening(x - change, 1.117, 6.643, 8.423, 0.076)),
    6.303
  )
  elevation(plot, [change, face], [change, upper], 8.665, [], 6.303)
  elevation(plot, [43.76, upper], [43.76, face], 8.665, [], 6.303)
  k.box(31.495, 6.302, -0.585, 24.53, 0.081, 0.744, 'stone:#aa947d')
  upperFront(k, top)
  elevation(
    plot,
    [change, 8.94],
    [change, face],
    [
      [0, 9.21],
      [8, 10.32],
    ]
  )
  elevation(
    plot,
    [35.96, 8.94],
    [change, 8.94],
    9.21,
    [5.42, 7.98].flatMap((h) =>
      [1.56, 3.59, 6.87, 9.01, 12.32, 14.47].map((x) => opening(x, 1.147, h - 1.23, h, 0.128))
    )
  )
  // The survey drops to a single storey on the inside of the L.
  elevation(
    plot,
    [35.19, 11.95],
    [change, 12.52],
    3.421,
    [2.2, 6.41, 10.67, 13.79].map((x) => opening(x, 1.57, 0.88, 2.22, 0.13))
  )
  sheet(
    k,
    [
      [change, 3.432, -8.94],
      [change, 3.432, -12.52],
      [35.19, 3.432, -11.95],
      [35.96, 3.432, -8.94],
    ],
    'felt:#575250'
  )
  const pale = coat('render:#ece4d5')
  elevation(plot, [43.76, face], [45.21, 2.007], 3.064, [], undefined, pale)
  elevation(plot, [43.76, face], [45.21, 2.007], 10.32, [], 3.064)
  // The return turns twenty degrees from the Whitehill elevation.
  const corner: Vec2 = [45.21, 2.007],
    end: Vec2 = [39.54, 27.77],
    inside: Vec2 = [31.61, 26.14],
    back: Vec2 = [35.96, 8.94]
  const side = [3.48, 6.91, 10.68, 14.89, 18.12, 21.62, 24.35]
  elevation(
    plot,
    corner,
    end,
    3.064,
    side.map((x, j) =>
      j === 3 ? opening(x, 1.127, 0.123, 2.27, 0.494) : opening(x, 1.961, 0.918, 2.27, 0.116)
    ),
    undefined,
    pale
  )
  elevation(
    plot,
    corner,
    end,
    10.31,
    [5.694, 8.45].flatMap((h) => side.map((x) => opening(x, 1.127, h - 1.352, h, 0.116))),
    3.064
  )
  elevation(
    plot,
    end,
    inside,
    [
      [0, 10.31],
      [8.1, 9.21],
    ],
    casements([2.29, 5.63])
  )
  elevation(plot, inside, back, 9.21, casements([2.78, 5.14, 8.12, 11.49, 14.44]))
  const high: P3 = [45.21, 10.31, -2.007],
    outside: P3 = [39.54, 10.31, -27.77]
  const elbow: P3 = [35.96, 9.21, -8.94],
    inner: P3 = [31.61, 9.21, -26.14]
  sheet(k, [[change, 10.32, -face], [43.76, 10.32, -face], high, elbow, [change, 9.21, -8.94]], roof)
  sheet(k, [high, outside, inner, elbow], roof)
  bar(k, [corner, 10.225], [end, 10.225], 0.23, 0.173, pipe)
  bar(k, [end, 10.225], [inside, 9.132], 0.23, 0.173, trim)
  bar(k, [inside, 9.132], [back, 9.132], 0.23, 0.173, trim)
  bar(k, [back, 9.132], [[change, 8.94], 9.132], 0.23, 0.173, trim)
}

// Narrow tiled skirt over the entrances, and a metal gutter running
// from the change of roof height on to the end of the building.
function canopy(plot: Plot) {
  const { k } = plot
  slope(plot, rect(8.32, 44.29, -0.588, 0.971), pitch(-0.588, 2.316, 0.513), 'plain:#635858', 2.316)
  k.box(26.31, 2.636, -0.198, 35.96, 0.107, 1.76, '#a08e74', 0.474)
  k.box(26.31, 2.275, 0.584, 36.03, 0.117, 0.11, pipe)
  k.box(26.31, 3.131, -0.936, 36.03, 0.092, 0.116, 'metal:#928679')
  for (const x of [18.69, 27.66, 35.49, 43.41]) k.cyl(x, 1.056, -0.87, 0.042, 0.042, 2.52, pipe, 7)
}

export default {
  id: 'w168717739',
  name: 'Holyoake Court',
  wall: 'gault:#cdae7b',
  roof,
  eaves: 8.24,
  roofRise: 2.12,
  view: [2730.99, -790.47, 2725.62, -810.71, 3.66],
  mass(k, site) {
    onPlot(k, site, site.points[0], site.points[1], (plot) => {
      south(plot)
      northernBlock(plot)
      canopy(plot)
    })
    return true
  },
} satisfies BuildingDetail
