import type { Vec2 } from '../../geo'
import {
  dressUpper,
  front,
  high,
  highBack,
  highFront,
  iron,
  leadCheek,
  rearRange,
  slates,
  weathered,
  white,
} from '../regional/millRoad294'
import { hairCare, stylingChair } from '../regional/millTenisonDisplays'
import { counter, lining } from './displayJoinery'
import { barbers } from '../regional/millRoadEastPlan'
import { cover, forecourt, holeOf, joinery, plotAt, type Light } from '../regional/millRoadEastParts'
import { bar, painted, pipe, rect, slope, stack, wall } from '../regional/millRoadWork'
import { letters, shopfront } from '../regional/romseyShopParts'
import type { BuildingDetail } from './types'

// 294 Mill Road, the eastern half with the barber, and the range in the yard.
// The front was measured in the view of 30 August 2021, whose source stands in
// ../regional/millRoad294.ts. Roof heights follow the 2019 survey. The yard side is
// hidden from the street, so its openings are estimates.
const purple = '#7d5794',
  fascia = '#cf4657'

const model: BuildingDetail = {
  id: 'w134111544',
  name: '294 Mill Road',
  view: [2221.4, 762.2, 2223.4, 773, 3.6],
  wall: 'gault:#ab9b76',
  roof: slates,
  eaves: high.eaves,
  tenantUnverified: true,
  mass(k, site) {
    plotAt(k, site, ...barbers.front, barbers.level, (plot) => {
      const { floor } = plot
      const wide = 5.03
      forecourt(k, [0, wide + 0.4], [-2.9, 0.1])
      const step = Math.max(0.02, floor(3.6, -0.4) + 0.03)
      const wins: Light[] = [
        [1.5, 0.78, 1],
        [2.47, 0.78, 4],
        [4.05, 0.86, 2],
      ].map(([x, w, seed]) => ({ x, w, low: 3.88, top: 5.24, bars: [0.66], seed }))
      wall(plot, {
        p: [0, 0],
        q: [wide, 0],
        tops: high.eaves,
        from: 3.4,
        paint: front,
        holes: wins.map(holeOf),
        dress: (w) => {
          dressUpper(k, w, wins, [1, -1], high.eaves)
          // Alarm box between the windows.
          k.box(3.2, 4.72, 0.06, 0.24, 0.34, 0.12, '#b9bcbb')
        },
      })
      // Shop: a wide window, the door and a narrow window in purple joinery.
      wall(plot, {
        p: [0, 0],
        q: [wide, 0],
        tops: 3.4,
        from: 3.3,
        paint: painted(white),
        dress: (w) => {
          const foot = plot.foot([0, 0], [w, 0])
          shopfront(k, {
            span: [0.1, w - 0.02],
            floor: step,
            foot,
            head: 2.75,
            top: 3.32,
            frame: purple,
            fascia,
            sill: 0.55,
            transom: 2.32,
            room(k, width, h) {
              k.at(width / 2, 0, 0, 0, () => lining(k, width - 0.08, h, 4.9, '#ad9981', '#776a61'))
              // Reflected light behind the portrait strip. Chairs and seating inferred.
              for (const [i, x] of [0.81, 2.21, 3.61].entries())
                k.at(x, 0, -4.85, 0, () => stylingChair(k, true, i % 2 ? 0.6 : -0.19))
              k.at(0.23, 0, -1.52, Math.PI / 2, () => hairCare(k, true))
              k.at(2.4, 0, -1.79, 0, () => counter(k, 1.19, '#482e33', '#a4754b'))
              // A short padded bench inside the window, facing the mirrors.
              k.box(1.52, 0.23, -0.49, 2.03, 0.46, 0.52, '#38292b')
              for (const x of [0.84, 1.52, 2.2]) {
                k.box(x, 0.48, -0.53, 0.67, 0.1, 0.47, '#753b47')
                k.box(x, 0.72, -0.24, 0.67, 0.48, 0.11, '#753b47', 0.15)
              }
              k.box(3.59, 0.008, -0.58, 0.89, 0.016, 0.8, '#38333a')
            },
            units: [
              { w: 0.16, kind: 'solid' },
              { w: 2.85, kind: 'glass' },
              { w: 0.95, kind: 'door', paint: '#9da0a2' },
              { w: 0.6, kind: 'glass' },
              { w: 0.2, kind: 'solid' },
            ],
          })
          letters(k, 'Barber', [2.35, 3.05, 0.152], [2, 0.5], ['transparent', '#1b1717'], {
            font: 'Brush Script MT,Segoe Script,cursive',
            height: 0.86,
            tracking: 0,
          })
          // Row of portraits behind the top of the window.
          k.box(1.68, 2.53, -0.06, 2.6, 0.32, 0.01, '#3a3436')
          for (let i = 0; i < 9; i++) {
            k.box(0.5 + i * 0.295, 2.52, -0.05, 0.2, 0.25, 0.01, ['#a77f68', '#7f5a48', '#c39a7f'][i % 3])
            k.box(0.5 + i * 0.295, 2.63, -0.044, 0.18, 0.08, 0.01, ['#2a2320', '#4b3a2c', '#1f1b1a'][i % 3])
          }
          k.box(w / 2, foot / 2 + 0.06, 0.05, w, 0.14 - foot, 0.13, '#26242a')
          // Barber's pole.
          k.rod(0.12, 3.22, 0.1, 0.12, 3.22, 0.36, 0.025, 'metal:#b8bcbf', 6)
          k.cyl(0.12, 3.22, 0.36, 0.085, 0.085, 0.62, '#e9e7e2', 12)
          for (let i = 0; i < 14; i++) {
            const t = (i / 14) * 2 * Math.PI * 1.5
            for (const [turn, tint] of [
              [0, '#b7283a'],
              [Math.PI, '#2f4d92'],
            ] as const)
              k.box(
                0.12 + 0.083 * Math.sin(t + turn),
                2.94 + i * 0.043,
                0.36 + 0.083 * Math.cos(t + turn),
                0.062,
                0.07,
                0.012,
                tint,
                0,
                t + turn
              )
          }
          for (const y of [2.89, 3.55]) k.cyl(0.12, y, 0.36, 0.1, 0.1, 0.06, 'metal:#c5c8ca', 12)
          k.ball(0.12, 3.67, 0.36, 0.1, 0.1, 0.1, '#eeeae0')
        },
      })
      cover(
        k,
        [
          [0, -0.24, 3.37],
          [wide, -0.24, 3.37],
          [wide, 0.02, 3.46],
          [0, 0.02, 3.46],
        ],
        '#4b5057'
      )
      const flank: Vec2[] = [
        [0, high.eaves],
        [high.mid, high.ridge],
        [high.back, high.eaves],
      ]
      wall(plot, { p: [0.05, high.back], q: [0, 0], tops: flank, paint: weathered })
      // Return beside the lower half: old white paint on brick over the shop.
      wall(plot, { p: [wide, 0], q: [wide, 1.5], tops: high.eaves, from: 3.3, paint: painted('#d9d4c9') })
      leadCheek(k, wide)
      wall(plot, { p: [1.2, high.back], q: [0.05, high.back], tops: high.eaves, paint: weathered })
      // Its upper part runs on over the slates of the range in the yard.
      wall(plot, { p: [2.6, high.back], q: [1.2, high.back], tops: high.eaves, from: 4.9, paint: weathered })
      const out = 0.16
      slope(plot, rect(-0.03, wide + 0.05, -out, high.mid), highFront, slates)
      slope(plot, rect(-0.03, wide + 0.05, high.mid, high.back + out), highBack, slates)
      k.rod(-0.03, high.ridge + 0.02, -high.mid, wide + 0.06, high.ridge + 0.02, -high.mid, 0.085, '#4a4d52', 6)
      bar(k, [[1.3, high.back + 0.12], high.eaves - 0.04], [[0, high.back + 0.12], high.eaves - 0.04], 0.11, 0.1, iron)
      stack(k, 0.35, high.mid, 0.6, 0.95, 7.6, 9.35, weathered, { count: 2, tint: '#a8674a', high: 0.4 })

      // Range in the yard, one roof over both halves of the plan.
      const r = rearRange,
        rear = 13.6
      const [e, w] = [1.3, 8.66]
      const lights: Light[] = [
        { x: 1.4, w: 0.85, low: 3.3, top: 4.6, bars: [0.65], seed: 1 },
        { x: 3.6, w: 0.85, low: 3.3, top: 4.6, bars: [0.65], seed: 2 },
        { x: 1.4, w: 0.95, low: 0.95, top: 2.3, bars: [0.7], seed: 5 },
      ]
      wall(plot, {
        p: [e + 0.1, rear],
        q: [e - 0.1, high.back],
        tops: r.eaves,
        paint: weathered,
        holes: lights.map(holeOf),
        dress: () => lights.forEach((o) => joinery(k, o, white)),
      })
      wall(plot, {
        p: [w, rear - 0.3],
        q: [e + 0.1, rear],
        tops: [
          [0, r.ridge - r.steep * (w - r.at)],
          [w - r.at, r.ridge],
          [w - e - 0.1, r.ridge - r.steep * (r.at - e - 0.1)],
        ],
        paint: weathered,
      })
      const [front0, end] = [5.4, rear + 0.1]
      slope(plot, rect(e - 0.15, r.at, front0, end), [r.steep, 0, r.ridge - r.steep * r.at], slates)
      slope(plot, rect(r.at, w + 0.15, front0, end), [-r.steep, 0, r.ridge + r.steep * r.at], slates)
      k.rod(r.at, r.ridge + 0.02, -front0, r.at, r.ridge + 0.02, -end, 0.08, '#4a4d52', 6)
      const drip = r.ridge - r.steep * (r.at - e + 0.12)
      bar(k, [[e - 0.17, end], drip], [[e - 0.17, high.back], drip], 0.11, 0.1, iron)
      // Lower room at the back of the yard, outside the mapped outline.
      const { u, v } = barbers.wing,
        low = barbers.wing.high,
        c = (u[0] + u[1]) / 2,
        top = low + 0.6 * (c - u[0])
      wall(plot, { p: [u[0], v[1]], q: [u[0], v[0]], tops: low, paint: weathered })
      const window: Light = { x: 1.9, w: 1.1, low: 1, top: 2.25, lights: [1, 1], seed: 3 }
      wall(plot, {
        p: [u[1], v[0]],
        q: [u[1], v[1]],
        tops: low,
        paint: weathered,
        holes: [holeOf(window)],
        dress: () => joinery(k, window, white),
      })
      wall(plot, {
        p: [u[1], v[1]],
        q: [u[0], v[1]],
        tops: [
          [0, low],
          [c - u[0], top],
          [u[1] - u[0], low],
        ],
        paint: weathered,
      })
      const turn = 0.6
      slope(plot, rect(u[0] - 0.14, c, v[0] - 0.1, v[1] + 0.1), [turn, 0, top - turn * c], slates)
      slope(plot, rect(c, u[1] + 0.14, v[0] - 0.1, v[1] + 0.1), [-turn, 0, top + turn * c], slates)
      k.rod(c, top + 0.02, -v[0], c, top + 0.02, -v[1] - 0.1, 0.08, '#4a4d52', 6)
      k.at(0.12, 0, 0, 0, () => pipe(k, 0, 3.45, high.eaves - 0.05, iron, 0.045))
    })
    return true
  },
}
export default model
