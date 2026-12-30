import {
  board,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  slope,
  wall,
  type Bands,
} from '../regional/gwydirParts'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { smallPanes } from '../regional/sixSixParts'
import { angels, tito } from './eastRoadStudios'
import type { BuildingDetail } from './types'

// 169 East Road, a low gault front between the pub and the flats at 168. The tattoo studio, its
// white script and the red small-paned windows are in the photographs of November 2017 and 2026.
// Keep the unreadable dark board of the right shop. The barber fittings follow the later listing.
// https://www.geograph.org.uk/photo/5312200 (JThomas, 18 February 2017)
// https://www.geograph.org.uk/photo/5708923 (N Chadwick, 12 November 2017)
// https://capturingcambridge.org/the-kite/east-road/170-east-road/ (photograph of 2026)
// The rear wall and its windows are estimates.
const brick: Bands = [[99, coat('gault:#8c7857')]]
const slates = coat('slate:#66686c')
const red = '#a81c2a',
  head = 'brick:#a5785a',
  glass = 'plateGlass:#b6cccb'
const eaves = 4.9,
  front = { run: 2.2, rise: 1.42 },
  rear = 4.4

const model: BuildingDetail = {
  id: 'w1038004143',
  name: '169 East Road',
  aliases: ['Blood of Angels Tattoo'],
  view: [1144.2, -151.6, 1136.6, -155.7, 2.6],
  mass(k, site) {
    onFront(k, site, 0, (s) => {
      const w = s.width,
        deep = 7
      const way = { ...opening(0.58, 0.84, 0.07, 2.32, 0.14), round: true },
        low = opening(2.5, 1.78, 0.78, 1.98, 0.1),
        first = opening(2.5, 1.7, 3.28, 4.5, 0.1),
        small = opening(5.5, 1.2, 3.28, 4.42, 0.1),
        shop = opening(5.5, 1.76, 0.05, 2.36, 0.3, '#2c2e31')
      wall(k, s, [0, 0], [w, 0], { tops: eaves, bands: brick, ops: [way, low, first, small, shop] }, () => {
        // Two upper lights cut through the red leaf beneath the fan.
        for (const x of [0.19, 0.97]) k.box(x, 1.195, -0.095, 0.06, 2.25, 0.09, red)
        k.box(0.58, 1.87, -0.095, 0.72, 0.06, 0.09, red)
        sheet(k, 0.22, 0.94, 1.9, 2.32, -0.128, glass)
        k.box(0.58, 0.51, -0.12, 0.7, 0.88, 0.045, red)
        k.box(0.58, 1.79, -0.12, 0.7, 0.1, 0.045, red)
        for (const x of [0.258, 0.902]) k.box(x, 1.345, -0.12, 0.056, 0.79, 0.045, red)
        k.box(0.58, 1.345, -0.12, 0.11, 0.79, 0.045, red)
        for (const x of [0.405, 0.755]) {
          sheet(k, x - 0.12, x + 0.12, 0.2, 0.81, -0.096, '#751522')
          sheet(k, x - 0.1, x + 0.106, 0.214, 0.79, -0.093, red)
        }
        sheet(k, 0.23, 0.93, 0.95, 1.74, -0.117, glass)
        k.box(0.896, 1.09, -0.08, 0.035, 0.1, 0.05, '#c8ac6c')
        k.box(0.58, -0.005, -0.05, 0.96, 0.17, 0.36, '#8f8a80')
        k.at(2.22, 0.08, -0.1, 0, () => angels(k))
        // Rays of the fanlight.
        for (const t of [-0.8, 0, 0.8])
          k.box(0.58 + 0.19 * Math.sin(t), 1.9 + 0.19 * Math.cos(t), -0.115, 0.022, 0.38, 0.02, red, 0, 0, -t)
        smallPanes(k, low, { frame: red, parts: 3, across: 2, rows: 4, glass })
        smallPanes(k, first, { frame: red, parts: 3, across: 2, rows: 4 })
        smallPanes(k, small, { frame: red, parts: 2, across: 2, rows: 4 })
        for (const o of [low, first, small]) {
          for (let i = 0; i < 12; i++) {
            const t = (i + 0.5) / 12 - 0.5
            k.box(o.x + t * (o.w + 0.2), o.top + 0.1, 0.008, (o.w + 0.2) / 12 - 0.012, 0.22, 0.03, i % 3 ? head : 'brick:#8d6a52', 0, 0, -t * 0.25)
          }
          k.box(o.x, o.low - 0.045, 0.02, o.w + 0.14, 0.08, 0.16, 'stone:#a49b8b')
        }
        k.box(2.5, 2.68, 0.05, 2.5, 0.72, 0.1, '#121314')
        board(k, 2.5, 2.68, 0.106, 2.46, 0.68, (c, W, H) => {
          c.fillStyle = '#121314'
          c.fillRect(0, 0, W, H)
          c.strokeStyle = '#e9e7e0'
          c.lineWidth = H * 0.025
          c.strokeRect(H * 0.06, H * 0.06, W - H * 0.12, H * 0.88)
          c.fillStyle = '#f0eee8'
          c.font = `700 ${Math.round(H * 0.66)}px "Rockwell","Courier New",Georgia,serif`
          c.fillText('TATTOO', W / 2, H * 0.53, W * 0.9)
        })
        board(
          k,
          0.72,
          3.75,
          0.012,
          1.12,
          1.1,
          (c, W, H) => {
            c.fillStyle = '#f1efe9'
            c.lineJoin = 'round'
            const line = (t: string, x: number, y: number, size: number) => {
              c.font = `italic 700 ${Math.round(H * size)}px "Brush Script MT","Segoe Script","URW Chancery L",cursive`
              c.fillText(t, W * x, H * y, W * 0.94)
            }
            line('Blood', 0.45, 0.2, 0.36)
            line('of', 0.55, 0.47, 0.2)
            line('Angels', 0.52, 0.74, 0.36)
          },
          { clear: true, scale: 320 }
        )
        // Framed print beside the window.
        k.box(3.92, 1.4, 0.025, 0.78, 1.2, 0.05, red)
        k.box(3.92, 1.4, 0.055, 0.66, 1.08, 0.012, '#d9d5cb')
        k.box(3.92, 1.45, 0.064, 0.4, 0.7, 0.008, '#8f3a35')
        k.box(3.92, 1.45, 0.07, 0.3, 0.56, 0.006, '#d8c9b2')
        // Small shop with its door on the right.
        const frame = '#4a4f57'
        sheet(k, 4.62, 5.6, 0.45, 2.3, -0.285, glass)
        k.box(5.11, 0.25, -0.26, 0.98, 0.42, 0.08, frame)
        for (const x of [4.66, 5.6, 6.34]) k.box(x, 1.2, -0.25, 0.07, 2.3, 0.1, frame)
        k.box(5.5, 2.31, -0.25, 1.7, 0.09, 0.1, frame)
        k.box(5.97, 0.55, -0.27, 0.68, 1, 0.05, '#7f8b97')
        k.box(5.97, 2.16, -0.27, 0.68, 0.22, 0.05, '#7f8b97')
        for (const x of [5.675, 6.265]) k.box(x, 1.55, -0.27, 0.09, 1, 0.05, '#7f8b97')
        sheet(k, 5.72, 6.22, 1.05, 2.05, -0.27, glass)
        k.at(5.5, 0.07, -0.285, 0, () => tito(k))
        k.box(5.97, 0.6, -0.242, 0.48, 0.62, 0.01, '#6f7a86')
        k.box(5.72, 1.0, -0.21, 0.03, 0.24, 0.04, 'metal:#c2c0b8')
        k.box(5.5, 0.02, -0.15, 1.8, 0.1, 0.36, '#8f8a80')
        k.box(5.5, 2.68, 0.07, 1.92, 0.54, 0.16, '#33363b')
        k.box(5.5, 2.97, 0.09, 1.98, 0.05, 0.22, 'metal:#6c7074')
        for (const x of [4.56, 6.44]) k.box(x, 1.2, 0.03, 0.1, 2.4, 0.08, '#33363b')
        k.box(0.42, 2.72, 0.05, 0.2, 0.26, 0.1, '#dfe1e2')
        pipe(k, 4.3, 0.05, 4.75)
        k.box(w / 2, eaves - 0.16, 0.012, w, 0.075, 0.05, coat('gault:#b09a70').tint)
      })
      // The side walls close the attic towards the lower roofs behind the pub.
      const line = (from: number, to: number): [number, number][] => {
        const at = (d: number) =>
          d <= front.run ? eaves + (front.rise * d) / front.run : eaves + front.rise - ((d - front.run) * (eaves + front.rise - rear)) / (deep - front.run)
        return [0, front.run, deep].map((d): [number, number] => [Math.abs(d - from), at(d)]).sort((a, b) => a[0] - b[0]).filter(([x]) => x <= Math.abs(to - from))
      }
      wall(k, s, [w - 0.02, 0], [w - 0.02, -deep], { tops: line(0, deep), bands: brick })
      wall(k, s, [0.02, -deep], [0.02, 0], { tops: line(deep, 0), bands: brick })
      const back = [opening(1.6, 0.9, 3.55, 4.25, 0.1), opening(4.6, 0.9, 3.55, 4.25, 0.1)]
      wall(k, s, [w, -deep], [0, -deep], { tops: rear, bands: brick, ops: back }, () => {
        for (const o of back) sash(k, o, { lights: 1 })
      })
      pitch(k, s, [0, 0], [w, 0], { eaves, ...front, out: 0.16, paint: slates, trim: '#2a2b2d' })
      const top = eaves + front.rise
      const corner = (x: number, y: number, z: number): Point => [x, y, z]
      slope(
        k,
        s,
        [
          corner(w, rear - 0.05, -deep - 0.12),
          corner(0, rear - 0.05, -deep - 0.12),
          corner(0, top, -front.run),
          corner(w, top, -front.run),
        ],
        slates,
        rear
      )
      k.box(w / 2, rear - 0.1, -deep - 0.14, w, 0.1, 0.12, '#2a2b2d')
      ridge(k, [0, top, -front.run], [w, top, -front.run])
      // Two roof lights in the front slope.
      const tilt = Math.atan2(front.rise, front.run)
      for (const x of [1.95, 5.2])
        k.at(x, eaves + front.rise * 0.52, -front.run * 0.52, 0, () => {
          k.box(0, 0.04, 0, 0.72, 0.08, 0.86, 'metal:#54585c', tilt)
          k.box(0, 0.07, 0.02, 0.58, 0.06, 0.7, 'glass:#8b9aa5', tilt)
        })
    })
    return true
  },
}
export default model
