import type { Kit } from './kit'
import { block, disc, face, rect, ring, sweep } from './regional/judgeParts'
import { coat, face as masonry, panel } from './regional/homeFinish'
import { windowGlass } from './wallPanel'

// John Sutton, looking along Corn Exchange Street towards Wheeler Street,
// 5 June 2024. Measured along the east wall from its southeast corner.
// https://www.geograph.org.uk/photo/7789883
// Andrew Tatlow shows the other end of the arcade on 19 February 2009.
// https://www.geograph.org.uk/photo/1294850
type Point = [number, number, number]
const gault = coat('gault:#cec19c:#9f927a:0.86')
const stock = gault.tint
const red = coat('brick:#b96548:#98654f:0.58')
const fired = 'brick:#f19880:#a27860:0.42'
const carved = 'honedStone:#cbb18a'
const lining = 'honedStone:#735739'
const iron = 'enamel:#343638'
const bar = 'enamel:#c6b38a'
const glass = 'glass:#475763'

/** Alternating voussoirs, with the dark soffit returning to the glass.
 * The two small round heads under each plate are carved in plain stone. */
function roundHead(
  k: Kit,
  x: number,
  spring: number,
  r: number,
  rim: number,
  back: number,
  out: number,
  segments: number,
  fill: string,
  plain = false
) {
  const at = (i: number, radius: number, z: number): Point => {
    // Pairs of reds alternate with narrower blue headers.
    const n = plain || i === 0 || i === segments ? i : i + (i % 2 ? 0.155 : -0.155)
    const a = (Math.PI * n) / segments
    return [x + radius * Math.cos(a), spring + radius * Math.sin(a), z]
  }
  for (let i = 0; i < segments; i++) {
    const a = at(i, r, back),
      b = at(i + 1, r, back)
    const c = at(i, r, out),
      d = at(i + 1, r, out)
    k.tri([x, spring, back], a, b, fill)
    face(k, [a, c, d, b], plain ? lining : '#503531')
    const wedge = [c, at(i, r + rim, out), at(i + 1, r + rim, out), d]
    if (plain || i % 2) face(k, wedge, plain ? carved : i % 4 === 1 ? '#5c5d70' : '#565364')
    else {
      // Radial UVs turn the mortar joints with the arch.
      const u = i * 0.226
      const span = Math.hypot(c[0] - d[0], c[1] - d[1])
      masonry(k, wedge, red, [
        [u, 0],
        [u + rim, 0],
        [u + rim, (span * (r + rim)) / r],
        [u, span],
      ])
    }
  }
}

function light(k: Kit, x: number, y: number, spring: number, r: number, small: boolean, seed: number) {
  const z = small ? 0.147 : 0.068
  const out = small ? 0.222 : 0.205
  const tint = small ? glass : ['glass:#7892a4', 'glass:#648499', 'glass:#96aebd'][seed % 3]
  const h = spring - y
  windowGlass(k, x, y + h / 2, z, r * 2, h, seed, true, tint)
  roundHead(k, x, spring, r, small ? 0.083 : 0.248, z, out, small ? 8 : 11, tint, small)
  for (const s of [-1, 1]) {
    const a = x + s * r
    block(
      k,
      s < 0 ? [a - 0.073, a] : [a, a + 0.073],
      [y, spring],
      [z, out],
      small ? lining : stock,
      s < 0 ? 'r' : 'l'
    )
    if (!small) {
      const l = Math.min(a, a + s * 0.25),
        right = l + 0.25
      panel(k, l, right, y, spring, out, gault, 0, 0.87, 1)
      for (const dy of [0.036, 0.178])
        rect(k, l, right, spring - dy - 0.038, spring - dy + 0.035, out + 0.008, fired)
    }
  }
  rect(k, x - 0.013, x + 0.013, y, spring + r, z + 0.021, bar)
  const n = h < 1 ? 2 : small ? 5 : 4
  for (let i = 1; i <= n; i++) {
    const v = y + (i * h) / n
    rect(k, x - r, x + r, v - 0.012, v + 0.012, z + 0.026, bar)
  }
}

function plate(k: Kit, x: number, seed: number) {
  const spring = 5.105
  const sill = seed === 1 ? 3.798 : 2.404
  rect(k, x - 0.945, x + 0.945, sill, spring, 0.123, carved)
  roundHead(k, x, spring, 0.945, 0.463, 0.123, 0.247, 19, carved)
  for (const s of [-1, 1]) {
    light(k, x + s * 0.416, sill, 4.118, 0.316, true, seed)
    const u = x + s * 0.875
    block(k, [u - 0.07, u + 0.07], [sill, spring], [0.106, 0.213], carved, 'flr')
  }
  block(k, [x - 1.05, x + 1.05], [sill - 0.112, sill], [0.041, 0.286], 'honedStone:#9a917e', 'flrtu')
  // One eye, eight smaller openings, then the tiny alternating drillings.
  ring(k, x, spring, 0.139, 0.686, 0.728, lining, 24)
  const eye = (u: number, y: number, r: number, n: number) => {
    disc(k, u, y, 0.146, r + 0.028, lining, n)
    disc(k, u, y + 0.007, 0.153, r, glass, n)
  }
  eye(x, spring, 0.229, 16)
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4
    eye(x + 0.477 * Math.sin(t), spring + 0.477 * Math.cos(t), 0.122, 10)
    const a = t + Math.PI / 8
    disc(k, x + 0.599 * Math.sin(a), spring + 0.599 * Math.cos(a), 0.174, 0.041, lining, 6)
  }
  for (const s of [-1, 0, 1]) light(k, x + 1.54 * s, 7.627, 9.176, 0.516, false, seed + s + 1)
  // The upper triplets share a narrow ledge and a recessed rectangular
  // head. The darkest courses are immediately under the raised band.
  block(k, [x - 2.37, x + 2.37], [7.542, 7.627], [0.031, 0.227], stock, 'ftu')
  panel(k, x - 2.414, x + 2.414, 9.974, 10.432, 0.048, gault, 0, 1, 0.63)
  block(k, [x - 2.414, x + 2.414], [10.425, 10.509], [0.027, 0.163], stock, 'fu')
}

function drain(k: Kit, x: number, top: number) {
  // The pipe steps across the sloping slate course at the gallery floor.
  const nodes: Point[] = [
    [x, -0.46, 0.218],
    [x, 6.71, 0.218],
    [x, 6.92, 0.43],
    [x - 0.456, 7.59, 0.43],
    [x - 0.456, 7.76, 0.276],
    [x - 0.456, top, 0.276],
  ]
  for (let i = 1; i < nodes.length; i++) k.rod(...nodes[i - 1], ...nodes[i], 0.072, iron)
  for (const y of [-0.311, 1.472, 4.072, 6.72, 7.873, 10.44])
    k.cyl(y > 7 ? x - 0.456 : x, y, y > 7 ? 0.276 : 0.218, 0.098, 0.098, y < 0 ? 0.342 : 0.085, iron, 8)
}

function courses(k: Kit, width: number) {
  block(k, [0, width], [0.554, 0.624], [0.024, 0.146], iron, 'ftu')
  for (const y of [2.045, 5.01, 9.057]) {
    for (const s of [-1, 1]) rect(k, 0, width, y + 0.108 * s - 0.048, y + 0.108 * s + 0.048, 0.056, fired)
    if (y > 9) continue
    const n = Math.round(width / 0.189)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * width) / n
      face(
        k,
        [
          [x - 0.064, y, 0.059],
          [x, y - 0.049, 0.059],
          [x + 0.064, y, 0.059],
          [x, y + 0.049, 0.059],
        ],
        '#925039'
      )
    }
  }
  sweep(
    k,
    0,
    width,
    [
      [0.03, 6.871],
      [0.351, 6.949],
      [0.351, 7.046],
      [0.056, 7.541],
    ],
    ['#463e31', 'honedStone:#776654', 'slate:#968e7e']
  )
}

// Nine slim cases span the two consecutive bays between downpipes in
// the June view. Keep their programme abstract as the events vary.
function programme(k: Kit, bay: number) {
  const colours = [
    '#e65597',
    '#34507b',
    '#f1ce75',
    '#303e5b',
    '#27233f',
    '#354260',
    '#2d304e',
    '#382741',
    '#214455',
  ]
  const ink = ['#d8686f', '#74b199', '#e8cd70', '#64a4cb', '#b97fab', '#eed7b0']
  for (const [i, tint] of colours.entries()) {
    const x = bay * (7 + (i - 4) * 0.214)
    k.box(x, 1.265, 0.119, 0.873, 1.051, 0.135, 'metal:#232327')
    rect(k, x - 0.399, x + 0.399, 0.788, 1.742, 0.193, tint)
    const type = i === 2 ? '#704333' : '#f6eacc'
    if (i === 0) {
      for (const [j, colour] of ink.slice(0, 4).entries())
        disc(k, x + 0.116 * (j % 2 ? 1 : -1), 1.514 - 0.166 * j, 0.2 + 0.006 * j, 0.193, colour, 16)
    } else if (i === 1 || i === 2 || i === 5) {
      // Broad headline over a varied column of smaller programme rows.
      rect(k, x - 0.276, x + 0.276, 1.437, 1.532, 0.201, type)
      for (let j = 0; j < (i === 2 ? 6 : 4); j++) {
        const r = 0.322 - 0.053 * ((i + j) % 3)
        const v = 1.339 - j * (i === 2 ? 0.072 : 0.108)
        rect(k, x - r, x + r, v, v + (j % 2 ? 0.025 : 0.037), 0.206, type)
      }
    } else {
      // Small two-column spreads, with the colours changing by event.
      const rows = i === 3 ? 2 : 3
      for (let j = 0; j < rows * 2; j++) {
        const x0 = x + (j % 2 ? 0.021 : -0.341)
        const y = 0.955 + (Math.floor(j / 2) * 0.624) / rows
        rect(k, x0, x0 + 0.31, y, y + 0.556 / rows, 0.201, i === 3 ? '#627699' : ink[(i + j) % ink.length])
        rect(k, x0 + 0.039, x0 + 0.259, y + 0.018, y + 0.051, 0.209, type)
      }
    }
    rect(k, x - 0.277, x + 0.277, 1.619, 1.658, 0.231, type)
    rect(k, x - 0.315, x + 0.315, 0.839, 0.888, 0.231, type)
  }
}

// Narrow stair opening and pyramidal slate roof at the office end.
// The angle of the roof and setback of the finial are estimates.
function turret(k: Kit, x: number, h: number) {
  k.box(x, h / 2, 0.053, 2.59, h, 0.245, stock)
  panel(k, x - 1.295, x + 1.295, 0, h, 0.182, gault)
  for (const y of [2.045, 5.01]) rect(k, x - 1.295, x + 1.295, y - 0.123, y + 0.123, 0.191, fired)
  k.at(x, 0, 0.153, 0, () => {
    light(k, 0, 2.421, 4.118, 0.39, false, 1)
    light(k, 0, 5.54, 8.106, 0.39, false, 0)
    rect(k, -0.324, 0.324, 9.448, 10.963, 0.062, '#3e3126')
    block(k, [-0.428, 0.428], [10.96, 11.107], [0.027, 0.21], carved, 'fu')
  })
  for (const y of [h - 0.193, h + 0.042]) k.box(x, y, -1.269, 2.83, 0.117, 3.049, stock)
  k.box(x, h + 0.156, -1.269, 2.978, 0.138, 3.169, iron)
  const roof: Point[] = [
    [x - 1.505, h + 0.212, 0.321],
    [x + 1.505, h + 0.212, 0.321],
    [x + 1.505, h + 0.212, -2.859],
    [x - 1.505, h + 0.212, -2.859],
  ]
  const apex: Point = [x, h + 3.958, -1.269]
  for (const [i, p] of roof.entries()) {
    const q = roof[(i + 1) % 4]
    const w = Math.hypot(p[0] - q[0], p[2] - q[2])
    const rise = Math.hypot(apex[0] - (p[0] + q[0]) / 2, apex[1] - p[1], apex[2] - (p[2] + q[2]) / 2)
    k.tri(p, q, apex, 'slate:#abb7cb', [
      [0, 0],
      [w, 0],
      [w / 2, rise],
    ])
    k.rod(...p, ...apex, 0.053, 'metal:#83969d', 6)
  }
  k.rod(...apex, x, h + 5.698, apex[2], 0.022, iron, 6)
  k.ball(x, h + 4.442, apex[2], 0.139, 0.151, 0.139, 'metal:#b69c63')
}

function offices(k: Kit, end: number, h: number) {
  turret(k, end - 4.74, h)
  // The vertical slots in the short return are square-headed in Tatlow's
  // view. Keep the original street nameplate and its position.
  for (const [x, y] of [
    [end - 2.743, 5.264],
    [end - 2.743, 8.092],
    [end - 0.902, 5.264],
  ]) {
    rect(k, x - 0.385, x + 0.385, y, y + 1.244, 0.072, 'glass:#4c5251')
    rect(k, x - 0.024, x + 0.024, y, y + 1.244, 0.087, bar)
    rect(k, x - 0.38, x + 0.38, y + 0.816, y + 0.859, 0.089, bar)
    block(k, [x - 0.472, x + 0.472], [y + 1.235, y + 1.356], [0.033, 0.127], carved, 'fu')
  }
  const side = end - 1.74
  k.box(side, 1.214, 0.083, 1.35, 2.441, 0.118, '#272423')
  k.box(side, 2.481, 0.097, 1.572, 0.152, 0.214, carved)
  for (const y of [3.58, 5.12]) rect(k, end - 3.438, end, y - 0.085, y + 0.085, 0.062, fired)
  k.box(end - 2.04, 3.82, 0.058, 2.39, 0.33, 0.154, '#504a4a')
  k.sign(end - 2.04, 3.82, 0.145, 2.37, 0.318, 'CORN EXCHANGE STREET', '#e8e4d3', '#282728')
}

export function streetHall(k: Kit, w: number, h: number, base: number) {
  const width = w - 6.02
  const bay = width / 10
  // Reuse the shared brick at one scale behind all the bays. The
  // street descends below the level of the main entrance.
  panel(k, 0, w, base - 0.05, h, 0.034, gault, 0, 0.92, 1.02)
  panel(k, 0, w, base - 0.05, 0.557, 0.042, gault, 0, 0.44, 0.78)
  courses(k, width)
  for (let i = 0; i < 10; i++) {
    plate(k, bay * (i + 0.5), i)
    if (i % 2 === 0 && i > 0) drain(k, bay * i, h - 0.377)
  }
  programme(k, bay)
  offices(k, w, h)
  drain(k, width - 0.11, h - 0.377)
}
