import { blade, board, flat, shopHole } from '../regional/eastRoadParts'
import { axes } from '../regional/quaysidePlan'
import { box, eachWall, iron, walling, type Light } from '../regional/tramYardParts'
import { tesco } from './eastRoadMarket'
import type { BuildingDetail } from './types'

// 172 East Road, unit 1: a flat-roofed shop between 174 and the white corner.
// Only its north-east end is seen, at the edge of a view of 2026: a brown brick
// side, a deep pale band below the roof, a dark strip of windows, a pale band
// under it, a white canopy and the sign of the shop.
// https://capturingcambridge.org/the-kite/east-road/171-174-east-road/
// N Chadwick’s view of 19 April 2015 has a corner of the front.
// https://www.geograph.org.uk/photo/4813193
// The rest of the front, the back and the sides are estimates. The flat roof at
// 7.1 m follows the Environment Agency survey of 2019.
const brick = 'gault:#9b8464',
  top = 7.2,
  upper = 'enamel:#c3cfd3',
  lower = 'enamel:#b4c6bf',
  dark = 'enamel:#2b2f31',
  frame = '#dcdcd6'

const model: BuildingDetail = {
  id: 'w171152276',
  name: '172 East Road, unit 1',
  view: [1125, -115.2, 1113.6, -121.9, 4],
  wall: 'stock:#c5b294',
  roof: 'matte:#5b5d5f',
  roofRise: 0,
  eaves: 7.1,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const f = axes(p[0], p[1])
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = ground(w / 2)
      if (i === 0) {
        const [l, r] = [0.45, w - 0.45],
          n = 8,
          each = (r - l) / n
        walling(k, box(0, base, w, top), brick, [
          shopHole({
            glass: 'plateGlass:#b6cccb',
            l: l + 0.05,
            foot: g + 0.03,
            top: g + 2.7,
            paint: dark,
            deep: 0.2,
            bays: [
              { w: 3.55, stall: 0.35, lights: 2 },
              { w: 0.3, kind: 'panel', paint: '#d6d6d0' },
              { w: 3.55, stall: 0.35, lights: 2 },
              { w: 0.3, kind: 'panel', paint: '#d6d6d0' },
              { w: 2.5, kind: 'door', transom: 2.25 },
              { w: 0.3, kind: 'panel', paint: '#d6d6d0' },
              { w: 3.55, stall: 0.35, lights: 2 },
              { w: 0.3, kind: 'panel', paint: '#d6d6d0' },
              { w: w - 0.9 - 0.1 - 14.35, stall: 0.35, lights: 2 },
            ],
          }),
          ...Array.from(
            { length: n },
            (_, j): Light => ({
              x: l + (j + 0.5) * each,
              sill: g + 4.42,
              w: each - 0.04,
              h: 1.38,
              deep: 0.1,
              leaves: 2,
              rails: [0.68],
              paint: j % 3 === 1 ? '#c9cdc9' : dark,
            })
          ),
        ])
        k.at(0, g + 0.075, -0.23, 0, () => tesco(k, w))
        // White canopy over a dark fascia.
        board(k, l, r, g + 2.72, g + 3.3, 0.14, 'matte:#4c4845')
        k.box(w / 2, g + 3.38, 0.4, w - 0.4, 0.14, 0.8, '#dedfdb')
        k.box(w / 2, g + 3.29, 0.4, w - 0.5, 0.04, 0.72, '#b9bab6')
        // Bands of panels above and below the windows.
        for (const [low, high, tint] of [
          [g + 3.5, g + 4.38, lower],
          [g + 5.84, top - 0.08, upper],
        ] as const)
          for (let j = 0; j < n; j++)
            board(k, l + j * each + 0.012, l + (j + 1) * each - 0.012, low, high, 0.06, tint)
        k.box(w / 2, top + 0.03, -0.02, w + 0.06, 0.1, 0.36, iron)
        k.cyl(w - 0.22, (g + 6.6) / 2, 0.08, 0.05, 0.05, 6.6 - g, iron, 7)
        blade(
          k,
          w - 1.1,
          g + 3.05,
          [0.95, 0.62],
          0.85,
          '#e8e9e6',
          [
            { text: 'TESCO', y: 0.16, h: 0.2, ink: '#c0272d' },
            { text: 'express', y: -0.02, h: 0.17, ink: '#2a4f93', font: 'Georgia,serif' },
          ],
          { back: '#d5d7d5' }
        )
        for (const s of [-1, 1])
          k.box(w - 1.1 + s * 0.057, g + 2.83, 1.325, 0.012, 0.14, 0.88, 'enamel:#2f5fae')
      } else {
        const lights: Light[] =
          i === 2
            ? [2.5, 6.2, 9.9, 13.6, 17].map((x) => ({
                x,
                sill: g + 4.2,
                w: 1.6,
                h: 1.2,
                leaves: 2,
                paint: frame,
                ledge: 'stone:#b9b1a0',
              }))
            : []
        walling(k, box(0, base, w, top), brick, lights)
        k.box(w / 2, top + 0.03, -0.1, w + 0.04, 0.1, 0.26, 'metal:#8d9499')
        if (i === 2) {
          // Delivery door.
          k.box(4.4, g + 1.35, 0.03, 2.6, 2.7, 0.06, 'enamel:#7d8486')
          for (let j = 1; j < 9; j++) k.box(4.4, g + j * 0.3, 0.065, 2.56, 0.02, 0.02, 'enamel:#6a7072')
        }
      }
    })
    flat(k, f, p.map(f.local), top - 0.08)
    // Plant near the back, low enough to be hidden from the street.
    const [x, z] = f.map([8, 13])
    k.box(x, top + 0.35, z, 1.6, 0.8, 1.1, 'metal:#a5aaab', 0, -0.95)
    return true
  },
}
export default model
