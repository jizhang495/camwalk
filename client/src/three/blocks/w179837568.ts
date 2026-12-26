import type { Kit } from '../kit'
import { onPlan, lights } from '../regional/boathouseParts'
import { ferryFence, ferryWall } from '../regional/boathousePlan'
import {
  block,
  brickHead,
  coat,
  dim,
  flat,
  on,
  panel,
  roof,
  slope,
  stack,
  wall,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { downpipe, hedge } from '../regional/tenisonMasonry'
import { rigid, terrain } from '../kit'
import type { BuildingDetail } from './types'

// Ferry House beside the Fort St George on Midsummer Common. The front to the
// river follows photographs of 28 August 2018
// (https://www.geograph.org.uk/photo/5999938), 28 October 2018
// (https://www.geograph.org.uk/photo/6450232), 17 February 2019
// (https://www.geograph.org.uk/photo/6566952) and an agent’s view from the water
// of 2025. The Environment Agency survey of 2022 gives the eaves, the ridge and
// the rear wing. The rear and the south-east side are estimates.
const look: Look = {
  brick: coat('gault:#8a816d'),
  red: coat('gault:#7f7663'),
  stone: '#e9e8e2',
  frame: '#efeeea',
}
const white = '#efeeea',
  slates = coat('slate:#6d7076')
const slip = -0.05
/** The clipped hedge has yellow tips. */
const privet = { core: '#8fb556', leaves: ['#c6cf5e', '#a9bd52', '#d6d872', '#8fae4a', '#b9c656'], rough: 0.2 }
const wide = 9.08,
  deep = 4.8,
  eaves = 5.35

function casement(k: Kit, x: number, low: number, top: number, w: number) {
  for (const s of [-1, 1])
    lights(k, x + (s * w) / 4, low, top, w / 2 - 0.01, [2, 4], white, { z: -0.07, bar: 0.026, edge: 0.06 })
}

function porch(k: Kit, foot: number) {
  // Brick porch with a slate roof, a round white arch and a dark
  // green door, as in the view from the water.
  const [x, half, out] = [4.1, 0.98, 1.15]
  const { brick } = look
  const [l, r] = [x - half, x + half]
  const spring = 1.98,
    rise = 0.48,
    top = 2.5,
    ridge = 3.1
  on(k, [l, 0], [l, -out], (w) => panel(k, 0, w, foot, top, 0, brick))
  on(k, [r, -out], [r, 0], (w) => panel(k, 0, w, foot, top, 0, brick))
  k.at(0, 0, out, 0, () => {
    panel(k, l, x - 0.5, foot, top, 0, brick)
    panel(k, x + 0.5, r, foot, top, 0, brick)
    // The arch cut out of the gable.
    const n = 10
    const arc = (i: number) =>
      [x + 0.5 * Math.cos((Math.PI * i) / n), spring + rise * Math.sin((Math.PI * i) / n)] as const
    const gable = (u: number) => top + (1 - Math.abs(u - x) / half) * (ridge - top) - 0.06
    for (let i = 0; i < n; i++) {
      const [[a, b], [c, d]] = [arc(i), arc(i + 1)]
      k.tri([a, b, 0], [a, gable(a), 0], [c, gable(c), 0], brick.tint)
      k.tri([a, b, 0], [c, gable(c), 0], [c, d, 0], brick.tint)
      k.tri([x, spring, -0.11], [a, b, -0.11], [c, d, -0.11], white)
      k.rod(a, b, 0.01, c, d, 0.01, 0.045, white, 5)
    }
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [l, x - 0.5] : [x + 0.5, r]
      const c = x + s * 0.5
      k.tri([a, top, 0], [b, top, 0], [c, gable(c), 0], brick.tint)
      k.box(x + s * 0.47, (foot + spring) / 2, -0.03, 0.09, spring - foot, 0.12, white)
      // Scrolled iron brackets under the eaves.
      k.rod(x + s * 0.94, 2.08, 0.05, x + s * 1.2, 2.3, 0.05, 0.02, '#26282b', 5)
    }
    sheet(k, x - 0.43, x + 0.43, foot, spring, -0.1, '#3b5f59')
    for (const s of [-1, 1])
      for (const [y, h] of [
        [0.75, 0.75],
        [1.5, 0.55],
      ] as const)
        k.box(x + s * 0.19, y, -0.09, 0.26, h, 0.02, '#33544f')
    k.box(x, 2.0, -0.09, 0.9, 0.07, 0.06, white)
  })
  roof(k, {
    u: [l, r],
    v: [-out, 0.1],
    along: 'v',
    eaves: top,
    ridge,
    ends: ['gable', 'plain'],
    over: 0.32,
    verge: 0.16,
    cover: slates,
    board: '#34363a',
    gutter: '#26282b',
  })
}

const model: BuildingDetail = {
  id: 'w179837568',
  name: 'Ferry House',
  view: [692.3, -959.3, 688.4, -954.8, 3],
  wall: look.brick.tint,
  roof: slates.tint,
  eaves: 5.2,
  mass(k, site) {
    onPlan(k, site, 3, slip, (grade) => {
      const foot = Math.min(-0.2, grade(0, -0.2), grade(wide, -0.2)) - 0.2
      const window = (x: number, low: number, top: number, w: number): Light => ({
        x,
        w,
        low,
        top,
        panes: 'open',
        head: 'none',
        deep: 0.12,
      })
      const holes = [
        window(1.95, 3.72, 4.98, 1.0),
        window(7.2, 3.72, 4.98, 1.0),
        window(1.9, 0.95, 2.3, 1.25),
        window(7.2, 0.95, 2.3, 1.0),
      ]
      wall(k, [0, 0], [wide, 0], eaves, look, {
        base: foot,
        lights: holes,
        more: () => {
          for (const { x, low, top, w } of holes) {
            casement(k, x, low, top, w)
            brickHead(k, x, top, w, look.red)
            k.box(x, low - 0.05, 0.05, w + 0.24, 0.1, 0.2, white)
          }
          // A paler patch of new brick beside the corner, and the terracotta rose.
          panel(k, 0.15, 1.15, 2.35, 3.35, 0.004, coat('gault:#a89d85'))
          k.cyl(4.5, 4.35, 0.02, 0.17, 0.17, 0.06, '#9c5136', 8, Math.PI / 2)
          k.cyl(4.5, 4.35, 0.05, 0.1, 0.12, 0.05, '#b0603f', 8, Math.PI / 2)
          k.box(wide / 2, eaves - 0.26, 0.08, wide + 0.3, 0.17, 0.15, white)
          downpipe(k, wide - 0.12, eaves - 0.1, foot + 0.2)
        },
      })
      porch(k, foot)
      const gable = (w: number, ridge: number): [number, number][] => [
        [0, eaves],
        [ridge, 6.32],
        [w, eaves],
      ]
      wall(k, [wide, 0], [wide, deep], gable(deep, 2.4), look, {
        base: foot,
        lights: [{ x: 3.4, w: 0.7, low: 3.8, top: 4.8, panes: [1, 1], head: 'brick' }],
      })
      wall(k, [0, deep], [0, 0], gable(deep, deep - 2.4), look, { base: foot })
      wall(k, [wide, deep], [0, deep], eaves, look, {
        base: foot,
        lights: [{ x: 0.95, w: 0.9, low: 3.8, top: 4.9, panes: [2, 2], head: 'brick' }],
      })
      roof(k, {
        u: [0, wide],
        v: [0, deep],
        along: 'u',
        eaves,
        ridge: 6.38,
        at: 2.4,
        ends: ['gable', 'gable'],
        over: 0.24,
        verge: 0.1,
        cover: slates,
        board: white,
        gutter: '#26282b',
      })
      k.box(wide / 2, 6.41, -2.4, wide + 0.2, 0.08, 0.2, '#5d6064')
      // Rear wing under a lower roof.
      const [l, r, back] = [2.32, 7.2, 8.16]
      wall(k, [r, deep], [r, back], 4.4, look, {
        base: foot,
        lights: [{ x: 1.7, w: 0.9, low: 1.1, top: 2.2, panes: [2, 2], head: 'brick' }],
      })
      wall(k, [l, back], [l, deep], 4.4, look, { base: foot })
      wall(
        k,
        [r, back],
        [l, back],
        [
          [0, 4.4],
          [2.44, 5.5],
          [4.88, 4.4],
        ],
        look,
        {
          base: foot,
          lights: [
            { x: 1.3, w: 1, low: 1, top: 2.2, panes: [2, 2], head: 'brick' },
            { x: 3.4, w: 1, low: 2.9, top: 3.9, panes: [2, 2], head: 'brick' },
          ],
        }
      )
      roof(k, {
        u: [l, r],
        v: [deep, back],
        along: 'v',
        eaves: 4.4,
        ridge: 5.5,
        ends: ['plain', 'gable'],
        over: 0.2,
        verge: 0.12,
        cover: slates,
        board: white,
        gutter: '#26282b',
      })
      for (const [u0, u1, tints] of [
        [0.08, 1.05, ['#c8ad7a', '#c8ad7a']],
        [wide - 1.0, wide - 0.06, ['#d8b98c', '#a8472f']],
      ] as const) {
        stack(k, { u: [u0, u1], v: [2.1, 2.72], foot: 5.6, top: 7.75, brick: look.brick, flare: 0.1, pots: 0 })
        tints.forEach((tint, i) => k.cyl(u0 + 0.28 + i * 0.42, 8.02, -2.41, 0.1, 0.13, 0.58, tint, 10))
      }
      if (k.scope !== 'district') return
      // Clipped hedge behind a brown picket fence, and the old garden wall beside it.
      const { l: from, r: to, v, gate } = ferryFence
      k.at(0, -slip, 0, 0, () => {
        hedge(k, from + 0.1, gate[0], -v - 0.52, 2.2, 0.85, 7, privet)
        hedge(k, gate[1], to - 0.1, -v - 0.52, 2.15, 0.85, 11, privet)
        terrain(k, () => {
          const n = Math.round((to - from) / 0.135)
          for (let i = 0; i <= n; i++) {
            const x = from + ((to - from) * i) / n
            rigid(k, k.ground(x, -v), () => k.box(x, 0.46, -v, 0.075, 0.92 + (i % 3) * 0.02, 0.025, '#5c4032'))
          }
          const bays = 6,
            bay = (to - from) / bays
          for (let i = 0; i < bays; i++) {
            const x = from + bay * (i + 0.5)
            rigid(k, k.ground(x, -v), () => {
              for (const y of [0.25, 0.7]) k.box(x, y, -v - 0.03, bay + 0.02, 0.07, 0.035, '#4e362a')
            })
          }
        })
      })
      const [a, b] = ferryWall
      on(k, a, b, (w) => {
        const y = Math.min(grade(a[0], a[1]), grade(b[0], b[1]))
        k.at(0, 0, 0, 0, () => {
          panel(k, 0, w, y - 0.2, y + 1.35, 0.12, look.brick)
          on(k, [w, 0.12], [0, 0.12], (long) => panel(k, 0, long, y - 0.2, y + 1.35, 0, look.brick))
          k.box(w / 2, y + 1.4, 0, w + 0.05, 0.12, 0.34, dim('#8f8266', 0.8))
          k.box(w, y + 0.6, 0, 0.02, 1.55, 0.24, '#8f8266')
        })
      })
    })
    return true
  },
}
export default model
