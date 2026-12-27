import type { Kit } from '../kit'

// Cambridge's grey frames, boxed stock, pale oak, red and white mills.
// The individual arrangements and seasonal ranges are illustrative.
// https://www.joonsquare.co.uk/store/john-lewis-and-partner-cambridge-eng
// https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/
const sides = [-1, 1]
const steel = 'metal:#a4a6a5'
const dark = '#353538'
const cream = '#faf3e5'
const oak = '#d8b383'
const ribbon = 'metal:#ffc971'
const pots = ['#bf3030', '#f08133', '#f3ce78', '#6fb9ae', '#277583', '#2a3f54']
const papers = ['#275049', '#b33643', '#dbac76', '#688773', '#702f48']
const departments = ['Cookware', 'Tableware', 'Gifts', 'Coffee machines', 'Glassware', 'Food & drink']
type Point = [number, number, number]

// Spin a short profile into the shared enamel batch, omitting the bottom
// against the shelf. The last ring pinches down to a single point.
function vessel(k: Kit, x: number, y: number, z: number, tint: string, ...profile: [number, number][]) {
  const colour = 'enamel:' + tint
  let lower: Point[] = []
  for (const [r, h] of profile) {
    const upper: Point[] = []
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      upper.push([x + r * Math.cos(a), y + h, z + r * Math.sin(a)])
    }
    for (let i = 0; i < lower.length; i++) {
      const j = (i + 1) % 8
      k.tri(lower[i], upper[i], lower[j], colour, undefined, [0.69, 1, 0.69])
      if (r) k.tri(lower[j], upper[i], upper[j], colour, undefined, [0.69, 1, 1])
    }
    lower = upper
  }
}

// Shallow dished faces for the colour chart and the upright china.
function disc(k: Kit, x: number, y: number, z: number, r: number, depth: number, tint: string, n: number) {
  // Plates lean back against the shelf upright. The capsules project out.
  const slope = depth < 0 ? 0.4 : 0
  const p = (a: number): Point => [x + r * Math.cos(a), y + r * Math.sin(a), z - slope * r * Math.sin(a)]
  const a = (2 * Math.PI) / n
  for (let i = 0; i < n; i++) {
    k.tri([x, y, z + depth], p(i * a), p((i + 1) * a), tint, undefined, [1.4, 0.65, 0.65])
  }
}

function label(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const a: Point = [x - w / 2, y - h / 2, z]
  const b: Point = [x + w / 2, y + h / 2, z]
  k.tri(a, [b[0], a[1], z], b, tint)
  k.tri(a, b, [a[0], b[1], z], tint)
}

// Combine identical pairs of cartons and pick out the seam on the front.
function cartons(k: Kit, y: number, z: number, count: number, kind: number) {
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 1.08
    const j = (i + kind) % 5
    const h = 0.26 + j * 0.044
    const light = j % 2 === 0
    const ink = light ? ['#b03027', '#55627a', '#a56634'][kind % 3] : cream
    const tint = kind % 3 === 2 ? papers[j] : kind % 6 === 3 ? dark : '#787f8d'
    k.box(x, y + h / 2, z, 1.057, h, 0.407, light ? cream : tint)
    label(k, x, y + h / 2, z + 0.207, 0.012, h, '#58534e')
    for (const s of sides) {
      label(k, x + s * 0.27 - 0.153, y + h - 0.055, z + 0.207, 0.139, 0.044, ink)
      label(k, x + s * 0.27 + 0.108, y + h * 0.45, z + 0.207, 0.131, h * 0.55, ink)
    }
  }
}

function casserole(k: Kit, x: number, y: number, z: number, tint: string) {
  vessel(k, x, y, z, tint, [0.14, 0], [0.18, 0.15], [0.19, 0.18], [0, 0.232])
  k.box(x, y + 0.135, z, 0.466, 0.038, 0.079, dark)
  k.box(x, y + 0.242, z, 0.079, 0.048, 0.071, steel)
}

function cookware(k: Kit, offset: number) {
  k.box(0, 2.116, 0, 2.55, 0.057, 0.065, steel)
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.747
    k.box(x, 1.934, 0, 0.057, 0.366, 0.046, dark)
    k.cyl(x, 1.606, 0, 0.202, 0.202, 0.081, steel, 8, Math.PI / 2)
    k.cyl(x, 1.606, 0, 0.176, 0.176, 0.087, dark, 8, Math.PI / 2)
  }
  for (const s of sides) {
    k.box(s * 1.232, 1.484, 0, 0.044, 1.208, 0.056, steel)
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.36
      if (i !== 1) k.box(x, 0.934, s * 0.83, 0.704, 0.108, 0.59, '#bd8250')
      casserole(k, x, i === 1 ? 0.88 : 0.988, s * 0.83, pots[((s > 0 ? i : 5 - i) + offset) % 6])
    }
    const x = s * 1.843
    vessel(k, x, 0.88, 0, s < 0 ? '#b72428' : cream, [0.126, 0], [0.087, 0.145], [0.079, 0.471], [0, 0.485])
    vessel(k, x, 1.341, 0, '#ffad24', [0.093, 0], [0.115, 0.066], [0, 0.118])
  }
}

function setting(k: Kit, x: number, y: number, z: number, tint: string) {
  vessel(k, x, y, z, tint, [0.11, 0], [0.179, 0.045], [0.108, 0.02], [0, 0.02])
  vessel(k, x + 0.235, y, z - 0.115, '#aad1d4', [0.051, 0], [0.069, 0.169], [0, 0.109])
}

function tableware(k: Kit, offset: number) {
  k.box(0, 0.886, 0, 4.747, 0.012, 0.714, '#688a80')
  for (const s of sides) {
    for (let i = -1; i <= 1; i++)
      k.at(i * 1.379, 0.88, s * 0.876, s < 0 ? Math.PI : 0, () => {
        k.box(0, 0.006, 0, 0.922, 0.012, 0.623, i ? (offset ? '#6d373c' : '#384867') : '#b1865a')
        setting(k, 0, 0.012, 0, i ? cream : '#2d4666')
        for (const x of [-0.239, 0.239]) {
          k.tri([x - 0.012, 0.016, 0.21], [x + 0.012, 0.016, 0.21], [x, 0.016, 0.023], steel)
          k.tri([x - 0.018, 0.016, -0.03], [x, 0.016, 0.075], [x + 0.018, 0.016, -0.03], steel)
        }
      })
    const x = s * 1.222
    vessel(k, x, 0.892, 0, cream, [0.141, 0], [0.202, 0.182], [0.094, 0.402], [0, 0.389])
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4
      const u = Math.sin(a),
        v = Math.cos(a)
      const h = 1.645 + (i % 3) * 0.087
      const tip: Point = [x + u * 0.33, h, v * 0.33]
      k.tri(
        [x, 1.281, 0],
        [x + u * 0.173 - v * 0.108, 1.553, v * 0.173 + u * 0.108],
        tip,
        i % 2 ? '#50794e' : '#2d5647'
      )
      const colour = i % 2 ? (offset ? '#a36383' : '#ef997e') : cream
      const petal = (t: number): Point => [
        tip[0] + 0.082 * Math.cos(t),
        h + 0.109,
        tip[2] + 0.082 * Math.sin(t),
      ]
      for (let j = 0; j < 4; j++) {
        k.tri(tip, petal((j * Math.PI) / 2), petal(((j + 1) * Math.PI) / 2), colour, undefined, [0.66, 1, 1])
      }
    }
  }
}

function gift(k: Kit, x: number, y: number, z: number, i: number) {
  const h = 0.218 + (i % 3) * 0.062
  k.box(x, y + h / 2, z, 0.416, h, 0.373, papers[i % papers.length])
  for (const s of sides) {
    label(k, x, y + h / 2, z + s * 0.19, 0.053, h, ribbon)
    k.tri(
      [x, y + h, z],
      [x + s * 0.112, y + h + 0.085, z - 0.047],
      [x + s * 0.093, y + h + 0.036, z + 0.067],
      ribbon
    )
  }
  const top = y + h + 0.003
  const a: Point = [x - 0.027, top, z + 0.19]
  const b: Point = [x + 0.027, top, z - 0.19]
  k.tri(a, [b[0], top, a[2]], b, ribbon)
  k.tri(a, b, [a[0], top, b[2]], ribbon)
}

function hampers(k: Kit, offset: number) {
  k.box(0, 1.085, 0, 2.913, 0.41, 0.641, '#aa8053')
  for (let i = -2; i <= 2; i++) gift(k, i * 0.557, 1.29, 0, i + 2 + offset)
  for (const s of sides) {
    for (let i = -2; i <= 2; i++) gift(k, i * 0.617, 0.88, s * 0.884, i + 4 + s + offset)
    const x = 1.88 * s
    k.box(x, 1.012, 0, 0.706, 0.264, 0.978, '#93613c')
    k.box(x, 1.168, 0, 0.743, 0.048, 1.016, oak)
    for (const v of sides) {
      const z = v * 0.214
      vessel(
        k,
        x,
        1.192,
        z,
        v === s ? '#304c39' : '#802737',
        [0.119, 0],
        [0.119, 0.264],
        [0.046, 0.342],
        [0.046, 0.461],
        [0, 0.461]
      )
      label(k, x, 1.331, z + v * 0.121, 0.138, 0.118, cream)
    }
  }
}

// Twin coffee displays with backlit capsule charts, dark oak end panels,
// inlaid controls and a drip tray below each nozzle.
function espresso(k: Kit, x: number, y: number, z: number, tint: string) {
  k.box(x, y + 0.026, z, 0.313, 0.052, 0.408, dark)
  k.box(x, y + 0.212, z - 0.084, 0.297, 0.32, 0.225, tint)
  k.box(x, y + 0.364, z, 0.306, 0.151, 0.381, tint)
  k.box(x, y + 0.27, z + 0.114, 0.059, 0.071, 0.056, dark)
  label(k, x, y + 0.368, z + 0.194, 0.26, 0.08, '#20242a')
  label(k, x - 0.07, y + 0.368, z + 0.198, 0.058, 0.031, '!#98dfeb')
}

function coffeeBar(k: Kit, offset: number) {
  k.box(0, 1.366, 0, 3.439, 0.972, 0.182, '!#e1f6ff')
  for (const s of sides)
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.sign(0, 1.715, 0.096, 1.35, 0.204, 'NESPRESSO', 'transparent', dark, 0, { font: 'serif', height: 0.74 })
      label(k, 0, 1.233, 0.096, 3.287, 0.653, '#25222c')
      for (let i = 0; i < 8; i++) {
        const x = (i - 3.5) * 0.373
        for (let j = 0; j < 3; j++) {
          disc(k, x, 1.052 + j * 0.18, 0.099, 0.073, 0.065, pots[(i + j) % 6], 6)
        }
      }
      for (let i = -1; i <= 1; i++) {
        const x = i * 1.384
        espresso(k, x, 0.88, 0.853, [cream, '#4d5362', '#b1b5b7'][(i + 1 + offset) % 3])
        k.box(x - 0.324, 0.966, 1.019, 0.236, 0.172, 0.022, cream, -0.27)
        label(k, x - 0.324, 0.995, 1.027, 0.199, 0.021, dark)
        label(k, x - 0.359, 0.95, 1.039, 0.129, 0.015, '#77716d')
      }
    })
}

function drinkingGlass(k: Kit, x: number, y: number, z: number, i: number) {
  vessel(
    k,
    x,
    y,
    z,
    ['#91b3cc', '#97c9c2', '#dec79a', '#cf8e7f'][i % 4],
    [0.072, 0],
    [0.094, i % 2 ? 0.29 : 0.198],
    [0, 0.149]
  )
}

function preserves(k: Kit, x: number, y: number, z: number, i: number) {
  vessel(k, x, y, z, papers[i % 5], [0.119, 0], [0.119, 0.217], [0, 0.217])
  k.box(x, y + 0.234, z, 0.204, 0.034, 0.204, ribbon)
  for (const s of sides) label(k, x, y + 0.116, z + s * 0.12, 0.111, 0.088, cream)
}

function tiers(k: Kit, food: boolean, offset: number) {
  const stock = food ? preserves : drinkingGlass
  const trim = food ? '#88603e' : steel
  const count = food ? 5 : 8
  cartons(k, 0.88, 0, 3, food ? 5 : 4)
  for (let j = -1; j <= 1; j++) {
    const y = j ? 1.074 : 1.539
    const z = j * 0.826
    for (const s of sides) k.box(s * 1.918, (y + 0.836) / 2, z, 0.06, y - 0.924, 0.554, trim)
    k.box(0, y - 0.022, z, 4.196, 0.044, 0.641, trim)
    for (let i = 0; i < count; i++) stock(k, (i - (count - 1) / 2) * (3.958 / count), y, z, i + j + 1 + offset)
  }
}

// Both long faces carry boxed stock. Each counter fits a 4.8 × 2.8 m island.
export function cookshop(k: Kit, kind: number) {
  const department = kind % departments.length
  const coffee = department === 3
  k.box(0, 0.096, 0, 4.654, 0.192, 2.637, '#76777a')
  k.box(0, 0.505, 0, 4.449, 0.626, 1.612, '#665e59')
  k.box(0, 0.849, 0, 4.745, 0.062, 2.721, coffee ? dark : kind % 3 === 1 ? steel : oak)
  for (const s of sides) {
    k.box(s * 2.261, 0.505, 0, 0.073, 0.626, 2.57, coffee ? '#745342' : steel)
    k.at(0, 0, 0, (s * Math.PI) / 2, () => {
      label(k, 0, 0.505, 2.301, 0.014, 0.622, dark)
      for (const side of sides) label(k, side * 0.552, 0.714, 2.301, 0.266, 0.032, dark)
    })
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      cartons(k, 0.192, 1.049, 4, kind)
      label(k, 0, 0.838, 1.364, 4.658, 0.017, '!#fff5e5')
    })
  }
  const offset = Math.floor(kind / departments.length) * 2
  if (department === 0) cookware(k, offset)
  else if (department === 1) tableware(k, offset)
  else if (department === 2) hampers(k, offset)
  else if (coffee) coffeeBar(k, offset)
  else tiers(k, department === 5, offset)
}

// A freestanding back panel and its four shelves, facing +Z.
export function cookshopWall(k: Kit, kind: number) {
  const department = kind % departments.length
  k.box(0, 1.497, -0.334, 5.56, 2.994, 0.071, '#b6aea4')
  for (const s of sides) k.box(s * 2.751, 1.497, 0.023, 0.062, 2.994, 0.641, steel)
  k.box(0, 0.193, 0.022, 5.435, 0.386, 0.634, '#918b82')
  k.box(0, 2.777, 0.017, 5.435, 0.428, 0.621, '#948777')
  k.sign(0, 2.777, 0.332, 2.783, 0.327, departments[department], 'transparent', cream, 0, {
    height: 0.77,
    weight: 400,
  })
  for (let j = 0; j < 4; j++) {
    const y = 0.44 + j * 0.558
    k.box(0, y - 0.027, 0.032, 5.437, 0.054, 0.663, kind % 3 === 1 ? steel : oak)
    label(k, 0, y - 0.036, 0.367, 5.406, 0.014, '!#fff5e5')
    if (j === 0 || j === 3) cartons(k, y, 0.077, 5, kind)
    else
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 1.038
        if (department === 0) casserole(k, x, y, 0.067, pots[(i + j - 1 + Math.floor(kind / 6)) % 6])
        else if (department === 1) {
          disc(k, x, y + 0.207, -0.216, 0.207, -0.055, i % 2 ? '#718983' : cream, 8)
          setting(k, x, y, 0.081, i % 2 ? cream : '#285859')
        } else if (department === 3) espresso(k, x, y, 0.062, i % 2 ? cream : '#585a58')
        else {
          const stock = department === 2 ? gift : department === 4 ? drinkingGlass : preserves
          stock(k, x - 0.253, y, 0.052, i + j)
          if (department === 5) gift(k, x + 0.253, y, 0.052, i + j + 2)
          else stock(k, x + 0.253, y, 0.052, i + j + 2)
        }
      }
  }
}
