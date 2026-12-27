// Offline only. Distances in mm, colour and roughness in linear light.
// The original mean albedos keep both Kit tints and regional/homeFinish.ts
// calibrated. See client/public/materials/README.md for estimates and sources.
export const courses = {
  stock: { mm: 2000, rows: 26, pairs: 6, seed: 1387, joint: 12, depth: 2.9, mean: [0.4021, 0.2767, 0.1734] },
  brick: { mm: 3000, rows: 40, pairs: 13, seed: 442, joint: 10, depth: 3.6, mean: [0.4367, 0.1951, 0.1034] },
  setts: { mm: 3450, rows: 30, pairs: 27, seed: 973, joint: 7, depth: 5.8, mean: [0.198, 0.1518, 0.108] },
} as const

type Name = keyof typeof courses
export const mix = (a: number, b: number, t: number) => a + t * (b - a)
export const clamp = (x: number) => Math.max(0, Math.min(1, x))
export const ease = (t: number) => t * t * (3 - 2 * t)
export const wrap = (x: number, period: number) => x - Math.floor(x / period) * period

export function value(seed: number, x: number, y: number) {
  let h = seed ^ Math.imul(x, 173957227) ^ Math.imul(y, 1000000007)
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d)
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b)
  return (h ^ (h >>> 16)) / 2147483648
}

// Smooth fields that join across all four edges, at different physical scales.
export function field(seed: number, n: number, m = n) {
  const grid = Float32Array.from({ length: n * m }, (_, i) => value(seed, i % n, Math.floor(i / n)))
  return (u: number, v: number) => {
    const x = u * n,
      y = v * m
    const i = Math.floor(x),
      j = Math.floor(y)
    const s = ease(x - i)
    const row = (k: number) => mix(grid[k * n + i], grid[k * n + ((i + 1) % n)], s)
    return mix(row(j), row((j + 1) % m), ease(y - j))
  }
}

// Flemish bond for the gault, stretchers for red brick and staggered
// courses of unequal lengths for the granite. Displace the shared joints
// instead of scaling each face independently and leaving gaps or overlaps.
export function surfaceAt(name: Name) {
  const { mm, rows, pairs, seed, joint, depth, mean } = courses[name]
  const granite = name === 'setts',
    gault = name === 'stock'
  const rise = mm / rows
  const count = gault ? pairs * 2 : pairs
  const step = mm / pairs
  const relief = field(seed, Math.round(mm / 46), Math.round(mm / 29))
  const grit = field(seed + 1, Math.round(mm / 9))
  const chips = field(seed + 2, Math.round(mm / 11))
  const stain = field(seed + 3, 7, 9)
  const fleck = field(seed + 4, 781, 887)
  const drift = field(seed + 5, 27, 22)
  const folds = gault ? field(seed + 6, 87, 141) : undefined
  const beds = Array.from({ length: rows }, (_, j) => {
    const joints = Array.from(
      { length: count },
      (_, i) =>
        (gault ? Math.floor(i / 2) + ((i % 2) * 2) / 3 : i) * step +
        (granite ? 25 : 3.5) * value(seed + 7, i, j)
    )
    const offset = ((j % 2) * step) / 2 + (granite ? 26 : 3) * value(seed, j, 0)
    return { offset, joints }
  })
  return (u: number, v: number) => {
    u = wrap(u, 1)
    v = wrap(v, 1)
    const mass = relief(u, v),
      sand = grit(u, v),
      nick = chips(u, v)
    const damp = stain(u, v),
      dust = fleck(u, v),
      wave = drift(u, v)
    const warp = granite ? 2 : gault ? 1.45 : 1
    const y = wrap(v * mm + warp * (1.5 * wave + 0.9 * mass + 0.56 * nick), mm)
    const row = Math.floor(y / rise)
    const { offset, joints } = beds[row]
    const x =
      wrap(u * mm + offset - joints[0] + (granite ? 2 : 1) * (1.35 * mass + 0.74 * sand), mm) + joints[0]
    let i = 0
    while (i < count - 1 && joints[i + 1] <= x) i++
    const width = (joints[i + 1] ?? joints[0] + mm) - joints[i]
    const a = x - joints[i] - width / 2,
      b = y - row * rise - rise / 2
    const firing = value(seed + 11, i, row),
      wear = value(seed + 12, i, row)
    const radius = granite ? 10 + 3 * wear : gault ? 7 + 2 * wear : 3.6 + wear
    const chip = Math.max(0, -0.4 - nick + 0.38 * dust) * (granite ? 7 : 4)
    const dx = Math.max(0, radius + Math.abs(a) - width / 2 + joint / 2)
    const dy = Math.max(0, radius + Math.abs(b) - rise / 2 + joint / 2)
    const d = radius - Math.sqrt(dx * dx + dy * dy) - chip + 0.64 * sand
    const crown = 1 - 2 * ((a / width) ** 2 + (b / rise) ** 2)
    if (folds) {
      // Buff clay with dark folds and exposed patches of lighter fired skin.
      // The same folds break up the face colour, roughness and low relief.
      const fold = folds(wrap(u + 0.005 * mass, 1), wrap(v + 0.006 * wave + 0.003 * sand, 1))
      const body = 0.35 * mass + 0.44 * fold + 0.27 * sand + 0.26 * nick
      const grain = 0.3 * dust + 0.16 * value(seed + 8, Math.floor(u * 1024), Math.floor(v * 1024))
      const flake = ease(clamp(4 * (fold + 0.48 * nick + grain - 0.38)))
      const tone = Math.max(0.24, 0.91 + 0.32 * firing - 0.14 * damp + body + grain + 0.48 * flake)
      const warmth = 0.12 * wear + 0.09 * mass
      // A recessed struck line along each bed with pale lime squeezed out
      // over the edges. Keep this broken margin finer than the height ramp.
      const bed = rise / 2 - Math.abs(b)
      const line = ease(clamp(1 - bed / 3.5))
      const mortar = 1 + 0.1 * wave + 0.13 * sand + 0.36 * grain - 0.36 * line
      const clay = ease(clamp(0.5 + (d - 1.4 + 2 * nick + 2.4 * dust + 1.1 * fold) / 2.8))
      const lip = ease(clamp(0.45 + (d + chip * 0.7) / 8.5))
      const height =
        lip * (depth + 0.48 * crown + 0.35 * wear + 0.35 * flake) +
        0.48 * mass +
        0.56 * fold +
        0.3 * sand +
        0.24 * grain -
        0.25 * line
      const roughness = mix(0.96 + 0.12 * (mortar - 1), 0.76 + 0.24 * (tone - 1), clay)
      return {
        pointing: 1 - clay,
        r: mix(0.64 * mortar, 0.32 * tone * (1 + warmth), clay),
        g: mix(0.49 * mortar, 0.2 * tone, clay),
        b: mix(0.36 * mortar, 0.1 * tone * (1 - warmth), clay),
        height,
        roughness: Math.max(0.5, clamp(roughness)),
      }
    }
    const stone = ease(clamp(0.5 + d / 3.6))
    const lip = ease(clamp(0.26 + d / (granite ? 10 : 5.6)))
    const texture = 0.12 * sand + 0.09 * nick + 0.13 * dust
    const grain = 0.12 * mass + texture - 0.093 * damp
    const height = lip * (depth + (granite ? 1.9 : 0.48) * crown + 0.56 * wear) + 0.33 * mass + texture
    const roughness = mix(0.91, (granite ? 0.81 - 0.14 * crown : 0.81) + wear * 0.05, stone) + grain * 0.12
    // Put warmth on individual stones. Pointing has its own, cooler tint.
    const tone = 1 + 0.23 * firing + grain - 0.15 * (1 - lip)
    const warmth = (granite ? 0.18 : 0.11) * wear + sand * 0.035
    const pointing = (granite ? 0.32 : 0.8) * (1 + grain)
    const r = mean[0] * mix(pointing * (granite ? 1 : 0.89), tone + warmth, stone)
    const g = mean[1] * mix(pointing * (name === 'brick' ? 1.53 : 1.08), tone, stone)
    const bCol = mean[2] * mix(pointing * (name === 'brick' ? 2.35 : 1.42), tone - warmth, stone)
    return { r, g, b: bCol, height, roughness, pointing: 1 - stone }
  }
}

export function bake(name: Name, size = 1024) {
  const { mean, mm } = courses[name]
  return bakeSurface(size, mm, mean, surfaceAt(name))
}

export function bakeSurface(
  size: number,
  mm: number,
  mean: readonly number[],
  sample: ReturnType<typeof surfaceAt>
) {
  const n = size * size
  const linear = new Float32Array(n * 3),
    heights = new Float32Array(n)
  const sums = [0, 0, 0]
  const pointing = Buffer.alloc(n),
    diff = Buffer.alloc(3 * n),
    normal = Buffer.alloc(3 * n),
    rough = Buffer.alloc(n)
  for (let i = 0; i < n; i++) {
    const s = sample(((i % size) + 0.5) / size, (Math.floor(i / size) + 0.5) / size)
    linear[3 * i] = s.r
    linear[3 * i + 1] = s.g
    linear[3 * i + 2] = s.b
    for (let c = 0; c < 3; c++) sums[c] += linear[3 * i + c]
    heights[i] = s.height
    pointing[i] = Math.round(s.pointing * 15) * 17
    rough[i] = Math.round(255 * clamp(s.roughness))
  }
  for (let i = 0; i < n; i++) {
    // Wrapped central differences in mm per mm. Image rows run down and
    // the green channel of an OpenGL tangent normal points up.
    const dx =
      heights[i % size === 0 ? i + size - 1 : i - 1] - heights[(i + 1) % size === 0 ? i + 1 - size : i + 1]
    const dy = heights[(i + size) % n] - heights[(i - size + n) % n]
    const dz = (2 * mm) / size
    const scale = 127.5 / Math.hypot(dx, dy, dz)
    for (let c = 0; c < 3; c++) {
      const x = clamp((linear[i * 3 + c] * mean[c] * n) / sums[c])
      diff[i * 3 + c] = Math.round(255 * (x < 0.0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - 0.055))
      normal[i * 3 + c] = Math.round(127.5 + scale * (c === 0 ? dx : c === 1 ? dy : dz))
    }
  }
  return { diff, normal, rough, pointing }
}
