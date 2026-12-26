import {
  box,
  coat,
  door,
  face,
  hipped,
  lichfieldHouse,
  panel,
  type Body,
  type Coat,
  type House,
  type Light,
  type Point,
} from '../regional/lichfieldHouses'
import { houses, porch1 } from '../regional/lichfieldHousesPlan'

// 1 Lichfield Road, a modern house of brown-buff brick with its gable to the street.
// A tall arch of red bricks runs round the two middle windows, and the western slope
// of the roof comes down to a single storey over the front door. From these views:
// https://www.geograph.org.uk/photo/4927871 (29 April 2016)
// https://www.geograph.org.uk/photo/6974610 (19 September 2021)
// The long western slope, the eaves and the ridge follow the Environment Agency survey
// of 11 December 2019. Estimates: the front door and window under the slope, the east
// side, the back, and all tints, since both views were taken at sunset.
const brick = coat('gault:#988064'),
  red = coat('brick:#8a4f3e'),
  tiles = coat('concrete:#54463c'),
  frame = '#3a2a22',
  board = '#43342b'
const w = 8.04,
  d = 9.72,
  low = -5.96,
  set = 3.97
const pitch = 0.47,
  over = 0.3,
  ridge = 7.12,
  edge = ridge - pitch * (w / 2 + over),
  wall = edge + pitch * over,
  foot = edge - pitch * -low
const height = (u: number) => ridge - pitch * Math.abs(u - w / 2)

/** Red bricks round the middle windows: two uprights, a round head and bands at the windows. */
function arch(h: House, x: number) {
  const { k } = h
  const r = 0.92,
    wide = 0.215,
    spring = 5.16,
    base = 0.62,
    z = 0.014,
    n = 20
  const upright: Coat = { ...red }
  for (const s of [-1, 1]) {
    const u = x + s * (r + wide / 2)
    panel(k, u - wide / 2, u + wide / 2, base, spring, z, upright, 0)
  }
  const at = (radius: number, i: number): Point => {
    const t = (i * Math.PI) / n
    return [x + radius * Math.cos(t), spring + radius * Math.sin(t), z]
  }
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [at(r, i), at(r, i + 1), at(r + wide, i + 1), at(r + wide, i)]
    const [t, v] = [(i * Math.PI * r) / n, ((i + 1) * Math.PI * r) / n]
    // Turn the bricks so that the joints point to the middle.
    face(k, [a, e, c, b], { ...red, gain: red.gain * (i % 2 ? 0.95 : 1.02) }, [
      [0, t],
      [wide, t],
      [wide, v],
      [0, v],
    ])
  }
  for (const [a, b] of [
    [base, 0.8],
    [2.2, 2.41],
    [3.62, 3.82],
    [4.94, spring],
  ])
    panel(k, x - r, x + r, a, b, z - 0.004, red, 0.1)
}
/** Red courses over and under a narrow window. */
function dressed(h: House, { at, w, low, top }: Light) {
  const { k } = h
  panel(k, at - w / 2 - 0.05, at + w / 2 + 0.05, top, top + 0.21, 0.012, red)
  panel(k, at - w / 2 - 0.05, at + w / 2 + 0.05, low - 0.13, low, 0.012, red)
}

function paint(h: House): Body[] {
  const { k } = h
  const middle = 4.05
  const narrow = [1.35, 6.68].flatMap((at): Light[] => [
    { at, w: 0.56, low: 3.94, top: 4.92, glazing: 'plain', sill: false },
    { at, w: 0.56, low: 1.06, top: 2.16, glazing: 'plain', sill: false },
  ])
  h.side([0, 0], [w, 0], {
    top: [
      [0, wall - 0.03],
      [w / 2, ridge - 0.03],
      [w, wall - 0.03],
    ],
    lights: [
      { at: middle, w: 1.62, low: 3.86, top: 4.93, lights: 3, glazing: 'plain', sill: frame },
      { at: middle, w: 1.62, low: 0.84, top: 2.19, lights: 3, glazing: 'plain', sill: frame },
      ...narrow,
    ],
    more() {
      arch(h, middle)
      for (const o of narrow) dressed(h, o)
    },
  })
  h.verge(
    [0, 0],
    [w, 0],
    [
      [-over, edge],
      [w / 2, ridge],
      [w + over, edge],
    ],
    0.34
  )
  // East side.
  h.side([w, 0], [w, d], {
    top: edge - 0.1,
    lights: [
      { at: 3.2, w: 0.6, low: 3.95, top: 4.85, glazing: 'plain' },
      { at: 6.6, w: 0.9, low: 1.1, top: 2.15, lights: 1, glazing: 'plain' },
    ],
    more: () => h.pipe(0.22, edge - 0.05, h.ground([w + 0.2, 0.2]), over + 0.04, '#3b2f29'),
  })
  // Garden side, with the long slope at its western end.
  h.side([w, d], [low, d], {
    top: [
      [0, wall - 0.03],
      [w / 2, ridge - 0.03],
      [w - low, height(low) - 0.03],
    ],
    lights: [
      { at: 2.2, w: 1.3, low: 3.7, top: 4.9, lights: 2, glazing: 'plain' },
      { at: 5.6, w: 1.3, low: 3.7, top: 4.9, lights: 2, glazing: 'plain' },
      { at: 2.6, w: 2.1, low: 0.12, top: 2.16, lights: 2, glazing: 'plain' },
      { at: 6.2, w: 1.5, low: 1, top: 2.16, lights: 2, glazing: 'plain' },
      { at: 10.8, w: 1.2, low: 1, top: 2.1, lights: 2, glazing: 'plain' },
    ],
  })
  h.verge(
    [w, d],
    [low, d],
    [
      [-over, edge],
      [w / 2, ridge],
      [w - low + over, foot],
    ],
    0.34
  )
  // Under the long slope: west wall, front door and the wall of the gabled part.
  h.side([low, d], [low, set], {
    top: height(low) - 0.05,
    lights: [{ at: 3, w: 1, low: 1.05, top: 2.05, lights: 2, glazing: 'plain' }],
  })
  const step = h.ground([-1.5, set - 0.4]) + 0.07
  h.side([low, set], [0, set], {
    top: [
      [0, height(low) - 0.04],
      [-low, height(0) - 0.04],
    ],
    lights: [
      { at: 1.75, w: 1.5, low: 0.95, top: 2.12, lights: 2, glazing: 'plain', sill: frame },
      { at: 4.6, w: 1.02, low: step, top: step + 2.08, open: true, deep: 0.1 },
    ],
    more() {
      door(k, 4.6, step, 1.02, 2.08, -0.1, {
        paint: '#5b3a2a',
        frame,
        handle: -1,
        panels: [
          [0.12, 0.46, 0.06, 0.42],
          [0.54, 0.88, 0.06, 0.42],
        ],
        panes: [
          [0.12, 0.46, 0.5, 0.94],
          [0.54, 0.88, 0.5, 0.94],
        ],
      })
      k.box(4.6, step - 0.06, 0.12, 1.3, 0.14, 0.5, '#9c968a')
      panel(k, 0.95, 2.55, 2.12, 2.33, 0.012, red)
      panel(k, 4.02, 5.18, step + 2.08, step + 2.29, 0.012, red)
      k.box(5.4, step + 1.8, 0.07, 0.12, 0.22, 0.13, '#2a2826')
    },
  })
  h.side([0, set], [0, 0], { top: edge - 0.1 })
  const out = set - 2.72
  h.verge(
    [low, set],
    [0, set],
    [
      [-over, foot],
      [-low, height(0)],
    ],
    out
  )
  const [x, v] = porch1.post,
    g = h.ground([x, v])
  k.box(x, (g + height(x)) / 2 - 0.15, -v, 0.12, height(x) - g, 0.12, board)
  k.box(x, g + 0.05, -v, 0.2, 0.18, 0.2, '#8c877c')
  k.box(x, height(x) - 0.14, -(v + set) / 2, 0.1, 0.16, set - v, board)

  const bodies: Body[] = [
    { ring: box([0, w], [0, d], [0.35, over, 0.35, over]), pitch: [0, pitch, 0, pitch], edge, over },
    // The same slope runs on down to the west.
    { ring: box([low, 0.4], [2.72, d], [0, 0, 0.35, over]), pitch: [0, 0, 0, pitch], edge: foot, over },
  ]
  hipped(k, bodies, { deep: 0.17, paint: tiles, board, crest: '#4a3e36', ridge: 0.09 })
  // Drive to the door, and a planted strip before the gable.
  h.pave(
    [
      [-6.2, set],
      [-6.2, 1.75],
      [-4, 0.95],
      [-0.1, -0.95],
      [-0.1, set],
    ],
    'asphalt:#a5a19a'
  )
  h.pave(
    [
      [-0.1, 0],
      [-0.1, -1.05],
      [4.9, -3],
      [5.1, 0],
    ],
    'aggregate:#8c7a62'
  )
  h.pave(
    [
      [5.1, 0],
      [4.9, -3],
      [8.6, -4.2],
      [8.6, 0],
    ],
    'asphalt:#a5a19a'
  )
  return bodies
}

const model = lichfieldHouse(
  houses.one,
  '1 Lichfield Road',
  [1965.6, 1639.4, 1960.4, 1625.6, 3.6],
  { wall: brick, frame, sill: '#5a4436', trim: board, eaves: edge, rise: ridge - edge, roof: 'concrete:#54463c' },
  paint
)
export default model
