import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import {
  arc,
  concrete,
  dark,
  edge,
  foot,
  glass,
  ground,
  hoop,
  panel,
  quad,
  rail,
  steel,
  stone,
  zinc,
} from '../regional/mathsCentreParts'
import { sheet, type P3 } from '../regional/placeParts'
import { level, soffit } from '../regional/places/plans/mathsBridge'
import { mathsBridgeLobby } from './mathsBridgeLobby'
import type { BuildingDetail } from './types'

// Common room and lecture rooms in the middle of the Centre for Mathematical
// Sciences (Pavilion A), by Edward Cullinan Architects, 2000. A vault under grass
// that opens to the lawn in a wave of zinc over a glass wall.
// Measured: roof heights, Environment Agency 1 m lidar, December 2019.
// Front, drums, blinds, grass and rails: CMS_Central_Core_01.jpg, Wikimedia Commons,
// and the photographs on cullinanstudio.com/project-cms.
// Estimated: the glass along both sides, which only the sunk gardens see. The survey
// ground at the door lies about 1.8 m lower than the real terrace, so the glass is
// taller than in fact.
const front: [number, number] = [-1046.95, -679.1],
  yaw = 1.283,
  long = 48
// Along the axis from the front, u runs back towards Wilberforce Road and s from -1 to 1 across.
const lip = (s: number) => -1.1 + 6.8 * s * s,
  end = (s: number) => long + 6.9 * Math.sqrt(Math.max(0, 1 - s * s)),
  half = (u: number) => Math.max(6.9, 14.3 - 0.175 * (u - 5.7)),
  roof = (s: number, u: number) =>
    9.35 + 3.2 * Math.max(0, 1 - (Math.max(0, u) / 50) ** 1.6) * (0.5 + 0.5 * Math.cos(Math.PI * s))
const at = (s: number, u: number, y = roof(s, u)): P3 => [s * half(u), y, -u]
const across = 20,
  s = (i: number) => (2 * i) / across - 1

function face(k: Kit, p: P3[], finish: string) {
  sheet(k, p.slice(0, 3), finish)
  sheet(k, [p[0], p[2], p[3]], finish)
}

/** Grass over the vault, with zinc along the wave at the front and along the gutters. */
function vault(k: Kit) {
  const rows = [0, 0.055, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9, 1]
  for (let i = 0; i < across; i++) {
    const [a, b] = [s(i), s(i + 1)],
      u = (t: number, q: number) => lip(q) + (end(q) - lip(q)) * t
    for (let j = 1; j < rows.length; j++) {
      const [t, T] = [rows[j - 1], rows[j]],
        green = j > 1 && i > 0 && i < across - 1
      face(k, [at(a, u(t, a)), at(b, u(t, b)), at(b, u(T, b)), at(a, u(T, a))], green ? 'grass:#7d9a52' : zinc)
    }
    // Rounded nose, then the soffit back to the glass
    const nose: [out: number, down: number][] = [
      [0, 0],
      [-0.28, 0.14],
      [-0.36, 0.42],
      [-0.2, 0.7],
      [0.9, 0.98],
      [2.7, 1.25],
    ]
    for (let j = 1; j < nose.length; j++) {
      const p = (q: number, [out, down]: [number, number]) => at(q, lip(q) + out, roof(q, lip(q)) - down)
      face(k, [p(a, nose[j]), p(b, nose[j]), p(b, nose[j - 1]), p(a, nose[j - 1])], j > 3 ? edge : zinc)
    }
  }
  // Paved walk with roof lights along the ridge, between handrails
  const step = 3.4
  for (let u = 2.4; u < long + 3; u += step) {
    const U = u + step - 0.12
    face(
      k,
      [
        [-0.75, roof(0, u) + 0.07, -u],
        [0.75, roof(0, u) + 0.07, -u],
        [0.75, roof(0, U) + 0.07, -U],
        [-0.75, roof(0, U) + 0.07, -U],
      ],
      stone
    )
    face(
      k,
      [
        [-0.4, roof(0, u) + 0.13, -u - 0.7],
        [0.4, roof(0, u) + 0.13, -u - 0.7],
        [0.4, roof(0, U) + 0.13, -U + 0.7],
        [-0.4, roof(0, U) + 0.13, -U + 0.7],
      ],
      dark
    )
  }
  for (const x of [-0.95, 0.95])
    rail(
      k,
      [
        [x, 0.4],
        [x, -long - 2],
      ],
      (_, z) => roof(0, -z) + 0.03,
      1
    )
}

// AccessAble's September 2024 survey shows the entrance mat between two
// seating groups and the stair rail behind them. Keep the sliding doors shut.
const pane = 'plateGlass:#a4bfc3',
  ash = '#b67d4b',
  hide = '#cd9b66',
  frame = 'metal:#41484a'

/** Bench, glass coffee table and two-seat sofa facing back towards the doors. */
function seating(k: Kit) {
  for (const z of [0, -1.8]) {
    for (const m of [-1, 1]) {
      k.box(m * 0.44, 0.32, z, 0.874, 0.29, 0.74, hide)
      for (const p of [-1, 1]) k.box(m * 0.76, 0.1, z + p * 0.27, 0.03, 0.2, 0.03, edge)
    }
  }
  for (const m of [-1, 1]) {
    k.box(m * 0.44, 0.6, -2.1, 0.874, 0.55, 0.19, hide, -0.12)
    k.box(m * 0.94, 0.52, -1.82, 0.16, 0.45, 0.74, hide)
    for (const p of [-1, 1]) k.box(m * 0.63, 0.185, -0.9 + p * 0.26, 0.021, 0.37, 0.021, steel)
  }
  k.box(0, 0.37, -0.9, 1.33, 0.027, 0.56, 'glass:#a7c5ca')
  // Ficus beside the entrance end of the bench
  k.cyl(0, 0.24, 0.76, 0.31, 0.22, 0.48, '#383636', 10)
  k.cyl(0, 0.48, 0.76, 0.28, 0.28, 0.018, '#443125', 10)
  k.rod(0, 0.48, 0.76, 0.04, 1.47, 0.76, 0.038, '#7b6044', 6)
  leafyShrub(k, [0, 0.88, 0.76], 1.26, 1.52, foliage('#66834d'), { cards: 52 })
}

/** Lower landing hidden by the stair guard. Reception is at the far left. */
function foyer(k: Kit) {
  k.box(0, -0.12, -6.85, 10.8, 0.24, 8.58, 'pavers:#836e62')
  k.box(0, 1.69, -11.14, 10.83, 3.4, 0.13, 'render:#958679')
  k.box(0, 3.32, -6.37, 10.84, 0.25, 9.75, 'castConcrete:#c9c4b9')
  for (const m of [-1, 1]) {
    k.box(m * 5.33, 1.69, -6.76, 0.12, 3.4, 8.74, 'render:#cfc8b8')
    k.at(m * 2.47, 0, -3.97, (-m * Math.PI) / 2, () => seating(k))
  }
  for (let i = 0; i < 6; i++) {
    k.box(0, 3.14, -5.37 - 0.96 * i, 10.6, 0.12, 0.78, '#95684b')
    for (const x of [-3.83, 0, 3.83]) k.cyl(x, 3.074, -5.74 - 0.96 * i, 0.091, 0.091, 0.017, 'light:#ffe1af', 8)
  }
  k.box(0, 0.012, -3.08, 2.38, 0.024, 2.97, '#575958')
  k.box(0, 0.027, -2.24, 2.38, 0.019, 1.39, 'grate:#aca9a1')

  // Red infill panels and notice boards along the stair to the lecture rooms
  k.box(0, 0.52, -6.25, 4.92, 1.04, 0.12, '#973a3b')
  for (const y of [0.1, 0.52, 0.96]) k.box(0, y, -6.14, 4.98, 0.048, 0.15, frame)
  k.box(0, 1.08, -6.12, 5, 0.071, 0.19, ash)
  for (let j = -2; j <= 2; j++) k.box(j * 1.19, 0.56, -6.12, 0.063, 1.12, 0.06, frame)
  k.box(1.37, 1.58, -6.22, 2.13, 0.94, 0.1, frame)
  for (let i = 0; i < 4; i++)
    k.box(0.63 + i * 0.49, 1.59, -6.156, 0.44, 0.77, 0.03, i === 2 ? '#a6bbc8' : '#e7e3d9')

  k.at(-3.73, 0, -10.68, 0.25, () => {
    arc(k, 1.62, -1.05, 1.05, 0, 1.03, '#af855e')
    hoop(k, 1.42, 1.72, -1.05, 1.05, 1.02, 1.08, frame)
    hoop(k, 1.5, 1.64, -1.05, 1.05, 2.16, 2.45, '#b59672')
    for (const m of [-1, 1]) k.box(m * 1.31, 1.62, 0.86, 0.05, 1.11, 0.05, steel)
    k.box(0, 1.38, 0.45, 1.82, 0.93, 0.15, '#ddab78')
    k.box(-0.51, 1.38, 1.18, 0.57, 0.38, 0.09, frame)
    k.box(0.41, 1.11, 1.14, 0.95, 0.038, 0.19, 'light:#ffdf9f')
    k.sign(0, 2.31, 1.655, 1.11, 0.21, 'Reception', 'transparent', '#3a3634', 0, {
      font: 'Arial,sans-serif',
      border: false,
      weight: 500,
    })
  })
}

/** The existing walk goes round both ends of the curved wind screen. The
 * outer automatic leaves are held against the wall, clear of that route. */
function vestibule(k: Kit, floor: number, head: number) {
  const lintel = floor + 2.36
  // Return the terrace flags under the glazing, down to the lawn level.
  const paving = (i: number, z: number): P3 => {
    const x = i * 2.17
    return [x, k.ground(x, z) + 0.054, z]
  }
  for (let i = -3; i < 3; i++) {
    const a = paving(i, 1.86),
      b = paving(i + 1, 1.86),
      c = paving(i + 1, -2.66),
      d = paving(i, -2.66)
    k.tri(a, b, c, 'flags:#e7d7be')
    k.tri(a, c, d, 'flags:#e7d7be')
  }
  // The outer ribbed mat bridges the slight fall from the door to the flags.
  sheet(
    k,
    [
      [-1.97, k.ground(-1.97, -0.39) + 0.079, -0.39],
      [1.97, k.ground(1.97, -0.39) + 0.079, -0.39],
      [1.97, floor + 0.021, -1.57],
      [-1.97, floor + 0.021, -1.57],
    ],
    'grate:#a6a79f'
  )
  k.at(0, 0, -6.9, 0, () => {
    const sill = (a: number) => k.ground(7.23 * Math.sin(a), 7.23 * Math.cos(a)) + 0.04
    arc(k, 7.23, -0.62, 0.62, sill, (a) => sill(a) + 0.074, steel)
    arc(k, 7.2, -0.62, 0.62, floor - 0.51, lintel, pane)
    arc(k, 7.2, -0.62, 0.62, lintel, head - 0.23, glass)
    hoop(k, 5, 7.6, -0.66, 0.66, head - 0.25, head, edge)
    hoop(k, 4.76, 7.28, -0.625, 0.625, lintel, lintel + 0.09, ash)
    for (const a of [-0.61, -0.35, -0.18, 0.18, 0.35, 0.61])
      k.box(
        7.21 * Math.sin(a),
        (floor + head) / 2 - 0.24,
        7.21 * Math.cos(a),
        0.029,
        head - floor - 0.01,
        0.042,
        Math.abs(a) === 0.35 ? ash : steel,
        0,
        a
      )
    // Follow the curved glass with the lettering, keeping it on the panes.
    for (const [label, width, a] of [
      ['Centre for', 1.58, -0.228],
      ['Mathematical', 2.06, 0.005],
      ['Sciences', 1.39, 0.249],
    ] as const)
      k.sign(
        7.22 * Math.sin(a),
        floor + 1.89,
        7.22 * Math.cos(a),
        width,
        0.41,
        label,
        'transparent',
        '#e0e3df',
        a,
        {
          font: 'Arial,sans-serif',
          border: false,
          weight: 400,
        }
      )
  })
  // Slatted soffit over the push pad and the inner pair of sliding doors.
  for (let i = 0; i < 24; i++)
    k.box((i - 11.5) * 0.35, lintel + 0.01, -1.65, 0.344, 0.06, 1.3, i % 3 ? ash : '#ab744a')
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.27,
      z = -0.49 - 0.058 * x * x
    k.cyl(x, lintel - 0.028, z, 0.111, 0.111, 0.035, steel, 10)
    k.cyl(x, lintel - 0.049, z, 0.079, 0.079, 0.013, 'light:#ffe1ad', 10)
  }
  // Closed 1.98 m inner pair. The centre mullion stops at the transom.
  k.box(0, lintel - 0.06, -1.55, 3.61, 0.17, 0.14, steel)
  k.box(0, floor - 0.02, -1.57, 3.51, 0.09, 0.25, edge)
  for (const x of [-1.025, -0.024, 0.024, 1.025]) k.box(x, floor + 1.135, -1.57, 0.047, 2.27, 0.079, frame)
  for (const h of [0.89, 1.54])
    for (let i = -10; i < 10; i++) {
      const x = (i + 0.5) * 0.175
      quad(k, x - 0.049, x + 0.049, floor + h, floor + h + 0.032, -1.612 - Math.abs(x) * 0.05, '#dcd9cc')
    }

  // A 98 cm leaf folds back against the corresponding fixed light. The
  // orange safety strips continue past the 1.10 m high pad and card reader.
  for (const m of [-1, 1]) {
    k.at(m * 2.45, floor, -1.81, m * 0.16, () => {
      k.box(0, 1.15, 0, 0.085, 2.42, 0.083, frame)
      k.box(m * 0.49, 2.286, 0.062, 0.98, 0.095, 0.07, steel)
      k.box(m * 0.49, 0.058, 0.062, 0.98, 0.11, 0.07, steel)
      k.box(m * 0.93, 1.16, 0.065, 0.052, 2.31, 0.056, ash)
      for (const h of [0.89, 1.54])
        for (let i = 0; i < 12; i++) {
          const u = m * (0.084 + i * 0.159)
          quad(k, u - 0.047, u + 0.047, h, h + 0.031, 0.087, '#ed7e2a')
        }
      k.box(m * 1.71, 0.44, 0, 0.108, 1.47, 0.112, edge)
      k.box(m * 1.71, 1.1, 0.063, 0.075, 0.128, 0.025, frame)
      k.box(m * 1.71, 0.996, 0.063, 0.044, 0.044, 0.026, '#c85d41')
    })
    k.box(m * 2.45, lintel - 0.057, -1.04, 0.096, 0.128, 1.69, frame)
  }
}

/** Precast drums with vertical blinds and a stack of projecting opening lights. */
function drum(k: Kit, head: number, side: number) {
  const low = Math.min(foot(k, -2.4, 2.4, -2), foot(k, -2.4, 2.4, 2)) - 0.3,
    y = k.ground(0, 2.5),
    height = head - y - 0.61
  k.cyl(0, (low + head - 0.06) / 2, 0, 2.45, 2.45, head - 0.06 - low, 'castConcrete:#e8e5d9', 32)
  k.cyl(0, head, 0, 2.6, 2.6, 0.12, edge, 32)
  k.cyl(0, head + 0.075, 0, 2.49, 2.49, 0.036, 'looseGravel:#dbd1be', 32)
  arc(k, 2.47, -0.64, 0.82, y + 0.07, y + height, dark)
  for (let i = 0; i < 16; i++) {
    const a = -0.6 + 0.065 * i
    k.box(
      2.5 * Math.sin(a),
      y + height / 2 + 0.03,
      2.5 * Math.cos(a),
      0.145,
      height - 0.11,
      0.018,
      i % 3 ? '#989f9a' : '#afb3a9',
      0,
      a + side * 0.46
    )
  }
  arc(k, 2.56, -0.64, 0.44, y + 0.07, y + height, pane)
  for (const a of [-0.64, 0.44, 0.82])
    k.box(
      2.52 * Math.sin(a),
      y + height / 2 + 0.03,
      2.52 * Math.cos(a),
      0.078,
      height + 0.02,
      0.12,
      steel,
      0,
      a
    )
  k.at(2.51 * Math.sin(0.63), y, 2.51 * Math.cos(0.63), 0.63, () => {
    const h = (height - 0.07) / 3
    for (let j = 0; j < 3; j++) {
      const tilt = j === 2 || (side < 0 && j === 1) ? -0.34 : 0,
        v = 0.07 + h * (j + 1 - 0.5 * Math.cos(tilt)),
        z = 0.052 - h * 0.5 * Math.sin(tilt)
      k.box(0, v, z, 0.83, h - 0.025, 0.068, steel, tilt)
      k.box(0, v, z + 0.045, 0.73, h - 0.149, 0.028, j ? glass : panel, tilt)
    }
  })
}

/** Glass wall behind the wave, with blinds, a canopy and a drum at each side. */
function entrance(k: Kit) {
  const door = ground(front[0] - 1.6, front[1] - 0.5),
    floor = door + 0.16,
    head = door + 3.45,
    n = 16,
    t = (i: number) => -0.94 + (1.88 * i) / n,
    p = (q: number, y: number): P3 => at(q, lip(q) + 2.75, y),
    top = (q: number) => roof(q, lip(q)) - 1.22
  for (let i = 0; i <= n; i++) {
    const a = t(i),
      [x, , z] = p(a, 0),
      low = foot(k, x - 0.5, x + 0.5, z) - 0.3,
      base = i === n / 2 ? floor + 2.36 : low,
      post = i === n ? soffit : top(a)
    k.box(x, (base + post) / 2, z + 0.05, 0.09, post - base, 0.14, steel)
    if (i === n) break
    // The last chord meets D's eastern return about 11% of the
    // way along. Only the lower pane continues under the landing.
    const last = i === n - 1,
      b = last ? a + (t(n) - a) * 0.11 : t(i + 1),
      [X, , Z] = p(b, 0),
      lobby = i >= 5 && i < 11,
      sill = lobby ? head : low - 0.3
    face(k, [p(a, sill), p(b, sill), p(b, top(b)), p(a, top(a))], glass)
    if (last) face(k, [p(b, sill), p(t(n), sill), p(t(n), soffit), p(b, soffit)], glass)
    if (lobby) {
      face(k, [p(a, low), p(b, low), p(b, head), p(a, head)], pane)
      face(k, [p(a, floor), p(b, floor), [X, floor, -2.56], [x, floor, -2.56]], 'pavers:#836e62')
    }
    k.rod(x, head + 0.1, z + 0.1, X, head + 0.1, Z + 0.1, 0.13, edge, 6)
  }
  // Ten independently guided screens hang just behind the leading edge.
  // In winter photographs the fabric is wound back into the head rails.
  const blind = (q: number, y: number): P3 => [p(q, 0)[0], y, p(q, 0)[2] + 2.06]
  for (let i = 0; i < 10; i++) {
    const a = 0.081 * (i - 5),
      b = a + 0.081,
      hi = head + 3.03,
      low = head + 1.34,
      [x, , z] = blind(a, 0),
      [X, , Z] = blind(b, 0)
    face(
      k,
      [blind(a + 0.003, low), blind(b - 0.003, low), blind(b - 0.003, hi), blind(a + 0.003, hi)],
      '#e1dfd9'
    )
    k.rod(x, hi, z, X, hi, Z, 0.056, steel, 6)
    k.rod(x, low, z, X, low, Z, 0.025, panel, 5)
    k.box(x, (hi + low) / 2, z, 0.047, hi - low, 0.076, steel)
    k.box(x, hi, z - 1.02, 0.055, 0.064, 2.04, steel)
    if (i === 9) {
      k.box(X, (hi + low) / 2, Z, 0.047, hi - low, 0.076, steel)
      k.box(X, hi, Z - 1.02, 0.055, 0.064, 2.04, steel)
    }
  }
  vestibule(k, floor, head)
  k.at(0, floor, 0, 0, () => foyer(k))
  for (const m of [-1, 1]) k.at(m * 7.1, 0, -3, m * 0.16, () => drum(k, head, m))
}

/** Two floors of glass between concrete posts, along the sunk gardens. */
function sides(k: Kit) {
  // From the end of the glass wall under the wave
  const start = lip(0.94) + 2.75
  const line: [number, number][] = [[0.94 * half(start), -start]]
  for (let u = 8.5; u < long; u += 3) line.push([half(u) - 1, -u])
  // The fourth chord at the west end faces the bridge from B.
  const bridge = line.length + 4
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI / 2 - (i * Math.PI) / 8
    line.push([5.9 * Math.sin(a), -long - 5.9 * Math.cos(a)])
  }
  const all = [
    ...line,
    ...line
      .slice(0, -9)
      .reverse()
      .map(([x, z]): [number, number] => [-x, z]),
  ]
  for (let i = 1; i < all.length; i++) {
    const [a, b] = [all[i - 1], all[i]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (w < 0.1) continue
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const low = foot(k, -w / 2, w / 2, 0.3) - 0.4
      // The ground-floor links to D and H meet the straight, glazed
      // sides. Keep the lower storey continuous under each opening.
      const linked = (a[0] > 0 && b[1] >= -14.5) || (a[0] < 0 && a[1] >= -44.5 && b[1] <= -38.5)
      const head = linked || i === bridge ? soffit : 9.1
      quad(k, -w / 2, w / 2, low, head, 0, glass)
      const post = linked || i === bridge + 1 ? soffit : 9.1
      k.box(-w / 2, (low + post) / 2, 0.05, 0.3, post - low, 0.3, concrete)
      k.box(0, (low + head) / 2, 0.03, 0.07, head - low, 0.1, steel)
      if (i === bridge || linked) {
        k.box(0, level - 0.14, 0.04, w + 0.04, linked ? 0.266 : 0.28, 0.24, concrete)
        if (i === bridge) mathsBridgeLobby(k)
      } else k.box(0, 5.75, 0.04, w + 0.04, 0.4, 0.24, concrete)
    })
  }
  // Gutter board under the eaves
  const n = 14
  for (const m of [-1, 1])
    for (let i = 0; i < n; i++) {
      const u = (j: number) => 5.7 + ((long - 5.7) * j) / n
      const [p, q] = m > 0 ? [u(i), u(i + 1)] : [u(i + 1), u(i)]
      face(k, [at(m, p, 8.95), at(m, q, 8.95), at(m, q, 9.36), at(m, p, 9.36)], edge)
      const inner = (v: number): P3 => [m * (half(v) - 1.1), 9, -v]
      face(k, [inner(p), inner(q), at(m, q, 8.95), at(m, p, 8.95)], edge)
    }
  k.at(0, 0, -long, Math.PI, () => {
    arc(k, 6.9, -Math.PI / 2, Math.PI / 2, 8.95, 9.36, edge)
  })
}

const model: BuildingDetail = {
  id: 'w12861748',
  name: 'Centre for Mathematical Sciences',
  aliases: ['Department of Applied Mathematics and Theoretical Physics', 'Faculty of Mathematics', 'DAMTP'],
  view: [-1022, -672, -1048, -680, 5],
  wall: concrete,
  eaves: 6,
  roofRise: 0,
  mass(k, site) {
    k.at(front[0], -foundationLevel(site), front[1], yaw, () => {
      vault(k)
      entrance(k)
      sides(k)
    })
    return true
  },
}
export default model
