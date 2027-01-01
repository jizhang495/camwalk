import type { Feature, Vec2 } from '../../../geo'
import { at, opening, panel } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { buff, chalk, classroom, clay, schoolPitch, timber } from '../countySchoolParts'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet } from '../placeParts'
import { deck, face, fronted } from '../trumpingtonRowParts'
import { even, like, ranks } from '../unionRoadParts'
import { beds, bin, cover, front, gates, play, ramp, struts, yard } from './plans/castleSchool'

// Castle School, D12 B245-S1. Smb1001, 31 Oct 2021, looking across the
// old single-storey ranges to the green board gable. The curved eastern
// colonnade appears in Cambridge 2000, P62014182e, 20 Jun 2006.
// Heights relative to the ground from the EA TL4560 last returns.
const green = 'enamel:#20645b'
const boards = 'enamel:#3f8b74'
const cream = 'render:#ede1c5'
const dark = 'enamel:#4d5254'
const brown = like('concrete:#825e4d')
const low = 2.94
const field = 3.38

function gateSide(k: Kit, w: number) {
  const lights = ranks([3.48, 7.25, 10.67], 1.53, [[0.82, 2.36]])
  const doors = opening(w - 2.99, 5.6, 0.05, 2.57)
  classroom(k, w, low, [...lights, doors])
  for (const h of lights) {
    k.box(h.x, 2.47, 0.018, h.w + 0.22, 0.18, 0.073, buff)
    panel(k, h.x, 1.78, 0.029 - h.depth, h.w - 0.12, 0.049, chalk)
  }
  k.box(11.59, 1.63, 0.06, 0.075, 2.35, 0.11, green)
  k.cyl(11.53, 2.2, 0.055, 0.18, 0.18, 0.11, '#eee9df', 14, Math.PI / 2)
  // Deep green casements around the paired doors.
  for (const x of even(doors.x - 3.13, doors.x + 3.13, 7)) k.box(x, 1.32, -0.083, 0.061, 2.5, 0.084, green)
  for (const y of [0.18, 1.04, 2.09, 2.53]) k.box(doors.x, y, -0.051, 5.61, 0.069, 0.086, green)
}

function cloister(k: Kit, w: number, count: number) {
  const span = w / count
  const lights = even(0, w, count).map((x, i) => opening(x + (i % 2 ? 0.44 : -0.44), 2.44, 0.81, 2.52))
  const doors = even(0, w, count).map((x, i) => opening(x + (i % 2 ? -1.79 : 1.79), 1.04, 0.065, 2.52))
  classroom(k, w, field, [...lights, ...doors], 'render:#c8b598')
  for (const { x } of lights) {
    k.box(x, 0.18, 0.013, 3.31, 0.25, 0.047, buff)
    panel(k, x, 1.42, -0.112, 2.41, 0.046, chalk)
    panel(k, x, 2.02, -0.112, 2.41, 0.042, chalk)
  }
  for (const { x } of doors) k.box(x, 0.44, -0.04, 0.97, 0.72, 0.045, timber)
  for (let j = 1; j < count; j++) {
    k.box(j * span, 1.62, 0.05, 0.133, 3.44, 0.12, timber)
    k.box(j * span, 3.54, 1.17, 0.111, 0.145, 2.61, timber, -0.184)
  }
}

// The board-clad gable stands on the hall behind the low entrance.
function hall(
  k: Kit,
  l: number,
  r: number,
  front: number,
  back: number,
  base: number,
  peak: number,
  finish: string,
  colour: string
) {
  const mid = (l + r) / 2
  const p: [number, number, number] = [mid, peak, front],
    q: [number, number, number] = [mid, peak, back]
  sheet(k, [[l, base, front], [l, base, back], q, p], finish)
  sheet(k, [[r, base, back], [r, base, front], p, q], finish)
  for (const z of [front, back]) {
    const tip: [number, number, number] = [mid, peak, z]
    sheet(k, [[l, low, z], [r, low, z], [r, base, z], tip, [l, base, z]], colour)
    for (const x of [l, r]) k.rod(x, base, z, ...tip, 0.13, chalk, 5)
  }
  for (const x of [l, r])
    sheet(
      k,
      [
        [x, low, front],
        [x, low, back],
        [x, base, back],
        [x, base, front],
      ],
      buff
    )
  k.rod(...p, ...q, 0.102, finish, 6)
}

function castle(k: Kit, site: Feature) {
  fronted(k, site, 35, (p, grade) => {
    for (const [i, a] of p.entries())
      face(k, a, p[(i + 1) % p.length], (w) => {
        if (i === 41) {
          gateSide(k, w)
        } else if (i >= 24 && i <= 26) {
          cloister(k, w, [4, 4, 2][i - 24])
          return
        } else if (i === 23) {
          classroom(k, w, field, [opening(3.55, 2.4, 0.89, 2.59)])
          return
        } else if (i === 27) {
          classroom(k, w, field, [opening(w - 2.21, 1.46, 0.61, 2.69)])
          for (const y of [1.11, 1.59]) panel(k, w - 2.21, y, -0.12, 1.38, 0.055, chalk)
          k.cyl(w - 2.15, 4.22, 0.067, 0.516, 0.516, 0.111, 'stone:#d1c9b0', 24, Math.PI / 2)
          k.cyl(w - 2.15, 4.22, 0.128, 0.411, 0.411, 0.034, cream, 24, Math.PI / 2)
          return
        } else {
          const count = w >= 4.65 ? Math.max(1, Math.round(w / 4.27)) : 0
          const windows = count
            ? ranks(even(0.4, w - 0.4, count), Math.min(2.41, (w - 0.86) / count - 0.74), [[0.86, 2.42]])
            : []
          if ([0, 11, 18, 29, 34, 36, 42].includes(i)) windows[0] = opening(windows[0].x, 1.94, 0.061, 2.56)
          classroom(k, w, low, windows, i === 36 || i === 37 ? cream : buff)
        }
        k.box(w / 2, low - 0.058, -0.037, w + 0.04, 0.117, 0.18, chalk)
        k.box(w / 2, low + 0.077, -0.034, w + 0.04, 0.179, 0.205, dark)
      })
    deck(k, p, low)
    hall(k, 14.89, 27.62, 33.96, 17.27, 3.66, 6.69, brown, boards)
    for (let i = 0; i <= 24; i++) {
      const y = 3.17 + i * 0.134
      const w = 12.71 * Math.min(1, (6.69 - y) / 3.03)
      panel(k, 21.255, y, 33.98, w, 0.021, '#26685c')
    }
    hall(k, 5.55, 14.22, 25.79, -0.53, 3.52, 4.92, brown, dark)
    hall(k, 0.28, 24.43, -7.88, -32.85, 3.39, 7.46, brown, cream)
    // The north return, smaller field-facing gable and the pitched
    // classroom on the south all rise independently above the low decks.
    const north: [Vec2, Vec2, Vec2, Vec2] = [
      [46.8, -31.52],
      [23.77, -31.52],
      [23.77, -22.07],
      [46.8, -22.07],
    ]
    schoolPitch(k, north, low, 6.6, 0.16, cream, brown, 3.72)
    hall(k, 47.97, 59.16, 66.86, 36.41, low + 0.08, 5.47, clay, cream)

    // Three chords trace the shallow curve. The deep veranda has a
    // separate upswept roof and its own matched line of support posts.
    const rear: Vec2[] = [p[23], [64.8, 10.7], [65.4, -10.31], p[28]]
    for (let i = 0; i < 3; i++) {
      const [a, b, c, d] = [p[24 + i], p[25 + i], rear[i + 1], rear[i]]
      const l = cover[i],
        r = cover[i + 1]
      sheet(k, [at(a, field), at(b, field), at(c, 5.71), at(d, 5.71)], clay)
      sheet(k, [at(c, low), at(d, low), at(d, 5.71), at(c, 5.71)], cream)
      sheet(k, [at(a, field), at(b, field), at(r, 3.96), at(l, 3.96)], clay)
      k.rod(...at(l, 3.86), ...at(r, 3.86), 0.133, timber, 5)
      k.rod(...at(c, 5.68), ...at(d, 5.68), 0.092, clay, 6)
    }
    // Bring each post up to the same beam, even where the field falls
    // away from the foundations. The feet stay on the walk.
    for (const [x, z] of struts) {
      const base = grade(x, z)
      k.box(x, (3.72 + base) / 2, z, 0.144, 4.02 - base, 0.144, timber)
      k.box(x, base + 0.21, z, 0.156, 0.504, 0.156, 'metal:#aca99a')
    }
    for (const [a, b, c] of [
      [p[27], p[28], cover[3]],
      [p[24], p[23], cover[0]],
    ]) {
      sheet(k, [at(a, field), at(b, field), at(b, 5.71)], cream)
      k.rod(...at(a, field), ...at(b, 5.71), 0.088, chalk, 5)
      k.rod(...at(a, field), ...at(c, 3.96), 0.122, timber, 5)
    }
  })
}

function board(k: Kit) {
  const [x, z] = yard(8.22, 54.55)
  const paint = 'enamel:#b8bec3'
  const background = '#233b63'
  const label = { font: 'Arial,sans-serif', height: 0.99, border: false }
  rigid(k, k.ground(x, z), () =>
    k.at(x, -0.067, z, -Math.PI / 4 - Math.atan2(1.54, 2.88), () => {
      for (const side of [-1, 1]) k.cyl(side * 0.461, 1.19, -0.036, 0.034, 0.034, 2.54, paint, 8)
      k.box(0, 2.415, 0, 1.193, 0.611, 0.061, background)
      panel(k, -0.449, 2.415, 0.037, 0.286, 0.611, '#eeeeeb')
      for (const [y, colour] of [
        [2.66, '#944737'],
        [2.62, '#426497'],
      ] as const)
        for (let i = 0; i < 6; i++)
          k.rod(
            -0.56 + i * 0.036,
            y + (i % 2) * 0.031,
            0.044,
            -0.524 + i * 0.036,
            y + ((i + 1) % 2) * 0.031,
            0.044,
            0.011,
            colour,
            4
          )
      k.sign(-0.076, 2.651, 0.038, 0.397, 0.067, 'Cambridgeshire', background, '#f2f2ed', 0, label)
      k.sign(-0.083, 2.591, 0.038, 0.383, 0.055, 'County Council', background, '#f2f2ed', 0, label)
      k.sign(0.14, 2.398, 0.039, 0.797, 0.143, 'Castle School', background, '#f8f7e9', 0, {
        ...label,
        weight: 700,
      })
      k.box(0, 2.794, -0.041, 0.061, 0.217, 0.068, paint)
      k.box(0, 2.867, 0, 0.17, 0.093, 0.081, dark, 0.44)
    })
  )
  const [u, v] = bin
  rigid(k, k.ground(u, v), () => {
    k.cyl(u, 0.411, v, 0.265, 0.271, 0.866, green, 14)
    k.cyl(u, 0.86, v, 0.194, 0.194, 0.124, '#253736', 14)
    k.cyl(u, 0.952, v, 0.12, 0.291, 0.112, green, 14)
    for (const h of [0.07, 0.212, 0.751]) k.cyl(u, h, v, 0.278, 0.278, 0.023, green, 14)
  })
}

function* grounds(k: Kit) {
  pave(k, front, -0.029, 'aggregate:#b6aea3')
  pave(k, [yard(7.2, 54), yard(7.92, 41.1), yard(10.5, 41.1), yard(10.1, 55.54)], -0.02, 'grass:#929c5a')
  yield
  board(k)
  for (const line of gates)
    yield* alongParts(k, line, 2.44, (w, _, last) => {
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.893, 0, 0.093, 1.98, 0.106, green)
      for (const y of [0.118, 1.664]) k.box(0, y, 0, w, 0.036, 0.049, green)
      for (const x of even(-w / 2, w / 2, Math.round(w / 0.135))) k.box(x, 0.986, 0, 0.019, 1.739, 0.021, green)
      if (line !== gates[1]) return
      for (let j = 0; j < 20; j++) {
        const a = (Math.PI * j) / 10,
          b = (Math.PI * (j + 1)) / 10
        k.rod(
          0.432 * Math.cos(a),
          0.956 + 0.584 * Math.sin(a),
          0.052,
          0.432 * Math.cos(b),
          0.956 + 0.584 * Math.sin(b),
          0.052,
          0.017,
          green,
          4
        )
      }
    })
  for (const line of beds) {
    clippedHedge(k, line, 1.44, 0.78, '#647646')
    yield
  }
  // Paving continues around the gable, without a step across either
  // approach. The lower path lies beyond the grassy bank.
  pave(
    k,
    [
      yard(67.32, -22.49),
      yard(75.59, -21),
      yard(74.1, -10.04),
      yard(73.75, 10.25),
      yard(77.78, 31.68),
      yard(81.26, 31.21),
      yard(77.44, 10.16),
      yard(77.6, -9.8),
      yard(79.43, -21.98),
      yard(75.9, -24.78),
      yard(65.82, -25.03),
    ],
    -0.028,
    'flags:#c5b8a1'
  )
  pave(
    k,
    [
      yard(89.52, -27.22),
      yard(90.12, -10.44),
      yard(90.64, 9.96),
      yard(91, 34.14),
      yard(85.79, 33.46),
      yard(85.5, 11.51),
      yard(86.38, -3.37),
      yard(85.5, -11.9),
      yard(85.45, -18.55),
      yard(85.77, -22.74),
      yard(85.91, -24.76),
      yard(85.6, -26.91),
    ],
    -0.031,
    'asphalt:#726e68'
  )
  pave(
    k,
    [
      yard(89.51, -27.26),
      yard(89.53, -28.74),
      yard(86.08, -29.21),
      yard(82.4, -29.03),
      yard(77.11, -29.45),
      yard(73.36, -30.22),
      yard(72.88, -28.73),
      yard(76.48, -27.91),
      yard(82.96, -27.44),
      yard(85.43, -26.91),
    ],
    -0.027,
    'aggregate:#c6b399'
  )
  pave(
    k,
    [...ramp, yard(86.27, -24.51), yard(86.23, -26.74), yard(80.11, -24.1), yard(79.19, -21.42)],
    -0.019,
    'flags:#d0c6b0'
  )
  pave(
    k,
    [yard(79.44, 21.99), yard(86.67, 21.99), yard(86.67, 23.38), yard(79.44, 23.38)],
    -0.019,
    'flags:#d0c6b0'
  )
  yield
  yield* alongParts(k, ramp, 1.62, (w, _, last) => {
    for (const side of last ? [-1, 1] : [-1]) k.box((side * w) / 2, 0.355, 0, 0.065, 0.94, 0.065, green)
    k.box(0, 0.814, 0, w, 0.043, 0.053, green)
    for (const x of even(-w / 2, w / 2, Math.round(w / 0.12))) k.box(x, 0.126, 0, 0.11, 0.48, 0.115, timber)
  })
  for (const line of play)
    yield* alongParts(k, line, 2.54, (w, _, last) => {
      for (const side of last ? [-1, 1] : [-1]) k.box((side * w) / 2, 0.431, 0, 0.06, 1.128, 0.066, green)
      for (const y of [0.113, 0.95]) k.box(0, y, 0, w, 0.029, 0.031, green)
      for (const x of even(-w / 2, w / 2, Math.round(w / 0.186))) k.box(x, 0.54, 0, 0.017, 0.87, 0.016, green)
    })
}

export default { paint: grounds, homes: { w166075644: castle } } satisfies Place
