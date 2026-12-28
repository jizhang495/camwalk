import type { Kit } from './kit'
import { coat, face, type Point } from './regional/homeFinish'
import { panel, windowGlass } from './wallPanel'

// Trinity College, Angel Court Y. See the two source views in public/trinity.
// The short north return of the shop ends before the mapped bend. The gable
// spans that bend, with a second oriel above the next run of square-paned lights.
const stone = 'portland:#e2ceac',
  ledge = 'portland:#efe0c6',
  weathered = 'stone:#bba990',
  lead = 'metal:#4c5258'

// The lane walls have a fine thrown finish. Reduce the shared pebbledash
// aggregate to a few millimetres here. Vary the grain between ledges but
// share UVs at each join, with darker runs below the sills.
const dash = coat('dash:#ebe0ca')
const roughcast = { ...dash, scale: 23.6, gain: dash.gain * 1.39 }
function stucco(k: Kit, w: number, top: number, z: number) {
  const divisions = Math.ceil(w / 0.62)
  const rows = [3.89, 4.53, 5.73, 6.26, 7.19, 7.73, 8.65, 9.49, 10.09, top]
  const vertex = (i: number, j: number) => {
    const u = (i / divisions - 0.5) * w,
      y = rows[j]
    const run = Math.sin(u * 14.39 + j * 7.23)
    const wet = j === 2 || j === 5 || j === 7 ? 0.79 + run * 0.16 : 0.98 + run * 0.1
    return {
      p: [u, y, z] as Point,
      uv: [u + 0.117 * run, y + 0.092 * Math.sin(22 * u + 3 * j)] as [number, number],
      wet,
    }
  }
  for (let i = 0; i < divisions; i++)
    for (let j = 1; j < rows.length; j++) {
      const q = [vertex(i, j - 1), vertex(i + 1, j - 1), vertex(i + 1, j), vertex(i, j)]
      face(
        k,
        q.map((v) => v.p),
        roughcast,
        q.map((v) => v.uv),
        q.map((v) => v.wet)
      )
    }
}

// Rain-darkened patches on the horizontal projections and recessed stone
// tablets. Vary the shade along the lip and let it fade down the stone.
function patina(k: Kit, x: number, y: number, z: number, w: number, h: number, gain = 1) {
  const count = Math.ceil(w / 0.203)
  const value = (i: number) => 0.71 + 0.29 * Math.sin(i * 11.027 + y * 7.531 + x * 2.94)
  const start = x - w / 2
  for (let i = 0; i < count; i++) {
    const l = start + (w * i) / count,
      r = start + (w * (i + 1)) / count,
      b = y - h / 2,
      t = y + h / 2
    const a = value(i) * gain,
      d = value(i + 1) * gain
    k.tri([l, b, z], [r, b, z], [r, t, z], 'plaster:#ecd7b4', undefined, [
      0.93 * gain + a * 0.49,
      0.93 * gain + d * 0.49,
      d,
    ])
    k.tri([l, b, z], [r, t, z], [l, t, z], 'plaster:#ecd7b4', undefined, [0.93 * gain + a * 0.49, d, a])
  }
}

// A folded leaf with a raised rib. The same carving occurs on the flared
// corner support, on the brackets under the windows and along the frieze.
function leaf(k: Kit, x: number, y: number, z: number, w: number, h: number, dx = 0) {
  const foot: Point = [x, y, z],
    ridge: Point = [x + dx * 0.58, y + 0.63 * h, z + w * 0.38],
    tip: Point = [x + dx, y + h, z + 0.02]
  for (const s of [-1, 1]) {
    const side: Point = [x + dx * 0.64 + (s * w) / 2, y + 0.72 * h, z]
    const tint = s < 0 ? ledge : stone
    k.tri(foot, side, ridge, tint)
    k.tri(side, tip, ridge, tint)
  }
}

// A shallow segmental hood above the attic pair and each lower oriel light.
function hood(k: Kit, x: number, y: number, z: number, width: number) {
  let u = x - width / 2,
    v = y
  for (let j = 1; j <= 6; j++) {
    const t = j / 6
    const a = x + (t - 0.5) * width,
      b = y + width * 0.416 * t * (1 - t)
    k.rod(u, v, z, a, b, z, 0.027, ledge, 5)
    u = a
    v = b
  }
}
const sky = ['glass:#729bbf', 'glass:#91bcdf', 'glass:#6e97b4']
const trees = ['glass:#435b47', 'glass:#5a7060', 'glass:#384c50']

// The lower oriel reflects a canopy, brightest near the head. Carry the
// variation across the lead grid, with a cooler cast towards Trinity Street.
function canopy(k: Kit, x: number, y: number, z: number, w: number, h: number, light: number) {
  const tint = ['glass:#3b535b', 'glass:#3e554d', 'glass:#435a4a'][light]
  const levels = [0, 0.29, 0.6, 0.83, 1]
  const gains = [0.47, 0.78, 0.58, 1.62, 1.18]
  const point = (u: number, v: number): Point => [x + (u * w) / 2, y + (levels[v] - 0.5) * h, z]
  const shade = (u: number, v: number) => gains[v] * (1 + 0.42 * Math.sin(2.13 * u + 3.82 * v + light * 4.7))
  for (const u of [-1, 0])
    for (let v = 0; v < levels.length - 1; v++) {
      const a = point(u, v),
        b = point(u + 1, v),
        c = point(u + 1, v + 1),
        d = point(u, v + 1)
      const low = shade(u, v),
        high = shade(u + 1, v + 1)
      k.tri(a, b, c, tint, undefined, [low, shade(u + 1, v), high])
      k.tri(a, c, d, tint, undefined, [low, high, shade(u, v + 1)])
    }
}

function lights(k: Kit, w: number, y: number, z: number, h: number, n: number, seed: number) {
  const pitch = w / n
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * pitch
    const width = pitch - 0.195,
      height = h - 0.097,
      rows = h > 1.2 ? 6 : 4
    panel(k, x, y, z, pitch - 0.09, h, '#f4f3e8')
    // The three-light corner has a bright strip of sky in the upper lights
    // and green reflections below. Individual panes share the live probe.
    const tints = y > 8.3 ? sky : trees
    if (n === 3 && y < 8.3) canopy(k, x, y, z + 0.009, width, height, i)
    else if (n === 3) {
      const dx = width / 3,
        dy = height / rows
      for (let u = 0; u < 3; u++)
        for (let v = 0; v < rows; v++) {
          const tint = sky[u]
          const l = x + (u - 1.5) * dx,
            b = y - height / 2 + v * dy
          const low = 0.83 + v * 0.051
          const high = low + 0.12
          const p: Point = [l, b, z + 0.009],
            q: Point = [l + dx, b + dy, z + 0.009]
          k.tri(p, [l + dx, b, p[2]], q, tint, undefined, [low, low, high])
          k.tri(p, q, [l, b + dy, p[2]], tint, undefined, [low, high, high])
        }
    } else windowGlass(k, x, y, z + 0.009, width, height, 0, y < 8.3, tints[(seed + i) % 3])
    for (const side of [-1, 1]) panel(k, x + (side * width) / 6, y, z + 0.017, 0.012, height, '#777772')
    for (let j = 1; j < rows; j++)
      panel(k, x, y + (j / rows - 0.5) * height, z + 0.021, width, 0.014, '#84827a')
  }
  for (let i = 0; i <= n; i++) {
    const edge = !i || i === n
    k.box(i * pitch - w / 2, y, z + 0.029, edge ? 0.131 : 0.117, h + 0.067, 0.15, stone)
  }
  for (const s of [-1, 1]) k.box(0, y + s * (h / 2 + 0.04), z + 0.052, w + 0.33, 0.097, 0.213, ledge)
}

// The three-light corner turns onto Trinity Street. The two levels share
// jambs, projecting sills and the ball finials above the lower entablature.
export function oriel(k: Kit, x: number, w: number, name = false) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 7.188, 0.123, w, 6.56, 0.274, 'render:#bfb7a7')
    stucco(k, w, 10.46, 0.274)
    const span = w * 0.69
    for (const y of [5.39, 8.55]) {
      lights(k, span, y, 0.293, 1.4, 3, y > 7 ? 14 : 5)
      if (y < 7) for (const i of [-1, 0, 1]) hood(k, (i * span) / 3, y + 0.77, 0.438, span * 0.295)
      for (const s of [-1, 1]) {
        const u = s * (span / 2 + 0.077)
        k.box(u, y, 0.339, 0.16, 1.58, 0.184, stone)
        k.box(u, y + 0.836, 0.354, 0.309, 0.094, 0.254, ledge)
        k.box(u, y - 0.91, 0.328, 0.127, 0.283, 0.13, weathered, -0.23)
        leaf(k, u, y - 1.24, 0.364, 0.182, 0.41)
        if (y < 7) k.ball(u, 6.416, 0.365, 0.12, 0.126, 0.12, weathered)
      }
      k.box(0, y + 0.91, 0.319, span + 0.49, 0.092, 0.242, stone)
      patina(k, 0, y - 0.739, 0.458, span + 0.33, 0.093)
      patina(k, 0, y + 0.91, 0.447, span + 0.464, 0.089)
    }
    for (const y of [3.931, 9.505, 10.463])
      k.box(0, y, 0.173, w + 0.077, 0.097, 0.43, y === 3.931 ? lead : weathered)
    patina(k, 0, 10.463, 0.394, w + 0.069, 0.096)
    for (const side of [-1, 1]) {
      const u = side * (w / 2 - 0.142)
      k.box(u, 10.48, 0.189, 0.284, 0.227, 0.33, stone)
      k.box(u, 10.617, 0.197, 0.339, 0.07, 0.368, weathered)
      // Recessed end panels above the upper oriel, dark at the foot.
      const v = side * (span / 2 + 0.067)
      k.box(v, 9.758, 0.299, 0.365, 0.429, 0.079, ledge)
      patina(k, v, 9.736, 0.344, 0.282, 0.322, 1.24)
      k.box(v, 9.963, 0.344, 0.393, 0.043, 0.11, stone)
      k.box(v, 9.579, 0.361, 0.392, 0.059, 0.134, weathered)
      patina(k, v, 9.623, 0.351, 0.267, 0.076, 0.56)
    }
    if (name) {
      // Stone field, lead drip and stepped cornice above the arcade.
      k.box(0, 4.291, 0.285, w - 0.34, 0.59, 0.044, 'honedStone:#b9a995')
      patina(k, 0, 4.291, 0.314, w - 0.345, 0.586, 1.25)
      k.box(0, 4.577, 0.337, w - 0.296, 0.053, 0.181, weathered)
      k.box(0, 3.997, 0.323, w + 0.069, 0.049, 0.206, stone)
      k.box(0, 3.891, 0.387, w + 0.11, 0.047, 0.143, lead)
      k.box(0, 3.794, 0.372, w + 0.03, 0.063, 0.117, ledge)
      k.box(0, 3.741, 0.328, w - 0.041, 0.058, 0.136, weathered)
      for (let i = -2; i <= 2; i++) {
        const u = (i * span) / 5
        k.cyl(u, 6.295, 0.443, 0.057, 0.057, 0.064, ledge, 8, Math.PI / 2)
        for (const s of [-1, 1]) leaf(k, u, 6.241, 0.428, 0.081, 0.107, s * 0.159)
      }
      k.sign(0, 4.269, 0.327, 1.46, 0.363, 'REISS', 'transparent', '#392f29', 0, {
        font: 'Arial',
        weight: 500,
        tracking: 0.17,
        raised: true,
      })
    }
  })
}

function pair(k: Kit, y: number, top = false) {
  const h = top ? 0.9 : 1.26,
    foot = y - h / 2
  const inside = (s: number): Point => [s * 0.628, foot - 0.033, 0.236]
  const outside = (s: number): Point => [s * 0.843, foot - 0.189, 0.307]
  lights(k, 1.27, y, 0.074, h, 2, Math.round(y * 2))
  if (top) hood(k, 0, y + h / 2 + 0.069, 0.222, 1.24)
  for (const side of [-1, 1]) {
    k.box(0.754 * side, y, 0.057, 0.18, h + 0.39, 0.16, stone)
    // On the two lower pairs the stone splays out from the frame, meeting
    // the sloping sill. The attic opening has a plain surround instead.
    if (!top) {
      const reveal: Point[] = [
        inside(side),
        outside(side),
        [0.843 * side, y + h / 2 + 0.109, 0.307],
        [0.628 * side, y + h / 2, 0.18],
      ]
      const [a, b, c, d] = side > 0 ? reveal : reveal.reverse()
      k.tri(a, b, c, stone, undefined, [0.77, 1, 1])
      k.tri(a, c, d, stone, undefined, [0.77, 1, 0.77])
      k.box(0.827 * side, y, 0.211, 0.036, h + 0.38, 0.188, stone)
    }
    k.box(side * 0.69, y + h / 2 - 0.051, top ? 0.166 : 0.265, 0.115, 0.228, 0.181, ledge, -0.48)
  }
  k.box(0, y + h / 2 + 0.145, 0.083, 1.69, 0.149, top ? 0.239 : 0.466, stone)
  if (top) k.box(0, foot - 0.12, 0.084, 1.662, 0.156, 0.228, weathered, 0.23)
  else {
    k.box(0, foot - 0.194, 0.15, 1.692, 0.049, 0.321, weathered)
    k.tri(outside(-1), outside(1), inside(1), ledge)
    k.tri(outside(-1), inside(1), inside(-1), ledge)
  }
}

// Cap the street end of the surveyed roof. Keep the 10.5 m eaves and
// 13.3 m ridge. Tile UVs run from gutter to ridge on both slopes.
function gable(k: Kit, eaves: number) {
  const rise = 2.8,
    ridge = eaves + rise,
    half = 2.8,
    slope = Math.hypot(half, rise)
  face(
    k,
    [
      [-half, eaves, 0.028],
      [half, eaves, 0.028],
      [0, ridge, 0.028],
    ],
    roughcast,
    [
      [-half, eaves],
      [half, eaves],
      [0, ridge],
    ],
    [0.86, 0.93, 1]
  )
  for (const s of [-1, 1]) {
    const front = s < 0 ? 0.161 : -3.18,
      back = s < 0 ? -3.18 : 0.161
    face(
      k,
      [
        [s * half, eaves, front],
        [0, ridge, front],
        [0, ridge, back],
        [s * half, eaves, back],
      ],
      coat('agedClay:#8e5848'),
      [
        [front, 0],
        [front, slope],
        [back, slope],
        [back, 0],
      ]
    )
    k.box(
      (s * half) / 2,
      (eaves + ridge) / 2,
      0.107,
      slope + 0.08,
      0.139,
      0.176,
      lead,
      0,
      0,
      -s * Math.atan2(rise, half)
    )
    k.box(
      (s * half) / 2,
      (eaves + ridge) / 2 + 0.083,
      0.064,
      slope + 0.12,
      0.078,
      0.23,
      weathered,
      0,
      0,
      -s * Math.atan2(rise, half)
    )
  }
  k.box(0, eaves - 0.08, 0.073, 5.53, 0.133, 0.259, weathered)
  // The capped chimney just visible behind the right-hand slope in May 2026.
  k.box(1.494, ridge - 1.517, -0.84, 0.612, 2.157, 0.58, 'brick:#b67254')
  k.box(1.494, ridge - 0.406, -0.84, 0.756, 0.127, 0.731, weathered)
  k.box(1.494, ridge - 0.317, -0.84, 0.811, 0.061, 0.783, stone)
  pair(k, eaves + 0.99, true)
}

// The lower row wraps round the shallow projection. The lights in the photograph
// have square white bars and a deeper stone transom across the middle.
function ground(k: Kit, x: number, w: number, n: number) {
  k.at(x, 0, 0, 0, () => {
    const pitch = (w - 0.29) / n
    for (let i = 0; i < n; i++) {
      const u = (i - (n - 1) / 2) * pitch
      const clear = pitch - 0.093
      panel(k, u, 1.93, 0.065, clear, 2.16, i % 2 ? 'glass:#524b43' : 'glass:#424442')
      for (const side of [-1, 1]) panel(k, u + side * clear * 0.167, 1.93, 0.08, 0.023, 2.16, '#d3c9b6')
      for (let j = 1; j < 9; j++) if (j !== 5) panel(k, u, 0.85 + j * 0.24, 0.083, clear, 0.025, '#d4c9b4')
      k.box(u, 3.12, 0.113, pitch, 0.21, 0.258, stone)
      for (const side of [-1, 1])
        for (const half of [-1, 1])
          k.box(
            u + side * 0.086,
            3.12 + half * 0.029,
            0.252,
            0.19,
            0.024,
            0.032,
            ledge,
            0,
            0,
            -side * half * 0.32
          )
    }
    for (let i = 0; i <= n; i++)
      k.box((i - n / 2) * pitch, 1.928, 0.104, i && i < n ? 0.094 : 0.205, 2.235, 0.249, stone)
    for (const y of [0.718, 0.816, 2.052, 3.275, 3.762, 3.9])
      k.box(0, y, 0.104, w, 0.087, 0.306, y === 3.9 ? weathered : ledge)
  })
}

export function lane(k: Kit, x: number, w: number, h: number) {
  const l = -w / 2
  stucco(k, w, h, 0.019)
  if (x > 35.47) {
    oriel(k, l + 1.24, 2.55, true)
    ground(k, 1.24, w - 2.48, 1)
  } else if (x > 30) {
    const first = 2.41
    ground(k, l + first / 2, first, 3)
    ground(k, first / 2, w - first, 4)
    k.box(l + first, 1.629, 0.232, 0.094, 3.278, 0.11, lead)
    k.box(l + first, 3.146, 0.23, 0.246, 0.234, 0.256, lead)
    k.at(l + 0.74, 0, 0, 0, () => {
      for (const y of [5.164, 8.076]) pair(k, y)
      gable(k, h)
    })
    oriel(k, l + first + 1.305, 2.52)
  } else {
    const n = w > 4 ? 2 : 1
    ground(k, 0, w, n * 3)
    for (let i = 0; i < n; i++)
      k.at(((i + 0.5) * w) / n + l, 0, 0, 0, () => {
        for (const y of [5.164, 8.076]) pair(k, y)
      })
  }
}

// The fanlights follow the arc under the existing stone archivolts.
export function fanlight(k: Kit, x: number, span: number) {
  const r = span / 2 - 0.165,
    rise = 0.93
  const y = 2.508
  const arc = (a: number): [number, number, number] => [x + r * Math.cos(a), y + rise * Math.sin(a), 0.058]
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 16,
      b = ((i + 1) * Math.PI) / 16
    k.tri([x, y, 0.058], arc(a), arc(b), trees[0], undefined, [
      0.57,
      0.61 + Math.sin(a) * (1.15 + 0.61 * Math.sin(a * 7)),
      0.61 + Math.sin(b) * (1.15 + 0.61 * Math.sin(b * 7)),
    ])
  }
  for (let i = -3; i <= 3; i++) {
    const h = rise * Math.sqrt(1 - (i / 4) ** 2)
    panel(k, x + (r * i) / 4, y + h / 2, 0.074, 0.029, h, '#aeaa97')
  }
  for (const t of [0.34, 0.68]) panel(k, x, y + rise * t, 0.078, 2 * r * Math.sqrt(1 - t * t), 0.029, '#aeaa97')
}

// The two arches spring from one octagonal capital. Dress the exposed half
// of the existing flared stone support, turning round onto Trinity Street.
function cornerCarving(k: Kit, half: number) {
  const x = -half
  for (let i = -4; i <= 2; i++)
    k.at(x, 0, 0.147, i * 0.416, () => {
      leaf(k, 0, 3.018, 0.315, 0.136, 0.531)
      for (const s of [-1, 1]) leaf(k, 0, 3.324, 0.35, 0.078, 0.239, s * 0.063)
      k.cyl(0, 3.569, 0.349, 0.047, 0.053, 0.068, ledge, 6, Math.PI / 2)
    })
  k.cyl(x, 3.633, 0.147, 0.391, 0.36, 0.065, weathered, 8)
  k.cyl(x, 2.347, 0.147, 0.29, 0.222, 0.127, stone, 12)
  for (const s of [-1, 1]) {
    // Small raised lozenges between the archivolt and cornice.
    const u = s * (half - 0.419)
    k.box(u, 3.519, 0.093, 0.213, 0.192, 0.092, weathered)
    k.box(u, 3.519, 0.147, 0.178, 0.157, 0.04, stone)
    k.box(u, 3.519, 0.181, 0.099, 0.099, 0.045, ledge, 0, 0, Math.PI / 4)
  }
  // Return the inner stone moulding back to the fanlight glazing.
  const arc = (i: number, r: number, h: number, z: number): Point => {
    const t = (Math.PI * i) / 16
    return [(half - r) * Math.cos(t), 2.514 + h * Math.sin(t), z]
  }
  for (let i = 0; i < 16; i++) {
    const a = arc(i, 0.192, 0.905, 0.178),
      b = arc(i + 1, 0.192, 0.905, 0.178)
    const c = arc(i, 0.282, 0.802, 0.133),
      d = arc(i + 1, 0.282, 0.802, 0.133)
    k.tri(a, b, c, weathered)
    k.tri(c, b, d, weathered)
    k.rod(...c, ...d, 0.023, ledge, 5)
  }
  for (const u of [-0.09, -0.045, 0, 0.045, 0.09])
    k.cyl(u, 3.649, 0.361, 0.069, 0.069, 0.037, stone, 8, 0, 0, Math.PI / 2)
}

// The shell closes the back of this shallow shop. Keep the dark door
// against the left jamb, opposite the exposed stone return in the north view.
function openShop(k: Kit, w: number) {
  const wood = 'matte:#46352b',
    brass = 'metal:#b2956e'
  cornerCarving(k, w / 2)
  panel(k, 0, 1.25, 0.014, w - 0.3, 2.5, 'matte:#231d18')
  // An oak floor, visible between the rails, narrows into the shop.
  const a: Point = [-0.86, 0.046, 0.347],
    b: Point = [0.86, 0.046, 0.347],
    c: Point = [0.427, 0.391, 0.032],
    d: Point = [-0.427, 0.391, 0.032]
  k.tri(a, b, c, '#614a34', undefined, [0.88, 0.65, 0.28])
  k.tri(a, c, d, '#614a34', undefined, [0.88, 0.28, 0.39])
  k.box(0, 0.025, 0.288, 1.844, 0.05, 0.175, 'stone:#897e70')
  k.box(0, 2.454, 0.139, w - 0.463, 0.09, 0.203, 'metal:#b9b9b6')
  for (const i of [-3, -2, -1, 0, 1, 2, 3])
    k.cyl(i * 0.266, 2.456, 0.249, 0.026, 0.026, 0.027, lead, 6, Math.PI / 2)
  k.box(0, 2.366, 0.17, 1.932, 0.113, 0.351, wood)
  k.box(-0.903, 1.214, 0.147, 0.15, 2.417, 0.304, wood)
  k.at(-0.697, 0, 0.198, 0.717, () => {
    k.box(0, 1.191, 0, 0.443, 2.303, 0.049, wood)
    for (const y of [0.365, 1.081, 1.952]) {
      const h = y === 0.365 ? 0.482 : 0.705
      panel(k, 0, y, 0.028, 0.341, h, '#1e1916')
      k.box(0, y + h / 2, 0.044, 0.38, 0.029, 0.037, '#6e5140')
    }
    k.box(0.152, 1.044, 0.057, 0.022, 0.221, 0.039, brass)
  })
  k.box(0.932, 1.214, 0.164, 0.165, 2.417, 0.333, stone)
  k.at(0.714, 0, 0.179, -0.697, () => {
    k.box(0, 1.201, -0.032, 0.472, 2.36, 0.067, weathered)
    for (let i = 0; i < 6; i++) {
      const y = 0.219 + i * 0.393
      const bottom = y - 0.193,
        top = y + 0.193
      k.tri(
        [-0.235, bottom, 0.009],
        [0.235, bottom, 0.009],
        [0.235, top, 0.009],
        stone,
        undefined,
        [0.37, 1, 1.15]
      )
      k.tri(
        [-0.235, bottom, 0.009],
        [0.235, top, 0.009],
        [-0.235, top, 0.009],
        stone,
        undefined,
        [0.37, 1.15, 0.46]
      )
    }
  })
  // A lit high shelf, a short side rail and folded stock on a low counter.
  panel(k, 0, 1.951, 0.026, 1.108, 0.35, '#87623a')
  panel(k, -0.49, 1.275, 0.026, 0.122, 1.034, '#c89961')
  panel(k, 0.068, 1.59, 0.021, 0.969, 0.324, '#70502e')
  panel(k, 0.354, 1.243, 0.026, 0.398, 0.599, '#4e3421')
  k.box(0, 2.125, 0.054, 1.12, 0.051, 0.061, '#ceb58f')
  k.box(0, 1.77, 0.051, 1.104, 0.039, 0.071, '#c3a481')
  k.box(0.339, 1.683, 0.079, 0.395, 0.025, 0.067, brass)
  for (const [i, tint] of ['#ac8f69', '#463b30', '#dbc4a3', '#796145'].entries()) {
    const u = 0.181 + i * 0.094
    const offset = (i % 3) * 0.035
    k.box(u, 1.618, 0.069, 0.013, 0.142, 0.036, brass)
    k.box(u, 1.304 + offset, 0.078, 0.089, 0.524, 0.061, tint)
    k.rod(u - 0.026, 1.55 + offset, 0.113, u + 0.017, 1.134 + offset, 0.128, 0.029, tint, 5)
    const bag = i * 0.266 - 0.392
    k.box(bag, 1.889, 0.051, 0.187, 0.199, 0.039, tint)
    for (const s of [-1, 1]) k.rod(bag + s * 0.047, 1.987, 0.059, bag, 2.056, 0.059, 0.009, wood, 4)
    k.box(-0.366 + i * 0.093, 1.481, 0.063, 0.088, 0.204, 0.044, i % 2 ? '#cbc0ae' : '#bba68d')
  }
  k.box(-0.223, 1.594, 0.073, 0.43, 0.034, 0.067, wood)
  k.box(-0.327, 0.672, 0.068, 0.344, 0.626, 0.087, wood)
  k.box(-0.327, 0.996, 0.089, 0.391, 0.043, 0.131, '#b69b71')
  for (let i = 0; i < 3; i++)
    k.box(-0.33, 1.056 + 0.065 * i, 0.081, 0.299 - i * 0.015, 0.062, 0.094, i === 1 ? '#927457' : '#cdbea6')
}

// Only the lane entrance stands open in the 2026 view.
export function entrance(k: Kit, x: number, w: number, street = false) {
  k.at(x, 0, 0, 0, () => {
    if (!street) return openShop(k, w)
    const width = w - 0.36
    panel(k, 0, 1.264, 0.032, width, 2.514, 'matte:#2d241d')
    for (const side of [-1, 1]) {
      const u = side * (width / 2 - 0.12)
      k.box(u, 1.232, 0.121, 0.223, 2.443, 0.187, 'matte:#34281f')
      for (const y of [0.61, 1.73]) panel(k, u, y, 0.222, 0.162, 0.957, '#201c1a')
      k.box(side * 0.289, 0.451, 0.079, 0.567, 0.582, 0.054, '#302a24')
    }
    k.box(0, 0.04, 0.11, width, 0.079, 0.248, 'stone:#756b60')
    for (const side of [-1, 1]) {
      const u = (side * (width - 0.4)) / 4
      windowGlass(k, u, 1.525, 0.089, Math.abs(u) * 2 - 0.1, 1.689, 0, true, 'glass:#413a34')
      k.box(u, 0.594, 0.123, Math.abs(u) * 2, 0.092, 0.081, '#473327')
      k.box(side * 0.109, 1.073, 0.169, 0.023, 0.297, 0.043, 'metal:#b69a6f')
    }
  })
}
