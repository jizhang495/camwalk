import { box, coat, door, hipped, lichfieldHouse, panel, white, type Body, type House } from '../regional/lichfieldHouses'
import { houses } from '../regional/lichfieldHousesPlan'

// 2a Lichfield Road, a long bungalow of red-brown brick under dark interlocking tiles,
// with white windows and split grey stone round the window beside its door. From these views:
// https://www.geograph.org.uk/photo/7955637 (10 January 2025)
// https://www.geograph.org.uk/photo/8024982 (19 April 2025)
// https://www.geograph.org.uk/photo/6736504 (23 January 2021)
// https://www.geograph.org.uk/photo/6974610 (19 September 2021)
// Eaves and ridge follow the Environment Agency survey of 11 December 2019. It shows a
// small yard cut into the garden side, which the map and this model leave out.
// Estimates: the west gable, the garden side, brick and tile tints.
const brick = coat('brick:#8f5d4b'),
  tiles = coat('concrete:#45403d'),
  slips = coat('gault:#97928a')
const w = 15.5,
  d = 8.47,
  edge = 2.42,
  over = 0.42,
  pitch = 0.45,
  ridge = edge + pitch * (d / 2 + over)

/** Thin courses of split stone in several greys. */
function stone({ k }: House, l: number, r: number, low: number, top: number, hole: [number, number, number, number]) {
  const tones = ['#8d8a84', '#a19d95', '#77756f', '#b0a99b', '#97928a', '#69675f', '#a59886']
  const high = 0.062
  let n = 0
  for (let y = low; y < top - 0.02; y += high) {
    let x = l - ((n * 0.19) % 0.33)
    while (x < r - 0.01) {
      const size = 0.26 + ((n * 7) % 5) * 0.07
      let [a, b] = [Math.max(l, x), Math.min(r, x + size)]
      const inside = y + high > hole[2] && y < hole[3]
      if (inside && a < hole[1] && b > hole[0]) {
        if (a < hole[0]) b = hole[0]
        else if (b > hole[1]) a = hole[1]
        else b = a
      }
      if (b - a > 0.02) {
        const out = 0.03 + ((n * 5) % 4) * 0.007
        k.box((a + b) / 2, y + high / 2, out / 2, b - a - 0.006, high - 0.006, out, 'stone:' + tones[(n * 3 + (n >> 2)) % tones.length])
      }
      x += size
      n++
    }
    n += 2
  }
}

function paint(h: House): Body[] {
  const { k } = h
  const gable: [number, number][] = [
    [0, edge + pitch * over - 0.03],
    [d / 2, ridge - 0.03],
    [d, edge + pitch * over - 0.03],
  ]
  const boards: [number, number][] = [
    [-over, edge],
    [d / 2, ridge],
    [d + over, edge],
  ]
  const at = 6.6,
    g = h.ground([at, -0.4]) + 0.06,
    [l, r] = [7.16, 9.5]
  h.side([0, 0], [w, 0], {
    top: edge - 0.15,
    lights: [
      { at: 1.8, w: 1.05, low: 1.12, top: 2.12, lights: 2 },
      { at: 4.25, w: 0.78, low: 0.72, top: 2.12, glazing: 'plain' },
      { at, w: 1, low: g, top: g + 2.06, open: true, deep: 0.1 },
      { at: 8.35, w: 1.1, low: 1.12, top: 2.12, glazing: 'top', deep: 0.06 },
      { at: 11.1, w: 0.95, low: 0.86, top: 2.12, lights: 1 },
      { at: 13.6, w: 1.3, low: 0.86, top: 2.12, lights: 2 },
    ],
    more() {
      door(k, at, g, 1, 2.06, -0.1, {
        paint: '#3d444c',
        frame: '#3d444c',
        handle: -1,
        panes: [
          [0.16, 0.4, 0.12, 0.92],
          [0.6, 0.84, 0.12, 0.92],
        ],
      })
      k.box(at, g - 0.07, 0.14, 1.25, 0.13, 0.5, '#77736e')
      panel(k, l, r, h.foot, 0.02, 0.012, slips)
      stone(h, l, r, 0.02, edge - 0.16, [7.8, 8.9, 1.06, 2.12])
      // Number plate and lamp beside the door.
      k.box(5.88, 1.62, 0.02, 0.2, 0.14, 0.02, '#3a3c40')
      k.box(5.88, 1.94, 0.06, 0.09, 0.24, 0.11, '#26282a')
      // Bay tree in a pot.
      k.cyl(5.55, g + 0.18, 0.34, 0.2, 0.15, 0.4, '#3a3d40', 10)
      k.ball(5.55, g + 0.78, 0.34, 0.3, 0.42, 0.3, 'foliage:#5d6f3d')
      h.pipe(0.14, edge - 0.04, h.ground([0.2, -0.3]), over + 0.02)
      h.pipe(w - 0.14, edge - 0.04, h.ground([w - 0.2, -0.3]), over + 0.02)
    },
  })
  // West gable.
  h.side([w, 0], [w, d], { top: gable, lights: [{ at: 3, w: 0.9, low: 1.05, top: 2.1 }] })
  h.verge([w, 0], [w, d], boards, 0.28, white)
  h.side([w, d], [0, d], {
    top: edge - 0.15,
    lights: [
      { at: 2, w: 1.5, low: 0.95, top: 2.1, lights: 2 },
      { at: 5.4, w: 2, low: 0.1, top: 2.1, lights: 2, glazing: 'plain' },
      { at: 9, w: 0.9, low: 1.1, top: 2.1 },
      { at: 12.6, w: 1.8, low: 0.95, top: 2.1, lights: 3 },
    ],
  })
  // East gable to the drive, with a small white vent.
  h.side([0, d], [0, 0], {
    top: gable,
    lights: [
      { at: 2.2, w: 0.95, low: 0.12, top: 2.1, glazing: 'top', sill: false },
      { at: 5.2, w: 0.7, low: 1.2, top: 2.1 },
    ],
    more: () => k.box(4.3, 1.75, 0.015, 0.5, 0.42, 0.03, '#ecebe5'),
  })
  h.verge([0, d], [0, 0], boards, 0.28, white)
  const bodies: Body[] = [
    { ring: box([0, w], [0, d], [over, 0.3, over, 0.3]), pitch: [pitch, 0, pitch, 0], edge, over },
  ]
  hipped(k, bodies, { deep: 0.17, paint: tiles, crest: '#3f3a37', ridge: 0.09, board: '#eceae3' })
  h.pave([[0.2, 0], [0.2, -1.05], [4, -0.8], [7.6, -0.88], [11, -1.05], [15.3, -1.4], [15.3, 0]], 'pavers:#8f8a84')
  h.pave([[-3.6, 6], [-3.6, -1.6], [0.2, -1.4], [0.2, 0], [-0.05, 0], [-0.05, 6]], 'pavers:#a08b7a')
  return bodies
}

export default lichfieldHouse(
  houses.twoA,
  '2a Lichfield Road',
  [1962.4, 1629.4, 1955.2, 1640.6, 1.9],
  { wall: brick, frame: white, sill: white, trim: white, eaves: edge, rise: ridge - edge, roof: 'concrete:#45403d' },
  paint
)
