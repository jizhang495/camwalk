import type { Vec2 } from '../../geo'
import { box, coat, door, hipped, lichfieldHouse, roofOver, type Body, type House } from '../regional/lichfieldHouses'
import { houses } from '../regional/lichfieldHousesPlan'

// 4a Lichfield Road, a low house of red-brown brick and brown tiles set back between
// Nos 4 and 6. Only its northern gable shows over the garden wall. From these views:
// https://www.geograph.org.uk/photo/7177708 (20 May 2022)
// https://www.geograph.org.uk/photo/6736504 (23 January 2021, under snow)
// https://www.geograph.org.uk/photo/8287163 (5 April 2026)
// The uneven gables follow the Environment Agency survey of 11 December 2019. The dark
// glazed door is seen from the west. All other windows and doors are estimates.
const brick = coat('brick:#96624c'),
  tiles = coat('plain:#6b5141'),
  board = '#4a382f',
  frame = '#3a2c26'
const east = -5.95,
  west = 4.55,
  notch = 5.13,
  south = 14.65,
  end = 20.55
const edge = 2.45,
  over = 0.34,
  pitch = 0.37,
  steep = 0.92,
  side = 0.3
/** The front range shares the western slope of the middle, the rear one its eastern slope. */
const bodies: Body[] = [
  { ring: box([east, west], [notch, south], [side, over, side, over]), pitch: [0, pitch, 0, pitch], edge, over },
  { ring: box([0, west], [0, 7.5], [side, over, 0, over]), pitch: [0, pitch, 0, steep], edge, over },
  { ring: box([east, 0.1], [12.2, end], [0, over, side, over]), pitch: [0, steep, 0, pitch], edge, over },
]
const height = roofOver(bodies)
/** Where the two slopes of an uneven gable meet. */
const peak = (u0: number, u1: number) => {
  let best = u0
  return (v: number) => {
    let top = 0
    for (let i = 0; i <= 60; i++) {
      const u = u0 + ((u1 - u0) * i) / 60,
        y = height([u, v])
      if (y > top) [top, best] = [y, u]
    }
    return best
  }
}

function gable(h: House, p: Vec2, q: Vec2, ridge: number, low: [number, number]) {
  const w = Math.abs(q[0] - p[0]),
    at = Math.abs(ridge - p[0])
  h.verge(
    p,
    q,
    [
      [-over, low[0]],
      [at, height([ridge, p[1]])],
      [w + over, low[1]],
    ],
    side - 0.01
  )
}

function paint(h: House): Body[] {
  const { k } = h
  const top = edge - 0.1
  const g = h.ground([west + 0.3, 2.2]) + 0.05
  const n = peak(0, west)(1),
    m = (east + west) / 2,
    s = peak(east, 0.1)(end - 1)
  h.side([0, 0], [west, 0], {
    top: h.under(height, [0, 0], [west, 0], [n]),
    lights: [{ at: 2.5, w: 1.5, low: 0.95, top: 2.1, lights: 2, glazing: 'plain', sill: '#6f4a3b' }],
  })
  gable(h, [0, 0], [west, 0], n, [edge, edge])
  h.side([west, 0], [west, south], {
    top,
    lights: [
      { at: 2.2, w: 1.5, low: g, top: 2.16, open: true, deep: 0.1 },
      { at: 6, w: 1.3, low: 0.95, top: 2.1, lights: 2, glazing: 'plain' },
      { at: 9.6, w: 1.3, low: 0.95, top: 2.1, lights: 2, glazing: 'plain' },
      { at: 12.6, w: 0.7, low: 1.2, top: 2.1, glazing: 'plain' },
    ],
    more() {
      door(k, 1.95, g, 0.98, 2.16 - g, -0.1, {
        paint: '#2f2a28',
        frame,
        panes: [[0.12, 0.88, 0.1, 0.94]],
      })
      k.box(2.68, (g + 2.16) / 2, -0.07, 0.5, 2.16 - g, 0.05, frame)
      k.box(2.68, (g + 2.16) / 2, -0.05, 0.38, 2.02 - g, 0.05, 'glass:#2f3a49')
      k.box(1.95, g - 0.06, 0.12, 1.2, 0.12, 0.5, '#97907f')
    },
  })
  h.side([west, south], [0.1, south], {
    top: h.under(height, [west, south], [0.1, south], []),
    lights: [{ at: 2.2, w: 1.8, low: 0.12, top: 2.1, lights: 2, glazing: 'plain' }],
  })
  h.side([0.1, south], [0.1, end], { top, lights: [{ at: 3, w: 1.5, low: 0.95, top: 2.1, lights: 2, glazing: 'plain' }] })
  h.side([0.1, end], [east, end], {
    top: h.under(height, [0.1, end], [east, end], [0.1 - s]),
    lights: [{ at: 3.4, w: 1.6, low: 0.95, top: 2.1, lights: 2, glazing: 'plain' }],
  })
  gable(h, [0.1, end], [east, end], s, [edge, edge])
  h.side([east, end], [east, notch], {
    top,
    lights: [
      { at: 3, w: 1.2, low: 0.95, top: 2.1, lights: 2, glazing: 'plain' },
      { at: 7.4, w: 0.7, low: 1.2, top: 2.1, glazing: 'plain' },
      { at: 11.8, w: 1.2, low: 0.95, top: 2.1, lights: 2, glazing: 'plain' },
    ],
  })
  // The northern gable of the middle runs on behind the steep slope of the front range.
  h.side([east, notch], [1.6, notch], {
    top: h.under((p) => heightOf(p), [east, notch], [1.6, notch], [m - east]),
    lights: [{ at: 2.6, w: 1.4, low: 0.95, top: 2.1, lights: 2, glazing: 'plain' }],
  })
  h.verge([east, notch], [west, notch], [[-over, edge], [m - east, heightOf([m, notch])], [m - east + 1.9, heightOf([m + 1.9, notch])]], side - 0.01)
  h.side([west - 3, south], [-1.6, south], { top: h.under((p) => heightOf(p), [west - 3, south], [-1.6, south], [west - 3 - m]), base: 2.2 })
  h.side([0, notch], [0, 0], { top })
  hipped(k, bodies, { deep: 0.15, paint: tiles, board, crest: '#6e5445', ridge: 0.085 })
  h.pave([[1.9, 0], [1.9, -7.5], [5.4, -6.2], [5.4, 4.5], [west, 4.5], [west, 0]], 'pavers:#a68f7c')
  return bodies
}
/** Slopes of the middle range alone. */
const heightOf = roofOver(bodies.slice(0, 1))

export default lichfieldHouse(
  houses.fourA,
  '4a Lichfield Road',
  [1983.6, 1629.6, 1991, 1646.4, 2.2],
  { wall: brick, frame, sill: '#6f4a3b', trim: board, eaves: edge, rise: 2.05, roof: 'plain:#6b5141' },
  paint
)
