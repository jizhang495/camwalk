import { opening, panel, sheet, stroke, type Opening } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { sash, wall } from './regional/trumpingtonRowParts'

// No. 12 Bene’t Street, measured along the north wall from the east end.
// Smb1001, 9 October 2022. Keep the plain side entrance apart from the shop.
const brick = 'stock:#bebaba:#b5ab9a:0.92'
const ink = 'enamel:#24242b'
const mint = '#c5d9cc'
const moulding = '#dde7da'
const shaded = '#839d90'
const iron = 'metal:#272529'

function headBricks(k: Kit, { x, w, head }: Opening) {
  const toe = w / 2 + 0.012
  const heel = toe + 0.146
  const high = head + 0.258
  const course = ['#857563', '#705f4e', '#786653', '#94806c', '#827761']
  sheet(
    k,
    [x - toe, head, 0.008],
    [x + toe, head, 0.008],
    [x + heel, high, 0.008],
    [x - heel, high, 0.008],
    '#b6a68e'
  )
  for (let i = 0; i < 15; i++) {
    const a = (i - 7.426) / 7.5
    const b = (i - 6.574) / 7.5
    sheet(
      k,
      [x + a * toe, head, 0.013],
      [x + b * toe, head, 0.013],
      [x + b * heel, high, 0.013],
      [x + a * heel, high, 0.013],
      course[i % 5],
      0.75,
      1
    )
    const half = (toe + heel) / 2
    stroke(k, x + a * half, head + 0.127, x + b * half, head + 0.127, 0.017, 0.009, '#ac9a81')
  }
  k.box(x, head - 0.021, -0.041, w, 0.042, 0.119, ink)
}

// A dark foot below the lowered slats is visible through the bottom sash.
// Slats sit between the dark room and a single outer reflective pane.
function venetian(k: Kit, o: Opening, cover: number) {
  const drop = cover * (o.head - o.sill)
  const count = Math.round(drop / 0.03)
  const step = drop / count
  for (let i = 0; i < count; i++) {
    const light = 1.14 - 0.4 * (i / count) ** 2
    panel(k, o.x, o.head - (i + 0.5) * step, 0.026 - o.depth, o.w - 0.13, step, '#f2f6ee', light * 0.56, light)
  }
}

function upper(k: Kit, w: number) {
  const holes = [w * 0.317, w * 0.68].flatMap((x) => [
    opening(x, 0.92, 3.55, 5.34, 0.119),
    opening(x, 0.9, 6.425, 7.93, 0.119),
    opening(x, 0.9, 8.61, 9.47, 0.119),
  ])
  wall(k, [0, w], [3.14, 10.1], brick, holes, brick)
  for (const [x, a, b] of [
    [0, -0.148, 0],
    [w, 0, -0.148],
  ]) {
    sheet(k, [x, 3.14, a], [x, 3.14, b], [x, 10.1, b], [x, 10.1, a], brick)
  }
  for (const o of holes) {
    const { x, sill, head, depth, w: width } = o
    const right = x > w / 2
    const middle = sill > 6
    headBricks(k, o)
    if (sill < 8) {
      // A bright sky reflected twice would bleach the stiles out at street level.
      sash(k, o, {
        glass: middle ? '#b7b5b5' : '#a3bacd',
        lowerGlass: middle ? (right ? '#a5a1a4' : '#768595') : '#15212d',
        frame: '#efece6',
        sill: ink,
      })
      if (!middle && right) venetian(k, o, 0.735)
      if (middle && !right) venetian(k, o, 0.46)
      panel(k, x, (head + sill) / 2, 0.03 - depth, width - 0.134, head - sill - 0.127, 'plateGlass:#94a1af')
      panel(k, x, (head + sill) / 2 - 0.026, 0.081 - depth, width - 0.132, 0.013, '#797472')
    } else {
      const y = (sill + head) / 2
      panel(k, x, y, -depth, width, head - sill, '#7c8793', 1.12, 0.69)
      panel(k, x, y, 0.02 - depth, width - 0.13, head - sill - 0.14, 'plateGlass:#94a1af')
      for (const dx of [-1, 0, 1])
        k.box(x + dx * (width / 2 - 0.035), y, 0.043 - depth, dx ? 0.07 : 0.105, head - sill, 0.086, '#e5e2dd')
      for (const edge of [sill + 0.04, head - 0.04])
        k.box(x, edge, 0.036 - depth, width - 0.14, 0.08, 0.072, '#ede9de')
      k.box(x, sill - 0.049, -0.015, width + 0.136, 0.098, 0.213, ink)
    }
  }
  k.box(w / 2, 10.035, -0.047, w, 0.105, 0.21, 'stock:#e3d0bc')
  k.box(w / 2, 9.963, 0.015, w, 0.03, 0.064, '#524336')
  panel(k, w * 0.488, 9.47, 0.009, 0.203, 0.142, '#513730')
  for (let i = 0; i < 4; i++) panel(k, w * 0.488, 9.42 + i * 0.033, 0.016, 0.168, 0.014, '#281f1d')
  stroke(k, w - 0.92, 3.249, w - 0.86, 8.291, 0.018, 0.012, iron)
  k.box(w - 0.953, 7.491, 0.034, 0.089, 0.081, 0.067, iron)
  k.rod(w - 0.953, 7.491, 0.046, w * 0.68 + 0.435, 7.605, 0.085, 0.016, iron)
  for (const y of [3.21, 3.244]) stroke(k, 0.028, y, w - 0.022, y + 0.034, 0.023, 0.018, iron)
}

// The small bear and board hang over the side entrance. Both directions
// of approach see the name on the board rather than a view of its edge.
function hanger(k: Kit, x: number) {
  const bear = '#382d29'
  k.box(x, 4.36, 0.177, 0.061, 0.382, 0.045, iron)
  k.rod(x, 4.19, 0.19, x, 4.522, 0.591, 0.018, iron)
  k.rod(x, 4.534, 0.174, x, 4.534, 1.011, 0.018, iron)
  const z = 0.763
  k.rod(x, 4.52, z, x, 4.361, z, 0.011, iron)
  k.ball(x, 4.12, z, 0.042, 0.167, 0.154, bear)
  k.ball(x, 4.306, z, 0.04, 0.103, 0.1, bear)
  k.box(x, 4.127, z, 0.094, 0.161, 0.286, '#e8d2aa')
  for (const s of [-1, 1]) {
    k.ball(x, 4.38, z + s * 0.078, 0.029, 0.036, 0.034, bear)
    k.box(x, 3.955, z + s * 0.085, 0.057, 0.15, 0.091, bear)
    k.ball(x, 4.126, z + s * 0.158, 0.049, 0.061, 0.037, bear)
    k.sign(x + s * 0.049, 4.127, z, 0.284, 0.096, 'PODAROK', 'transparent', '#312522', (s * Math.PI) / 2, {
      height: 0.63,
    })
  }
}

function residence(k: Kit, w: number) {
  const paint = 'enamel:#344643'
  const x = w / 2
  const leaf = w - 0.268
  for (const post of [0.068, w - 0.068]) k.box(post, 1.108, 0.096, 0.136, 3.07, 0.192, paint)
  k.box(x, 2.899, 0.106, w, 0.501, 0.218, paint)
  k.box(x, 2.614, 0.094, w, 0.072, 0.199, '#192023')
  panel(k, x, 2.388, 0.051, leaf, 0.385, 'glass:#324344')
  panel(k, x, 2.314, 0.064, 0.289, 0.127, '#ada898')
  k.box(x, 2.158, 0.089, leaf, 0.078, 0.129, paint)
  k.box(x, 1.077, 0.051, leaf, 2.09, 0.076, paint)
  for (const side of [-1, 1]) {
    const u = x + side * leaf * 0.243
    for (const [y, h] of [
      [0.45, 0.515],
      [0.896, 0.135],
      [1.573, 0.939],
    ]) {
      panel(k, u, y, 0.092, leaf * 0.387, h, '#151e20')
      k.box(u, y, 0.099, leaf * 0.387 - 0.045, h - 0.042, 0.027, paint)
      panel(k, u, y - h / 2 + 0.021, 0.117, leaf * 0.387, 0.018, '#41504d')
    }
  }
  panel(k, x, 1.076, 0.114, 0.012, 2.081, '#101a19')
  k.box(x + 0.056, 1.031, 0.125, 0.043, 0.32, 0.071, 'metal:#b4ada5')
  k.box(x, -0.096, 0.103, leaf, 0.333, 0.23, 'stone:#867965')
}

function counter(k: Kit, x: number, w: number) {
  k.box(x, 0.248, 0.077, w, 1.087, 0.163, mint)
  k.box(x, -0.037, 0.117, w, 0.326, 0.152, shaded)
  k.box(x, 0.75, 0.161, w + 0.042, 0.08, 0.068, moulding)
  k.box(x, 0.807, 0.105, w + 0.063, 0.047, 0.221, mint)
  k.box(x, 0.361, 0.168, 0.805, 0.308, 0.023, moulding)
  panel(k, x, 0.361, 0.181, 0.756, 0.26, '#23252a')
  for (let i = 0; i < 5; i++) k.box(x, 0.241 + i * 0.058, 0.188, 0.739, 0.019, 0.031, moulding, -0.31)
}

function cornice(k: Kit, w: number, start: number) {
  const x = (w + start) / 2
  const span = w - start
  k.box(x, 2.835, 0.104, span, 0.581, 0.219, mint)
  k.box(x, 2.516, 0.109, span, 0.062, 0.239, shaded)
  k.box(x, 2.55, 0.213, span, 0.022, 0.048, moulding)
  k.box(x, 3.072, 0.193, span, 0.083, 0.099, '#62766e')
  for (let i = 1; i < 56; i++) panel(k, start + (i * span) / 56, 3.071, 0.244, 0.059, 0.051, shaded, 1, 0.6)
  k.box(x, 3.113, 0.142, span, 0.049, 0.293, '#778279')
  panel(k, x, 2.991, 0.216, span, 0.12, mint, 1, 0.53)
  panel(k, x, 2.578, 0.216, span, 0.04, mint, 0.73, 1)
  k.box(w / 2, 3.145, 0.135, w, 0.035, 0.319, 'metal:#514a44')
  for (const [u, v] of [
    [0.21, 1.79],
    [1.73, 3.587],
    [3.616, 5.303],
  ]) {
    stroke(k, u, 3.173, v, 3.195, 0.269, 0.016, '#565350')
    k.box(u, 3.175, 0.201, 0.027, 0.064, 0.171, iron)
  }
  k.sign(x - 0.073, 2.793, 0.227, 2.167, 0.413, 'PODAROK', 'transparent', '#3a1f1d', 0, {
    font: 'Arial, sans-serif',
    weight: 500,
    height: 0.926,
    tracking: 0.125,
    raised: true,
    border: false,
  })
  for (const u of [start + 0.093, w - 0.093]) {
    k.box(u, 1.112, 0.11, 0.186, 2.737, 0.22, mint)
    panel(k, u, 1.15, 0.223, 0.146, 2.01, shaded)
    panel(k, u, 1.15, 0.227, 0.127, 1.976, mint)
    k.box(u, -0.062, 0.125, 0.21, 0.357, 0.256, moulding)
    k.box(u, 2.826, 0.17, 0.201, 0.58, 0.3, mint)
    k.box(u, 2.896, 0.326, 0.193, 0.19, 0.036, moulding)
    k.cyl(u, 2.896, 0.348, 0.071, 0.071, 0.019, shaded, 12, Math.PI / 2)
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * i) / 3
      k.ball(u + 0.041 * Math.sin(a), 2.896 + 0.041 * Math.cos(a), 0.359, 0.019, 0.023, 0.014, moulding)
    }
    for (const [y, width] of [
      [2.513, 0.223],
      [2.461, 0.191],
      [2.257, 0.126],
    ])
      k.box(u, y, 0.261, width, 0.048, width * 0.72, moulding)
    k.box(u, 2.353, 0.253, 0.133, 0.2, 0.112, mint, 0.352)
    for (const dx of [-0.04, 0, 0.04]) k.ball(u + dx, 2.204, 0.251, 0.025, 0.048, 0.029, moulding)
  }
}

// Patterned gift-shop pennants in the cases and transom, behind the glass.
function pennants(k: Kit, x: number, w: number, n: number) {
  const cloth = ['#b4d8ce', '#f4efde', '#c9a9a0', '#a3bbcf']
  const height = (i: number) => 2.475 - 0.081 * Math.sin((i * Math.PI) / n)
  for (let i = 0; i < n; i++) {
    const a = x - w / 2 + (i * w) / n
    const b = a + w / n
    const y = height(i)
    const h = height(i + 1)
    const u = a + (0.53 * w) / n
    const v = (y + h) / 2 - 0.175 + (i % 2) * 0.027
    stroke(k, a, y, b, h, 0.122, 0.008, '#c4b28f')
    k.tri([a + 0.028, y, 0.118], [u, v, 0.132], [b - 0.03, h, 0.118], cloth[i % 4], undefined, [1, 0.67, 1.11])
    for (const t of [0.27, 0.49]) {
      stroke(
        k,
        a + (u - a) * t + 0.022,
        y + (v - y) * t,
        b + (u - b) * t - 0.022,
        h + (v - h) * t,
        0.135,
        0.011,
        i % 2 ? '#83a89d' : '#f9efcf'
      )
    }
  }
}

function chalkboard(k: Kit, x: number) {
  k.box(x, 0.532, 0.226, 0.239, 0.37, 0.027, '#be935b')
  panel(k, x, 0.532, 0.243, 0.21, 0.341, '#272528')
  k.sign(x, 0.613, 0.248, 0.189, 0.105, 'Gifts', 'transparent', '#f3f1d6', 0, {
    font: 'cursive',
    weight: 400,
    height: 0.93,
  })
  for (const s of [-1, 1]) {
    stroke(k, x, 0.764, x + s * 0.071, 0.71, 0.213, 0.009, '#95c895')
    stroke(k, x, 0.487, x + s * 0.042, 0.518, 0.249, 0.012, '#cdac7c')
  }
  panel(k, x, 0.447, 0.248, 0.104, 0.078, '#88a8a1')
  panel(k, x, 0.447, 0.251, 0.014, 0.081, '#f3ebd0')
  panel(k, x, 0.483, 0.251, 0.129, 0.015, '#f3ebd0')
}

// Pendant lamps and open-backed display cubes over the two louvred bases.
const colours = ['#276965', '#944044', '#6f947e', '#315674', '#d0a05b', '#d5c2a5', '#562842']

function shade(k: Kit, x: number, y: number, w: number, silk: string, floral = false) {
  const h = w * 0.96
  const top = y + h / 2
  const bottom = y - h / 2
  k.box(x, (2.54 + top) / 2, -0.063, 0.012, 2.54 - top, 0.012, '#be9857')
  k.cyl(x, y, -0.063, w * 0.47, w * 0.5, h, silk, 10)
  k.cyl(x, bottom, -0.063, w * 0.5, w * 0.5, 0.014, '!#ffcf8b', 10)
  k.cyl(x, top, -0.063, w * 0.47, w * 0.47, 0.012, '#a68558', 10)
  if (floral) {
    for (let i = 0; i < 7; i++) {
      const a = (2 * Math.PI * i) / 7
      const dx = w * Math.sin(a)
      const dy = h * Math.cos(a)
      k.tri(
        [x, y, 0.085],
        [x + 0.28 * dx + 0.123 * dy, y + 0.28 * dy - 0.123 * dx, 0.067],
        [x + 0.385 * dx - 0.106 * dy, y + 0.385 * dy + 0.106 * dx, 0.063],
        i % 2 ? '#e9ca8a' : '!#dab46b'
      )
    }
  } else {
    for (const s of [-1, 1]) {
      stroke(k, x + s * w * 0.36, bottom, x, top, 0.077, 0.014, '#daae79')
      stroke(k, x + s * w * 0.36, top, x, bottom, 0.082, 0.013, '#ecd7ae')
    }
  }
  k.ball(x, y, 0.085, w * 0.111, h * 0.162, 0.021, '!#f3cd8d')
}

function handbag(k: Kit, x: number, sill: number, tint: string) {
  const top = sill + 0.15
  for (const s of [-1, 1]) {
    stroke(k, x + s * 0.075, top, x + s * 0.042, top + 0.078, 0.096, 0.016, '#b5834f')
    k.box(x + s * 0.075, top - 0.009, 0.116, 0.016, 0.033, 0.019, 'metal:#c69952')
  }
  panel(k, x, top + 0.078, 0.096, 0.09, 0.016, '#b5834f')
  k.box(x, top - 0.075, 0.072, 0.227, 0.15, 0.074, tint)
  panel(k, x, top - 0.032, 0.114, 0.189, 0.063, tint, 1.3, 0.67)
  k.box(x, top - 0.068, 0.117, 0.024, 0.028, 0.018, 'metal:#d5a04b')
}

function display(k: Kit, x: number, w: number, right: boolean) {
  const side = right ? 1 : -1
  counter(k, x, w)
  k.box(x, 0.438, -0.226, w - 0.052, 0.723, 0.47, '#a68d6e')
  k.box(x, 0.81, -0.23, w - 0.034, 0.042, 0.464, moulding)
  pennants(k, x, w - 0.04, right ? 5 : 4)
  if (!right) {
    chalkboard(k, x + 0.115)
    k.sign(x, 1.863, 0.158, w - 0.118, 0.113, 'www.podarok.co.uk', 'transparent', '#e9eadc', 0, {
      font: 'Arial, sans-serif',
      weight: 600,
      height: 0.909,
      border: false,
    })
  }
  // Keep the tall shelving and folded scarves behind the little open cubes.
  k.at(0, 0, -0.424, 0, () => {
    const rail = x - side * 0.412
    k.box(rail, 1.785, 0.026, 0.405, 0.022, 0.023, '#b39060')
    for (const dx of [-0.19, 0.19]) k.box(rail + dx, 1.31, 0.022, 0.021, 0.958, 0.024, iron)
    for (let j = 0; j < 4; j++) {
      const u = rail + (j - 1.5) * 0.091
      const h = 0.337 + 0.052 * ((j * 3 + (right ? 0 : 1)) % 4)
      k.box(u, 1.78 - h / 2, 0.024, 0.079, h, 0.023, colours[(j + (right ? 2 : 5)) % 7])
      for (const dy of [0.036, 0.067, 0.264]) panel(k, u, 1.78 - h + dy, 0.039, 0.079, 0.012, '#c7b080')
    }
    // Recessed cream shelving and little glazed ceramics.
    const shelf = x + side * 0.38
    for (const edge of [-1, 1]) k.box(shelf + edge * 0.198, 1.33, 0.055, 0.02, 1, 0.127, '#d5b890')
    for (let row = 0; row < 3; row++) {
      const y = 1.13 + row * 0.226
      k.box(shelf, y, 0.055, 0.41, 0.018, 0.125, '#c8ad88')
      for (let j = 0; j < 3; j++) {
        const u = shelf + 0.119 * (j - 1)
        const h = 0.085 + ((j * 2 + row) % 3) * 0.017
        const tint = (j + row) % 2 ? '#ece0c6' : colours[(row + j + (right ? 2 : 1)) % 7]
        k.cyl(u, y + 0.009 + h / 2, 0.063, 0.046, 0.046, h, tint, 8)
        panel(k, u, y + h, 0.112, 0.077, 0.01, '#b3926b')
      }
    }
  })
  k.at(0, 0, -0.108, 0, () => {
    const cube = x - side * 0.087
    for (const s of [-1, 1]) k.box(cube + s * 0.225, 1.036, 0.01, 0.021, 0.42, 0.257, moulding)
    k.box(cube, 1.241, 0.01, 0.471, 0.025, 0.257, moulding)
    handbag(k, cube - 0.084, 1.254, right ? '#24334b' : '#732737')
    handbag(k, cube + 0.078, 0.833, right ? '#578980' : '#51233c')
    k.box(x - side * 0.47, 1.047, 0.073, 0.264, 0.018, 0.103, '#b9986c')
    k.box(x - side * 0.47, 0.935, 0.053, 0.177, 0.209, 0.095, '#705447')
    handbag(k, x - side * 0.47, 1.056, right ? '#976532' : '#a04c36')
    // Upright boxes and folded gift cards. Break the rows around the cube.
    for (const [i, dx] of [-0.553, -0.419, -0.257, 0.067, 0.196, 0.333, 0.442, 0.542].entries()) {
      const u = x + side * dx
      const y = i === 3 || i === 4 ? 1.254 : 0.833
      const h = 0.121 + ((i * 3 + (right ? 1 : 0)) % 5) * 0.038
      const tint = colours[(i * 2 + (right ? 0 : 3)) % 7]
      k.box(u, y + h / 2, 0.093, 0.097, h, 0.059, tint)
      panel(k, u, y + h * 0.67, 0.125, 0.065, 0.039, '#ebdcb3')
      panel(k, u, y + h * 0.21, 0.127, 0.086, 0.012, '#c3924d')
    }
  })
  shade(k, x - 0.317, 2.122, 0.219, right ? '#343b51' : '!#d3997a')
  shade(k, x - 0.014, 2.061, 0.242, right ? '#258374' : '!#f1be74', true)
  shade(k, x + 0.306, 2.164, 0.235, right ? '!#d4ac66' : '#983931', !right)
  if (right) shade(k, x + 0.173, 1.822, 0.163, '!#eaa657')
  k.box(x, 1.661, 0.15, w, 1.662, 0.007, 'plateGlass:#9fadae')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.023), 1.661, 0.151, 0.046, 1.672, 0.061, moulding)
}

// The historical photo catches the door open. Keep a recessed closed
// leaf at the mapped arrival and show the warm cabinet through its glass.
function entrance(k: Kit, x: number) {
  pennants(k, x, 0.852, 3)
  k.box(x, 1.211, 0.107, 0.72, 1.806, 0.008, 'plateGlass:#989e92')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.466, 1.122, 0.108, 0.106, 2.763, 0.216, mint)
    k.box(x + s * 0.386, 1.217, 0.11, 0.065, 1.92, 0.06, shaded)
  }
  k.box(x, 0.139, 0.067, 0.86, 0.375, 0.11, shaded)
  k.box(x, 0.268, 0.088, 0.853, 0.098, 0.078, mint)
  k.box(x, 2.115, 0.099, 0.86, 0.094, 0.162, mint)
  for (const y of [2.082, 2.121, 2.156]) k.box(x, y, 0.177, 0.837, 0.022, 0.036, moulding)
  for (const s of [-1, 1]) panel(k, x + s * 0.377, 2.314, 0.082, 0.031, 0.309, '#c1b49b')
  k.box(x, 2.324, 0.145, 0.852, 0.329, 0.007, 'plateGlass:#8b9899')
  for (const z of [0.038, 0.178]) k.box(x + 0.369, 1.094, z, 0.027, 0.307, 0.038, 'metal:#c6965d')
  for (const y of [0.961, 1.22]) k.box(x + 0.376, y, 0.108, 0.058, 0.022, 0.14, iron)
  k.box(x, -0.078, 0.107, 0.881, 0.294, 0.229, 'stone:#a59379')
}

// Cream cupboards, warm shelf edges and small ceramics are visible through
// the open door in the 2022 view. Continue them down the two side walls.
function dresser(k: Kit, index: number) {
  const paint = '#e4d1ab'
  k.box(0, 0.482, 0.209, 1.52, 0.778, 0.418, paint)
  for (const side of [-1, 1]) {
    k.box(side * 0.368, 0.482, 0.426, 0.706, 0.682, 0.027, '#c7ac83')
    k.box(side * 0.368, 0.482, 0.438, 0.642, 0.611, 0.019, paint)
    k.ball(side * 0.069, 0.716, 0.459, 0.022, 0.022, 0.025, 'metal:#976d3e')
    k.box(side * 0.744, 1.506, 0.168, 0.036, 1.277, 0.335, paint)
  }
  k.box(0, 1.493, 0.036, 1.46, 1.274, 0.052, '#946b4d')
  for (let row = 0; row <= 4; row++) {
    const y = 0.884 + row * 0.309
    k.box(0, y, 0.193, 1.545, 0.038, row === 0 ? 0.495 : 0.363, paint)
    if (row === 4) break
    if (row === 1 || row === 3) k.box(0, y + 0.275, 0.279, 1.409, 0.018, 0.053, '!#ffd492')
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.275
      const tint = colours[(i + 2 * row + index) % 7]
      const h = 0.127 + 0.023 * ((i + index + row) % 4)
      if ((index + row) % 3 === 1) k.at(x, 0, 0.159, 0, () => handbag(k, 0, y + 0.019, tint))
      else if ((row + index) % 3 === 2) {
        k.box(x, y + 0.125, 0.198, 0.182, 0.212, 0.167, tint)
        k.box(x, y + 0.219, 0.198, 0.192, 0.039, 0.178, '#f5dfb9')
        panel(k, x, y + 0.117, 0.284, 0.036, 0.197, '#e7b161')
      } else {
        k.cyl(x, y + 0.019 + h / 2, 0.209, 0.073, 0.052, h, tint, 8)
        k.cyl(x, y + 0.016 + h, 0.209, 0.074, 0.074, 0.014, '#ffebca', 8)
        k.cyl(x, y + 0.024 + h, 0.209, 0.061, 0.061, 0.004, '#6e5543', 8)
      }
    }
  }
}

// The west party wall moves 1.53 m east across the building depth.
// Follow its rake, leaving a separate passage beside the dark side door.
function giftRoom(k: Kit) {
  const left = 1.562,
    right = 5.317,
    depth = 6.48,
    shift = 1.25
  const angle = Math.atan2(shift, depth)
  const wall = 'render:#edd2a8'
  const width = right - left
  const head = 2.525
  const sideLength = Math.hypot(shift, depth)
  for (const x of [left, right]) {
    k.box(x - shift / 2, 1.285, -depth / 2, 0.087, 2.55, sideLength + 0.049, wall, 0, angle)
    k.box(x - shift / 2, 0.131, -depth / 2, 0.12, 0.093, sideLength, '#967458', 0, angle)
  }
  // Oak boards run the length of the shop.
  for (let i = 0; i < 18; i++) {
    const a = left + (i * width) / 18,
      b = a + width / 18
    sheet(
      k,
      [a, 0.104, 0.022],
      [b, 0.104, 0.022],
      [b - shift, 0.104, -depth],
      [a - shift, 0.104, -depth],
      ['weatheredOak:#ba8852', 'weatheredOak:#a87c54', 'weatheredOak:#bf915e'][i % 3]
    )
  }
  sheet(
    k,
    [left, head, 0.109],
    [left - shift, head, -depth],
    [right - shift, head, -depth],
    [right, head, 0.109],
    wall
  )
  const centre = (left + right) / 2
  k.box(centre - shift, 1.292, -depth, width + 0.052, 2.56, 0.106, '#a97754')
  k.box(centre, 2.501, 0.06, width, 0.054, 0.189, mint)
  k.box(3.412, 0.108, -0.369, 0.818, 0.012, 0.746, '#564737')
  for (const side of [-1, 1]) {
    const start = side === 1 ? right : left
    for (const [i, z] of [-1.551, -3.355, -5.158].entries()) {
      const x = start + (z * shift) / depth
      k.at(x, 0, z, angle - (side * Math.PI) / 2, () => dresser(k, i + (side > 0 ? 2 : 0)))
    }
  }
  // A card stand on the back wall, behind the till.
  for (let row = 0; row < 3; row++) {
    const y = 1.278 + row * 0.267
    k.box(2.218, y, -6.322, 2.365, 0.039, 0.206, moulding)
    for (let j = 0; j < 9; j++) {
      const x = 1.207 + j * 0.253
      k.box(x, y + 0.128, -6.353, 0.173, 0.218, 0.055, '#ffe7c7')
      panel(k, x, y + 0.138, -6.323, 0.129, 0.126, colours[(row * 3 + j) % 7])
    }
  }
  k.box(2.42, 0.56, -4.714, 1.69, 0.914, 0.63, mint)
  k.box(2.42, 1.037, -4.714, 1.779, 0.064, 0.727, 'weatheredOak:#956038')
  k.box(2.753, 1.087, -4.818, 0.28, 0.043, 0.206, iron)
  k.box(2.753, 1.195, -4.819, 0.273, 0.211, 0.039, iron, -0.27)
  for (const [i, z] of [-1.495, -3.471, -5.373].entries()) {
    const x = centre + (shift * z) / depth
    k.box(x, 2.414, z, 0.015, 0.278, 0.015, iron)
    k.cyl(x, 2.218, z, 0.156, 0.186, 0.2, i === 1 ? '#2c8068' : '#bb6840', 10)
    k.cyl(x, 2.118, z, 0.18, 0.18, 0.009, '!#ffcc79', 10)
  }
}

export function benetGifts(k: Kit, w: number) {
  const start = 0.264 * w
  const door = 0.62 * w // n301281576
  k.at(0, 0, 0.148, 0, () => upper(k, w))
  giftRoom(k)
  hanger(k, 0.859)
  residence(k, start)
  cornice(k, w, start)
  entrance(k, door)
  const left = start + 0.186
  const right = w - 0.186
  display(k, (left + door - 0.519) / 2, door - 0.519 - left, false)
  display(k, (right + door + 0.519) / 2, right - door - 0.519, true)
}
