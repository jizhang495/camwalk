import type { Vec2 } from '../../geo'
import { sheet } from '../regional/homeFinish'
import {
  dressUpper,
  film,
  front,
  iron,
  less,
  lowBack,
  lowFront,
  rearRange,
  slates,
  weathered,
  white,
} from '../regional/millRoad294'
import { barbers } from '../regional/millRoadEastPlan'
import { boards, cover, forecourt, holeOf, joinery, plotAt, type Light } from '../regional/millRoadEastParts'
import { bar, opening, painted, pipe, rect, slope, wall } from '../regional/millRoadWork'
import { letters, shopfront } from '../regional/romseyShopParts'
import type { BuildingDetail } from './types'

// 294 Mill Road, the western half: a white shop box, the bay above it, the door of
// 294B and the tall gable over the fence beside the Royal Standard.
// Measured in the view of 30 August 2021, whose source stands in
// ../regional/millRoad294.ts. The shop held a care agency then.
const blue = '#2b9cc0',
  orange = '#dd9048',
  paint = painted('#e6e3dc')

const model: BuildingDetail = {
  id: 'w134111531',
  name: '294 Mill Road, west part',
  partOf: 'w134111544',
  view: [2210.6, 764.4, 2219, 773, 3.4],
  wall: 'gault:#ab9b76',
  roof: slates,
  eaves: less.eaves,
  tenantUnverified: true,
  mass(k, site) {
    plotAt(k, site, ...barbers.front, barbers.level, (plot) => {
      const { floor } = plot
      const [a, b] = [5.03, 9.76]
      forecourt(k, [a - 0.4, 11.4], [-2.9, less.front])
      // Bay over the shop: two sashes in front and one across its corner.
      const bay: Vec2[] = [
        [a, 0.85],
        [7.5, 0.85],
        [8.04, less.front],
        [b, less.front - 0.05],
      ]
      const sash = (x: number, w: number, seed: number): Light => ({ x, w, low: 3.88, top: 5.26, bars: [0.66], seed })
      for (const [i, wins, corners] of [
        [0, [sash(0.72, 0.74, 1), sash(1.76, 0.8, 3)], [1, -1]],
        [1, [sash(0.4, 0.62, 4)], []],
        [2, [sash(0.92, 0.88, 2)], [-1]],
      ] as [number, Light[], (1 | -1)[]][])
        wall(plot, {
          p: bay[i],
          q: bay[i + 1],
          tops: less.eaves,
          // Over the door the white paint reaches a little higher.
          from: i === 2 ? 3.55 : 3.4,
          paint: front,
          holes: wins.map(holeOf),
          dress: (w) => dressUpper(k, w, wins, corners, less.eaves),
        })
      // Shop box.
      const [s0, s1, s2, s3] = barbers.shop
      const step = Math.max(0.02, floor(6.4, -0.4) + 0.03)
      const head = 2.72,
        top = 3.4
      const common = {
        floor: step,
        head,
        top,
        frame: '#c9c9c6',
        fascia: white,
        riser: '#e3e1da',
        sill: 0.5,
        stock: 'none',
        room: '#6f7272',
      } as const
      const foot = plot.foot(s0, s2)
      const vinyl = (l: number, r: number) =>
        film(k, l, r, [
          [step + 0.6, step + 1.8, blue],
          [step + 1.83, step + 2.03, orange],
          [head - 0.26, head - 0.08, '#b5683a'],
        ])
      wall(plot, {
        p: s0,
        q: s1,
        tops: top,
        from: head + 0.5,
        paint,
        dress: (w) => {
          shopfront(k, {
            ...common,
            foot,
            span: [0.02, w],
            units: [
              { w: 0.14, kind: 'solid', paint: '#e3e1da' },
              { w: 2.45, kind: 'glass', plain: true },
            ],
          })
          vinyl(0.22, w - 0.1)
          letters(k, 'WE SPECIALISE IN', [1.35, step + 1.93, 0.0], [1.5, 0.15], ['transparent', '#f4f1ea'], { height: 0.8 })
          // Panels of small print, too small to read from the street.
          for (const x of [0.62, 1.98])
            for (let i = 0; i < 7; i++)
              k.box(x + (i % 3) * 0.03, step + 1.6 - i * 0.12, 0, 0.44 - (i % 3) * 0.06, 0.028, 0.008, '#cfe4ea')
          k.box(1.33, step + 1.2, 0, 0.36, 0.4, 0.01, '#e9ecec')
          k.box(1.33, step + 1.27, 0.006, 0.26, 0.2, 0.01, blue)
          k.box(1.33, step + 0.84, 0, 0.34, 0.2, 0.01, orange)
          letters(k, 'Profad Care Agency', [1.32, 3.17, 0.152], [1.4, 0.2], ['transparent', '#6a7076'], {
            weight: 400,
            height: 0.86,
          })
          k.box(0.33, 3.14, 0.146, 0.36, 0.22, 0.012, blue)
          k.box(0.33, 3.07, 0.153, 0.36, 0.05, 0.012, '#e9f2f4')
          letters(k, 'Profad', [0.33, 2.94, 0.152], [0.42, 0.15], ['transparent', '#3d4348'], { height: 0.9 })
          k.box(2.33, 3.17, 0.146, 0.36, 0.14, 0.012, '#563a6c')
        },
      })
      wall(plot, {
        p: s1,
        q: s2,
        tops: top,
        from: head + 0.5,
        paint,
        dress: (w) => {
          shopfront(k, { ...common, foot, span: [0, w], units: [{ w: 1, kind: 'glass', plain: true }] })
          vinyl(0.1, w - 0.1)
          for (let i = 0; i < 7; i++)
            k.box(w / 2, step + 1.6 - i * 0.12, 0, 0.55, 0.028, 0.008, '#cfe4ea')
          k.box(w / 2, 3.08, 0.148, 0.5, 0.42, 0.012, blue)
          k.box(w / 2, 2.95, 0.156, 0.5, 0.1, 0.012, '#e9f2f4')
        },
      })
      wall(plot, {
        p: s2,
        q: s3,
        tops: top,
        paint,
        dress: (w) => k.box(w / 2, (head + top) / 2, 0.06, w, top - head, 0.12, white),
      })
      k.box((s0[0] + s1[0]) / 2, foot / 2 + 0.07, -s0[1] + 0.05, s1[0] - s0[0], 0.18 - foot, 0.11, '#2b2a2c')
      for (const [p, q] of [
        [s1, s2],
        [s2, s3],
      ])
        bar(k, [p, foot / 2 + 0.07], [q, foot / 2 + 0.07], 0.11, 0.18 - foot, '#2b2a2c')
      // Lead roof of the shop round the foot of the bay.
      const leads = '#47494b',
        edge = top + 0.05,
        rise = 3.62
      cover(
        k,
        [
          [s0[0], -0.24, edge],
          [s1[0] + 0.1, -0.24, edge],
          [7.5, 0.87, rise],
          [s0[0], 0.87, rise],
        ],
        leads
      )
      cover(
        k,
        [
          [s1[0] + 0.1, -0.24, edge],
          [s2[0] + 0.2, s2[1] - 0.1, edge],
          [8.04, less.front, rise],
          [7.5, 0.87, rise],
        ],
        leads
      )
      cover(
        k,
        [
          [s2[0] + 0.2, s2[1] - 0.1, edge],
          [s3[0] + 0.12, s3[1], edge],
          [8.04, less.front + 0.02, rise],
        ],
        leads
      )
      // White wall with the door of 294B.
      const flat = Math.max(0.02, floor(9, 1.1) + 0.03)
      const door = opening(0.62, 0.86, flat, 2.82, 0.14)
      wall(plot, {
        p: [s3[0], less.front],
        q: [b, less.front - 0.05],
        tops: 3.55,
        paint,
        holes: [door],
        dress: (w) => {
          const z = -0.1
          k.box(door.x, (flat + 2.82) / 2, z - 0.03, 0.86, 2.82 - flat, 0.02, '#4d565c')
          for (const s of [-1, 1]) k.box(door.x + s * 0.4, (flat + 2.82) / 2, z, 0.07, 2.82 - flat, 0.07, white)
          k.box(door.x, 2.28, z, 0.8, 0.08, 0.07, white)
          k.box(door.x, 2.79, z, 0.8, 0.07, 0.07, white)
          k.box(door.x, 2.54, z - 0.01, 0.72, 0.42, 0.02, '#dfe1dd')
          letters(k, '294 B', [door.x, 2.54, z + 0.012], [0.44, 0.17], ['transparent', '#3a3d40'], { height: 0.9 })
          k.box(door.x, flat + 1.74, z - 0.01, 0.7, 0.78, 0.02, blue)
          k.box(door.x, flat + 1.62, z + 0.004, 0.42, 0.3, 0.01, '#23262b')
          k.box(door.x, flat + 0.68, z - 0.01, 0.7, 1.2, 0.02, orange)
          for (let i = 0; i < 6; i++)
            k.box(door.x, flat + 1.12 - i * 0.12, z + 0.003, 0.44 - (i % 2) * 0.1, 0.03, 0.008, '#f3e6d6')
          k.box(door.x - 0.31, flat + 1.05, z + 0.05, 0.03, 0.3, 0.05, 'metal:#c0c2c1')
          k.box(door.x, flat - 0.05, 0.0, 0.9, 0.1, 0.3, 'stone:#a49e93')
          // Meter box, a camera and the plinth.
          k.box(w - 0.14, 2.86, 0.07, 0.2, 0.34, 0.14, '#d9d5c8')
          k.box(w - 0.18, 3.35, 0.13, 0.14, 0.1, 0.24, '#b9bcbb')
          k.box(w - 0.12, 0.06, 0.03, 0.24, 0.2, 0.06, '#2b2a2c')
        },
      })
      // Gable over the yard of the public house.
      const reach = less.back - less.front
      const small: Light = { x: 4.72, w: 0.56, low: 4.15, top: 5.15, bars: [0.55], seed: 6 }
      wall(plot, {
        p: [b, less.front - 0.05],
        q: [b + 0.06, less.back],
        tops: [
          [0, less.eaves],
          [less.mid - less.front, less.ridge],
          [reach + 0.05, less.eaves + 0.02],
        ],
        paint: weathered,
        holes: [holeOf(small)],
        dress: (w) => {
          joinery(k, small, white)
          k.box(small.x, small.low - 0.05, 0.02, 0.7, 0.09, 0.16, 'stone:#8f8775')
          const mid = less.mid - less.front
          // Slates over the edge of the brick.
          for (const [x0, y0, x1, y1] of [
            [-0.12, less.eaves - 0.07, mid, less.ridge],
            [mid, less.ridge, w + 0.12, less.eaves - 0.07],
          ])
            k.box(
              (x0 + x1) / 2,
              (y0 + y1) / 2 - 0.02,
              0.03,
              Math.hypot(x1 - x0, y1 - y0),
              0.055,
              0.09,
              '#3f4247',
              0,
              0,
              Math.atan2(y1 - y0, x1 - x0)
            )
          // Rainwater pipe from the front gutter, the aerial and lamps.
          pipe(k, 0.32, floor(b + 0.3, 1.8), less.eaves - 0.3, iron, 0.05)
          k.rod(0.32, less.eaves - 0.3, 0.075, -0.1, less.eaves - 0.04, 0.1, 0.05, iron, 8)
          k.rod(mid + 0.05, 6.75, 0.16, mid + 0.05, 9.9, 0.16, 0.018, 'metal:#7f8385', 5)
          for (const y of [6.8, 7.15]) k.box(mid + 0.05, y, 0.08, 0.3, 0.035, 0.18, '#3c3f42')
          k.box(3.4, 2.38, 0.09, 0.12, 0.2, 0.18, '#25282b')
          k.box(w - 0.3, 3.05, 0.07, 0.2, 0.22, 0.14, '#c9c6ba')
          // A patch of white paint by the old lean-to.
          sheet(k, 1.42, 1.55, 2.05, 3.35, 0.006, '#cbc6ba')
        },
      })
      wall(plot, { p: [b + 0.06, less.back], q: [8.7, less.back], tops: less.eaves, paint: weathered })
      // Its upper part runs on over the slates of the range in the yard.
      wall(plot, { p: [8.7, less.back], q: [7, less.back], tops: less.eaves, from: 4.6, paint: weathered })
      // Slates of the main roof and of the bay.
      const out = 0.16
      slope(plot, rect(8.0, b + 0.08, less.front - out, less.mid), lowFront, slates)
      const meet = 2.75,
        joint = less.eaves + 0.58 * (meet - less.front),
        lean = (joint - less.eaves) / (meet - 0.7)
      slope(plot, rect(a, 8.0, meet, less.mid), lowFront, slates)
      slope(plot, [[a, 0.7], [7.56, 0.7], [8.0, meet], [a, meet]], [0, lean, less.eaves - lean * 0.7], slates)
      cover(
        k,
        [
          [7.56, 0.7, less.eaves + 0.005],
          [8.17, less.front - 0.14, less.eaves - 0.06],
          [8.0, meet, joint + 0.005],
        ],
        '#54575b'
      )
      slope(plot, rect(a, b + 0.1, less.mid, less.back + out), lowBack, slates)
      k.rod(a, less.ridge + 0.02, -less.mid, b + 0.1, less.ridge + 0.02, -less.mid, 0.085, '#4a4d52', 6)
      bar(
        k,
        [[b + 0.1, less.back + 0.13], less.eaves - 0.05],
        [[8.6, less.back + 0.13], less.eaves - 0.05],
        0.11,
        0.1,
        iron
      )
      // West side of the range in the yard.
      const r = rearRange
      const lights: Light[] = [
        { x: 1.3, w: 0.8, low: 3.3, top: 4.4, bars: [0.55], seed: 1 },
        { x: 3.8, w: 0.8, low: 3.3, top: 4.4, bars: [0.55], seed: 2 },
        { x: 3.8, w: 1.0, low: 1, top: 2.2, lights: [1, 1], seed: 4 },
      ]
      wall(plot, {
        p: [8.7, less.back],
        q: [8.66, 13.3],
        tops: r.eaves - 0.2,
        paint: weathered,
        holes: lights.map(holeOf),
        dress: (w) => {
          lights.forEach((o) => joinery(k, o, white))
          k.box(w / 2, r.eaves - 0.32, 0.14, w, 0.1, 0.12, iron)
        },
      })
      // Blue gate and a tall weathered fence along the yard.
      const [g0, g1] = barbers.gate
      boards(plot, g0, g1, 1.95, '#2f5fb4', 0.11)
      const [f0, f1] = barbers.fence
      boards(plot, f0, f1, 1.9, '#958d80', 0.15)
      for (const v of [f0[1], 4.2, 7, 9.8, f1[1] - 0.05]) {
        const y = floor(f0[0], v)
        k.box(f0[0] + 0.02, y + 0.95, -v, 0.1, 1.94, 0.1, '#6d675d')
      }
    })
    return true
  },
}
export default model
