import { masonry, opening, panel, type Opening } from './blocks/botolphMasonry'
import { both, iron, pitch } from './blocks/sidneyCourts'
import type { Kit } from './kit'
import { limestone } from './limestone'

// w147456527, north side of Hall Court. Tilman2007, 14 June 2025,
// public/sidney-college/range.jpg. The windows are measured along the
// return from the Sidney Street corner. Plants hide the lower storeys.
const ashlar = limestone('#8c7d68', 0.77)
const parapet = limestone('#7c7366', 0.9)
const trim = 'honedStone:#816b51',
  pale = 'honedStone:#bca580',
  weathered = 'honedStone:#443b31',
  frame = '#f3f1e6'

// The centre leaf of each of the first two upper groups is ajar. Leave a
// dark reveal behind it and turn all of its bars about the same upright.
function leaf(k: Kit, w: number, h: number, glass: string, rows: number) {
  panel(k, 0, 0, 0, w, h, glass, 0.95, 0.65)
  for (const s of both) {
    panel(k, (s * (w - 0.028)) / 2, 0, 0.019, 0.028, h, frame)
    panel(k, 0, (s * (h - 0.03)) / 2, 0.019, w - 0.055, 0.03, frame)
  }
  panel(k, 0, 0, 0.012, 0.017, h - 0.059, frame)
  for (let j = 1; j < rows; j++) panel(k, 0, (j / rows - 0.5) * h, 0.014, w - 0.055, 0.019, frame)
}

function lights(k: Kit, o: Opening, count: number, swing = 0) {
  const { x, sill, head, w, depth } = o
  const y = (sill + head) / 2,
    h = head - sill,
    step = w / count
  const attic = sill > 12
  panel(k, x, y, -depth, w, h, '#211e1d')
  for (let j = 0; j < count; j++) {
    const u = x + (j + 0.5 - count / 2) * step
    const angle = j === 1 ? swing : 0
    const span = step - 0.084
    const glass = attic ? 'glass:#7f8986' : j === 1 ? 'glass:#192a33' : 'glass:#28435c'
    k.at(u + span / 2, y, 0.008 - depth, angle, () =>
      k.at(-span / 2, 0, 0, 0, () => leaf(k, span, h - 0.071, glass, attic ? 2 : h > 1.15 ? 4 : 3))
    )
  }
  for (let i = 0; i <= count; i++) {
    const u = x + step * (i - count / 2)
    k.box(u, y, -depth / 2, 0.084, h + 0.015, depth + 0.009, trim)
    panel(k, u, y, 0.009, 0.038, h, pale, 0.83, 0.62)
  }
  k.box(x, sill - 0.016, -0.016, w + 0.125, 0.063, depth * 2 - 0.046, trim)
  k.box(x, head + 0.016, -0.026, w + 0.116, 0.096, depth * 2 - 0.008, trim)
  panel(k, x, sill - 0.171, 0.006, w + 0.12, 0.25, ashlar, 1, 0.54)
  if (attic) return
  // Returned labels with a dark drip and short moulded stops.
  panel(k, x, head + 0.09, 0.008, w + 0.252, 0.095, ashlar, 0.76, 0.17)
  k.box(x, head + 0.156, 0.067, w + 0.325, 0.065, 0.166, trim)
  k.box(x, head + 0.201, 0.082, w + 0.368, 0.032, 0.205, weathered)
  for (const s of both) {
    const u = x + s * (w / 2 + 0.131)
    k.box(u, head + 0.009, 0.048, 0.068, 0.325, 0.107, trim)
    k.box(u, head - 0.149, 0.057, 0.171, 0.059, 0.157, weathered)
    k.box(u, head - 0.209, 0.042, 0.099, 0.075, 0.104, trim)
  }
}

function wall(k: Kit, w: number, base: number) {
  const groups = []
  for (const [t, count] of [
    [1.294, 1],
    [3.434, 3],
    [6.795, 3],
    [10.504, 3],
    [w / 2, 3],
    [w - 10.504, 3],
    [w - 6.795, 3],
    [w - 3.434, 3],
    [w - 1.294, 1],
  ]) {
    for (const [sill, head] of [
      [2.46, 3.97],
      [6.665, 7.936],
      [9.536, 10.465],
    ]) {
      const o = opening(t - w / 2, count * 0.535, sill, head, 0.129)
      const swing = sill < 9 ? 0 : t === 3.434 ? 0.33 : t === 6.795 ? 1.03 : 0
      groups.push({ o, count, swing })
    }
  }
  masonry(
    k,
    w,
    base,
    11.184,
    ashlar,
    groups.map((g) => g.o),
    '#68543e'
  )
  for (const s of both)
    k.at((s * w) / 2, 0, -0.092, (s * Math.PI) / 2, () =>
      panel(k, 0, (11.184 + base) / 2, 0, 0.184, 11.184 - base, ashlar)
    )
  for (const { o, count, swing } of groups) lights(k, o, count, swing)
  k.box(0, (base + 0.318) / 2, 0.004, w, 0.318 - base, 0.136, parapet)
  // Turn the cornice into the west corner behind the street oriel.
  k.box(-0.04, 11.114, 0.044, w + 0.08, 0.088, 0.164, trim)
  k.box(-0.057, 11.196, 0.044, w + 0.114, 0.084, 0.216, weathered)
  k.box(-w / 2 - 0.013, 11.114, -0.191, 0.135, 0.088, 0.319, trim)
  k.box(-w / 2 - 0.014, 11.196, -0.214, 0.201, 0.084, 0.3, weathered)
  for (const t of [4.947, w - 4.947]) {
    const x = t - w / 2
    k.cyl(x, 5.27, 0.129, 0.064, 0.064, 10.64, iron, 8)
    k.cyl(x + 0.093, 5.48, 0.116, 0.025, 0.025, 11.046, 'metal:#b7b0a1', 6)
    for (const y of [1.026, 4.158, 7.414, 10.408]) k.cyl(x, y, 0.129, 0.084, 0.084, 0.086, iron, 8)
    k.cyl(x, 10.596, 0.129, 0.153, 0.058, 0.153, iron, 8)
    k.box(x, 10.743, 0.129, 0.294, 0.151, 0.257, iron)
    k.box(x, 10.842, 0.13, 0.337, 0.052, 0.306, 'metal:#858582')
    k.rod(x, 10.865, 0.13, x + 0.093, 11.043, 0.056, 0.051, iron)
  }
}

function pinnacle(k: Kit, x: number) {
  const z = 0.347
  k.cyl(x, 10.914, z, 0.271, 0.081, 0.199, trim, 8)
  // Flat faces pick up the sharp changes of light at the stone arrises.
  const half = Math.PI / 8
  for (let i = 0; i < 8; i++) {
    k.at(x, 0, z, (2 * i + 1) * half, () => {
      panel(k, 0, 11.881, 0.259 * Math.cos(half), 0.518 * Math.sin(half), 1.766, trim, 0.84, 1)
      panel(k, 0, 14.225, 0.212 * Math.cos(half), 0.424 * Math.sin(half), 3.029, pale, 0.88, 1)
    })
  }
  for (const [y, radius, h, tint] of [
    [11.042, 0.303, 0.083, pale],
    [11.194, 0.319, 0.092, weathered],
    [12.645, 0.289, 0.108, weathered],
    [12.758, 0.254, 0.125, trim],
    [15.589, 0.261, 0.063, trim],
    [15.668, 0.309, 0.089, weathered],
    [15.798, 0.263, 0.17, trim],
    [15.893, 0.287, 0.061, weathered],
  ] as const)
    k.cyl(x, y, z, radius, radius, h, tint, 8)
}

function gable(k: Kit) {
  const o = opening(0, 1.069, 12.314, 13.398, 0.134)
  k.box(0, 12.771, -0.092, 2.257, 3.304, 0.407, ashlar)
  k.at(0, 0, 0.302, 0, () => {
    masonry(k, 2.27, 11.194, 14.44, ashlar, [o], '#665031')
    lights(k, o, 2)
  })
  // Short lead cheeks run back into the main slate pitch. The side visible
  // from Sidney Street has narrow upright seams alongside the pinnacle.
  const lead = 'metal:#c4c7c9'
  k.box(0, 14.04, -1.403, 2.24, 0.062, 2.973, lead)
  for (const s of both) {
    const a = s * 0.489
    k.at(s * 1.103, 0, 0, (s * Math.PI) / 2, () => {
      const end = s * 2.86
      k.tri([0, 12.041, 0], [Math.max(end, 0), 14.049, 0], [Math.min(end, 0), 14.049, 0], lead)
      for (const t of [0.53, 1.102, 1.674, 2.246]) {
        const h = 2.01 * (1 - t / 2.86)
        k.box(s * t, 14.046 - h / 2, 0.011, 0.023, h, 0.036, 'metal:#86898b')
      }
    })
    k.box(s * 1.1, 12.804, 0.181, 0.069, 3.213, 0.233, ashlar)
    panel(k, s * 0.812, 14.151, 0.312, 0.646, 0.588, parapet)
    k.tri([a, 13.857, 0.312], [Math.max(a, 0), 14.445, 0.312], [Math.min(a, 0), 14.445, 0.312], parapet)
    k.box(s * 0.811, 13.852, 0.352, 0.688, 0.095, 0.129, weathered)
    k.box(s * 0.244, 14.133, 0.352, 0.784, 0.089, 0.129, weathered, 0, 0, -s * 0.854)
    k.box(s * 0.244, 14.075, 0.342, 0.749, 0.037, 0.083, trim, 0, 0, -s * 0.854)
    pinnacle(k, s * 1.144)
  }
  for (const [w, y, h] of [
    [2.271, 14.435, 0.174],
    [1.324, 14.609, 0.442],
    [0.656, 15.051, 0.393],
  ]) {
    k.box(0, y + h / 2, 0.041, w, h, 0.543, parapet)
    k.box(0, y + h - 0.009, 0.055, w + 0.058, 0.069, 0.634, weathered)
  }
  panel(k, 0, 15.213, 0.32, 0.442, 0.224, weathered)
  panel(k, 0, 15.201, 0.328, 0.361, 0.188, parapet)
}

function dormer(k: Kit, x: number) {
  const back = -2.26
  k.box(x, 12.616, -1.14, 0.641, 0.803, 0.715, 'metal:#879095')
  k.tri([x - 0.326, 13.014, -0.785], [x + 0.326, 13.014, -0.785], [x, 13.508, -0.785], '#d7dbe1')
  panel(k, x, 12.692, -0.779, 0.528, 0.641, 'glass:#293a46')
  for (const s of both) {
    k.box(x + s * 0.173, 13.261, -0.746, 0.666, 0.09, 0.107, '#d4d9de', 0, 0, -s * 0.969)
    const u = x + s * 0.36,
      a = s < 0 ? back : -0.76,
      b = s < 0 ? -0.76 : back
    pitch(k, [u, a], [u, b], [x, a], [x, b], 13.014, 13.534, 'metal:#8c939a')
  }
}

function roof(k: Kit, w: number) {
  // The 12 m flat survey skin sits behind the coping. The slate slope
  // and chimney heads are estimated from their visible height above it.
  const left = 0.523,
    right = w - 0.035
  const cover = 'slate:#c7c6cd'
  pitch(k, [left, -0.26], [right, -0.26], [left, -3.54], [right, -3.54], 12.016, 14.727, cover)
  pitch(k, [right, -6.871], [left, -6.871], [right, -3.54], [left, -3.54], 12.016, 14.727, cover)
  for (const s of both) {
    const a = s < 0 ? -6.871 : 0.26,
      b = s < 0 ? -0.26 : 6.871
    k.at(s < 0 ? left : right, 0, 0, (s * Math.PI) / 2, () =>
      k.tri([a, 12.016, 0], [b, 12.016, 0], [s * 3.54, 14.727, 0], parapet)
    )
  }
  for (const x of [3.194, 10.434, w - 10.434, w - 3.194]) dormer(k, x)
  const fired = 'brick:#776d6b:#907f77:0.87'
  const soot = 'brick:#514342:#6d605a:0.86'
  for (const x of [1.254, 5.326, 11.456, 14.669, w - 6.795]) {
    for (let j = -1; j <= 1; j++) {
      k.at(x + 0.64 * j, 0, -3.511, 0.32, () => {
        k.box(0, 14.68, 0, 0.459, 1.27, 0.459, fired)
        k.box(0, 15.237, 0, 0.493, 0.077, 0.493, soot)
        k.box(0, 15.321, 0, 0.531, 0.097, 0.531, fired)
        k.box(0, 15.421, 0, 0.557, 0.105, 0.557, soot)
        k.box(0, 15.511, 0, 0.568, 0.083, 0.568, fired)
        k.box(0, 15.576, 0, 0.593, 0.052, 0.593, 'brick:#433b39')
      })
    }
  }
}

// Deposits are heaviest just under the coping and towards the corner.
// Keep the same metre UVs across this strip and the faces of the merlons.
function coping(k: Kit, w: number) {
  k.box(w / 2, 11.621, -0.045, w, 0.881, 0.43, parapet)
  const n = Math.ceil(w / 0.149)
  const shadeAt = (x: number) => {
    const streak = 0.16 * Math.sin(x * 4.47) + 0.12 * Math.sin(x * 12.82)
    return 0.74 + streak + Math.min(1, x / 6) * 0.13
  }
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n
    const l = shadeAt(a),
      r = shadeAt(b)
    k.tri([a, 11.207, 0.178], [b, 11.207, 0.178], [b, 12.052, 0.178], parapet, undefined, [l, r, r * 0.67])
    k.tri([a, 11.207, 0.178], [b, 12.052, 0.178], [a, 12.052, 0.178], parapet, undefined, [
      l,
      r * 0.67,
      l * 0.67,
    ])
  }
  k.box(w / 2, 12.057, -0.01, w, 0.093, 0.466, weathered)
  k.box(w / 2, 12.119, -0.01, w, 0.046, 0.483, trim)
}

export function sidneyHallRange(k: Kit, w: number, base: number) {
  k.at(0, 0, 0.184, 0, () => wall(k, w, base))
  k.at(-w / 2, 0, 0, 0, () => {
    roof(k, w)
    coping(k, w)
    let start = 0
    for (const x of [6.795, w / 2, w - 6.795, w]) {
      const end = x === w ? w : x - 1.143
      const step = (end - start) / 6
      for (let i = 0; i < 6; i++) {
        const u = start + (i + (start ? 0.5 : 0.337)) * step
        k.box(u, 12.338, -0.014, step * 0.606, 0.538, 0.413, parapet)
        k.box(u, 12.534, -0.003, step * 0.636, 0.065, 0.449, weathered)
        k.box(u, 12.588, -0.003, step * 0.646, 0.073, 0.454, trim)
        k.box(u, 12.644, -0.003, step * 0.681, 0.043, 0.484, weathered)
      }
      if (x < w) k.at(x, 0, 0, 0, () => gable(k))
      start = x + 1.143
    }
  })
}
