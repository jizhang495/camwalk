import type { Kit } from '../kit'

// Ori Caffè on 1, Espresso Bar on 3. The first has a pale counter, dark
// relief tiles, brass pendants and shell chairs. The upper café has greys
// with pink accents. Counter dimensions, menus and pastries are estimates.
// https://www.grandarcade.co.uk/wp-content/uploads/2022/02/Stores-530-x-465px.png
// https://www.grandarcade.co.uk/stores/ori-caffe/
// https://www.varsity.co.uk/violet/12808
const brass = 'metal:#cb9652'
const steel = 'metal:#bbc0be'
const charcoal = '#302d31'
const chalk = '#fff7e8'
const jade = '#1d6161'
const pink = '#c85777'
const light = '!#fff0c6'
const sides = [-1, 1]
type Point = [number, number, number]

function face(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const a: Point = [x - w / 2, y - h / 2, z]
  const c: Point = [x + w / 2, y + h / 2, z]
  k.tri(a, [c[0], a[1], z], c, tint)
  k.tri(a, c, [a[0], c[1], z], tint)
}

// Small vessels have their bases against a surface. Keep only the wall
// and top in the shared triangle batch, with shade down to the foot.
function vessel(k: Kit, x: number, y: number, z: number, base: number, rim: number, h: number, tint: string) {
  const point = (i: number, r: number, dy: number): Point => {
    const a = (i * Math.PI) / 4
    return [x + Math.sin(a) * r, y + dy, z + Math.cos(a) * r]
  }
  for (let i = 0; i < 8; i++) {
    const a = point(i, base, 0),
      b = point(i + 1, base, 0)
    const c = point(i + 1, rim, h),
      d = point(i, rim, h)
    k.tri(a, b, c, tint, undefined, [0.64, 0.64, 1])
    k.tri(a, c, d, tint, undefined, [0.64, 1, 1])
    if (i && i < 7) k.tri(point(0, rim, h), d, c, tint)
  }
}

function title(k: Kit, ori: boolean, x: number, y: number, z: number) {
  k.sign(x, y, z, 1.75, 0.28, ori ? 'ORI CAFFÈ' : 'ESPRESSO BAR', 'transparent', chalk, 0, {
    font: ori ? 'Georgia,serif' : 'Arial,sans-serif',
    weight: 500,
    tracking: ori ? 0.14 : 0.06,
  })
}

// Hexagonal tiles with three differently shaded lozenges in each repeat.
function tile(k: Kit, x: number, y: number) {
  const p = (i: number): Point => {
    const a = (i * Math.PI) / 3
    return [x + 0.126 * Math.cos(a), y + 0.126 * Math.sin(a), 1.334]
  }
  for (let i = 0; i < 6; i += 2) {
    const tint = ['#395055', '#233439', '#324345'][i / 2]
    k.tri([x, y, 1.334], p(i), p(i + 1), tint)
    k.tri([x, y, 1.334], p(i + 1), p(i + 2), tint)
  }
}

function machine(k: Kit, trim: string) {
  k.box(0, 0.035, 0, 0.87, 0.07, 0.61, steel)
  k.box(0, 0.238, -0.166, 0.854, 0.415, 0.268, charcoal)
  k.box(0, 0.434, -0.018, 0.91, 0.214, 0.596, steel)
  k.box(0, 0.451, 0.276, 0.866, 0.119, 0.036, charcoal)
  face(k, 0, 0.478, 0.296, 0.811, 0.01, trim)
  for (const s of sides) {
    const x = s * 0.205
    k.box(x, 0.296, 0.133, 0.116, 0.076, 0.115, trim)
    k.box(x + 0.071, 0.293, 0.224, 0.191, 0.028, 0.034, charcoal, 0, -0.77)
    vessel(k, x, 0.07, 0.125, 0.045, 0.067, 0.097, chalk)
    for (let i = 0; i < 3; i++) {
      face(k, x + (i - 1) * 0.063, 0.431, 0.296, 0.042, 0.028, i === 1 ? light : steel)
      vessel(k, x + (i - 1) * 0.128, 0.541, -0.044, 0.056, 0.032, 0.093, chalk)
    }
  }
}

function takeaway(k: Kit, ori: boolean) {
  k.box(0, 0.019, 0, 0.733, 0.038, 0.319, charcoal)
  for (let i = -1; i <= 1; i++) {
    const x = 0.209 * i,
      h = 0.222 - i * 0.049
    vessel(k, x, 0.038, 0, 0.081, 0.065, h, i ? chalk : ori ? jade : pink)
    face(k, x, h - 0.032, 0.076, 0.063, 0.037, i ? '#9d714c' : chalk)
  }
}

// Cake slices and rolls on two lit tiers. Glass covers the customer side.
function cakes(k: Kit, ori: boolean) {
  for (const s of sides) for (const end of sides) k.box(s * 0.861, 0.26, end * 0.206, 0.023, 0.52, 0.024, steel)
  face(k, 0, 0.254, 0.211, 1.702, 0.51, 'plateGlass:#c8e0dd')
  k.box(0, 0.52, 0, 1.774, 0.027, 0.462, 'plateGlass:#cfdfdf')
  for (let row = 0; row < 2; row++) {
    const y = 0.039 + row * 0.242
    k.box(0, y - 0.016, 0, 1.74, 0.032, 0.413, charcoal)
    k.box(0, y + 0.201, 0.175, 1.704, 0.012, 0.019, light)
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.232
      if (row) {
        const gold = ori || i < 0
        vessel(k, x, y, 0, 0.073, 0.098, 0.072, gold ? '#b87837' : '#643326')
        vessel(k, x, y + 0.072, 0, 0.098, 0.051, 0.049, gold ? '#eca855' : '#ab5e40')
      } else {
        const iced = i < 0
        k.box(x, y + 0.059, 0, 0.188, 0.118, 0.239, iced ? '#b56031' : '#582c25')
        k.box(x, y + 0.124, 0, 0.19, 0.014, 0.241, iced ? chalk : ori ? '#ac5132' : pink)
        face(k, x, y + 0.055, 0.121, 0.187, 0.014, iced ? chalk : '#d59560')
      }
      if (i % 2 === 0) face(k, x, y + 0.024, 0.174, 0.116, 0.069, '#eee1c3')
    }
  }
}

export function cafe(k: Kit, level: number) {
  const ori = level === 1
  const trim = ori ? brass : steel
  const body = ori ? 'stone:#fff3dd' : '#535358'
  const top = 'enamel:#fff6e8'
  k.box(0, 0.065, 0, 4.534, 0.13, 2.504, charcoal)
  k.box(0, 0.511, 0.945, 4.663, 0.816, 0.74, body)
  k.box(0, 0.511, -1.005, 4.663, 0.816, 0.62, body)
  for (const s of sides) {
    k.box(s * 2.067, 0.51, -0.06, 0.529, 0.814, 1.27, body)
    k.box(s * 2.069, 0.934, -0.0595, 0.615, 0.065, 1.195, top)
    k.box(s * 2.203, 1.851, 0.913, 0.049, 1.802, 0.049, trim)
    k.box(s * 2.202, 1.848, -0.985, 0.049, 1.8, 0.049, trim)
    k.box(s * 2.202, 2.731, -0.04, 0.053, 0.085, 2.075, charcoal)
    k.box(0, 2.744, s * 0.949 - 0.036, 4.62, 0.109, 0.094, ori ? '#845d43' : charcoal)
  }
  k.box(0, 0.934, -1.003, 4.754, 0.065, 0.692, top)
  k.box(0, 0.934, 0.951, 4.754, 0.065, 0.826, top)
  k.box(0, 0.895, 1.323, 4.613, 0.014, 0.027, light)
  k.box(-1.106, 0.5, 1.321, 2.236, 0.806, 0.022, ori ? '#152126' : '#36343a')
  if (ori) {
    for (let i = -5; i <= 5; i++)
      for (let j = -1; j <= 1; j++) tile(k, -1.106 + i * 0.195, 0.443 + 0.225 * j + (i % 2 ? 0.112 : 0))
  } else {
    for (let i = 0; i < 17; i++) face(k, 0.168 + i * 0.133, 0.512, 1.318, 0.076, 0.765, '#49474d')
    face(k, 0, 0.831, 1.337, 4.62, 0.044, pink)
  }
  k.box(-1.106, 0.51, 1.347, 1.92, 0.359, 0.019, ori ? jade : charcoal)
  title(k, ori, -1.106, 0.51, 1.36)
  k.at(0, 0, -1.315, Math.PI, () => {
    k.box(0, 0.526, 0.009, 1.94, 0.389, 0.019, ori ? jade : charcoal)
    title(k, ori, 0, 0.526, 0.022)
    k.at(1.28, 0.9665, -0.31, 0, () => takeaway(k, ori))
  })
  if (ori)
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.462
      k.tri([x, 2.69, -0.96], [x, 2.781, -0.96], [x, 2.781, 0.915], '#905f43')
      k.tri([x, 2.69, -0.96], [x, 2.781, 0.915], [x, 2.69, 0.915], '#905f43')
      k.tri([x, 2.69, -0.96], [x + 0.032, 2.69, -0.96], [x, 2.69, 0.915], '#644731')
      k.tri([x, 2.69, 0.915], [x + 0.032, 2.69, -0.96], [x + 0.032, 2.69, 0.915], '#644731')
    }
  k.at(-1.331, 0.9665, 0.945, 0, () => machine(k, trim))
  k.at(1.13, 0.9665, 1.033, 0, () => cakes(k, ori))
  k.box(-0.316, 1.08, 0.986, 0.056, 0.232, 0.067, charcoal)
  k.box(-0.316, 1.217, 0.986, 0.391, 0.241, 0.048, charcoal, -0.19)
  k.box(-0.316, 1.221, 1.011, 0.348, 0.189, 0.009, ori ? jade : pink, -0.19)
  for (let i = -1; i <= 1; i++) {
    const x = i * 1.435
    k.box(x, 2.451, 0.913, 0.013, 0.502, 0.013, charcoal)
    k.cyl(x, 2.182, 0.913, ori ? 0.042 : 0.165, 0.165, 0.181, ori ? brass : charcoal, 10)
    k.cyl(x, 2.09, 0.913, 0.149, 0.149, 0.016, light, 10)
  }
}

// The grey shell flares outwards and dips towards the front of the seat.
function chair(k: Kit, ori: boolean, cushion: string) {
  for (const x of sides)
    for (const z of sides)
      k.box(
        x * 0.155,
        0.211,
        z * 0.146,
        0.031,
        0.416,
        0.033,
        ori ? '#665449' : charcoal,
        -0.1 * z,
        0,
        0.084 * x
      )
  k.cyl(0, 0.438, 0, 0.227, 0.217, 0.068, cushion, 12)
  function shell(i: number, top: boolean): Point {
    const a = (i * Math.PI) / 6
    const r = top ? 0.26 : 0.227
    return [r * Math.sin(a), top ? 0.627 + Math.cos(a) * 0.194 : 0.472, -r * Math.cos(a)]
  }
  for (let i = -4; i < 4; i++) {
    const tint = ori ? '#746e69' : '#3d3d43'
    k.tri(shell(i, false), shell(i + 1, true), shell(i, true), tint, undefined, [0.51, 1.2, 1.2])
    k.tri(shell(i, false), shell(i + 1, false), shell(i + 1, true), tint, undefined, [0.51, 0.51, 1.2])
  }
}

export function cafeTable(k: Kit, level: number) {
  const ori = level === 1
  for (const s of sides)
    k.at(s * 0.606, 0, s * 0.034, (-s * Math.PI) / 2 + 0.11, () =>
      chair(k, ori, ori ? jade : s > 0 ? pink : '#89898a')
    )
  k.cyl(0, 0.022, 0, 0.175, 0.219, 0.044, charcoal, 10)
  k.box(0, 0.373, 0, 0.069, 0.683, 0.069, charcoal)
  if (ori) k.cyl(0, 0.739, 0, 0.367, 0.362, 0.054, 'stone:#fff1d7', 16)
  else k.box(0, 0.739, 0, 0.674, 0.054, 0.672, 'enamel:#f4f1ee')
  // Folded paper napkins, shaker and a flat white.
  vessel(k, -0.077, 0.766, -0.184, 0.054, 0.069, 0.094, ori ? brass : pink)
  for (let i = -1; i <= 1; i++)
    k.box(-0.078 + i * 0.025, 0.883, -0.182, 0.02, 0.126, 0.071, chalk, -0.25, 0, -0.31 * i)
  vessel(k, 0.053, 0.766, -0.168, 0.022, 0.021, 0.106, steel)
  vessel(k, 0.162, 0.766, 0.08, 0.078, 0.096, 0.015, chalk)
  vessel(k, 0.162, 0.781, 0.08, 0.035, 0.063, 0.076, chalk)
  k.cyl(0.162, 0.857, 0.08, 0.053, 0.053, 0.002, '#b67340', 10)
  k.box(0.213, 0.821, 0.08, 0.055, 0.031, 0.014, chalk)
}

// The pale chevrons under the Ori bottle racks and the graphite tiles
// at the Espresso Bar share the same alternating faces.
function splashback(k: Kit, ori: boolean) {
  for (let i = 0; i < 24; i++) {
    const x = (i - 12) * 0.22
    const rise = ori ? 0.135 : 0
    for (let j = 0; j < 5; j++) {
      const base = 0.84 + j * 0.156
      const y = base + (i % 2 ? rise : 0),
        high = base + (i % 2 ? 0 : rise)
      const tint = ori ? (i % 2 ? '#ead9bb' : '#f8edd8') : (i + j) % 2 ? '#3b3d42' : '#424448'
      const a: Point = [x, y, -0.227],
        b: Point = [x + 0.215, high + 0.15, -0.227]
      k.tri(a, [b[0], high, b[2]], b, tint)
      k.tri(a, b, [x, y + 0.15, a[2]], tint)
    }
  }
}

function supplies(k: Kit, ori: boolean, side: number) {
  const trim = ori ? brass : steel
  for (const s of sides) k.box(0.476 * s, 2.141, -0.022, 0.024, 1.149, 0.307, trim)
  for (let j = 0; j < 2; j++) {
    const y = 1.679 + j * 0.486
    k.box(0, y - 0.019, -0.023, 0.986, 0.038, 0.343, charcoal)
    k.box(0, y - 0.046, 0.109, 0.91, 0.014, 0.017, light)
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.173
      if (ori) {
        const tint = (i + j + side) % 3 ? '#352922' : '#4a5840'
        vessel(k, x, y, 0, 0.055, 0.052, 0.25, tint)
        k.box(x, y + 0.309, 0, 0.037, 0.125, 0.04, tint)
        face(k, x, y + 0.118, 0.056, 0.086, 0.099, i % 2 ? '#dbb070' : chalk)
      } else {
        const h = j ? 0.274 : 0.308
        k.box(x, y + h / 2, 0, 0.155, h, 0.161, i % 2 ? '#cab092' : '#29282b')
        face(k, x, y + h * 0.6, 0.083, 0.107, 0.073, j ? chalk : pink)
        face(k, x, y + h - 0.015, 0.083, 0.154, 0.02, '#937961')
      }
    }
  }
}

export function cafeWall(k: Kit, level: number) {
  const ori = level === 1
  const wood = ori ? '#846045' : '#4d494c'
  k.box(0, 1.496, -0.304, 5.572, 2.992, 0.141, wood)
  splashback(k, ori)
  k.box(0, 0.456, 0, 5.448, 0.912, 0.602, ori ? '#54382d' : charcoal)
  k.box(0, 0.933, 0.057, 5.54, 0.069, 0.61, 'enamel:#f2eee6')
  k.at(1.511, 0.9675, 0.066, 0, () => machine(k, ori ? brass : steel))
  k.at(0.496, 0.9675, 0.118, 0, () => takeaway(k, ori))
  // Syrups at the other end of the worktop.
  for (const s of sides) {
    const x = -1.811 + s * 0.126
    vessel(k, x, 0.9675, 0, 0.073, 0.062, 0.315, s === 1 ? '#b35e26' : '#5b3025')
    face(k, x, 1.111, 0.072, 0.098, 0.135, chalk)
    k.box(x, 1.335, 0, 0.038, 0.116, 0.038, steel)
  }
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.672
    face(k, x, 0.496, 0.305, 0.661, 0.784, wood)
    k.box(x, 0.807, 0.322, 0.236, 0.019, 0.045, ori ? brass : steel)
  }
  for (const s of sides) {
    k.box(s * 2.714, 1.88, -0.024, 0.116, 1.906, 0.46, wood)
    k.at(s * 2.101, 0, 0, 0, () => supplies(k, ori, s))
  }
  k.box(0, 2.824, -0.014, 5.56, 0.252, 0.648, wood)
  k.box(0, 2.691, 0.205, 5.303, 0.021, 0.058, light)
  // The narrow shelf covers the high points of the tile pattern.
  k.box(0, 1.659, -0.15, 5.352, 0.043, 0.186, wood)
  k.box(0, 2.172, -0.116, 2.959, 1.06, 0.252, ori ? brass : steel)
  const ink = ori ? jade : chalk
  face(k, 0, 2.176, 0.014, 2.901, 1.015, ori ? '#fff4d9' : charcoal)
  face(k, 0, 2.435, 0.019, 2.889, 0.411, ori ? jade : '#39383b')
  face(k, 0, 2.227, 0.022, 2.887, 0.019, ori ? brass : pink)
  title(k, ori, 0, 2.437, 0.024)
  const lines = ori
    ? ['Espresso   •   Cappuccino   •   Tea', 'Focaccia   •   Pastries   •   Cake']
    : ['Latte   •   Flat White   •   Mocha', 'Scones   •   Cakes   •   Brownies']
  for (let i = 0; i < 2; i++)
    k.sign(0, 2.072 - 0.241 * i, 0.021, 2.716, 0.195, lines[i], 'transparent', ink, 0, {
      font: 'Arial,sans-serif',
      weight: 500,
    })
}

// A thin layer of artwork in the lining, between the menu and the arcade.
// All the curves share the Kit's solid-colour triangles.
function oval(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string, count = 18) {
  const rim = (i: number): Point => {
    const a = (i * Math.PI * 2) / count
    return [x + w * Math.cos(a), y + h * Math.sin(a), z]
  }
  for (let i = 1; i < count - 1; i++) k.tri(rim(0), rim(i), rim(i + 1), tint)
}

function arch(k: Kit, r: number, z: number, tint: string) {
  const edge = (i: number): Point => [
    r * Math.cos((i * Math.PI) / 20),
    2.52 + r * Math.sin((i * Math.PI) / 20),
    z,
  ]
  face(k, 0, 2.52 - (r + 0.18) / 2, z, 2 * r, r + 0.18, tint)
  for (let i = 0; i < 20; i++) k.tri([0, 2.52, z], edge(i), edge(i + 1), tint)
}

// A terracotta jug of olive branches. Two strokes on each side of a leaf
// give a fine central fold against the light.
function olives(k: Kit) {
  const leaf = (x: number, y: number, angle: number, r: number) => {
    const p = (u: number, v: number): Point => [
      x + r * (u * Math.cos(angle) - v * Math.sin(angle)),
      y + r * (u * Math.sin(angle) + v * Math.cos(angle)),
      0.023,
    ]
    for (const s of sides) {
      const tint = s < 0 ? '#397562' : '#809252'
      k.tri(p(0, 0), p(0.34, 0.172 * s), p(1, 0), tint)
      k.tri(p(1, 0), p(0.34, 0.172 * s), p(0.69, 0.148 * s), tint)
    }
  }
  for (const s of sides) {
    k.tri([0, 2.12, 0.021], [s * 0.537, 2.988, 0.021], [s * 0.029, 2.124, 0.021], jade)
    for (let i = 0; i < 4; i++) {
      const x = (0.124 + 0.118 * i) * s,
        y = 2.303 + i * 0.19
      const a = s === 1 ? 0 : Math.PI
      leaf(x, y, a + 0.18 * s, 0.414 - i * 0.039)
      leaf(x, y, Math.PI / 2 + 0.23 * s, 0.281 + i * 0.019)
    }
    oval(k, s * 0.47, 2.565, 0.025, 0.069, 0.096, '#263e3e', 10)
  }
  const clay = '#c26742'
  oval(k, 0.33, 1.951, 0.022, 0.218, 0.235, clay)
  oval(k, 0.337, 1.951, 0.024, 0.15, 0.174, '#f4dfb3')
  oval(k, 0, 1.866, 0.026, 0.391, 0.398, clay)
  face(k, 0, 2.217, 0.028, 0.386, 0.266, clay)
  face(k, -0.043, 2.361, 0.03, 0.524, 0.065, '#943f35')
  for (const y of [1.87, 1.929]) face(k, 0, y, 0.028, 0.761, 0.022, chalk)
  for (const s of sides) oval(k, s * 0.568, 1.593, 0.029, 0.155, 0.128, s < 0 ? '#e1a329' : '#ec812e')
}

function coast(k: Kit) {
  oval(k, 0.252, 2.958, 0.022, 0.321, 0.321, '#eca336', 28)
  face(k, 0, 1.934, 0.021, 2.06, 1.207, '#71b8b3')
  for (let i = 0; i < 5; i++)
    face(k, 0.231 + (i % 2) * 0.119, 2.477 - i * 0.066, 0.023, 0.354 - i * 0.055, 0.015, '#ffde95')
  k.tri([-1.03, 2.657, 0.025], [-1.03, 1.819, 0.025], [0.898, 2.037, 0.025], '#528276')
  k.tri([1.03, 2.267, 0.027], [1.03, 1.33, 0.027], [-1.03, 1.33, 0.027], '#c57b47')
  k.tri([-1.03, 2.211, 0.029], [1.03, 1.33, 0.029], [-1.03, 1.33, 0.029], '#275d59')
  for (let i = 0; i < 3; i++) {
    const h = 0.803 - i * 0.113
    oval(k, -0.862 + 0.19 * i, 2.13 + h / 2, 0.028, 0.079, h / 2, '#214c44', 12)
  }
  for (let i = 0; i < 2; i++) {
    const x = 0.693 - i * 0.269,
      y = 2.02 - i * 0.133
    face(k, x, y, 0.03, 0.251, 0.265, chalk)
    face(k, x, y, 0.032, 0.058, 0.089, jade)
    k.tri([x - 0.139, y + 0.13, 0.033], [x + 0.139, y + 0.13, 0.033], [x, y + 0.244, 0.033], '#ab4732')
  }
}

function citrus(k: Kit) {
  // Orange wheel, coffee cup and saucer.
  oval(k, -0.14, 2.654, 0.02, 0.62, 0.62, '#cf672e', 32)
  oval(k, -0.14, 2.654, 0.022, 0.571, 0.571, chalk, 32)
  for (let i = 0; i < 10; i++) {
    const p = (r: number, t: number): Point => {
      const a = ((i + t) * Math.PI) / 5
      return [-0.14 + Math.cos(a) * r, 2.654 + Math.sin(a) * r, 0.024]
    }
    const tint = i % 2 ? '#ed8b34' : '#f3ab38'
    for (let j = 0; j < 3; j++) k.tri(p(0.053, 0), p(0.526, j * 0.3 - 0.45), p(0.526, j * 0.3 - 0.15), tint)
  }
  oval(k, 0, 1.624, 0.026, 0.764, 0.085, '#233f43')
  oval(k, 0.49, 1.978, 0.026, 0.236, 0.171, chalk)
  oval(k, 0.49, 1.978, 0.028, 0.17, 0.114, '#89b7a4')
  const bowl = (i: number): Point => [
    0.55 * Math.cos((i * Math.PI) / 16),
    2.161 - 0.524 * Math.sin((i * Math.PI) / 16),
    0.03,
  ]
  for (let i = 0; i < 16; i++) k.tri([0, 2.161, 0.03], bowl(i + 1), bowl(i), chalk)
  oval(k, 0, 2.159, 0.034, 0.55, 0.105, chalk, 24)
  oval(k, 0, 2.159, 0.036, 0.486, 0.068, '#713a27', 24)
}

// Original illustrations take their colours from Ori's Mediterranean
// menu and the teal tiles in the centre's branch photograph.
function diningRoom(k: Kit) {
  face(k, 0, 2.236, 0.005, 9.685, 4.194, '#abd1b6')
  face(k, 0, 0.584, 0.008, 9.685, 0.889, '#2c605c')
  for (let i = -35; i <= 35; i++) face(k, i * 0.136, 0.572, 0.011, 0.018, 0.852, '#244b46')
  for (const y of [1.04, 4.24]) {
    k.box(0, y, 0.02, 9.692, 0.101, 0.038, jade)
    face(k, 0, y, 0.04, 9.683, 0.02, brass)
  }
  for (const s of sides) {
    const x = s * 1.544
    oval(k, x, 2.341, 0.011, 0.171, 0.171, brass)
    k.box(x, 2.369, 0.018, 0.058, 0.968, 0.019, brass)
    k.box(x, 2.468, 0.031, 0.103, 0.542, 0.017, light)
  }
  for (const [i, paint] of [olives, coast, citrus].entries())
    k.at((i - 1) * 3.088, 0, 0, 0, () => {
      arch(k, 1.131, 0.009, '#34605a')
      arch(k, 1.09, 0.012, brass)
      arch(k, 1.032, 0.016, ['#f4dfb3', '#ffe0ae', '#89b7a4'][i])
      paint(k)
    })
}

// The 2016 appraisal looks out from the restaurant across copper roofing,
// dormers and chimney pots to Emmanuel College. Here the view is a stylised
// elevation behind the glass, entirely inside the existing solid wall.
// https://www.greatercambridgeplanning.org/media/1v1i0wsz/lion-yard-and-the-grand-arcade.pdf#page=4
function skyline(k: Kit, night: boolean, rain: boolean) {
  const sky = night ? '!#354969' : rain ? '!#b9ccd4' : '!#c0e8fc'
  const stone = night ? '!#66617a' : '!#cfbb96'
  const slate = night ? '!#323447' : '!#57646c'
  const tree = night ? '!#273448' : rain ? '!#637b74' : '!#6a896a'
  const skyTop = night ? 0.19 : rain ? 0.57 : 0.52
  const horizon = night ? 1.32 : 1.48
  k.tri([-4.8, 1.2, 0.003], [4.8, 1.2, 0.003], [4.8, 4.2, 0.003], sky, undefined, [horizon, horizon, skyTop])
  k.tri([-4.8, 1.2, 0.003], [4.8, 4.2, 0.003], [-4.8, 4.2, 0.003], sky, undefined, [horizon, skyTop, skyTop])
  if (!night) {
    for (const [x, y, w] of [
      [-3.49, 3.07, 1.24],
      [0.45, 2.82, 1.47],
      [3.55, 3.57, 1.1],
    ]) {
      const cloud = rain ? '!#bfccd2' : '!#e6f3fb'
      oval(k, x, y, 0.005, w, 0.049, cloud, 14)
      oval(k, x - Math.sign(x) * w * 0.21, y + 0.047, 0.005, w * 0.47, 0.076, cloud, 14)
      if (w < 1.4) oval(k, x + w * 0.36, y + 0.158, 0.005, w * 0.38, 0.029, cloud, 10)
    }
  }
  // A distant tree line below the cupola.
  face(k, 0, 1.331, 0.007, 9.6, 0.732, tree)
  for (let i = 0; i < 34; i++) {
    const x = (i - 16.5) * 0.275
    const h = 0.241 + Math.sin(i * 0.51) * 0.11 + Math.sin(i * 1.91) * 0.062
    oval(k, x, 1.634, 0.007, 0.246, h, tree, 10)
  }
  const x = 4.04
  const shadow = night ? '!#454257' : '!#a18b6d'
  face(k, x, 1.942, 0.009, 0.434, 0.43, stone)
  face(k, x + 0.146, 1.942, 0.01, 0.142, 0.43, shadow)
  face(k, x, 1.526, 0.008, 1.47, 0.427, shadow)
  for (let i = -3; i <= 3; i++) face(k, x + i * 0.216, 1.561, 0.009, 0.086, 0.324, stone)
  k.tri([x - 0.77, 1.718, 0.011], [x + 0.77, 1.718, 0.011], [x, 1.946, 0.011], slate)
  face(k, x, 1.704, 0.012, 1.52, 0.041, stone)
  face(k, x, 2.18, 0.009, 0.292, 0.385, stone)
  for (let i = -1; i <= 1; i++) face(k, x + i * 0.093, 2.204, 0.011, 0.053, 0.151, slate)
  for (const h of [2.091, 2.342]) face(k, x, h, 0.011, 0.355, 0.041, slate)
  k.tri(
    [x - 0.149, 2.354, 0.01],
    [x + 0.149, 2.354, 0.01],
    [x, 2.625, 0.01],
    night ? slate : '!#8dafa6',
    undefined,
    [1.31, 0.72, 1.11]
  )
  face(k, x, 2.642, 0.009, 0.014, 0.139, slate)
  face(k, x + 0.037, 2.682, 0.009, 0.091, 0.018, slate)
  // Varied eaves and repeated sashes on the terraces in the middle distance.
  for (let i = 0; i < 8; i++) {
    const cx = (i - 3.5) * 1.2
    const eave = [1.27, 1.09, 1.338, 1.128, 1.203, 1.053, 1.327, 1.156][i]
    const ridge = eave + (i % 3 === 1 ? 0.313 : 0.41)
    const clay = night ? '!#443748' : i % 3 === 2 ? '!#b36342' : '!#935a47'
    const roof = i % 3 === 0 ? slate : clay
    const chimney = cx + 0.383
    face(k, chimney, ridge, 0.013, 0.138, 0.338, clay)
    face(k, chimney + 0.047, ridge - 0.023, 0.014, 0.044, 0.291, night ? slate : '!#7b483b')
    face(k, chimney, ridge + 0.141, 0.014, 0.165, 0.024, stone)
    for (const s of sides) face(k, chimney + s * 0.041, ridge + 0.209, 0.013, 0.039, 0.09, clay)
    face(k, cx, eave / 2 + 0.104, 0.014, 1.2, eave - 0.208, i % 3 === 1 ? clay : stone)
    const p: Point = [cx - 0.6, eave, 0.016],
      q: Point = [cx + 0.529, ridge, 0.016]
    k.tri(p, [cx + 0.6, eave, 0.016], q, roof, undefined, [0.65, 0.65, 1.17])
    k.tri(p, q, [cx - 0.563, ridge, 0.016], roof, undefined, [0.65, 1.17, 1.17])
    face(k, cx, eave, 0.018, 1.2, 0.048, slate)
    for (let j = -1; j <= 1; j++) {
      const u = cx + j * 0.354
      const glass = night ? ((i * 5 + j) % 3 ? '!#201e2e' : '!#ffcf88') : '!#4f5964'
      face(k, u, eave - 0.198, 0.017, 0.168, 0.272, night ? stone : '!#ebddc4')
      face(k, u, eave - 0.198, 0.019, 0.127, 0.229, glass)
      face(k, u, eave - 0.18, 0.021, 0.132, 0.016, stone)
      face(k, u, eave - 0.198, 0.021, 0.009, 0.23, stone)
      if ((i + j) % 3) continue
      face(k, u, eave + 0.122, 0.018, 0.176, 0.158, stone)
      face(k, u, eave + 0.112, 0.02, 0.129, 0.101, glass)
      k.tri([u - 0.119, eave + 0.19, 0.02], [u + 0.119, eave + 0.19, 0.02], [u, eave + 0.281, 0.02], slate)
    }
  }
  // Folded copper roof with standing seams in the foreground.
  const copper = night ? '!#253847' : '!#76ae99'
  face(k, 0, 0.23, 0.022, 9.6, 0.242, slate)
  for (let i = 0; i < 24; i++) {
    const l = -4.8 + i * 0.4,
      r = l + 0.4
    const edge = (u: number, z = 0.023): Point => [u, 0.706 + 0.024 * u, z]
    const p: Point = [l, 0.319, 0.023],
      q: Point = [r, 0.319, 0.023]
    k.tri(p, q, edge(r), copper, undefined, [0.73, 0.73, 1.261])
    k.tri(p, edge(r), edge(l), copper, undefined, [0.73, 1.261, 1.261])
    k.tri([l, 0.319, 0.025], edge(l + 0.029, 0.025), edge(l, 0.025), night ? slate : '!#477473')
  }
}

export function cafeBackdrop(k: Kit, level: number, night = false, rain = false) {
  if (level === 1) return diningRoom(k)
  if (level !== 3) return
  skyline(k, night, rain)
  face(k, 0, 2.147, 0.027, 9.59, 4.09, 'plateGlass:#c4d8df')
  const frame = 'metal:#353a41'
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.596
    k.box(x, 2.201, 0.02, i % 3 ? 0.066 : 0.117, 4.39, 0.038, frame)
    face(k, x - 0.016, 2.179, 0.04, 0.014, 4.268, steel)
  }
  k.box(0, 0.11, 0.023, 9.692, 0.22, 0.029, frame)
  k.box(0, 4.251, 0.023, 9.692, 0.292, 0.029, frame)
  k.box(0, 3.371, 0.023, 9.692, 0.073, 0.029, frame)
  for (const y of [0.203, 3.384, 4.131]) face(k, 0, y, 0.04, 9.688, 0.015, steel)
}
