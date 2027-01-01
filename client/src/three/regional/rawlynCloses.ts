import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { deck, framed, onPlot, opening, pitch, rect, slope, wall, type Plot } from './millRoadWork'

// D07 B423. The stepped roofs survive from a small early-1960s
// development off Newmarket Road. Eaves, steps and low returns use
// the 1 m EA surface from 11 December 2019. The rear elevations,
// screens behind planting and unseen doors are estimates.
// https://capturingcambridge.org/wp-content/uploads/2021/01/Cambridge-Newmarket-Road-Scrapbook-1897-to-1990.pdf#page=35
const red = coat('brick:#ae5d43:#833b2d:0.32')
const yellow = coat('brick:#b57951:#e9b57b:0.44')
const white = coat('painted:#ece9dd')
const chalk = 'enamel:#ebe9de'
const gutter = 'metal:#605e51'
const tile = 'concrete:#756151'

function face(plot: Plot, p: Vec2, q: Vec2, tops: number | Vec2[], holes: Hole[], paint = red, from?: number) {
  const { k } = plot
  wall(plot, {
    p,
    q,
    tops,
    holes,
    paint,
    from,
    dress() {
      for (const h of holes) {
        const front = paint === yellow && h.low < 0.4
        const tall = paint === red && h.w > 1.72 && h.low > 3
        const lights = h.w < 1.25 ? [1] : tall ? [1, 1, 1] : h.w < 1.8 || h.low < 0.5 ? [1, 1] : [1, 2]
        const bars = front
          ? h.w > 2
            ? [[0.854], [0.854, 1.69]]
            : [0.795]
          : h.w < 1.25 && paint === red && h.top > 4.9
            ? [h.top - h.low - 0.259]
            : []
        framed(k, h, { paint: chalk, bar: 0.056, lights, bars, sill: chalk, seed: Math.round(h.x * 17) })
      }
    },
  })
}

// A closed painted front door with a short step, brass letter plate
// and two recessed panels above the rail. Distances into the plot
// run in the opposite direction to the painter's local Z.
function entry(k: Kit, x: number, v: number, paint: string, glass = false) {
  k.box(x, 1.17, -v + 0.044, 1.055, 2.184, 0.107, chalk)
  k.box(x, 1.132, -v + 0.107, 0.89, 2.044, 0.055, paint)
  for (const side of [-1, 1])
    for (const [y, h] of [
      [0.55, 0.658],
      [1.621, 0.793],
    ])
      k.box(x + side * 0.19, y, -v + 0.142, 0.305, h, 0.024, glass && y > 1 ? 'glass:#545f65' : paint)
  k.box(x, 1.041, -v + 0.171, 0.263, 0.073, 0.039, 'metal:#be9343')
  k.box(x + 0.335, 0.969, -v + 0.181, 0.048, 0.166, 0.044, 'metal:#bea357')
  k.box(x, 0.03, -v + 0.193, 1.12, 0.176, 0.37, 'stone:#a29a89')
}

function roof(plot: Plot, w: number, a: number, b: number, e: number, h: number) {
  const peak = (a + b) / 2,
    rise = (h - e) / (peak - a)
  slope(plot, rect(-0.074, w + 0.074, a - 0.24, peak), pitch(a, e, rise), tile)
  slope(plot, rect(-0.074, w + 0.074, peak, b + 0.189), pitch(b, e, -rise), tile)
  const { k } = plot
  k.box(w / 2, e - 0.131, -a + 0.209, w + 0.204, 0.167, 0.088, chalk)
  k.cyl(0.11, e / 2, -a + 0.079, 0.046, 0.046, e, chalk, 8)
}
function capping(k: Kit, x: number, v: number, low: number, h: number) {
  k.box(x, (low + h) / 2, -v, 0.54, h - low, 0.63, red.tint)
  k.box(x, h, -v, 0.635, 0.169, 0.721, 'stone:#776a54')
  k.cyl(x, h + 0.144, -v, 0.078, 0.107, 0.192, '#53372a', 8)
}

// 1–5. The low front roofs slope up towards the red and white main
// blocks. Number 3 has a blue up-and-over door, a sheltered entry,
// paired lights and an exposed red chimney against the upper wall.
// https://www.rightmove.co.uk/house-prices/details/7f86f3c4-e39a-46df-a414-871907165da5
export function blueGarage(k: Kit, b: Feature) {
  onPlot(k, b, b.points[2], b.points[3], (plot) => {
    const w = Math.hypot(b.points[3][0] - b.points[2][0], b.points[3][1] - b.points[2][1])
    const a = 5.48,
      d = b.id === 'w169994960' ? 12.18 : 12.46,
      e = 5.69,
      r = 6.26
    const tone = b.id === 'w169994965' ? '#3158a1' : b.id === 'w169994960' ? '#293f6c' : '#3055a2'
    face(plot, [0, a], [3.17, a], e, [opening(1.54, 0.96, 3.8, 4.86)], red, 3.19)
    face(plot, [3.17, a], [w, a], e, [opening(1.85, 1.13, 3.79, 4.87)], white, 3.19)
    face(
      plot,
      [0, d],
      [0, a],
      [
        [0, 5.04],
        [(d - a) * 0.45, r],
        [d - a, e],
      ],
      []
    )
    face(
      plot,
      [w, a],
      [w, d],
      [
        [0, e],
        [(d - a) * 0.55, r],
        [d - a, 5.04],
      ],
      []
    )
    face(plot, [w, d], [0, d], 5.04, [
      opening(1.52, 1.54, 0.87, 2.22),
      opening(4.61, 2.26, 0.43, 2.22),
      opening(1.53, 1.42, 3.62, 4.79),
      opening(4.58, 1.86, 3.62, 4.79),
    ])
    const peak = a + (d - a) * 0.55
    slope(plot, rect(-0.081, w + 0.081, a - 0.27, peak), pitch(a, e, (r - e) / (peak - a)), tile)
    slope(plot, rect(-0.081, w + 0.081, peak, d + 0.16), pitch(d, 5.04, (5.04 - r) / (d - peak)), tile)
    k.box(w / 2, e - 0.012, -a + 0.265, w + 0.14, 0.233, 0.092, chalk)
    capping(k, 3.09, a - 0.23, 3.18, 6.73)
    const rise = (3.45 - 2.59) / a
    face(
      plot,
      [0, a],
      [0, 0],
      [
        [0, 3.45],
        [a, 2.59],
      ],
      [],
      white
    )
    face(
      plot,
      [w, 0],
      [w, a],
      [
        [0, 2.59],
        [a, 3.45],
      ],
      [],
      white
    )
    // The returns beside the entrance follow the garage roof back to the door.
    const sillWall = 2.59 + 0.23 * rise
    const recess = 2.59 + 1.34 * rise
    face(plot, [0, 0.23], [2.66, 0.23], sillWall, [opening(1.34, 1.97, 1.021, 2.248)], red)
    face(
      plot,
      [2.66, 0.23],
      [2.66, 1.34],
      [
        [0, sillWall],
        [1.11, recess],
      ],
      [],
      red
    )
    face(plot, [2.66, 1.34], [4.14, 1.34], recess, [], white)
    face(
      plot,
      [4.14, 1.34],
      [4.14, 0],
      [
        [0, recess],
        [1.34, 2.59],
      ],
      [],
      white
    )
    if (b.id === 'w169994960') {
      entry(k, 3.39, 1.34, '#604331')
      deck(k, 2.66, 4.14, -0.031, 1.36, 0.057, '#a8a093')
    } else {
      // White screens hide the recessed entrances from this side.
      face(plot, [2.78, 0], [4.14, 0], 2.58, [], white)
    }
    face(plot, [4.14, 0], [w, 0], 2.59, [], white)
    const x = (w + 4.14) / 2
    k.box(x, 1.144, 0.033, w - 4.48, 2.311, 0.068, '#2c3338')
    for (let j = 0; j < 14; j++) k.box(x, 0.15 + j * 0.154, 0.085, w - 4.61, 0.144, 0.046, tone)
    k.box(x, 0.974, 0.12, 0.068, 0.121, 0.031, gutter)
    slope(plot, rect(-0.074, w + 0.074, -0.23, a + 0.03), pitch(0, 2.59, rise), 'concrete:#77634f')
    k.box(w / 2, 2.485, 0.231, w + 0.196, 0.178, 0.098, chalk)
    k.cyl(w - 0.047, 1.194, 0.132, 0.049, 0.049, 2.681, chalk, 8)
  })
}

// White spandrels are horizontal boards below the wider upstairs
// lights. Keep the same cladding width on the adjoining return.
function boards(k: Kit, x: number, w: number, v: number, low = 2.53, h = 1.19) {
  const count = Math.round(h / 0.139)
  for (let j = 0; j < count; j++)
    k.box(x, low + ((j + 0.5) * h) / count, -v + 0.053, w, h / count - 0.006, 0.067, j % 3 ? chalk : '#e0ddd2')
}

// 12 and its stepped neighbour. The left entrance and low white
// infill are visible in the July 2026 advertisement. The second
// chimney and the gable returning toward the road locate the step.
// https://bushandco.co.uk/property/quainton-close-cambridge
export function redSteps(k: Kit, b: Feature) {
  onPlot(k, b, b.points[0], b.points[1], (plot) => {
    const end = b.id === 'w169994964'
    const w = end ? 9.28 : 9.07,
      d = end ? 11.29 : 9.94,
      e = 5.29,
      r = end ? 6.99 : 6.93
    const x = end ? 1.24 : 0,
      gable: Vec2[] = [
        [0, e],
        [d / 2, r],
        [d, e],
      ]
    face(
      plot,
      [x, d],
      [x, 0],
      gable,
      end ? [opening(7.74, 0.83, 3.76, 4.85), opening(9.58, 0.72, 3.76, 4.85)] : []
    )
    face(plot, [w, 0], [w, d], gable, [])
    face(
      plot,
      [x, 0],
      [w, 0],
      e,
      [opening(4.09 - x, 1.024, 3.8, 4.91), opening(w - x - 1.08, 1.79, 3.73, 4.87)],
      red,
      2.43
    )
    face(plot, [w, d], [0, d], e, [
      opening(1.87, 2.11, 0.62, 2.21),
      opening(5.92, 2.01, 0.62, 2.21),
      opening(2.07, 1.61, 3.62, 4.88),
      opening(6.32, 1.74, 3.62, 4.88),
    ])
    if (end) {
      face(plot, [0, d], [0, 0], 2.53, [], white)
      // The side entrance is built out below the gable.
      deck(k, -0.05, x + 0.04, -0.38, d, 2.5, '#686762')
      slope(plot, rect(x - 0.094, w + 0.09, -0.19, d / 2), pitch(0, e, ((r - e) * 2) / d), tile)
      slope(plot, rect(x - 0.094, w + 0.09, d / 2, d + 0.16), pitch(d, e, ((e - r) * 2) / d), tile)
      k.box((w + x) / 2, e - 0.11, 0.198, w - x + 0.215, 0.152, 0.092, chalk)
      capping(k, x + 0.27, d / 2, 6.74, 7.63)
    } else {
      roof(plot, w, 0, d, e, r)
    }
    capping(k, 5.84, d / 2, 6.64, 7.48)
    face(plot, [0, -0.39], [5.79, -0.39], 2.52, [opening(3.73, 2.18, 0.18, 2.18)], white)
    face(plot, [0, 0], [0, -0.39], 2.52, [], white)
    face(plot, [5.79, -0.39], [5.79, 0], 2.52, [], white)
    face(plot, [5.79, 0], [w, 0], 2.47, [opening(w - 6.89, 1.73, 0.18, 2.17)], red)
    deck(k, -0.06, 5.84, -0.53, 0.1, 2.52, '#817762')
    k.box(2.89, 2.469, 0.536, 5.906, 0.157, 0.082, chalk)
    entry(k, 0.797, -0.39, end ? '#1b2339' : '#594b39')
    if (end) k.sign(0.797, 1.885, 0.558, 0.153, 0.084, '12', '#1b2339', '#d5b05b', 0, { border: false })
    entry(k, 6.466, 0, '#293534', true)
    boards(k, w - 1.08, 1.8, 0)
    for (const u of [x + 0.08, w - 0.07]) k.cyl(u, 2.63, 0.113, 0.044, 0.044, 5.22, chalk, 8)
    if (end) {
      k.sign(2.14, 1.33, 0.431, 0.157, 0.111, '12', '#e8e5db', '#343440', 0)
      k.box(0.797, 1.711, 0.566, 0.061, 0.112, 0.039, 'metal:#b99151')
      k.rod(6.93, 2.72, 0.015, 6.93, 2.86, 0.251, 0.029, gutter, 6)
      k.rod(6.915, 2.898, 0.204, 6.945, 2.93, 0.248, 0.289, 'metal:#9f9a98', 15)
    }
    deck(k, 5.73, w - 0.08, -0.7, 0.087, 2.449, '#85817b')
  })
}

// The southern row is about 18.6 m across, with a low flat return
// to the left and paired doors. Both the gabled end and a central
// boarded panel are visible in the photographs. The middle divisions
// are inferred from the repeated treatment and house widths.
// https://www.rightmove.co.uk/house-prices/details/882a5740-6ff9-4024-b29f-68072b643c3a
// https://www.rightmove.co.uk/house-prices/details/0a49bcc6-10dc-4e4a-8cba-2c52ce39d0d3
export function boardRow(k: Kit, b: Feature) {
  onPlot(k, b, b.points[1], b.points[2], (plot) => {
    const a = 1.22,
      d = 10.33,
      e = 5.18,
      r = 6.78,
      w = 18.1,
      x = 0.57
    const gable: Vec2[] = [
      [0, e],
      [(d - a) / 2, r],
      [d - a, e],
    ]
    face(
      plot,
      [x, d],
      [x, a],
      gable,
      [opening(3.73, 0.91, 3.67, 4.86), opening(5.62, 0.83, 3.67, 4.86), opening(7.66, 0.73, 3.67, 4.86)],
      yellow
    )
    face(plot, [w, a], [w, d], gable, [], yellow)
    face(
      plot,
      [x, a],
      [w, a],
      e,
      [
        opening(2.14, 1.55, 0.289, 2.34),
        opening(2.31, 0.87, 3.81, 4.86),
        ...[5.58, 9.81, 14.28].flatMap((u) => [
          opening(u - x, 2.19, 0.27, 2.27),
          opening(u - x, 2.19, 3.71, 4.87),
        ]),
      ],
      yellow
    )
    for (const u of [5.58, 9.81, 14.28]) boards(k, u, 2.2, a)
    face(
      plot,
      [w, d],
      [x, d],
      e,
      [2.22, 6.6, 10.91, 15.34].flatMap((u) => [opening(u, 2.43, 0.49, 2.24), opening(u, 2.26, 3.61, 4.88)]),
      yellow
    )
    slope(plot, rect(x - 0.11, w + 0.1, a - 0.21, (a + d) / 2), pitch(a, e, (2 * (r - e)) / (d - a)), tile)
    slope(plot, rect(x - 0.11, w + 0.1, (a + d) / 2, d + 0.24), pitch(d, e, (2 * (e - r)) / (d - a)), tile)
    k.box((x + w) / 2, e - 0.105, -a + 0.214, w - x + 0.34, 0.145, 0.106, chalk)
    for (const u of [x + 0.053, 8.41, w - 0.053]) k.cyl(u, 2.58, -a + 0.083, 0.046, 0.046, 5.16, chalk, 8)
    for (const u of [5.64, 11.67, 16.09]) capping(k, u, 6.23, 6.28, 6.99)
    // The side porch at 14 projects past the low garden wall.
    const low = -0.69
    face(plot, [low, 0.67], [x, 0.67], 2.5, [], yellow)
    face(plot, [low, 5.917], [low, 0.67], 2.5, [], yellow)
    face(plot, [x, 5.917], [low, 5.917], 2.5, [], yellow)
    face(plot, [x, 0.67], [x, a], 2.5, [], yellow)
    deck(k, low - 0.042, x + 0.071, 0.534, 5.98, 2.51, '#736a55')
    entry(k, -0.031, 0.67, '#82bcba')
    k.sign(-0.031, 1.518, -0.5, 0.134, 0.079, '14', '#82bcba', '#4a4e4d', 0, { border: false })
    // Half-round fanlight over the numbered panels.
    for (let i = 0; i < 12; i++) {
      const t = (i * Math.PI) / 12,
        n = ((i + 1) * Math.PI) / 12
      k.tri(
        [-0.031, 1.723, -0.502],
        [-0.031 + 0.318 * Math.cos(t), 1.723 + 0.244 * Math.sin(t), -0.502],
        [-0.031 + 0.318 * Math.cos(n), 1.723 + 0.244 * Math.sin(n), -0.502],
        'glass:#39464b'
      )
    }
    for (const u of [7.42, 11.83, 16.39]) {
      face(plot, [u - 0.69, 0.17], [u + 0.69, 0.17], 2.47, [], white)
      face(plot, [u - 0.69, a], [u - 0.69, 0.17], 2.47, [], yellow)
      face(plot, [u + 0.69, 0.17], [u + 0.69, a], 2.47, [], yellow)
      deck(k, u - 0.73, u + 0.73, -0.041, a + 0.047, 2.47, '#64594d')
      // Entrance returns behind a glazed screen, with a broad rail at waist height.
      k.box(u, 1.179, -0.14, 1.25, 2.31, 0.075, chalk)
      k.box(u, 1.623, -0.091, 1.096, 1.25, 0.038, 'glass:#4b5853')
      k.box(u, 0.503, -0.091, 1.096, 0.716, 0.038, 'glass:#484337')
      k.box(u, 0.075, 0.074, 1.394, 0.144, 0.44, 'stone:#9f9985')
    }
  })
}

// A low hipped outline at the mouth of the close. The height of
// this detached bungalow is measured. The style takes cues from
// nearby pale brick on Newmarket Road and is deliberately quiet.
export function lowHouse(k: Kit, b: Feature) {
  onPlot(k, b, b.points[0], b.points[1], (plot) => {
    const w = 10.036,
      d = 9.31,
      e = 2.564,
      h = 4.47,
      half = d / 2
    const stone = coat('gault:#c2a575:#deb879:0.32')
    face(
      plot,
      [0, 0],
      [w, 0],
      e,
      [opening(1.91, 2.33, 0.71, 2.17), opening(5.27, 0.78, 1.17, 2.16), opening(7.94, 2.14, 0.72, 2.17)],
      stone
    )
    face(plot, [w, 0], [w, d], e, [opening(4.13, 1.5, 1.27, 2.14)], stone)
    face(
      plot,
      [w, d],
      [0, d],
      e,
      [opening(1.88, 2.142, 0.76, 2.19), opening(5.13, 2.34, 0.16, 2.2), opening(8.117, 1.74, 0.86, 2.19)],
      stone
    )
    face(plot, [0, d], [0, 0], e, [opening(2.44, 1.25, 1.28, 2.14), opening(4.51, 0.91, 1.3, 2.13)], stone)
    entry(k, 4.06, 0, '#476965', true)
    deck(k, 3.31, 4.92, -0.82, 0.018, 2.35, '#635649')
    const rise = (h - e) / half,
      t = -0.265,
      y = d - t,
      r = w - t
    slope(
      plot,
      [
        [t, t],
        [r, t],
        [w - half, half],
        [half, half],
      ],
      pitch(0, e, rise),
      tile
    )
    slope(
      plot,
      [
        [t, y],
        [half, half],
        [w - half, half],
        [r, y],
      ],
      pitch(d, e, -rise),
      tile
    )
    slope(
      plot,
      [
        [t, t],
        [half, half],
        [t, y],
      ],
      [rise, 0, e],
      tile
    )
    slope(
      plot,
      [
        [r, t],
        [r, y],
        [w - half, half],
      ],
      [-rise, 0, e + w * rise],
      tile
    )
  })
}
