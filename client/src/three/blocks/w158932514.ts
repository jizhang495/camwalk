import {
  along,
  both,
  front,
  gutter,
  downpipe,
  paned,
  pitched,
  plain,
  type P2,
  type Section,
} from '../regional/castleEndTimber'
import { iron, leaded, rake } from '../regional/northamptonRange'
import type { BuildingDetail } from './types'

// Small mansard cottage left of the iron gates to Merton Hall. No written record
// was found, and only the gable to the drive and a strip of the south-west side
// are photographed.
// https://www.geograph.org.uk/photo/7796803 (27 April 2024, through the gates)
// https://www.geograph.org.uk/photo/6524169 (1 July 2020, edge of the gable)
//
// The gable was scaled from the 2024 view by its width on the map and checked
// against the ridge of the 1 m survey. Doors and windows on the south-west side,
// and the whole of the two other sides, are estimates.
//
// The frame is the gable: x from the north corner, z towards the drive.
const buff = 'stock:#f3e2c1',
  dark = ['stock:#a08f7b', 'stock:#8a7c70', 'stock:#e2b888'],
  sooty = 'stock:#bdb29c',
  tile = 'slate:#d9bda6',
  limed = 'paintedStock:#eceae2',
  deep = 6.54

// From the south-west eaves over the ridge to the north-east eaves, as seen along
// the side wall: [distance out from that wall, height].
const roof: Section = [
  [0.2, 2.28],
  [-0.5, 4.72],
  [-1.98, 6.35],
  [-3.55, 4.72],
  [-4.12, 3.2],
]

const model: BuildingDetail = {
  id: 'w158932514',
  name: 'Cottage by the gates of Merton Hall',
  partOf: 'w136442241',
  view: [-314, -681, -304.9, -670.5, 4],
  mass(k, site) {
    front(k, site, 2, 0, (f) => {
      const { grade } = f,
        w = 3.98,
        foot = Math.min(f.base, -0.35)
      // The side wall first. Its frame carries the roof and both gables.
      along(k, [w, 0], [w, -deep], (v) => {
        plain(k, 0, v, foot, 2.42, 0, limed)
        pitched(k, roof, {
          x0: 0,
          x1: v,
          tint: tile,
          sag: 0.03,
          left: { tint: buff, base: foot },
          right: { tint: buff, base: foot },
          ridge: 'slate:#b89a86',
        })
        gutter(k, 0, v, 2.24, 0.24)
        downpipe(k, v - 0.2, 2.2, foot, 0.01, 0.24)
        // Boarded white doors near the gate, then a door and a window
        for (const x of [0.75, 1.85]) {
          k.box(x, 1.06, 0.03, 1.02, 2.02, 0.05, '#e9e7df')
          for (let i = 1; i < 6; i++) k.box(x - 0.51 + i * 0.17, 1.06, 0.057, 0.012, 1.98, 0.006, '#b9b7ae')
          for (const y of [0.35, 1.75]) k.box(x, y, 0.062, 0.8, 0.045, 0.012, iron)
        }
        k.box(1.3, 2.12, 0.05, 2.24, 0.09, 0.1, '#e9e7df')
        paned(k, 4.1, 1.05, 1, 0.98, { lights: 2, cols: 1, rows: 2 })
        k.box(5.45, 1, 0.025, 0.86, 1.96, 0.05, 'enamel:#12241f')
        for (const s of both) k.box(5.45 + s * 0.47, 1.02, 0.035, 0.08, 2.04, 0.08, '#e9e7df')
        k.box(5.45, 2.03, 0.035, 1.02, 0.08, 0.08, '#e9e7df')
        k.box(v / 2, foot + (0.2 - foot) / 2, 0.012, v, 0.2 - foot, 0.024, 'matte:#2b2c2e')
      })
      along(k, [-0.13, -6.53], [0, 0], (v) => {
        plain(k, 0, v, foot, 3.4, 0, buff)
        gutter(k, 0, v, 3.16, 0.2)
      })

      // Gable to the drive: dark headers, a lower string and the broad stack
      const inside = (x: number, y: number) =>
        y < 3.1
          ? true
          : y < 4.72
            ? x > 0.45 + (y - 3.1) * 0.02 && x < 3.4
            : Math.abs(x - 2) < 1.5 - (y - 4.72) * 0.95
      for (let i = 0; i < 84; i++) {
        const row = Math.floor(((i * 0.754877) % 1) * 70),
          y = 0.42 + row * 0.075,
          x = 0.12 + ((i * 0.618034) % 1) * 3.75
        if (!inside(x, y)) continue
        k.box(x, y, 0.001, i % 3 ? 0.11 : 0.215, 0.062, 0.008, dark[i % 3])
      }
      for (let i = 0; i < 17; i++) k.box(0.13 + i * 0.232, 3.03, 0.002, 0.215, 0.064, 0.012, dark[(i * 2) % 3])
      for (const [a, b] of [
        [
          [4.0, 2.42],
          [3.47, 4.68],
        ],
        [
          [3.47, 4.68],
          [2.74, 5.5],
        ],
        [
          [1.26, 5.55],
          [0.44, 4.68],
        ],
        [
          [0.44, 4.68],
          [-0.02, 3.42],
        ],
      ] as [P2, P2][])
        rake(k, a, b, 0.025, 0.07, 0.07, 'matte:#6d5a4b')
      stack(k)
      // Vent, white lamp and the pipe that runs up beside the stack
      k.cyl(0.68, 4.4, 0.02, 0.06, 0.06, 0.04, 'matte:#2a2725', 10, Math.PI / 2)
      k.ball(1.96, 4.02, 0.09, 0.085, 0.085, 0.085, '#e8e8e4')
      k.box(1.96, 4.02, 0.03, 0.05, 0.05, 0.08, '#8d8f8d')
      k.rod(1.34, 4.28, 0.05, 1.34, 7.12, 0.05, 0.017, 'metal:#77705f', 6)
      k.box(1.3, 4.26, 0.05, 0.13, 0.05, 0.05, '#d9d9d3')
      k.box(w / 2, grade(w / 2) + 0.05, 0.01, w, 0.24, 0.024, 'stock:#a08d70')
    })
    return true
  },
}

function stack(k: Parameters<NonNullable<BuildingDetail['mass']>>[0]) {
  const x = 2,
    z = -0.27,
    w = 1.55,
    d = 0.6
  k.box(x, 6, z, w, 1.3, d, sooty)
  k.box(x, 6.68, z, w + 0.05, 0.075, d + 0.05, sooty)
  k.box(x, 6.79, z, w + 0.1, 0.16, d + 0.1, sooty)
  k.box(x, 6.9, z, w + 0.04, 0.07, d + 0.04, 'matte:#6e6a4e')
  k.box(x, 5.52, 0.032, w + 0.06, 0.14, 0.02, leaded)
  k.box(x, 5.86, z - d / 2 - 0.02, w + 0.1, 0.4, 0.02, leaded)
  ;[
    [-0.45, 'matte:#5b4a3f', 0.5],
    [0.02, 'matte:#7c5647', 0.54],
    [0.48, 'matte:#7a6248', 0.56],
  ].forEach(([u, tint, tall]) => {
    const h = +tall,
      px = x + +u
    k.cyl(px, 6.93 + h / 2, z, 0.115, 0.14, h, String(tint), 12)
    k.cyl(px, 6.93 + h, z, 0.145, 0.145, 0.06, String(tint), 12)
    k.cyl(px, 6.965 + h, z, 0.1, 0.1, 0.012, '#1c1917', 12)
  })
}
export default model
