import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, sheet, soldiers } from '../regional/homeFinish'
import type { Hole } from '../regional/homeFronts'
import { styling } from '../regional/kiteSalons'
import { framed, onPlot, opening, wall, type Plot } from '../regional/millRoadWork'
import { sheet as face, type P3 } from '../regional/placeParts'
import { porch } from '../regional/places/plans/chartwellHouse'
import { manicure, polishRack } from '../regional/regentGableFittings'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// 618–622 Newmarket Road. The contractor shows the finished flats on the
// left with the salon continuing to trade under the lower slate roof.
// https://coulson.co.uk/project/chartwell-house-cambridge/
// The frame follows the left three openings. +V is south, into the site.
const brick = coat('gault:#dfb488:#c29d7d:0.32')
const red = coat('brick:#a25c41')
const slate = 'slate:#929497'
const frame = 'enamel:#343738'
const zinc = 'metal:#697070'
const sill = 'stone:#aaa496'
const eaves = 5.78
const back = 11.13

function heads(k: Kit, h: Hole) {
  const u = h.x - h.w / 2,
    v = u + h.w,
    y = h.top
  soldiers(
    k,
    [
      [u, y, 0.009],
      [v, y, 0.009],
      [v, y + 0.182, 0.009],
      [u, y + 0.182, 0.009],
    ],
    red,
    0.182,
    u,
    v
  )
}

// Brick reveals and red soldier courses run across all three sections.
// The narrow light to one side of each broad pane opens at the top.
function elevation(plot: Plot, p: Vec2, q: Vec2, holes: Hole[], tops: number | Vec2[] = eaves, front = true) {
  const { k } = plot
  wall(plot, {
    p,
    q,
    tops,
    holes,
    paint: brick,
    dress: () => {
      for (const h of holes) {
        const door = h.kind === 'door',
          clear = h.kind === 'shop'
        const split = h.w > 1.28
        const residential = h.low < 3 ? 'glass:#56676e' : 'glass:#72828a'
        const glass = door ? 'glass:#2d3a3d' : front ? residential : undefined
        framed(k, h, {
          paint: frame,
          bar: door ? 0.079 : 0.055,
          lights: split ? [0.62, 0.38] : [1],
          bars: split && !clear ? [[], [(h.top - h.low) * 0.442]] : [],
          sill: door ? undefined : sill,
          glass: clear ? 'plateGlass:#a2b6bc' : glass,
          seed: Math.round(7 * h.x),
        })
        if (front) heads(k, h)
        if (door) {
          k.box(h.x + h.w * 0.33, h.low + 1.042, -h.deep + 0.117, 0.033, 0.458, 0.059, 'metal:#afb0a9')
          k.box(h.x - 0.224, h.low + 1.26, -h.deep + 0.04, 0.114, 0.151, 0.023, '#dad9c4')
        }
      }
    },
  })
}

const door = (x: number, w: number, y: number): Hole => ({ ...opening(x, w, y, y + 2.12, 0.188), kind: 'door' })
const display = (x: number, w: number): Hole => ({ ...opening(x, w, 0.374, 2.452, 0.13), kind: 'shop' })

function frontage(plot: Plot) {
  const { k } = plot
  const east: Hole[] = []
  for (const [x, w] of [
    [1.562, 1.863],
    [4.027, 0.663],
    [6.62, 1.826],
  ]) {
    east.push(opening(x, w, 0.358, 2.282, 0.123), opening(x, w, 3.086, 5.258, 0.123))
  }
  elevation(plot, [0, 0], [10.61, 0], east)
  wall(plot, {
    p: [10.608, 0],
    q: [10.608, -2.4],
    tops: [
      [0, 7.867],
      [2.4, 5.82],
    ],
    paint: brick,
  })
  // Two separate entrances, one recessed under the projecting brick hood.
  const y = plot.floor(16.51, -3.36) + 0.114
  elevation(
    plot,
    [10.61, -2.4],
    [21.03, -2.4],
    [
      opening(1.338, 1.786, 0.426, 2.26, 0.14),
      opening(1.338, 1.786, 3.155, 5.263, 0.14),
      door(3.748, 1.023, y),
      door(5.716, 1.158, y),
    ]
  )
  wall(plot, { p: [21.03, -2.4], q: [21.03, -0.76], tops: eaves, paint: brick })
  k.box(16.315, y - 0.137, 2.918, 2.271, 0.271, 1.07, 'stone:#978e7e')
  k.box(14.295, y - 0.136, 2.589, 1.376, 0.265, 0.388, 'stone:#a89680')
  const { l, r, z, start, width } = porch
  // A through reveal in the brick head keeps the inner door visible.
  const entrance: Hole = { ...opening(start + width / 2, width, y, y + 2.167, z - 2.4), kind: 'recess' }
  wall(plot, {
    p: [l, -z],
    q: [r, -z],
    tops: 4.397,
    paint: brick,
    holes: [entrance],
    dress: () => {
      heads(k, entrance)
      k.sign((r - l) / 2, 2.936, 0.042, 2.88, 0.476, 'Chartwell House', 'transparent', '#28252a', 0, {
        font: 'Georgia, serif',
        height: 0.93,
        weight: 800,
      })
      k.box(r - l - 0.573, 1.875, 0.046, 0.428, 0.656, 0.084, 'metal:#b1aea4')
      for (let i = 0; i < 5; i++) k.box(r - l - 0.573, 1.681 + i * 0.098, 0.093, 0.29, 0.039, 0.016, frame)
      k.box(1.572, y + 2.085, -0.33, 0.202, 0.061, 0.211, 'light:#faf0d9')
    },
  })
  for (const [p, q] of [
    [
      [l, -2.4],
      [l, -z],
    ],
    [
      [r, -z],
      [r, -2.4],
    ],
  ] as const) {
    const top = (v: number) => 4.422 + ((z + 0.177 + v) * 1.453) / (z + 0.177 - 2.492)
    wall(plot, {
      p: [...p],
      q: [...q],
      tops: [
        [0, top(p[1])],
        [z - 2.4, top(q[1])],
      ],
      paint: brick,
    })
  }
  for (const x of [l + start + 0.103, l + start + width - 0.103]) {
    k.box(x, y + 0.186, 2.969, 0.159, 0.379, 0.976, brick.tint)
    k.box(x, y + 0.398, 2.969, 0.189, 0.062, 0.981, sill)
    for (let j = 0; j < 6; j++) k.box(x, y + 0.817, 2.554 + j * 0.167, 0.022, 0.815, 0.027, frame)
    k.box(x, y + 1.22, 2.973, 0.039, 0.038, 0.903, frame)
  }
  // The salon occupies the remaining ten metres, beyond the projecting bay.
  const floor = plot.floor(29, -0.96) + 0.063
  elevation(
    plot,
    [21.03, -0.76],
    [31.02, -0.76],
    [
      display(4.047, 1.855),
      opening(4.047, 1.855, 3.297, 5.361, 0.132),
      display(6.129, 0.642),
      opening(6.129, 0.642, 3.297, 5.361, 0.132),
      opening(8.118, 1.491, 4.15, 5.361, 0.13),
      { ...door(8.118, 1.513, floor), kind: 'shop' },
    ],
    5.944
  )
  k.sign(25.087, 2.912, 0.839, 1.867, 0.618, 'like it', 'transparent', '#fff4e8', 0, {
    font: 'Georgia, serif',
    height: 0.958,
    weight: 700,
  })
  k.box(29.201, floor + 1.025, 0.768, 0.034, 0.478, 0.038, 'metal:#aa8752')
  for (const y of [0.833, 1.217]) k.box(29.201, floor + y, 0.659, 0.034, 0.038, 0.218, zinc)
  salon(k, floor)
  for (const [x, z] of [
    [0.07, 0],
    [10.546, 0],
    [10.739, 2.4],
    [18.842, 2.4],
    [30.836, 0.76],
  ]) {
    k.cyl(x, 2.763, z + 0.08, 0.043, 0.043, 5.91, frame, 6)
    for (const h of [0.426, 2.88, 5.41]) k.box(x, h, z + 0.074, 0.125, 0.041, 0.136, zinc)
  }
}

// Services confirmed by https://nailscambridge.com/. The leased treatment
// rooms and flats remain private. Only the front of the salon is furnished.
function salon(k: Kit, y: number) {
  k.at(26.187, y, 0.624, 0, () => {
    lining(k, 8.91, 2.651, 4.69, '#ddd7c8', '#b2977b')
    k.at(-1.145, 0, -1.281, 0.15, () => manicure(k, '#ab796c'))
    k.at(-1.154, 0, -4.633, 0, () => polishRack(k, 1.584, '#a57d51'))
    k.at(0.956, 0, -4.631, 0, () => styling(k, 'metal:#bb9559', '#49403c', true))
    k.at(1.681, 0, -1.454, 0, () => counter(k, 1.301, '#a88769', '#e3dacc'))
    // Low upholstered waiting bench against the wall alongside the entrance.
    k.box(4.079, 0.221, -1.946, 0.556, 0.386, 1.448, '#6b5550')
    k.box(4.303, 0.712, -1.946, 0.162, 0.592, 1.54, '#995e60', 0, 0, -0.08)
    for (const z of [-2.33, -1.562]) k.box(3.998, 0.449, z, 0.596, 0.141, 0.752, '#af7671')
    // Framed colour samples above the bench.
    for (const z of [-2.329, -1.568]) {
      k.box(4.382, 1.681, z, 0.047, 0.754, 0.542, 'metal:#bd9461')
      k.box(4.35, 1.681, z, 0.024, 0.683, 0.49, '#efe8d6')
      for (const [i, tint] of ['#aa785c', '#c49487', '#bc7776'].entries())
        k.box(4.331, 1.681, z - 0.107 + i * 0.107, 0.014, 0.468, 0.103, tint)
    }
    k.box(1.315, 1.026, -1.327, 0.176, 0.172, 0.165, '#bba987')
    for (const [x, h, c] of [
      [1.287, 1.257, '#ab6863'],
      [1.361, 1.325, '#d7a4a6'],
      [1.281, 1.364, '#d3b1a3'],
    ] as const) {
      k.rod(1.31, 1.107, -1.323, x, h, -1.33, 0.009, '#435235', 4)
      k.ball(x, h, -1.33, 0.06, 0.049, 0.054, c)
    }
  })
}

// A clipped slate gable with a thin projecting roof carried on two braces.
// The canopy is open below, although the map includes it in the outline.
function ends(plot: Plot) {
  const { k } = plot
  const east: Hole[] = [opening(6.36, 1.56, 6.019, 8.286, 0.127)]
  for (const [x, w] of [
    [3.812, 0.704],
    [6.36, 1.56],
  ]) {
    east.push(opening(x, w, 0.369, 2.28, 0.122), opening(x, w, 3.087, 5.228, 0.122))
  }
  elevation(plot, [0, back], [0, 0], east, [
    [0, eaves],
    [back - 5.51, 10.173],
    [back, eaves],
  ])
  elevation(
    plot,
    [31.02, -0.76],
    [31.02, back],
    [opening(2.74, 1.241, 0.784, 2.352), opening(2.74, 1.241, 3.43, 5.283), opening(7.51, 0.895, 3.43, 5.283)],
    [
      [0, 5.944],
      [5.94, 10.14],
      [back + 0.76, eaves],
    ],
    false
  )
  k.box(-1.449, 8.382, -5.578, 2.896, 0.135, 4.61, zinc)
  k.box(-1.447, 8.303, -5.578, 2.871, 0.041, 4.525, '#84623e')
  for (let i = 0; i < 7; i++) k.box(-1.451, 8.257, -3.442 - i * 0.71, 2.848, 0.078, 0.075, '#976f47')
  for (const z of [-7.632, -3.533]) {
    k.rod(-2.765, 8.251, z, -0.035, 6.278, z, 0.041, zinc)
    k.box(-0.056, 6.332, z, 0.132, 0.386, 0.118, frame)
    for (const y of [2.156, 5.061, 7.721]) {
      const u = z < -6 ? -8.249 : -3.467
      k.cyl(-0.053, y, u, 0.153, 0.153, 0.095, frame, 12, 0, 0, Math.PI / 2)
      k.cyl(-0.113, y, u, 0.109, 0.109, 0.032, 'glass:#caa977', 12, 0, 0, Math.PI / 2)
    }
  }
}

// The conversion added steel-and-glass balconies. Spacing along the
// service side is estimated. Their high floors leave the rear aisle open.
function rear(plot: Plot) {
  const { k } = plot
  const rooms: Hole[] = []
  const balconies = [3.16, 8.42, 13.53, 18.91]
  for (const x of [...balconies, 24.04, 28.52]) {
    rooms.push(opening(31.02 - x, 1.716, 0.491, 2.36))
    rooms.push(opening(31.02 - x, 1.716, x < 21 ? 3.058 : 3.38, 5.22))
  }
  elevation(plot, [31.02, back], [0, back], rooms, eaves, false)
  for (const x of balconies) {
    k.at(x, 3.054, -back, Math.PI, () => {
      k.box(0, -0.076, 0.592, 3.176, 0.148, 1.19, zinc)
      k.box(0, 0.044, 1.138, 3.154, 0.081, 0.068, frame)
      k.box(0, 1.093, 1.138, 3.192, 0.065, 0.077, frame)
      sheet(k, -1.544, 1.544, 0.065, 1.072, 1.134, 'plateGlass:#92aab0')
      for (const s of [-1, 1]) {
        k.box(s * 1.548, 0.543, 1.138, 0.077, 1.096, 0.075, frame)
        k.box(s * 1.548, 1.093, 0.555, 0.068, 0.065, 1.12, frame)
        k.box(s * 1.548, 0.554, 0.555, 0.022, 1.051, 1.103, 'plateGlass:#8da1a4')
      }
    })
  }
}

type Section = [v: number, y: number][]
// Lay the slate between the folds of a roof section. The sole vertical
// part of each high section is a full-width, dark-clad dormer.
function span(k: Kit, l: number, r: number, section: Section) {
  for (let i = 1; i < section.length; i++) {
    const [v, a] = section[i - 1],
      [u, b] = section[i]
    if (v === u) continue
    face(
      k,
      [
        [l, a, -v],
        [r, a, -v],
        [r, b, -u],
        [l, b, -u],
      ],
      slate
    )
  }
  for (const [v, y] of [section[0], section.at(-1)!]) {
    k.box((l + r) / 2, y - 0.068, -v, r - l + 0.053, 0.138, 0.123, frame)
    k.box((l + r) / 2, y - 0.069, -v + (v < 1 ? -0.111 : 0.111), r - l, 0.068, 0.263, '#675e50')
    k.box((l + r) / 2, y - 0.017, -v + (v < 1 ? 0.061 : -0.061), r - l + 0.088, 0.069, 0.094, zinc)
  }
  const [v, h] = section.at(-2)!
  k.box((l + r) / 2, h + 0.023, -v, r - l + 0.044, 0.082, 0.149, zinc)
}

// Upright flashing between staggered dormer cheeks.
function cheek(k: Kit, x: number, section: Section, side: number) {
  for (let i = 1; i < section.length; i++) {
    const [v, a] = section[i - 1],
      [u, b] = section[i]
    if (v === u) continue
    const strip: P3[] = [
      [x, 5.652, -v],
      [x, a, -v],
      [x, b, -u],
      [x, 5.652, -u],
    ]
    face(k, side < 0 ? strip : strip.reverse(), zinc)
  }
}

function dormer(k: Kit, l: number, r: number, section: Section, windows: [number, number][]) {
  const [, [v, y], [, top]] = section
  k.at(l, y, -v, 0, () => {
    const w = r - l,
      h = top - y
    k.box(w / 2, h / 2, -0.076, w, h, 0.122, 'metal:#71757a')
    k.box(w / 2, h, 0.029, w + 0.171, 0.136, 0.218, frame)
    k.box(w / 2, 0.027, 0.067, w + 0.092, 0.092, 0.183, zinc)
    for (let i = 1; i < w / 0.406; i++) k.box(i * 0.406, h / 2, 0.003, 0.022, h, 0.031, 'metal:#787c78')
    k.at(0, 0, 0.088, 0, () => {
      for (const [x, width] of windows) {
        const gap = opening(x - l, width, 0.112, h - 0.142, 0.057)
        framed(k, gap, {
          paint: frame,
          bar: 0.06,
          lights: width > 1 ? [0.65, 0.35] : [1],
          glass: 'glass:#879ba4',
        })
      }
    })
  })
}

function roofs({ k }: Plot) {
  const east: Section = [
    [-0.176, 5.799],
    [5.51, 10.173],
    [11.28, 5.799],
  ]
  const first: Section = [
    [-0.176, 5.799],
    [1.126, 6.809],
    [1.126, 8.126],
    [4.863, 10.951],
    [11.28, 5.799],
  ]
  const second: Section = [
    [-2.545, 5.799],
    [-1.229, 6.866],
    [-1.229, 8.434],
    [4.863, 10.951],
    [11.28, 5.799],
  ]
  const salon: Section = [
    [-0.955, 5.968],
    [5.18, 10.14],
    [11.28, 5.799],
  ]
  span(k, -0.225, 2.831, east)
  span(k, 2.831, 10.61, first)
  span(k, 10.61, 21.031, second)
  span(k, 21.031, 31.23, salon)
  cheek(k, 2.831, first, -1)
  cheek(k, 10.61, second, -1)
  cheek(k, 21.031, second, 1)
  dormer(k, 2.831, 10.61, first, [
    [4.118, 0.564],
    [5.847, 0.562],
    [7.56, 0.578],
    [9.198, 0.586],
  ])
  dormer(k, 10.61, 21.031, second, [
    [12.365, 1.739],
    [14.348, 0.648],
    [17.089, 0.655],
    [19.174, 1.798],
  ])
  // The slate over the porch carries a single rectangular rooflight.
  const { l, r, z } = porch
  const outer = z + 0.177
  const height = 4.422
  const run = outer - 2.492,
    rise = 5.875 - height
  const pitch = Math.atan2(rise, run)
  k.box((l + r) / 2, 4.343, (outer + 2.411) / 2, r - l, 0.092, outer - 2.411, '#716959')
  face(
    k,
    [
      [l - 0.14, height, outer],
      [r + 0.14, height, outer],
      [r + 0.14, height + rise, 2.492],
      [l - 0.14, height + rise, 2.492],
    ],
    slate
  )
  k.box((l + r) / 2, 4.35, outer, r - l + 0.314, 0.159, 0.169, frame)
  for (const s of [-1, 1]) {
    k.box(
      (l + r) / 2 + s * ((r - l) / 2 + 0.123),
      height + rise / 2,
      outer - run / 2,
      0.071,
      0.098,
      Math.hypot(run, rise),
      zinc,
      pitch
    )
  }
  for (const [x, y, t, w, d, a] of [
    [15.923, height + rise * 0.674, outer - run * 0.674, 1.19, 1.017, pitch],
    [25.642, 7.808, -1.755, 1.166, 1.106, 0.598],
    [29.243, 7.808, -1.755, 1.166, 1.106, 0.598],
  ]) {
    k.box(x, y + 0.029, t, w, 0.137, d, frame, a)
    k.box(x, y + 0.109, t + 0.055, w - 0.113, 0.044, d - 0.122, 'glass:#8c9d9b', a)
  }
  for (const x of [5.449, 7.591, 13.557, 15.492, 17.166]) {
    k.box(x, 10.752, -4.19, 0.223, 0.278, 0.228, frame)
    k.box(x, 10.898, -4.19, 0.264, 0.061, 0.264, zinc)
  }
}

const model: BuildingDetail = {
  id: 'w169994348',
  name: 'Chartwell House',
  aliases: ['Like It Beauty Salon', '618 Newmarket Road', '620–622 Newmarket Road'],
  view: [3009.285, -940.213, 2983.404, -921.781, 4.57],
  wall: brick.tint,
  roof: slate,
  eaves,
  roofRise: 5.171,
  mass(k, site) {
    onPlot(k, site, site.points[5], site.points[6], (plot) => {
      frontage(plot)
      ends(plot)
      rear(plot)
      roofs(plot)
    })
    return true
  },
}
export default model
