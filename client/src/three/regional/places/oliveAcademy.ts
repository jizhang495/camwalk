import type { Feature, Vec2 } from '../../../geo'
import { opening, panel, type Opening } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import { china, classrooms, stock } from '../oliveClassrooms'
import type { Place } from '../placePainters'
import { pave, sheet, type P3 } from '../placeParts'
import { arc, band, deck, face, fronted, head, strip, wall } from '../trumpingtonRowParts'
import { even, light, like } from '../unionRoadParts'
import { paintYard } from '../yardParts'
import { at, cupboard, grounds, yaw } from './plans/oliveAcademy'

// Olive AP Academy, the former Roger Ascham Open-Air School, Ascham Road.
// Historic England 1331937 and the October 2021 view by Smb1001. The
// pebbledash, charcoal cap and red plinth continue round the rear service wing.
const cream = 'render:#e7ddc8'
const rubbed = 'matte:#aa5839'
const clay = like('agedClay:#684335')
const green = 'enamel:#304d41'
const mint = 'enamel:#bdd3c4'
const cap = 'matte:#4e4641'
const ridge = 7.52

function base(k: Kit, w: number, holes: Opening[], top = 3.73) {
  wall(k, [0, w], [-0.54, top], cream, holes, '#c6b698')
  let l = 0
  const run = (r: number) => {
    if (r <= l) return
    band(k, [l, r], [-0.53, 0.828], 0.049, stock)
    band(k, [l - 0.02, r + 0.02], [0.828, 0.906], 0.081, cap)
  }
  for (const h of holes)
    if (h.sill < 0.4) {
      run(h.x - h.w / 2)
      l = h.x + h.w / 2
    }
  run(w)
}

// Split the door screens at the transom. The reception overlight has
// six small panes across, continuing the sash beside it.
function casement(k: Kit, h: Opening, divisions = 2) {
  const { x, w, sill, depth, head } = h
  const door = sill < 0.4
  const leaves = door && w < 1.4 ? 1 : divisions
  if (door) {
    const top = head < 2.26 ? head : 2.08
    light(
      k,
      { ...h, head: top },
      {
        across: leaves * 3,
        bars: leaves === 1 ? [0.48, 0.73] : [0.23, 0.48, 0.73],
        frame: mint,
        glass: 'glass:#394b4d',
      }
    )
    const foot = leaves === 1 ? 0.87 : 0.34
    panel(k, x, sill + foot / 2, 0.041 - depth, w, foot, mint)
    for (const dx of even(-w / 2, w / 2, leaves + 1))
      k.box(x + dx, sill + foot / 2, 0.05 - depth, 0.039, foot - 0.07, 0.035, china)
    if (head > top)
      light(k, { ...h, sill: top }, { across: leaves * 3, bars: [0.5], frame: china, glass: 'glass:#738187' })
    k.box(x, sill - 0.06, 0, w + 0.06, 0.121, 0.365, 'stone:#9d9585')
    k.box(x + (leaves === 1 ? w / 2 - 0.145 : 0.072), 1.04, 0.079 - depth, 0.034, 0.178, 0.071, 'metal:#a4a093')
    if (leaves === 1 && head < 2.27) {
      k.box(x, 2.478, 0.296, 1.89, 0.118, 0.71, 'stone:#776d5b')
      for (const side of [-1, 1])
        k.rod(x + side * 0.68, 2.13, 0.046, x + side * 0.68, 2.448, 0.477, 0.066, 'stone:#d4cdbf', 4)
    }
  } else {
    light(k, h, {
      across: leaves * 3,
      bars: [0.2, 0.4, 0.6, 0.8],
      frame: china,
      glass: x < 5 ? 'glass:#879698' : 'glass:#405364',
    })
    panel(k, x, sill + 0.6 * (head - sill), 0.044 - depth, w, 0.114, china)
  }
  for (let j = 1; j < leaves; j++)
    k.box(
      x + w * (j / leaves - 0.5),
      (sill + head) / 2,
      0.043 - depth,
      0.073,
      head - sill,
      0.036,
      door ? mint : china
    )
}

function arch(k: Kit, h: Opening) {
  const r = h.w / 2,
    y = h.head + 0.038
  const inner = arc(h.x, y, r, r, 0, 21),
    outer = arc(h.x, y, r, r, 0.205, 21)
  strip(k, inner, outer, 0.022, '#c19f84')
  for (let i = 0; i < 21; i++) {
    const take = (line: Vec2[]) => {
      const [x, y] = line[i],
        [a, b] = line[i + 1]
      return [
        [x, y],
        [x + 0.94 * (a - x), y + 0.94 * (b - y)],
      ] as Vec2[]
    }
    strip(k, take(inner), take(outer), 0.032, [rubbed, '#a35134', '#ad5c40', '#a65539'][i % 4])
  }
  const [x, top] = inner[10]
  strip(
    k,
    [
      [x, top],
      [2 * h.x - x, top],
    ],
    [
      [x - 0.036, top + 0.42],
      [2 * h.x - x + 0.036, top + 0.42],
    ],
    0.047,
    '#b76a44'
  )
}

function reception(k: Kit, w: number) {
  const window = opening(9.04, 1.67, 0.918, 2.95)
  const door = opening(12.18, 1.72, 0.12, 2.95)
  const holes = [
    opening(2.12, 3.22, 0.918, 2.96),
    opening(5.11, 1.047, 0.1, 2.13),
    window,
    door,
    opening(16.02, 1.45, 0.918, 2.94),
    opening(18.13, 1.49, 0.918, 2.94),
    opening(20.17, 1.05, 0.09, 2.13),
    opening(22.35, 1.68, 0.918, 2.94),
    opening(24.83, 1.66, 0.918, 2.94),
  ]
  base(k, w, holes)
  for (const h of holes) {
    casement(k, h, h.w > 2 ? 4 : 2)
    if (h === door || h === window) arch(k, h)
    else head(k, h, 0.196, rubbed)
  }
  for (const x of [0.158, 6.56, 14.92, w - 0.158]) k.box(x, 1.96, 0.027, 0.324, 2.19, 0.119, stock)
  for (const x of [6.56, 14.92]) k.box(x, 3.29, 0.025, 0.324, 0.621, 0.116, stock)
  for (const x of [0.316, 15.181, w - 0.39]) {
    k.cyl(x, 1.55, 0.131, 0.042, 0.044, 3.59, green, 7)
    k.rod(x, 3.31, 0.131, x, 3.345, 0.486, 0.045, green, 7)
  }
  panel(k, 10.95, 0.436, 0.062, 0.657, 0.498, 'stone:#cdb99c')
  for (const y of [0.364, 0.481, 0.546]) panel(k, 10.95, y, 0.068, y === 0.481 ? 0.49 : 0.34, 0.017, '#998976')
  // Foundation stone, reception board and intercom beside the doors.
  k.box(13.96, 2.051, 0.027, 0.808, 0.575, 0.052, china)
  const label = { border: false, weight: 700 }
  k.sign(13.96, 1.859, 0.058, 0.805, 0.197, 'RECEPTION', '#713038', '#f3e0b6', 0, label)
  k.sign(14.102, 2.146, 0.061, 0.477, 0.106, 'Olive AP Academy', '#e7e8dd', '#716865', 0, label)
  for (const [x, tint] of [
    [13.659, '#9b3a50'],
    [13.742, '#c36636'],
  ] as const)
    k.cyl(x, 2.158, 0.061, 0.058, 0.058, 0.023, tint, 12, Math.PI / 2)
  k.box(13.664, 1.354, 0.032, 0.139, 0.313, 0.086, 'metal:#7e7264')
  k.box(10.74, 3.824, 0.111, 0.235, 0.247, 0.23, 'enamel:#302e29')
  k.box(10.74, 3.786, 0.137, 0.229, 0.184, 0.244, 'enamel:#f7e7b5')
  for (const sign of [-1, 0, 1]) {
    const x = 10.61 + sign * 0.392,
      s = sign ? 0.111 : 0.238,
      y = 4.947
    sheet(
      k,
      [
        [x - s, y, 0.018],
        [x, y - s, 0.018],
        [x + s, y, 0.018],
        [x, y + s, 0.018],
      ],
      rubbed
    )
  }
  panel(k, 10.61, 6.109, 0.026, 0.375, 0.984, '#524435')
  for (let i = 0; i <= 7; i++) k.box(10.61, 5.65 + i * 0.129, 0.057, 0.389, 0.041, 0.106, 'stone:#c7baa5')
  k.box(10.61, 6.652, 0.054, 0.503, 0.109, 0.201, 'stone:#8c775e')
  k.box(10.61, 5.593, 0.051, 0.47, 0.078, 0.176, 'stone:#705f4d')
  k.box(10.649, 4.523, 0.06, 0.28, 0.17, 0.12, 'enamel:#c6bca8')
}

// Split the four roof planes at their valleys. There is no continuous
// gutter or fascia across the projecting front or the assembly hall.
function roofs(k: Kit, w: number) {
  const join: P3 = [10.59, ridge, -4.07]
  const eave = 3.375
  function gutter(p: Vec2, q: Vec2) {
    face(k, p, q, (run) => {
      k.box(run / 2, eave - 0.072, -0.174, run, 0.163, 0.421, green)
      k.box(run / 2, eave + 0.008, 0.062, run, 0.083, 0.089, green)
    })
  }
  for (const front of [true, false]) {
    const z = front ? 0.394 : -8.536,
      left = front ? 6.198 : 5.317,
      right = front ? 15.017 : 15.695
    const end = front ? z : -26.658
    const peak: P3 = [10.59, ridge, end]
    k.rod(...join, ...peak, 0.083, clay, 6)
    for (const [x, v] of [
      [left, -0.196],
      [right, w + 0.193],
    ]) {
      const valley: P3 = [x, eave, z]
      sheet(k, [[v, eave, z], valley, join, [v, ridge, -4.07]], clay)
      if (front) {
        sheet(k, [peak, join, valley], clay)
        sheet(
          k,
          [
            [x, eave - 0.064, z],
            [10.59, ridge - 0.064, z],
            [10.59, ridge - 0.064, 0],
            [x, eave - 0.064, 0],
          ],
          'render:#dfd3be'
        )
        gutter(v < x ? [v, z] : [x, z], v < x ? [x, z] : [v, z])
      } else {
        sheet(k, [[x, eave, end], valley, join, peak], clay)
        gutter(v < x ? [x, z] : [v, z], v < x ? [v, z] : [x, z])
        gutter(v < x ? [x, end] : [x, z], v < x ? [x, z] : [x, end])
      }
      k.rod(x, eave, end, 10.59, ridge, end, 0.111, green, 4)
      k.rod(v, eave, z, v, ridge, -4.07, 0.091, green, 4)
    }
  }
  k.rod(-0.18, ridge, -4.07, w + 0.18, ridge, -4.07, 0.081, clay, 6)
  for (const x of [14.35, 21.89]) {
    k.box(x, 7.19, -3.55, 0.91, 2.07, 0.64, stock)
    k.box(x, 8.159, -3.55, 1.03, 0.132, 0.773, cap)
    k.box(x, 8.287, -3.55, 0.976, 0.132, 0.68, 'stone:#c9aa7d')
  }
  for (const z of [-11.72, -22.14]) {
    k.box(10.59, 7.583, z, 0.548, 0.682, 0.532, cream)
    for (let i = 0; i < 3; i++) k.box(10.59, 7.739 + i * 0.091, z, 0.586, 0.042, 0.551, cap)
    k.cyl(10.59, 8.137, z, 0.044, 0.473, 0.469, 'metal:#72675c', 4)
    k.cyl(10.59, 8.447, z, 0.03, 0.055, 0.226, cap, 6)
  }
}

function gable(k: Kit, w: number) {
  sheet(
    k,
    [
      [0, 3.729, 0],
      [w, 3.729, 0],
      [w / 2, ridge, 0],
    ],
    cream
  )
}

function administration(k: Kit, site: Feature) {
  fronted(k, site, 7, (p) => {
    const w = p[0][0]
    reception(k, w)
    sheet(
      k,
      [
        [6.522, 3.729, 0],
        [14.66, 3.729, 0],
        [10.59, ridge, 0],
      ],
      cream
    )
    roofs(k, w)
    for (const i of [0, 6]) {
      face(k, p[i], p[i + 1], (span) => {
        const holes = [opening(span / 2 - 0.36, 1.29, 0.11, 2.59), opening(span / 2 + 1.28, 1.28, 0.917, 2.59)]
        base(k, span, holes)
        for (const h of holes) {
          casement(k, h)
          head(k, h, 0.176, rubbed)
        }
        gable(k, span)
        panel(k, span / 2, 6.27, 0.03, 0.265, 0.875, cap)
        for (const x of [0.196, span - 0.196]) k.box(x, 2.304, 0.033, 0.33, 2.86, 0.09, stock)
      })
    }
    for (const i of [1, 5])
      face(k, p[i], p[i + 1], (span) => {
        const holes = even(0, span, i === 1 ? 4 : 2).map((x) => opening(x, 1.71, 0.921, 2.88))
        base(k, span, holes)
        for (const h of holes) casement(k, h)
      })
    for (const i of [2, 4])
      face(k, p[i], p[i + 1], (span) => {
        const lights = even(0.195, span - 0.195, 5).map((x, j) =>
          opening(x, 2.516, i === 2 && j === 0 ? 0.112 : 0.951, 3.039)
        )
        base(k, span, lights)
        for (const h of lights) casement(k, h, 3)
        for (let j = 0; j <= 5; j++) {
          const x = 0.195 + (j * (span - 0.39)) / 5
          k.box(x, 1.44, 0.14, 0.45, 3.46, 0.42, stock)
          k.box(x, 3.427, 0.061, 0.42, 0.55, 0.24, stock)
          k.box(x, 1.463, 0.217, 0.481, 0.133, 0.39, 'stone:#b08161')
        }
      })
    // Same edge as w1305770551, which has a flat roof at 3.2 m.
    face(k, p[3], p[4], (span) => {
      wall(k, [0, span], [-0.48, 3.73], cream)
      gable(k, span)
      panel(k, span / 2, 5.895, 0.031, 0.39, 0.914, cap)
    })
  })
}

function extension(k: Kit, site: Feature) {
  fronted(k, site, 7, (p) => {
    deck(k, p, 3.184, 'matte:#67625e')
    for (const i of [0, 2, 3, 4, 5, 6, 7, 8, 9])
      face(k, p[i], p[(i + 1) % p.length], (w) => {
        const holes =
          i === 7
            ? [
                opening(1.01, 1.08, 0.104, 2.39),
                opening(2.36, 1.021, 0.92, 2.39),
                opening(4.56, 1.32, 0.92, 2.39),
                opening(6.19, 0.716, 0.92, 2.39),
                opening(8.36, 1.87, 0.92, 2.39),
              ]
            : i === 5 || i === 8
              ? [opening(w * 0.5, 1.37, 0.92, 2.39)]
              : []
        base(k, w, holes, 3.19)
        for (const h of holes) {
          head(k, h, 0.166, rubbed)
          light(k, h, {
            across: h.w > 1.59 ? 6 : 3,
            bars: [0.33, 0.66, 0.78],
            frame: china,
            glass: 'glass:#586268',
            sill: h.sill > 0.8 ? 'stone:#c8ba9b' : undefined,
          })
        }
        k.box(w / 2, 3.194, -0.028, w + 0.111, 0.115, 0.192, cap)
        if (w > 5) k.cyl(w - 0.287, 1.445, 0.134, 0.044, 0.046, 3.396, green, 7)
      })
  })
}

function* groundsPaint(k: Kit) {
  const lay = (outline: Vec2[], y = -0.023, finish = 'asphalt:#847d75') =>
    pave(
      k,
      outline.map(([u, v]) => at(u, v)),
      y,
      finish
    )
  // Short walks from the service drive, with a lawn between the
  // reception doors and the screen on Ascham Road.
  lay([
    [-4.63, 1.25],
    [-4.79, -7.33],
    [-0.76, -8.18],
    [0.08, -4.21],
    [0.08, -0.17],
    [26.72, -0.17],
    [26.72, 2.23],
    [13.69, 2.23],
    [13.69, 11.69],
    [11.61, 11.69],
    [11.29, 5.14],
    [9.1, 4.99],
    [9.1, 2.17],
    [-0.54, 2.17],
  ])
  lay(
    [
      [-0.37, -8.26],
      [-0.37, -6.57],
      [-3.98, -6.57],
      [-5.12, -4.19],
      [-40.95, -3.42],
      [-43.19, -4.83],
      [-41.2, -6.29],
      [-7.26, -6.89],
      [-4.08, -8.26],
    ],
    -0.029
  )
  yield
  // The front walk bends towards the right of the first doorway.
  // The register shows a transverse branch across the third pavilion.
  for (const [x, z] of [
    [-18.05, -16.53],
    [-34.77, -16.46],
  ]) {
    lay(
      [
        [x - 1.17, z + 1.07],
        [x + 1.097, z - 1.24],
        [x + 2.26, z + 0.06],
        [x + 8.74, z + 2.16],
        [x + 11.73, -5.25],
        [x + 10.65, -4.92],
        [x + 7.78, z + 3.11],
        [x + 1.2, z + 1.41],
        [x + 0.1, z + 2.56],
      ],
      -0.02,
      'stone:#a4967c'
    )
    yield
  }
  lay(
    [
      [-55.17, -12.84],
      [-47.16, -20.84],
      [-46.16, -19.92],
      [-54.21, -11.86],
    ],
    -0.022,
    'stone:#a4967c'
  )
  lay(
    [
      [-46.58, -20.73],
      [-41.15, -5.47],
      [-42.62, -4.86],
      [-47.77, -19.97],
    ],
    -0.026,
    'stone:#a4967c'
  )
  lay(
    [
      [-24.85, -41.92],
      [5.04, -42.03],
      [7.87, -40.63],
      [7.87, -38.72],
      [-24.85, -38.92],
    ],
    -0.029
  )
  lay(
    [
      [-25.07, -51.09],
      [-22.37, -51.09],
      [-22.31, -38.5],
      [-25.07, -38.5],
    ],
    -0.025
  )
  lay(
    [
      [1.36, -31.36],
      [14.55, -31.36],
      [14.56, -35.19],
      [20.42, -35.19],
      [20.42, -37],
      [12.96, -37],
      [12.96, -32.73],
      [1.36, -32.73],
    ],
    -0.028,
    'flags:#a39887'
  )
  lay(
    [
      [6.86, -41],
      [8.59, -41],
      [13.69, -36.34],
      [13.09, -35.26],
    ],
    -0.019
  )
  yield
  const [x, z] = cupboard
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.594, 0, 1.91, 1.64, 1.126, stock)
      k.box(0, 1.452, 0, 2.032, 0.099, 1.235, cap)
      k.rod(-1.04, -0.18, 0.19, -1.04, 0.809, 0.19, 0.069, green, 7)
      k.rod(-1.04, 0.809, 0.19, -0.914, 0.87, 0.19, 0.069, green, 7)
    })
  )
  yield* paintYard(k, grounds)
}

export default {
  paint: groundsPaint,
  homes: {
    w166075628: administration,
    w1305770551: extension,
    ...classrooms,
  },
} satisfies Place
