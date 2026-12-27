import type { Kit } from '../kit'

const white = '#fffdf6'
const led = '!#fff7df'
const alloy = 'metal:#cdc2b6'
const sides = [-1, 1]
const section = [
  [-1, 0],
  [-0.75, 0.8],
  [0, 1],
  [0.75, 0.8],
  [1, 0],
  [0.75, -0.8],
  [0, -1],
  [-0.75, -0.8],
]

// The same illuminated tile appears in a first-floor window above the exit.
export function uniqloBadge(k: Kit, x: number, y: number, z: number, size: number, japanese = false) {
  const depth = size * 0.112
  k.box(x, y, z + depth / 2, size, size, depth, '!#df0719')
  const lines = japanese ? ['ユニ', 'クロ'] : ['UNI', 'QLO']
  lines.forEach((line, i) =>
    k.sign(
      x,
      y + (0.5 - i) * size * 0.414,
      z + depth + 0.004,
      size * 0.87,
      size * 0.4,
      line,
      'transparent',
      '#ffffff',
      0,
      { font: 'Arial', weight: 900, height: 1.06 }
    )
  )
}

// Use the same eight-sided sections for the shoulders, waist and hems.
// Each change in cut costs only one strip of triangles.
function garment(k: Kit, tint: string, sections: [number, number, number, number, number?][]) {
  let above: [number, number, number][] = []
  for (const [y, x, width, depth, z = 0] of sections) {
    const ring = section.map(([u, v]): [number, number, number] => [x + u * width, y, z + v * depth])
    if (!above.length) for (let i = 2; i < ring.length; i++) k.tri(ring[0], ring[i - 1], ring[i], tint)
    for (let i = 0; i < above.length; i++) {
      const j = (i + 1) % above.length
      k.tri(above[i], ring[i], above[j], tint)
      k.tri(above[j], ring[i], ring[j], tint)
    }
    above = ring
  }
  for (let i = 2; i < above.length; i++) k.tri(above[0], above[i], above[i - 1], tint)
}

// Shared with the sportswear displays. The origin is between the shoes.
export function outfit(
  k: Kit,
  jacket: string,
  trousers: string,
  style: 'zip' | 'pullover' | 'open' | 'dress',
  hat?: string
) {
  const open = style === 'open'
  const dress = style === 'dress'
  const hem = dress ? 0.519 : open ? 0.831 : 0.951
  garment(k, jacket, [
    [1.485, 0, 0.077, 0.075],
    [1.408, 0, 0.208, 0.118],
    [dress ? 1.092 : 1.123, 0, dress ? 0.15 : 0.175, 0.132],
    [hem + 0.045, 0, dress ? 0.241 : 0.197, 0.125],
    [hem, 0, dress ? 0.249 : open ? 0.197 : 0.174, 0.12],
  ])
  k.cyl(0, 1.5, 0, 0.059, 0.059, 0.14, white, 6)
  k.ball(0, 1.64, 0.012, 0.099, 0.137, 0.106, white)
  if (hat) {
    k.ball(0, 1.742, 0, 0.112, 0.112, 0.115, hat)
    k.cyl(0, 1.707, 0.006, 0.118, 0.118, 0.069, hat, 8, -0.08)
  }
  k.cyl(0, 1.458, 0, 0.105, 0.105, 0.092, jacket, 8)
  if (dress) k.box(0, 1.09, 0, 0.301, 0.031, 0.271, '#69432e')
  else if (open) {
    k.box(0, 1.208, 0.108, 0.094, 0.502, 0.054, '#ded7bf')
    k.tri([-0.087, 1.46, 0.122], [0, 1.231, 0.143], [0.087, 1.46, 0.122], '#ded7bf')
  } else {
    const length = style === 'zip' ? 0.535 : 0.193
    k.box(0, 1.489 - length / 2, 0.122, 0.012, length, 0.032, alloy)
  }
  for (const s of sides) {
    k.tri([s * 0.076, 1.485, 0.088], [s * 0.145, 1.404, 0.104], [s * 0.045, 1.309, 0.143], jacket)
    if (!dress) k.box(s * 0.124, 1.091, 0.111, 0.011, 0.095, 0.012, '#4a3c37', 0, 0, -s * 0.583)
    const ankle = s * (s < 0 ? 0.078 : 0.148)
    const stride = s < 0 ? 0.031 : -0.057
    if (dress) k.rod(s * 0.098, 0.553, 0, ankle, 0.085, stride, 0.047, trousers, 6)
    else
      garment(k, trousers, [
        [0.976, s * 0.084, 0.096, 0.11],
        [0.506, s * 0.098, 0.084, 0.082, stride + 0.035],
        [0.085, ankle, open ? 0.09 : 0.064, 0.077, stride],
      ])
    k.rod(ankle, 0.067, stride - 0.063, ankle + s * 0.017, 0.067, stride + 0.14, 0.066, '#453a32', 6)
    const tucked = s < 0 && style !== 'zip'
    const wrist = s * (tucked ? 0.162 : 0.229)
    const cuff = tucked ? 1.06 : 0.856
    const reach = tucked ? 0.128 : 0.056
    garment(k, jacket, [
      [1.43, s * 0.147, 0.041, 0.065],
      [1.356, s * 0.203, 0.078, 0.088],
      [1.147, s * 0.251, 0.073, 0.069, 0.017],
      [cuff, wrist, 0.054, 0.062, reach],
    ])
    if (!tucked) k.rod(wrist, cuff, reach, wrist, 0.753, 0.069, 0.036, white, 6)
  }
}

// Chapman Taylor's 2026 fit-out photographs show three bays, 1+3 and
// 2+2 groups of display forms and a broad central entrance.
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
function entrance(k: Kit, w: number, span: number) {
  const side = (w - span) / 2
  for (const s of sides) {
    const x = (s * (span + side)) / 2
    // Leave a pocket between the two cheeks for the retracting glass.
    k.box(x, 1.42, -0.027, side, 2.84, 0.07, white)
    k.box(x + s * 0.022, 1.42, -0.201, side - 0.044, 2.84, 0.122, white)
    k.box(s * w * 0.439, 1.921, 0.025, 0.052, 3.842, 0.04, led)
    k.box(s * (span / 2 + 0.022), 1.42, -0.202, 0.044, 2.84, 0.13, alloy)
    uniqloBadge(k, s * 0.29, 3.345, 0.008, 0.5, s < 0)
  }
  k.box(0, 3.54, -0.127, w, 1.4, 0.27, white)
  k.box(0, 3.863, 0.025, 0.878 * w + 0.052, 0.042, 0.04, led)
}

// Original landscape prints in place of the seasonal campaigns.
function lightbox(k: Kit, width: number, first: boolean) {
  for (const s of sides) k.box(s * width * 0.34, 3.49, -1.23, 0.013, 0.79, 0.013, alloy)
  k.box(0, 2.023, -1.23, width, 2.171, 0.072, first ? '!#c1ddea' : '!#ffdec4')
  for (const s of sides) k.at(0, 0, -1.23, s > 0 ? 0 : Math.PI, () => landscape(k, width, first))
}

function landscape(k: Kit, width: number, first: boolean) {
  const sunX = first ? -0.347 : 0.438
  const rim = (a: number): [number, number, number] => [
    sunX + 0.356 * Math.cos(a),
    2.486 + 0.356 * Math.sin(a),
    0.046,
  ]
  for (let i = 0; i < 20; i++) {
    const step = Math.PI / 10
    k.tri([sunX, 2.486, 0.046], rim(i * step), rim((i + 1) * step), first ? '!#fff6de' : '!#c84d34')
  }
  for (const s of sides) {
    const z = 0.069 + s * 0.009
    const tint = first ? (s > 0 ? '!#587988' : '!#92b5bb') : s > 0 ? '!#914039' : '!#db9165'
    const heights =
      s > 0
        ? [1.5, 1.749, 1.703, 1.861, 1.93, 1.874, 2.237, 2.36]
        : [1.658, 1.82, 2.02, 1.925, 2.164, 2.474, 2.372, 2.61]
    if ((first ? s : -s) < 0) heights.reverse()
    const step = width / (heights.length - 1)
    for (let i = 1; i < heights.length; i++) {
      const a = (i - 1) * step - width / 2,
        b = a + step
      k.tri([a, 0.98, z], [b, 0.98, z], [a, heights[i - 1], z], tint)
      k.tri([a, heights[i - 1], z], [b, 0.98, z], [b, heights[i], z], tint)
    }
  }
  k.box(0, 1.192, 0.097, width, 0.51, 0.013, first ? '!#456168' : '!#672f33')
}

export function uniqlo(k: Kit, bayIndex: number, w: number, opening: number) {
  if (bayIndex === 1) return entrance(k, w, opening)
  const first = bayIndex === 0
  k.box(0, 0.084, -0.663, w, 0.168, 1.354, '#efebe5')
  k.box(0, 4.058, -0.663, w, 0.364, 1.354, white)
  for (const s of sides) {
    k.box(s * (w / 2 - 0.023), 2.022, -0.163, 0.046, 3.708, 0.326, white)
    k.box((s * w) / 6, 2.022, 0.005, 0.012, 3.708, 0.012, alloy)
  }
  k.box(0, 2.022, 0, w - 0.092, 3.708, 0.007, 'plateGlass:#c5deee')
  k.box(0, 3.859, -0.339, w - 0.114, 0.038, 0.065, alloy)
  for (let i = -3; i <= 3; i++) {
    const x = (i * w) / 8
    k.cyl(x, 3.789, -0.339, 0.052, 0.052, 0.12, white, 6)
    k.cyl(x, 3.725, -0.339, 0.046, 0.046, 0.015, led, 6)
  }
  lightbox(k, w * 0.759, first)
  const looks = first
    ? ([
        [-0.376, '#522338', '#686665', 'pullover', '#ec1326'],
        [-0.049, '#614739', '#375470', 'open'],
        [0.165, '#dd441d', '#342a2a', 'pullover'],
        [0.379, '#842033', '#cbc5ba', 'zip', '#2d1e25'],
      ] as const)
    : ([
        [-0.379, '#cccd62', '#293846', 'pullover'],
        [-0.193, '#25242b', '#3f3a36', 'open'],
        [0.193, '#ebc58a', '#332e33', 'pullover'],
        [0.379, '#432c24', '#b09884', 'zip', '#f0ebe3'],
      ] as const)
  for (const [i, [spot, jacket, jeans, style, hat]] of looks.entries()) {
    const x = spot * w
    k.at(x, 0.189, -0.53 - 0.118 * (i % 2), -spot * 0.53, () => {
      k.box(0, -0.01, 0, 0.463, 0.021, 0.39, alloy)
      outfit(k, jacket, jeans, style, hat)
    })
    k.box(x, 0.25, -0.114, 0.253, 0.172, 0.014, white, -0.28)
    k.box(x + 0.063, 0.253, -0.1, 0.077, 0.11, 0.012, jacket, -0.28)
    for (let row = -1; row <= 1; row++) {
      k.box(
        x - 0.048,
        0.253 + row * 0.033,
        -0.101 - row * 0.0095,
        row ? 0.094 : 0.112,
        0.007,
        0.007,
        alloy,
        -0.28
      )
    }
  }
}
