import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { coat, soldiers } from '../regional/homeFinish'
import { windowGlass } from '../wallPanel'
import { opening, panel, sheet, stroke } from './botolphMasonry'
import { lead, steel, type Wall } from './downingLabs'

// Plant Sciences, 1934 extension. N Chadwick, 28 July 2023.
// https://www.geograph.org.uk/photo/7857158
const frame = limestone('#b79f77', 0.37)
const shade = limestone('#a18e72', 0.69)
const sheltered = limestone('#867966', 0.84)
const sill = 'stone:#685e54'
const lintel = coat('brick:#774d3c:#796452:0.62')
const jamb = 'brick:#c7bbb1:#8c7c6e:0.65'

// The nearest west bays catch the open sky above Tennis Court Road.
// D013-A looks into the narrower service lane, with much darker stair lights.
function panes(k: Kit, x: number, base: number, w: number, h: number, z: number, bay: number, south: boolean) {
  const low = base < 2,
    short = base > 12
  const stair = south && bay === 0 && !short
  const sky = !south && bay > 0 && !low
  const n = stair ? 3 : 2
  const split = short ? h : 0.714 * h
  const room = low ? 'glass:#4a555a' : stair ? 'glass:#474444' : 'glass:#66757d'
  const light = sky ? 'glass:#cedadd' : short ? 'glass:#a9b6bf' : 'glass:#95a2aa'
  for (let i = 0; i < n; i++) {
    const u = x + ((i - (n - 1) / 2) * w) / n
    // Split the reflected pane at the blind hem. Both faces keep the
    // moving probe reflection, with no second surface over the glass.
    const blind =
      !south && low && bay === -1
        ? 0.15
        : south && bay === -1 && base > 4 && base < 5
          ? 0.42
          : south && short && bay === 0 && i === 1
            ? 0.06
            : 1
    const clear = split * blind
    const bright = sky || short || (south && bay === -2 && base > 4 && base < 5)
    const tint = bright ? light : stair && i === 1 ? 'glass:#70665a' : room
    windowGlass(k, u, base + clear / 2, z, w / n, clear, 0, low, tint)
    if (blind < 1) {
      panel(k, u, base + (clear + split) / 2, z, w / n, split - clear, 'glass:#afb4ad', 1, 0.82)
      panel(k, u, base + clear, z + 0.012, w / n, 0.024, 'metal:#80827c')
    }
    if (!short) {
      const upper = low ? 'glass:#68777d' : stair && i !== 0 ? room : light
      panel(k, u, base + (h + split) / 2, z, w / n, h - split, upper, 0.94, 0.53)
    }
  }
}

// Metal casements sit back behind the red brick reveals. The three lights
// over D013-A have steel bars too, with stone on the spandrels between them.
function casement(wall: Wall, x: number, base: number, h: number, bay: number, south: boolean) {
  const { k, holes } = wall
  const short = base > 12
  const stone = bay === 0 && base > 2 && !short,
    triple = south && stone
  const w = triple ? 1.81 : short ? 1.6 : 1.33
  const y = base + h / 2,
    head = base + h
  const depth = stone ? 0.24 : 0.181
  holes.push(opening(x, w, base, head, depth))
  panes(k, x, base, w, h, -depth, bay, south)
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 2
    if (!stone) panel(k, u + s * 0.058, y, 0.009, 0.116, h, jamb)
    k.box(u - s * 0.017, y, -depth + 0.059, 0.039, h, 0.118, steel)
  }
  if (!stone) {
    const a = x - w / 2 - 0.116,
      b = x + w / 2 + 0.116
    soldiers(
      k,
      [
        [a, head, 0.01],
        [b, head, 0.01],
        [b, head + 0.215, 0.01],
        [a, head + 0.215, 0.01],
      ],
      lintel,
      0.215,
      a,
      b
    )
  }
  const front = -depth + 0.085
  panel(k, x, head - 0.032, front, w, 0.064, steel)
  panel(k, x, base + 0.035, front, w, 0.07, steel)
  for (const u of triple ? [-0.297, 0.297] : [0])
    k.box(x + u, y, -depth + 0.037, triple ? 0.055 : 0.037, h, 0.074, steel)
  if (!short) {
    const transom = base + h * 0.714
    k.box(x, transom, -depth + 0.044, w, 0.059, 0.088, steel)
    panel(k, x, transom + 0.016, front + 0.009, w, 0.014, 'metal:#77746e')
  }
  k.box(x, base - 0.041, -0.029, w + 0.143, 0.088, 0.354, sill)
}

function doorway({ k, grade, base, holes }: Wall, x: number) {
  // Preserve the approach along w131625091. Compress the broad flight into
  // the wall, keeping the bottom nosing within the old 236 mm projection.
  const start = grade(x)
  const landing = start + 4 * 0.164
  const tread = 'stone:#766e5e',
    edge = 'stone:#b4a891'
  holes.push(opening(x, 2.96, base, 4.188, 0.95))
  for (let i = 0; i < 4; i++) {
    const z = 0.23 - 0.139 * i,
      y = start + (i + 1) * 0.164
    const w = 3.54 - i * 0.203
    k.box(x, y - 0.116, (z - 0.95) / 2, w, 0.232, z + 0.95, tread)
    k.box(x, y - 0.019, z - 0.01, i === 0 ? w + 0.008 : 1.76, 0.038, 0.03, edge)
    // The outer ends of the treads continue under the two pots.
    if (i > 0)
      for (const s of [-1, 1]) {
        const side = w / 2 - 0.88,
          u = x + s * (0.88 + side / 2)
        const tip = 0.23 - i * 0.029
        k.box(u, y - 0.116, (tip + z) / 2, side, 0.232, tip - z, tread)
        k.box(u, y - 0.019, tip - 0.01, side + 0.005, 0.038, 0.03, edge)
      }
  }
  const top = 3.023
  const y = (landing + top) / 2,
    h = top - landing
  panel(k, x, y, -0.95, 1.52, h, '#302525')
  for (const s of [-1, 1]) {
    const u = x + 0.346 * s
    panel(k, u, y, -0.928, 0.662, h - 0.056, 'weatheredOak:#794938', 0.74, 0.39)
    for (const i of [-1, 0, 1]) panel(k, u, y + i * h * 0.314, -0.917, 0.49, h * 0.248, '#492d22', 0.94, 0.62)
    k.box(x + 0.089 * s, landing + 1.06, -0.882, 0.036, 0.371, 0.074, 'metal:#b39866')
    k.box(x + 1.108 * s, y, -0.625, 0.744, h, 0.652, sheltered)
    k.box(x + 1.105 * s, y, -0.267, 0.544, h, 0.089, shade)
    k.box(x + 0.88 * s, y, -0.214, 0.082, h, 0.056, sheltered)
    k.box(x + 1.096 * s, y + 0.083, -0.204, 0.062, h + 0.166, 0.067, frame)
    k.box(x + 1.324 * s, y + 0.164, -0.201, 0.085, h + 0.328, 0.063, shade)
    const p = x + s * 1.166
    k.cyl(p, landing + 0.166, -0.02, 0.204, 0.137, 0.332, '#302d30', 8)
    k.cyl(p, landing + 0.332, -0.02, 0.212, 0.212, 0.057, '#29272a', 8)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      k.rod(
        p,
        landing + 0.344,
        -0.02,
        p + Math.cos(a) * 0.159,
        landing + 0.482 + 0.046 * (i % 3),
        -0.02 + Math.sin(a) * 0.159,
        0.046,
        i % 2 ? '#415031' : '#31402c',
        4
      )
    }
  }
  k.box(x, (4.188 + top) / 2, -0.603, 2.96, 4.188 - top, 0.695, sheltered)
  for (const [v, w, depth] of [
    [3.09, 1.844, 0.16],
    [3.257, 2.278, 0.132],
    [3.42, 2.736, 0.095],
  ]) {
    k.box(x, v, -0.194, w, 0.132, depth, shade)
    k.box(x, v - 0.053, -0.188 + depth / 2, w, 0.035, 0.027, sill)
  }
  k.box(x, 3.834, -0.137, 2.95, 0.698, 0.249, sheltered)
  k.box(x, 3.553, -0.025, 2.951, 0.067, 0.108, shade)
  k.box(x, 4.136, -0.021, 2.975, 0.071, 0.175, sill)
  k.box(x, 4.246, -0.039, 3.035, 0.16, 0.455, shade)
  k.box(x, 4.359, 0.071, 3.107, 0.08, 0.328, sill)
}

// The central pairs and the three-light stair bay share the stone hood.
// The small crest is reduced to its taper and incised rim.
function centralBay(k: Kit, x: number, door: boolean) {
  const w = door ? 2.437 : 1.986
  const spring = door ? 4.392 : 4.31
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.15), (spring + 11.14) / 2, 0.06, 0.3, 11.14 - spring, 0.183, frame)
  k.box(x, 4.518, 0.046, w, 0.41, 0.158, shade)
  k.box(x, 7.687, 0.05, w - 0.59, 1.241, 0.143, frame)
  if (door) {
    for (const s of [-1, 1]) k.box(x + s * 0.306, 7.687, 0.138, 0.088, 1.267, 0.091, shade)
  } else {
    k.box(x, 4.311, 0.1, w + 0.13, 0.115, 0.28, sill)
    for (const s of [-1, 1]) k.box(x + s * 0.764, 4.112, 0.06, 0.169, 0.34, 0.213, shade)
  }
  k.box(x, 10.926, 0.058, w, 0.477, 0.208, frame)
  k.box(x, 10.952, 0.163, 0.381, 0.49, 0.107, sheltered)
  const field = '#443a33'
  sheet(
    k,
    [x - 0.119, 10.792, 0.225],
    [x + 0.119, 10.792, 0.225],
    [x + 0.176, 11.128, 0.225],
    [x - 0.176, 11.128, 0.225],
    field
  )
  k.tri([x, 10.698, 0.225], [x + 0.119, 10.792, 0.225], [x - 0.119, 10.792, 0.225], field)
  k.box(x, 11.153, 0.195, 0.419, 0.057, 0.107, shade)
  for (const s of [-1, 1]) {
    stroke(k, x, 10.72, x + s * 0.115, 10.807, 0.233, 0.029, shade)
    stroke(k, x + s * 0.115, 10.8, x + s * 0.162, 11.128, 0.233, 0.029, shade)
  }
}

export function extension(wall: Wall, cx: number, width: number, door: boolean) {
  const { k } = wall
  for (let i = -2; i <= 2; i++) {
    const x = cx + (i * width) / 5
    if (i === 0 && door) doorway(wall, x)
    else casement(wall, x, 0.982, 2.386, i, door)
    for (const y of [4.763, 8.378]) casement(wall, x, y, 2.303, i, door)
    if (i === 0) centralBay(k, x, door)
    casement(wall, x, 12.326, 1.453, i, door)
  }
  k.box(cx, 12.203, 0.037, width, 0.092, 0.191, sill)
  k.box(cx, 14.703, 0.026, width, 0.325, 0.091, frame)
  k.box(cx, 14.913, 0.037, width, 0.082, 0.132, jamb)
  k.box(cx, 15.505, 0.066, width, 0.163, 0.174, sill)
  if (door) {
    // The pole and its two short ties are just east of the stone bay.
    const pole = cx + 1.403
    k.rod(pole, 11.99, 0.194, pole, 14.94, 0.194, 0.035, '#dad8ce', 6)
    for (const y of [12.115, 14.638]) k.box(pole, y, 0.129, 0.092, 0.091, 0.238, steel)
    k.box(cx - 5.614, 3.29, 0.059, 0.213, 0.43, 0.139, '#d1cbbe')
    panel(k, cx - 3.622, 3.272, 0.016, 0.355, 0.521, '#433d39')
    panel(k, cx - 1.592, 3.272, 0.021, 0.158, 0.521, '#433d39')
    // A short projecting light just to the left of the stair bay.
    k.box(cx - 1.092, 7.566, 0.348, 0.074, 0.085, 0.476, steel)
    k.box(cx - 1.092, 7.561, 0.679, 0.193, 0.093, 0.378, lead)
    k.box(cx - 1.092, 7.509, 0.679, 0.155, 0.019, 0.33, '#ddd9cb')
    k.box(cx - 1.486, 9.08, 0.063, 0.16, 0.266, 0.167, '#bcb6a8')
  } else {
    const pipe = width / 2 - 0.402
    k.rod(pipe, wall.grade(pipe) - 0.023, 0.089, pipe, 14.521, 0.089, 0.064, steel, 8)
    k.box(pipe, 14.254, 0.101, 0.212, 0.483, 0.23, steel)
    for (const y of [1.422, 4.156, 7.812, 11.23]) k.box(pipe, y, 0.092, 0.156, 0.075, 0.165, lead)
  }
}

// Work in the same roof frame as the original cap. West has a ribbon of
// recessed lights between fins. South has four separate punched openings.
export function botanyAttic(k: Kit) {
  const zinc = 'metal:#797f82'
  k.box(6.214, 1.296, -6.919, 10.784, 2.588, 12.293, lead)
  k.box(6.003, 2.696, -6.83, 11.874, 0.179, 13.24, lead)
  function screen(w: number, south: boolean) {
    const count = south ? 4 : 7
    const pitch = south ? 2.175 : (w - 0.808) / count
    const light = south ? 1.317 : pitch - 0.157
    const y = 1.286,
      h = 1.464
    const bottom = y - h / 2,
      top = y + h / 2
    k.box(0, bottom / 2, -0.289, w, bottom, 0.578, zinc)
    k.box(0, (top + 2.61) / 2, -0.289, w, 2.61 - top, 0.578, zinc)
    let left = -w / 2
    for (let i = 0; i < count; i++) {
      const x = south ? -3.76 + i * pitch : pitch * (i - 3)
      const right = x - light / 2
      const fin = i !== 0 && !south
      k.box(
        (left + right) / 2,
        y,
        fin ? -0.273 : -0.291,
        right - left,
        h,
        fin ? 0.617 : 0.582,
        fin ? 'metal:#8c9b9c' : zinc
      )
      panel(k, x, y, -0.379, light, h, '#343538')
      panel(k, x, y + 0.018, -0.358, light - 0.165, h - 0.246, 'glass:#465461', 0.83, 0.39)
      if (south && i === 1) panel(k, x, y + 0.189, -0.337, light - 0.174, h - 0.62, '#b5b3ae', 0.86, 0.53)
      else panel(k, x, y, -0.332, 0.052, h - 0.194, steel)
      panel(k, x, y + 0.375, -0.321, light - 0.074, 0.073, steel)
      k.box(x, bottom, -0.169, light + 0.019, 0.053, 0.393, lead)
      left = x + light / 2
    }
    const right = w / 2
    k.box((left + right) / 2, y, -0.291, right - left, h, 0.582, zinc)
    if (south)
      for (const u of [-5.419, -4.959, -2.681, -0.52, 1.65, 3.88, 4.49, 5.1])
        panel(k, u, 1.31, 0.013, 0.031, 2.57, lead)
  }
  k.at(6.027, 0, -0.262, 0, () => screen(11.526, true))
  k.at(0.264, 0, -7.112, -Math.PI / 2, () => screen(12.548, false))
}
