import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  course,
  dim,
  panel,
  quoins,
  roof,
  rooflight,
  sheet,
  wall,
  type Look,
} from '../regional/defrevilleParts'
import { grounds, onSite, planks } from '../regional/kimberleyCornerParts'
import { arch, downpipe, teeth } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The Studio, Aylestone Road: a late twentieth-century workshop in the manner of the
// houses round it. Pale yellow brick with toothed red corners and bands, a slate roof with
// a crested red ridge, dark green boards, and wide blue doors under a red arch.
// Street gable and east side on 13 December 2015: https://www.geograph.org.uk/photo/6025514
// (Hugh Venables, CC BY-SA 2.0). The De Freville Conservation Area Appraisal of May 2020
// calls it a sympathetically designed two-storey workshop. The west side and the garden
// gable are estimates.
const wide = 6.35,
  long = 11,
  eaves = 5.47,
  ridge = 7.75
const brick = coat('gault:#b9a67e'),
  red = coat('brick:#ab6e56'),
  slate = coat('slate:#74777c')
const look: Look = { brick, red, stone: '#b9a888', frame: '#3f5636' }
const green = '#40552f',
  blue = '#9ab2c1'
/** The wide door and the pair of windows over it. */
const door = { x: wide / 2, w: 3.7, head: 2.3, rise: 0.5 },
  panes = { half: 0.63, w: 0.68, low: 3.42, top: 5.16 }

type Gaps = { low?: Vec2[]; arch?: Vec2[]; high?: Vec2[] }
/** Bands of red brick at the levels of the photograph, and toothed corners. */
function dressings(k: Kit, w: number, { low = [], arch: spring = [], high = [] }: Gaps = {}) {
  course(k, w, -0.16, 0.36, red, low)
  course(k, w, 0.92, 0.08, red, low)
  course(k, w, 1.11, 0.08, red, low)
  course(k, w, 2.44, 0.22, red, spring)
  course(k, w, 3.42, 0.08, red, high)
  course(k, w, 3.61, 0.08, red, high)
  course(k, w, 4.94, 0.46, red, high)
  quoins(k, 0, 1, -0.16, eaves, red)
  quoins(k, w, -1, -0.16, eaves, red)
}
const gable: Vec2[] = [
  [0, eaves],
  [wide / 2, ridge],
  [wide, eaves],
]

function street(k: Kit) {
  const { x, w, head, rise } = door
  wall(k, [0, 0], [wide, 0], gable, look, {
    lights: [
      { x, w, low: 0.04, top: head, panes: 'open', head: 'none', deep: 0.16 },
      ...[-1, 1].map((s) => ({
        x: x + s * panes.half,
        w: panes.w,
        low: panes.low,
        top: panes.top,
        head: 'none' as const,
        panes: [1, 3] as [number, number],
        deep: 0.13,
      })),
    ],
    more: () => {
      const edge: Vec2 = [x - w / 2, x + w / 2]
      const pair: Vec2 = [x - panes.half - panes.w / 2, x + panes.half + panes.w / 2]
      dressings(k, wide, {
        low: [edge],
        arch: [[edge[0] - 0.3, edge[1] + 0.3]],
        high: [[pair[0] - 0.26, pair[1] + 0.26]],
      })
      // Boarded doors, two leaves with strap hinges.
      sheet(k, ...edge, 0, head, -0.15, '#2a2f33')
      for (const s of [-1, 1]) {
        k.at(x + (s * w) / 4, 0, -0.13, 0, () => {
          planks(k, [-w / 4 + 0.02, w / 4 - 0.02], [0.04, head - 0.05], 0, blue, { pitch: 0.17, dark: 0.68 })
          for (const y of [0.42, 1.16, 1.95])
            k.box(s * 0.32, y, 0.014, w / 2 - 0.72, 0.05, 0.014, dim(blue, 0.62))
        })
      }
      k.box(x, head - 0.03, -0.08, w, 0.07, 0.12, dim(blue, 0.8))
      k.box(x, -0.05, -0.02, w, 0.2, 0.18, 'concrete:#a39f94')
      k.box(x + 0.12, 1.16, -0.1, 0.05, 0.3, 0.06, '#2d3134')
      // Segmental arch, whose field is brick.
      arch(k, { x, w, sill: 0, head: head + rise, rise }, 0.29, red.tint, 0.02)
      for (const s of [-1, 1]) teeth(k, x + (s * w) / 2, s, 0, head, 0.11, red.tint, 0.002)
      // One pale curved head over both windows, below a red relieving arch.
      const both = pair[1] - pair[0]
      arch(k, { x, w: both, sill: 0, head: panes.top + 0.2, rise: 0.2 }, 0.09, '#e9e5da', 0.035)
      arch(k, { x, w: both + 0.18, sill: 0, head: panes.top + 0.29, rise: 0.22 }, 0.24, red.tint, 0.02)
      for (const s of [-1, 1]) {
        const jamb = x + s * (panes.half + panes.w / 2)
        teeth(k, jamb, s, panes.low, panes.top, 0.11, red.tint, 0.002)
        teeth(k, x + s * (panes.half - panes.w / 2), -s, panes.low, panes.top, 0.06, red.tint, 0.002)
      }
    },
  })
}

const model: BuildingDetail = {
  id: 'w170216452',
  name: 'The Studio',
  aliases: ['The Studio, Aylestone Road'],
  view: [1014.4, -962.6, 1005.2, -955.2, 3.6],
  wall: 'stock:#d2b679',
  roof: 'slate:#74777c',
  eaves,
  mass(k) {
    onSite(k, 'studio', () => {
      street(k)
      wall(k, [0, long], [0, 0], eaves, look, { more: (w) => dressings(k, w) })
      wall(k, [wide, 0], [wide, long], eaves, look, {
        lights: [
          { x: 3.4, w: 0.95, low: 0.08, top: 2.14, panes: 'open', head: 'none' },
          { x: 6.6, w: 1.1, low: 1.19, top: 2.34, head: 'none' },
        ],
        more: (w) => {
          const at: Vec2[] = [
            [2.9, 3.9],
            [6.02, 7.18],
          ]
          dressings(k, w, { low: at })
          k.at(3.4, 0, -0.09, 0, () =>
            planks(k, [-0.475, 0.475], [0.08, 2.14], 0, dim(blue, 0.9), { pitch: 0.16, dark: 0.68 })
          )
          downpipe(k, w - 0.7, eaves - 0.25, 0, '#2c3530')
        },
      })
      wall(k, [wide, long], [0, long], gable, look, {
        lights: [
          { x: wide / 2, w: 2.2, low: 0.08, top: 2.2, panes: [3, 1], head: 'none' },
          { x: wide / 2 - 0.5, w: 0.68, low: panes.low, top: panes.top, panes: [1, 3], head: 'none' },
          { x: wide / 2 + 0.5, w: 0.68, low: panes.low, top: panes.top, panes: [1, 3], head: 'none' },
        ],
        more: (w) =>
          dressings(k, w, {
            low: [[wide / 2 - 1.15, wide / 2 + 1.15]],
            high: [[wide / 2 - 0.95, wide / 2 + 0.95]],
          }),
      })
      roof(k, {
        u: [0, wide],
        v: [0, long],
        along: 'v',
        eaves,
        ridge,
        ends: ['gable', 'gable'],
        over: 0.34,
        verge: 0.42,
        cover: slate,
        crest: '#a3523c',
        board: green,
        gutter: '#2f3f28',
      })
      // Deep green board under both gutters.
      const pitch = (ridge - eaves) / (wide / 2)
      for (const u of [-0.3, wide + 0.3])
        k.box(u, eaves - 0.34 * pitch - 0.12, -long / 2, 0.04, 0.2, long + 0.8, green)
      for (const v of [2.5, 5.2, 7.5])
        rooflight(k, 1.42, eaves + 1.42 * pitch, v, -Math.PI / 2, Math.atan(pitch), 0.86, 1.3)
      // Aerial on the garden end.
      k.cyl(wide / 2, ridge + 0.95, -long - 0.3, 0.018, 0.018, 1.2, '#8f9598', 6)
      k.box(wide / 2, ridge + 1.45, -long - 0.3, 0.5, 0.025, 0.025, '#8f9598')
      if (k.scope === 'district') panel(k, 0.05, wide, -0.04, -0.039, 0, brick)
    })
    grounds(k, 'studio', {
      boards: '#8b8a63',
      paving: [
        {
          ring: [
            [-0.4, -2.2],
            [6.6, -2.2],
            [6.6, 0],
            [-0.4, 0],
          ],
          finish: 'asphalt:#8d8c89',
        },
      ],
    })
    return true
  },
}
export default model
