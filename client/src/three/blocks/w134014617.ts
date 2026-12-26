import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import { archHead, band, coping, holeOf, joinery, type Light } from '../regional/millRoadEastParts'
import { ward } from '../regional/millRoadEastPlan'
import { bar, onPlot, pipe, pitch, rect, slope, wall, type Plot } from '../regional/millRoadWork'
import type { BuildingDetail } from './types'

// The Victorian ward of Brookfields Hospital: one long storey of gault brick with
// tall sashes under slate, crossed by a gable in the middle of each side.
// David Gruar, 28 August 2005, https://www.geograph.org.uk/photo/44555
// Hugh Venables, 1 May 2010, https://www.geograph.org.uk/photo/1866674
// Heights follow the 2019 survey. The south and the west side were read from the
// photographs. The east side and the north end repeat them and are estimates.
const gault = coat('gault:#a3977a'),
  raised = coat('gault:#b0a588'),
  white = '#e9e7df',
  slates = 'slate:#62666a',
  lead = '#9aa0a2',
  dark = '#33353a'
const wide = 28.9,
  deep = 11.05,
  back = 0.3
const ridge = 7.1,
  mid = deep / 2,
  rise = 0.62,
  eaves = ridge - rise * (mid - back)
const cross: Vec2 = [10, 18.9],
  middle = 14.45,
  high = ridge - rise * (middle - cross[0])

const sash = (x: number, i: number, top = 3.15, low = 1.05): Light => ({
  x,
  w: 0.82,
  low,
  top,
  rise: 0.08,
  bars: [(top - low) * 0.68],
  panes: [2, 1],
  seed: i,
})

/** Triangle of bricks standing out from a gable. */
function triangle(plot: Plot, x: number, half: number, low: number, top: number) {
  const { k } = plot
  const line: Vec2[] = [
    [x - half, low],
    [x, top],
    [x + half, low],
  ]
  coping(k, line, raised.tint, 0.12, 0.26, 0.02)
  k.box(x, low, 0.02, 2 * half + 0.2, 0.2, 0.12, raised.tint)
}

function longSide(plot: Plot, east: boolean) {
  const { k, floor } = plot
  const v = east ? back : deep - back,
    face = east ? 0 : deep
  const turn = (u: number) => (east ? u : wide - u)
  const run = (a: number, b: number, at: number): [Vec2, Vec2] =>
    east
      ? [
          [a, at],
          [b, at],
        ]
      : [
          [b, at],
          [a, at],
        ]
  for (const [a, b] of [
    [0, cross[0]],
    [cross[1], wide],
  ]) {
    const [p, q] = run(a, b, v)
    const wins = [0.16, 0.39, 0.62, 0.85].map((t, i) => sash((b - a) * t, i + Math.round(a)))
    wall(plot, {
      p,
      q,
      tops: eaves,
      paint: gault,
      holes: wins.map(holeOf),
      dress: (w) => {
        for (const o of wins) {
          archHead(k, o, gault, raised, 0.22, 4)
          joinery(k, o, white)
          k.box(o.x, o.low - 0.05, 0.03, o.w + 0.14, 0.1, 0.18, 'stone:#b5ad9b')
        }
        band(k, 0, w, 0.55, 0.12, raised.tint)
        band(k, 0, w, eaves - 0.16, 0.12, raised.tint)
        k.box(w / 2, eaves - 0.02, 0.14, w, 0.11, 0.13, dark)
        pipe(k, a ? 0.3 : w - 0.3, floor(turn(a ? 19.2 : 9.7), face), eaves, dark, 0.045)
      },
    })
  }
  const [p, q] = run(...cross, face)
  const wins = [0.12, 0.31, 0.5, 0.69, 0.88].map((t, i) =>
    sash((cross[1] - cross[0]) * t, i, i === 2 ? 3.3 : 3.15, i === 2 ? 1.35 : 1.05)
  )
  const half = middle - cross[0]
  wall(plot, {
    p,
    q,
    tops: [
      [0, high],
      [half, ridge],
      [2 * half, high],
    ],
    paint: gault,
    holes: wins.map(holeOf),
    dress: (w) => {
      for (const o of wins) {
        archHead(k, o, gault, raised, 0.22, 4)
        joinery(k, o, white)
        k.box(o.x, o.low - 0.05, 0.03, o.w + 0.14, 0.1, 0.18, 'stone:#b5ad9b')
      }
      band(k, 0, w, 0.55, 0.12, raised.tint)
      triangle(plot, half, 2.5, high + 0.05, ridge - 0.65)
      k.box(half, 5.05, 0.03, 0.42, 0.5, 0.05, dark)
      for (let i = 0; i < 5; i++) k.box(half, 4.86 + i * 0.1, 0.06, 0.4, 0.03, 0.03, '#6b6c6d', 0.5)
      for (const s of [-1, 1])
        k.box(
          half + (s * (half + 0.12)) / 2,
          (ridge + high) / 2 + 0.02,
          0.06,
          Math.hypot(half + 0.12, ridge - high),
          0.15,
          0.05,
          '#55524c',
          0,
          0,
          -s * Math.atan(rise)
        )
    },
  })
  // Cheeks between the cross gable and the eaves beside it.
  const reach = back + (high - eaves) / rise + 0.05,
    inner = east ? reach : deep - reach
  const cheek = (u: number, first: boolean) =>
    wall(plot, {
      p: first === east ? [u, inner] : [u, face],
      q: first === east ? [u, face] : [u, inner],
      tops: high,
      paint: gault,
    })
  cheek(cross[0], true)
  cheek(cross[1], false)
}

function ends(plot: Plot) {
  const { k, floor } = plot
  const gable = (w: number): Vec2[] => [
    [0, eaves],
    [w / 2, ridge],
    [w, eaves],
  ]
  const w = deep - 2 * back
  const vent: Light = { x: w / 2, w: 1.5, low: 3.75, top: 5.1, rise: 0.5, deep: 0.08 }
  for (const [p, q] of [
    [[0, deep - back], [0, back]],
    [[wide, back], [wide, deep - back]],
  ] as [Vec2, Vec2][])
    wall(plot, {
      p,
      q,
      tops: gable(w),
      paint: gault,
      holes: [holeOf(vent)],
      dress: () => {
        // Closed window with its arch, inside a triangle of raised brick.
        archHead(k, vent, gault, raised, 0.22, 8)
        k.box(vent.x, 4.4, -0.07, 1.5, 1.4, 0.03, '#b9b6ac')
        for (const s of [-1, 0, 1]) k.box(vent.x + s * 0.38, 4.4, -0.045, 0.03, 1.4, 0.03, '#a09d94')
        triangle(plot, w / 2, 3.1, 3.55, ridge - 0.75)
        band(k, 0, w, 0.55, 0.12, raised.tint)
        for (const s of [-1, 1])
          k.box(
            w / 2 + (s * (w / 2 + 0.1)) / 2,
            (ridge + eaves) / 2 + 0.02,
            0.06,
            Math.hypot(w / 2 + 0.1, ridge - eaves),
            0.15,
            0.05,
            '#55524c',
            0,
            0,
            -s * Math.atan(rise)
          )
      },
    })
  // Slate lobby at the south end with its blue door towards the drive.
  const { u, v, high: low } = ward.lobby
  const [a, b] = [u[0], u[1]]
  const top = 3.75
  const profile = (from: number, to: number): Vec2[] => [
    [0, from],
    [b - a, to],
  ]
  wall(plot, { p: [a, v[1]], q: [a, v[0]], tops: low, paint: gault })
  wall(plot, { p: [a, v[0]], q: [b, v[0]], tops: profile(low, top), paint: gault })
  const step = floor(-1.6, v[1] + 0.3)
  wall(plot, {
    p: [b, v[1]],
    q: [a, v[1]],
    tops: profile(top, low),
    paint: gault,
    dress: () => {
      k.box(1.5, step + 1.05, 0.02, 1.02, 2.1, 0.06, white)
      k.box(1.5, step + 1.02, 0.05, 0.88, 2, 0.03, '#2f4668')
      k.box(1.5, step + 1.5, 0.068, 0.5, 0.75, 0.01, 'glass:#4a5560')
      k.box(1.82, step + 1.02, 0.09, 0.03, 0.18, 0.05, 'metal:#b8b6ae')
    },
  })
  const pitchUp = (top - low) / (b - a)
  slope(plot, rect(a - 0.2, b, v[0] - 0.15, v[1] + 0.15), [pitchUp, 0, top - pitchUp * b], slates)
  k.box(a - 0.2, low - pitchUp * 0.2 - 0.02, -(v[0] + v[1]) / 2, 0.11, 0.1, v[1] - v[0] + 0.3, dark)
}

const model: BuildingDetail = {
  id: 'w134014617',
  name: 'Brookfields Hospital, Victorian ward',
  partOf: 'w134014621',
  view: [2468.2, 812.6, 2482.4, 801, 3.4],
  wall: 'gault:#a3977a',
  roof: slates,
  eaves,
  mass(k, site) {
    const [a, b] = site.points
    onPlot(k, site, a, b, (plot) => {
      longSide(plot, true)
      longSide(plot, false)
      ends(plot)
      const out = 0.18
      slope(plot, rect(-0.1, wide + 0.1, back - out, mid), pitch(back, eaves, rise), slates)
      slope(plot, rect(-0.1, wide + 0.1, mid, deep - back + out), pitch(mid, ridge, -rise), slates)
      const lift = 0.004
      slope(plot, rect(cross[0] - out, middle, -0.12, deep + 0.12), [rise, 0, ridge + lift - rise * middle], slates)
      slope(plot, rect(middle, cross[1] + out, -0.12, deep + 0.12), [-rise, 0, ridge + lift + rise * middle], slates)
      k.rod(0, ridge + 0.03, -mid, wide, ridge + 0.03, -mid, 0.085, '#5a4a42', 6)
      k.rod(middle, ridge + 0.03, 0.1, middle, ridge + 0.03, -deep - 0.1, 0.085, '#5a4a42', 6)
      // Pale lead in the four valleys.
      const meet = (v: number) => (v < mid ? eaves + rise * (v - back) : ridge - rise * (v - mid))
      for (const s of [-1, 1])
        for (const v of [back + (high - eaves) / rise, deep - back - (high - eaves) / rise]) {
          const u = middle + s * (middle - cross[0])
          bar(k, [[u, v], meet(v) + 0.03], [[middle, mid], ridge + 0.03], 0.2, 0.025, lead)
        }
    })
    return true
  },
}
export default model
