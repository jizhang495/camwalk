import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { across, signal, zigzag } from '../coleridgeRoadParts'
import { blisters } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { along, lampColumn, shrub } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import study from '../streets/w24270501'
import { stand, stripe } from '../yardParts'
import {
  at,
  belts,
  cabinet,
  cross,
  fence,
  first,
  gardens,
  heads,
  lamps,
  road,
  school,
  second,
  third,
  yaw,
} from './plans/longPerse'

// Sebastian Ballard, Long Road on 12 April 2008. Clipped hedges, double
// yellows and the heads across the walk. Keep the current drive openings
// and the mapped single stage crossing. The sports centre now uses the
// entrance to the playing field, west of the first house in the photograph.
// https://www.geograph.org.uk/photo/766888
// https://sportscentre.perse.co.uk/contact-us/
// https://democracy.cambridge.gov.uk/documents/s60523/22-00922-FUL%20Perse%20Upper%20School%20Hills%20Road.pdf#page=3
const white = 'marking:#ddd9d2'
const apron = 'asphalt:#807670'
// Gaps at the north driveways, the new school entrance, the private
// gate and southern service lanes. The shared paths continue over each.
const open: Vec2[][] = [
  [
    [-51.97, -42.91],
    [-24.31, -18.27],
    [-2.02, 2.02],
    [24.09, 36.51],
    [60.51, 73.13],
    [117.22, 121],
  ],
  [
    [-155, -145.71],
    [-62.39, -57.12],
    [-28.71, -23.11],
    [-11.93, -7.78],
    [-2.02, 2.02],
    [117.19, 121],
  ],
]
const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const start = (f.id === school ? 0 : first + (i ? second : 0)) - cross
  const { d } = section,
    end = start + d
  strip(k, section, -4, 4, study.surface, -0.009)
  for (const [j, side] of [-1, 1].entries()) {
    const band = (a: number, b: number, l: number, r: number, finish: string, y: number) =>
      strip(k, section, side * l, side * r, finish, y, (a - start) / d, (b - start) / d)
    // Robinson Way's south walk swings away to cross the entrance.
    band(side > 0 ? Math.max(start, -124) : start, end, 4, side > 0 ? 6.83 : 7.74, apron, -0.013)
    const cuts = [start, ...open[j].flat().filter((s) => s > start && s < end), end]
    for (const [n, b] of cuts.slice(1).entries()) {
      const a = cuts[n],
        mid = (a + b) / 2
      if (open[j].some(([l, r]) => mid > l && mid < r)) continue
      band(a, b, 4, 4.153, 'stone:#b7ad9e', 0.007)
      band(a, b, 3.854, 4, 'asphalt:#6d685e', -0.005)
    }
  }
}

function* paint(k: Kit) {
  const end = first + second + third
  for (const [i, p] of heads.entries()) {
    const side = i ? 1 : -1
    signal(k, p, [yaw + (side * Math.PI) / 2, yaw - (side * Math.PI) / 2], true)
    const span: Vec2 = i ? [cross + 3.21, cross + 17.89] : [cross - 17.89, cross - 3.21]
    for (const r of [-3.43, 0, 3.43]) zigzag(k, road, span, r)
    across(k, road, cross + 3.1 * side, i ? [0.05, 3.93] : [-3.93, -0.05])
    stripe(k, [at(side * 1.78, -3.93), at(side * 1.78, 3.93)], [0, 7.86], 0, {
      dash: 0.116,
      gap: 0.381,
      wide: 0.109,
      finish: white,
    })
    terrain(k, () => blisters(k, at(-1.6, side * 4.081), at(1.6, side * 4.081), side * 0.82, 'tactile:#be7b69'))
  }
  for (const span of [
    [5.82, cross - 18.18],
    [cross + 18.18, end - 2.25],
  ] satisfies Vec2[]) {
    stripe(k, road, span, 0, { dash: 4.12, gap: 3.39, finish: white })
    for (const r of [3.629, 3.784]) stripe(k, road, span, r, { wide: 0.076, finish: 'marking:#c1aa57' })
  }
  for (const p of lamps) lampColumn(k, ...p, yaw, 8.36)
  stand(k, cabinet, yaw, () => {
    k.box(0, 0.396, 0, 0.64, 0.996, 0.476, 'metal:#465953')
    k.box(0, 0.91, 0, 0.664, 0.044, 0.493, 'metal:#52625a')
    for (const x of [-0.147, 0.147]) {
      k.box(x, 0.453, 0.242, 0.272, 0.77, 0.019, 'metal:#53645d')
      for (const y of [0.2, 0.242, 0.284]) k.box(x, y, 0.255, 0.17, 0.014, 0.01, '#344139')
    }
  })
  yield
  for (const line of fence)
    along(k, line, 1.92, (w, _i, last) => {
      const timber = 'matte:#554e3a'
      k.box(0, 0.469, 0, w, 1.092, 0.055, timber)
      for (const x of last ? [-w / 2, w / 2] : [-w / 2])
        k.box(x, 0.551, 0, 0.127, 1.506, 0.126, 'matte:#443e32')
      const n = Math.round(w / 0.132)
      for (let i = 0; i < n; i++)
        k.box(
          w * ((i + 0.5) / n - 0.5),
          0.428,
          -0.043,
          w / n - 0.011,
          1.157,
          0.053,
          i % 3 ? 'matte:#726951' : 'matte:#665e46'
        )
      k.box(0, 1.021, 0, w + 0.01, 0.059, 0.113, timber)
    })
  for (const [i, line] of gardens.entries()) {
    clippedHedge(k, line, i === 2 ? 2.23 : 1.83, 1.43, i % 2 ? '#4e6634' : '#435b32')
    yield
  }
  // A dense glossy canopy cuts across the outlines of the villas.
  for (const [s, r, size] of [
    [-34.56, -11.7, 4.43],
    [-28.61, -11.46, 3.91],
    [-16.47, -12.67, 4.79],
    [-12.96, -11.88, 3.63],
    [-2.82, -14.92, 5.56],
    [4.32, -11.12, 3.62],
    [19.86, -12.39, 5.41],
    [43.38, -12.14, 5.95],
    [53.76, -12.24, 4.8],
    [79.41, -12.37, 4.97],
    [105.88, -12.31, 5.18],
  ])
    shrub(k, ...at(s, r), size, '#49612f')
  for (const [s, r, t] of [
    [-22.36, 10.61, 3.72],
    [-19.16, 12.45, 5.08],
    [-15.42, 11.77, 5.83],
    [-6.03, 11.04, 4.78],
    [-1.23, 10.31, 4.82],
    [5.37, 11.78, 6.75],
    [11.52, 12.25, 5.59],
    [18.81, 12.46, 6.14],
    [29.21, 12.83, 6.59],
    [39.26, 11.21, 6.43],
    [60.14, 12.32, 4.87],
    [72.81, 12.28, 5.25],
  ])
    shrub(k, ...at(s, r), t, '#3f562f')
  yield
  for (const [i, line] of belts.entries()) {
    thicket(k, line, 1.86, i < 2 ? 2.21 : 2.46, {
      core: ['#3a522a', '#456032', '#4b6530'],
      rough: 0.17,
      sprays: 3.08,
      size: 0.71,
    })
    yield
  }
}
export default { ribbon, paint } satisfies Place
