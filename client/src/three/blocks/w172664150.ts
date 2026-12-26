import type { Vec2 } from '../../geo'
import {
  bayLine,
  box,
  coat,
  door,
  hipped,
  lichfieldHouse,
  on,
  panel,
  roofOver,
  sheet,
  type Body,
  type House,
} from '../regional/lichfieldHouses'
import { bays, corner36, cornerPorch, houses, ramp } from '../regional/lichfieldHousesPlan'
import { slope } from '../regional/defrevilleParts'

// 36 Lichfield Road, the detached house at the corner of Cowper Road. Red-brown brick
// under brown tiles, with a small pale gable on each of its three open sides: over the
// tall bay to Lichfield Road, over a window to Cowper Road and over the garden front.
// The stack stands at the eaves of the Cowper Road side. From these views:
// https://www.geograph.org.uk/photo/7112309 (21 December 2021)
// https://www.geograph.org.uk/photo/7298495 (1 October 2022)
// https://www.geograph.org.uk/photo/2732244 (16 December 2011, from the south)
// https://www.geograph.org.uk/photo/5854982 (26 July 2018)
// https://www.geograph.org.uk/photo/6705902 (16 December 2020)
// Roofs follow the Environment Agency survey of 11 December 2019, about 0.3 m either
// way. Estimates: the east side, the garden side below the lean-to, the door in the
// porch, brick and tile tints.
const brick = coat('brick:#875d4b'),
  tiles = coat('plain:#564a3e'),
  pale = coat('render:#e9e0cd'),
  apron = coat('render:#d9d5cd'),
  frame = '#4b2f27',
  board = '#46332b'
const { w, d, side, back, north } = corner36
const edge = 4.98,
  over = 0.32,
  pitch = 0.63,
  small = 1.02,
  soffit = edge - 0.22
const low = 2.62,
  high = 3.78

const west = 6.75,
  garden = w / 2

function porch(h: House) {
  const { k } = h
  const { from, to, out } = cornerPorch,
    g = h.ground([1.8, -0.4])
  // Brick cheek beside No 38, a post at the bay and the tiled lean-to over both.
  const cheek = (z: number) => 2.98 - z * 0.5
  h.side([from, -out], [from + 0.22, -out], { top: 2.3 })
  h.side([from + 0.22, -out], [from + 0.22, 0], {
    top: [
      [0, cheek(out)],
      [out, cheek(0)],
    ],
  })
  h.side([from, 0], [from, -out], {
    top: [
      [0, cheek(0)],
      [out, cheek(out)],
    ],
  })
  k.box(to - 0.07, 1.15, out - 0.07, 0.13, 2.6, 0.13, board)
  k.box((from + to) / 2, 2.28, out - 0.07, to - from, 0.18, 0.13, board)
  slope(
    k,
    [
      [from - 0.12, 2.32, out + 0.18],
      [to + 0.02, 2.32, out + 0.18],
      [to + 0.02, 3.03, 0.01],
      [from - 0.12, 3.03, 0.01],
    ],
    coat('plain:#45403c')
  )
  k.box((from + to) / 2 - 0.05, 2.27, out + 0.15, to - from + 0.16, 0.12, 0.03, board)
  k.box((from + to) / 2 - 0.05, 3.03, 0.04, to - from + 0.14, 0.09, 0.07, '#5d6165')
  k.box((from + to) / 2, 2.36, out / 2, to - from - 0.2, 0.02, out, '#b9b3a6')
  // Boarded end of the roof beside the bay.
  k.tri([to - 0.03, 2.2, out], [to - 0.03, 2.2, 0], [to - 0.03, 3, 0], board)
  k.tri([to - 0.03, 2.2, out], [to - 0.03, 3, 0], [to - 0.03, 2.38, out], board)
  k.box((from + to) / 2 + 0.05, g - 0.1, out / 2, to - from - 0.3, 0.26, out - 0.05, '#8c5140')
}

/** Glazed passage between the house and the high wall, with a door to the front garden. */
function passage(h: House) {
  const { k } = h
  const eaves = 2.42,
    top = 2.98
  h.side([side, north], [side, d], { top: eaves - 0.04 })
  on(k, [w, north], [side, north], (l) => {
    const g = h.ground([w + 0.5, north - 0.3])
    panel(k, 0, l, h.foot, eaves - 0.02, 0, brick)
    door(k, 0.55, g + 0.03, 0.86, 2.02, 0.02, {
      paint: '#4f3129',
      frame,
      panels: [
        [0.12, 0.88, 0.06, 0.44],
        [0.12, 0.88, 0.5, 0.94],
      ],
    })
    // Light panels in the slope over the door.
    k.tri([0.02, eaves - 0.02, 0.012], [l, eaves - 0.02, 0.012], [0.02, top - 0.03, 0.012], 'glass:#a9b6b8')
    k.box(l / 2, eaves - 0.02, 0.02, l, 0.07, 0.06, board)
    k.box(0.52, eaves + 0.13, 0.02, 0.05, 0.28, 0.05, board)
  })
  const slopeAt = (u: number) => top + ((eaves - top) * (u - w)) / (side - w)
  slope(
    k,
    [
      [w, top, -north + 0.12],
      [side + 0.12, slopeAt(side + 0.12), -north + 0.12],
      [side + 0.12, slopeAt(side + 0.12), -d],
      [w, top, -d],
    ],
    coat('felt:#3d3e3e')
  )
  const n = 12
  for (let i = 0; i <= n; i++) {
    const v = north - 0.1 + ((d - north) * i) / n
    k.rod(w, top + 0.02, -v, side + 0.12, slopeAt(side + 0.12) + 0.02, -v, 0.022, '#323333', 5)
  }
  k.box(side + 0.11, slopeAt(side + 0.12) - 0.03, -(north + d) / 2 + 0.06, 0.05, 0.1, d - north, board)
}

/** Rooms behind under one slope to the south. Their end wall stands at the footway. */
function behind(h: House) {
  const { k } = h
  const at = (v: number) => high - ((high - low) * (v - d)) / (back - d)
  h.side([side, d], [side, back], {
    top: [
      [0, at(d) - 0.03],
      [back - d, at(back) - 0.03],
    ],
  })
  h.side([side, back], [0, back], {
    top: low - 0.03,
    lights: [
      { at: 2, w: 1.5, low: 1, top: 2.2, lights: 2 },
      { at: 5.4, w: 1.9, low: 0.1, top: 2.2, lights: 2, glazing: 'plain' },
    ],
  })
  h.side([0, back], [0, d], {
    top: [
      [0, at(back) - 0.03],
      [back - d, at(d) - 0.03],
    ],
  })
  // Wall over the roof of the passage.
  h.side([side, d + 0.001], [w - 0.1, d + 0.001], { top: high - 0.03, base: 2.3 })
  slope(
    k,
    [
      [-0.12, high, -d],
      [side + 0.1, high, -d],
      [side + 0.1, at(back + 0.25), -back - 0.25],
      [-0.12, at(back + 0.25), -back - 0.25],
    ],
    coat('concrete:#5a504a')
  )
  k.box(side / 2, at(back + 0.25) - 0.09, -back - 0.24, side + 0.22, 0.15, 0.03, board)
  k.rod(-0.12, at(back + 0.25) - 0.02, -back - 0.31, side + 0.12, at(back + 0.25) - 0.02, -back - 0.31, 0.055, '#2a2b2c', 8)
  for (const u of [-0.11, side + 0.09])
    k.rod(u, high, -d, u, at(back + 0.2), -back - 0.2, 0.04, '#5d5048', 6)
  // Lead where the slope meets the house.
  k.box(w / 2, high + 0.04, -d - 0.03, w, 0.14, 0.05, '#6d7276')
}

function paint(h: House): Body[] {
  const { k } = h
  const { corner } = bays
  // Lichfield Road front.
  h.side([0, 0], [w, 0], {
    top: soffit + 0.03,
    lights: [
      { at: 1.35, w: 0.62, low: 3.55, top: 4.62, lights: 1, glazing: 'top' },
      { at: 1.75, w: 1.5, low: h.ground([1.8, -0.4]) + 0.06, top: 2.2, open: true, deep: 0.12 },
    ],
    more() {
      const g = h.ground([1.8, -0.4]) + 0.06
      // Dark glazed door with a side light in the shade of the porch.
      door(k, 1.42, g, 0.86, 2.2 - g, -0.12, {
        paint: '#5a372c',
        frame,
        panels: [[0.14, 0.86, 0.07, 0.42]],
        panes: [[0.2, 0.8, 0.5, 0.92]],
      })
      sheet(k, 1.86, 2.5, g, 2.2, -0.1, 'glass:#39424a')
      k.box(2.18, g + 0.35, -0.08, 0.62, 0.7, 0.05, '#5a372c')
      k.box(2.46, (g + 2.2) / 2, -0.08, 0.07, 2.2 - g, 0.08, frame)
    },
  })
  const half = corner.half + 0.22
  h.bay(corner, [0.52, 2.36, 3.42, soffit - 0.02], { apron, frame, ledge: board })
  h.gablet(corner.at, half - 0.1, edge, small, { z: corner.out, out: 0.2, fill: pale, board })
  // Cowper Road side: the stack, then the window under its gable.
  h.side([w, 0], [w, d], {
    top: soffit + 0.03,
    more() {
      k.at(west, 0, 0, 0, () => {
        panel(k, -0.95, 0.95, 2.98, 3.62, 0.03, apron)
        k.box(0, 3.62, 0.03, 1.94, 0.06, 0.1, board)
      })
      h.pipe(0.3, edge - 0.05, 2.75, over + 0.04, '#5a4238')
      h.pipe(9.4, edge - 0.05, 2.75, over + 0.04, '#5a4238')
    },
  })
  windowUnder(h, [w, 0], [w, d], west)
  on(k, [w, 0], [w, d], () => h.gablet(west, 1.2, edge, small, { z: 0.02, out: over + 0.01, fill: pale, board }))
  // Garden side, over the lean-to.
  h.side([w, d], [0, d], { top: soffit + 0.03, base: 2.4 })
  windowUnder(h, [w, d], [0, d], garden)
  on(k, [w, d], [0, d], () => h.gablet(garden, 1.2, edge, small, { z: 0.02, out: over + 0.01, fill: pale, board }))
  h.side([0, d], [0, 0], {
    top: soffit + 0.03,
    lights: [
      { at: 3.4, w: 0.6, low: 3.6, top: 4.6 },
      { at: 7.4, w: 1, low: 1.1, top: 2.15, lights: 2 },
    ],
    more: () => h.pipe(10.2, edge - 0.05, h.ground([-0.2, 0.3]), over + 0.04, '#5a4238'),
  })
  porch(h)
  passage(h)
  behind(h)

  const g = small
  const bodies: Body[] = [
    { ring: box([0, w], [0, d], over), pitch, edge, over },
    {
      ring: box([corner.at - half + 0.1, corner.at + half - 0.1], [-corner.out - 0.2, 3.4]),
      pitch: [0, g, 0, g],
      edge,
      over: 0.1,
    },
    { ring: box([w - 3.2, w + over + 0.03], [west - 1.2, west + 1.2]), pitch: [g, 0, g, 0], edge, over: 0.1 },
    { ring: box([garden - 1.2, garden + 1.2], [d - 3.2, d + over + 0.03]), pitch: [0, g, 0, g], edge, over: 0.1 },
  ]
  hipped(k, bodies, { deep: 0.22, paint: tiles, board, crest: '#5b4c42', ridge: 0.085 })
  // The rear of the bay, closed above the head of its windows.
  const line = bayLine(corner)
  for (let i = 2; i < line.length; i++)
    k.tri(
      [line[0][0], soffit - 0.01, -line[0][1]],
      [line[i - 1][0], soffit - 0.01, -line[i - 1][1]],
      [line[i][0], soffit - 0.01, -line[i][1]],
      '#cfccc2'
    )
  const height = roofOver(bodies)
  const at: Vec2 = [w - 0.28, 2.75]
  h.stack(at, [0.62, 1], Math.min(height(at), edge) - 0.3, 8.25, brick, { n: 2, tint: '#93503c', high: 0.42 }, '#7f7468')
  aerial(h, [w - 0.3, 3.1], 8.4)
  // Front garden: gravel for two cars behind the low wall.
  h.pave(
    [
      [-0.3, 0],
      [-0.3, -4.12],
      [7.2, -4.35],
      [8.1, -3.6],
      [8.1, north],
      [w, north],
      [w, 0],
    ],
    'aggregate:#b9a487'
  )
  return bodies
}
/** Casement with top lights in a dark frame, fixed on the face of the wall under a gable. */
function windowUnder(h: House, p: Vec2, q: Vec2, at: number) {
  const { k } = h
  on(k, p, q, () => {
    k.at(at, 0, 0, 0, () => {
      const [l, r, b, t] = [-0.94, 0.94, 3.65, soffit - 0.02]
      k.box(0, (b + t) / 2, 0.02, r - l, t - b, 0.05, frame)
      for (const s of [-1, 1]) {
        const x = s * 0.46
        sheet(k, x - 0.39, x + 0.39, b + 0.07, t - 0.4, 0.049, s > 0 ? 'glass:#626a6b' : 'glass:#4a545b')
        sheet(k, x - 0.39, x + 0.39, t - 0.33, t - 0.06, 0.049, 'glass:#354153')
        k.box(x, t - 0.365, 0.05, 0.8, 0.05, 0.05, frame)
      }
      k.box(0, (b + t) / 2, 0.055, 0.07, t - b, 0.06, frame)
    })
  })
}
function aerial({ k }: House, [u, v]: Vec2, y: number) {
  const steel = 'metal:#7d8082'
  k.rod(u, y - 0.6, -v, u, y + 1.7, -v, 0.018, steel, 5)
  k.rod(u - 0.55, y + 1.6, -v, u + 0.75, y + 1.72, -v, 0.012, steel, 5)
  for (let i = 0; i < 7; i++) {
    const x = u - 0.5 + i * 0.2
    k.box(x, y + 1.61 + i * 0.018, -v, 0.012, 0.012, 0.5 - i * 0.03, steel)
  }
}

const model = lichfieldHouse(
  houses.thirtySix,
  '36 Lichfield Road',
  [2140.1, 1562.7, 2149.2, 1575.2, 3.4],
  { wall: brick, frame, sill: '#7c5546', trim: board, eaves: edge, rise: 2.3, roof: 'plain:#564a3e' },
  (h) => {
    const bodies = paint(h)
    climb(h)
    return bodies
  }
)
/** The low garden wall climbs beside the passage door. Its slope is one piece. */
function climb(h: House) {
  const { k } = h
  const [[u, v0], [, v1]] = ramp,
    red = coat('brick:#8d5a48')
  const [g0, g1] = [h.ground([u + 0.3, v0]), h.ground([u + 0.3, v1])]
  const line: Vec2[] = [
    [0, g0 + 0.95],
    [v1 - v0, g1 + 2.2],
  ]
  const half = 0.11
  h.side([u + half, v0], [u + half, v1], { top: line, wall: red })
  h.side([u - half, v1], [u - half, v0], {
    top: [
      [0, line[1][1]],
      [v1 - v0, line[0][1]],
    ],
    wall: red,
  })
  const long = Math.hypot(v1 - v0, line[1][1] - line[0][1])
  k.box(
    u,
    (line[0][1] + line[1][1]) / 2 + 0.03,
    -(v0 + v1) / 2,
    0.28,
    0.07,
    long + 0.03,
    coat('brick:#9a6550').tint,
    Math.atan2(line[1][1] - line[0][1], v1 - v0)
  )
}
export default model
