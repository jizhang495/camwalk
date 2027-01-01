import type { Kit } from '../kit'
import { rect, type Point } from './magdaleneRiver'
import { pierced, smallPanes, type Hole } from './quaysideParts'
import { strip } from './wallFrame'

// 13–14 Round Church Street. N Chadwick's 2023 view has the name board,
// clear cream flanks, window blinds, school plaque and carved wood.
// https://www.geograph.org.uk/photo/7906597
const wood = 'enamel:#5a3e30',
  brass = 'metal:#c19d62',
  cream = '#f4eddd',
  glass = 'plateGlass:#7f9a9f',
  brick = 'stock:#e6e2c8',
  render = 'matte:#ece4d4',
  red = 'brick:#d69d86'

function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], tint)
  k.tri([l, b, z], [r, t, z], [l, t, z], tint)
}

function schoolName(k: Kit, x: number, y: number, z: number, w: number, ink: string) {
  for (const [i, line] of ['CAMBRIDGE', 'SCHOOL OF', 'VISUAL &', 'PERFORMING', 'ARTS'].entries()) {
    const tall = i === 4
    k.sign(
      x,
      y + (tall ? -0.34 : 0.409 - i * 0.167) * w,
      z,
      w,
      (tall ? 0.307 : 0.156) * w,
      line,
      'transparent',
      ink,
      0,
      { font: 'Georgia, serif', weight: 500, height: 0.935, pixelsPerMetre: 650 }
    )
  }
}

/** Suggest Richard Bray’s 2017 carving with undulating flutes. The brick
 * ring, name plate and small hatch follow Jo Edkins’ 2022 close view.
 * https://www.theedkins.co.uk/jo/walks/sculpture.htm#round */
function carving(k: Kit, foot: number) {
  const x = 8.88,
    y = foot + 1.8
  k.cyl(x, y, 0.026, 0.553, 0.553, 0.032, '#b8a789', 36, Math.PI / 2)
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI) / 18
    k.box(
      x + 0.508 * Math.cos(a),
      y + 0.508 * Math.sin(a),
      0.044,
      0.084,
      0.072,
      0.017,
      i % 3 ? '#ab593f' : '#b46a52',
      0,
      0,
      a
    )
  }
  const point = (i: number, r: number): Point => {
    const t = (i * Math.PI) / 36,
      bend = Math.sin(3 * t)
    const a = t + 0.84 * (1 - r) ** 2 + 0.123 * bend
    const radius = r * (0.482 + 0.017 * Math.cos(3 * t) + 0.008 * Math.cos(18 * t))
    const relief = [0, 0.068, 0.043, 0.018][i % 4]
    return [
      x + radius * Math.cos(a),
      y + radius * Math.sin(a),
      0.061 + (0.045 + relief) * Math.sin(r * Math.PI * 0.825),
    ]
  }
  const tints = ['#523529', '#75513d', '#684732', '#5b3c2d']
  for (let i = 0; i < 72; i++) {
    const tint = tints[i % 4]
    let a = point(i, 0.126),
      b = point(i + 1, 0.126)
    k.tri([x, y, 0.058], a, b, tint)
    for (const r of [0.333, 0.594, 0.89, 1]) {
      const c = point(i, r),
        d = point(i + 1, r)
      k.tri(a, c, d, tint)
      k.tri(a, d, b, tint)
      a = c
      b = d
    }
    k.tri(a, [a[0], a[1], 0.046], b, tint)
    k.tri([a[0], a[1], 0.046], [b[0], b[1], 0.046], b, tint)
  }
  k.box(x, y - 0.715, 0.014, 0.427, 0.169, 0.066, wood)
  k.box(x, y - 0.712, 0.05, 0.326, 0.087, 0.011, '#694734')
  k.box(x, y - 0.834, 0.036, 0.47, 0.087, 0.158, red, 0.16)
  k.box(7.924, y - 0.089, 0.019, 0.269, 0.285, 0.04, 'matte:#21201d')
  schoolName(k, 7.924, y - 0.089, 0.043, 0.229, '#f8eede')
}

// A short sightline to the partition, notice board and reception counter.
// These are estimates. The doors stay closed.
function lobby(k: Kit) {
  k.box(6.374, -0.053, -2.47, 5.322, 0.102, 4.54, 'flags:#d6c9b4')
  k.box(6.374, 2.604, -2.47, 5.322, 0.12, 4.54, cream)
  k.box(6.369, 1.282, -4.659, 5.329, 2.611, 0.114, '#e7ddca')
  for (const x of [3.773, 8.975]) k.box(x, 1.282, -2.475, 0.116, 2.611, 4.456, cream)
  for (const z of [-1.28, -3.64]) k.cyl(6.717, 2.538, z, 0.164, 0.146, 0.027, 'light:#fff0b8', 10)
  for (const x of [5.045, 6.591]) {
    k.box(x, 1.058, -4.592, 1.244, 2.116, 0.053, '#503d32')
    k.box(x, 1.044, -4.55, 1.129, 2.04, 0.046, '#797267')
    k.box(x, 1.468, -4.519, 0.795, 0.836, 0.021, 'glass:#546d70')
    k.box(x + 0.413, 0.99, -4.427, 0.129, 0.038, 0.11, brass)
  }
  k.box(7.832, 0.48, -2.832, 1.909, 0.964, 0.861, 'matte:#477068')
  k.box(7.832, 0.977, -2.832, 1.968, 0.073, 0.894, '#cca27a')
  k.box(7.86, 1.139, -2.942, 0.083, 0.27, 0.086, '#333031')
  k.box(7.86, 1.272, -2.902, 0.553, 0.302, 0.058, '#2c3033', -0.136)
  for (let i = 0; i < 5; i++)
    k.box(7.197, 1.025 + 0.02 * i, -2.623, 0.224, 0.019, 0.291, i % 2 ? '#e7dbbf' : '#976244', 0, 0.13 * i)
  k.box(8.119, 1.687, -4.564, 1.436, 0.858, 0.068, '#765943')
  for (let i = 0; i < 4; i++)
    panel(
      k,
      7.644 + i * 0.301,
      1.801 - (i % 2) * 0.179,
      -4.52,
      0.273,
      0.39,
      [cream, '#af8061', '#aab9b1', '#d5bda1'][i]
    )
  k.box(6.71, 0.012, -0.937, 1.523, 0.02, 1.124, 'matte:#574d47')
}

function entrance(k: Kit, x: number, foot: number) {
  // The lower step touches the frontage, the upper is inside the porch.
  k.box(x, foot + 0.041, 0.008, 1.586, 0.19, 0.395, red)
  k.box(x, foot + 0.194, -0.196, 1.586, 0.15, 0.303, red)
  const sill = foot + 0.269
  k.at(0, sill, 0, 0, () => lobby(k))
  panel(k, x, sill + 1.231, -0.234, 1.581, 2.465, glass)
  for (const dx of [-0.748, -0.398, 0.398, 0.748])
    k.box(x + dx, sill + 1.228, -0.195, 0.087, 2.458, 0.113, wood)
  for (const [h, w, t] of [
    [0.067, 1.519, 0.131],
    [0.874, 0.79, 0.181],
    [2.43, 1.543, 0.087],
  ])
    k.box(x, sill + h, -0.183, w, t, 0.134, wood)
  for (let i = 0; i < 12; i++) {
    const point = (j: number): Point => [
      x - 0.758 * Math.cos((Math.PI * j) / 12),
      sill + 1.789 + 0.603 * Math.sin((Math.PI * j) / 12),
      -0.148,
    ]
    strip(k, point(i), point(i + 1), 0.076, 0.102, wood)
  }
  k.box(x + 0.319, sill + 1.213, -0.107, 0.085, 0.281, 0.028, brass)
  k.rod(x + 0.315, sill + 1.105, -0.057, x + 0.315, sill + 1.31, -0.057, 0.017, brass, 6)
  for (const off of [-0.19, 0.19])
    k.sign(x + off, sill + 0.872, -0.11, 0.148, 0.102, off < 0 ? '13' : '14', 'transparent', '#e7cb87', 0, {
      height: 0.82,
    })
  k.cyl(x, sill + 1.386, -0.227, 0.115, 0.115, 0.006, '#cab467', 14, Math.PI / 2)
}

function groundWindows(k: Kit, windows: Hole[]) {
  for (const [i, { x, sill, w, h }] of windows.entries()) {
    const y = sill + h / 2
    panel(k, x, y, -0.148, w, h, glass)
    for (const sign of [-1, 1]) {
      k.box(x + sign * (w / 2 - 0.033), y, -0.103, 0.064, h, 0.122, wood)
      k.box(x, y + sign * (h / 2 - 0.035), -0.103, w, 0.07, 0.122, wood)
    }
    k.box(x, y + 0.055, -0.078, w, 0.057, 0.104, wood)
    k.box(x, sill - 0.054, 0.015, w + 0.119, 0.109, 0.228, 'portland:#c3b39c')
    // A vertical blind in the left light and horizontal slats further right.
    panel(k, x, y, -0.178, w + 0.05, h + 0.04, i ? '#79503d' : '#716f6f')
    if (i) {
      for (let j = 0; j < 42; j++)
        panel(k, x, sill + ((j + 0.5) * h) / 42, -0.166, w, 0.029, i === 1 ? '#ae7a59' : '#976e52')
    } else {
      for (let j = 0; j < 12; j++) panel(k, x - w / 2 + ((j + 0.5) * w) / 12, y, -0.166, w / 15, h, '#bdb9b2')
    }
  }
}

// The glass turns both corners. Behind the lowered blinds a strip of
// ceiling, the return wall and the edge of a worktop catch the light.
function oriel(k: Kit) {
  const x = 6.709,
    w = 3.416,
    out = 0.92
  for (const [i, y] of [4.863, 7.949].entries()) {
    const h = 1.487
    panel(k, x, y, out, w, h, glass)
    for (let j = 0; j < 5; j++)
      k.box(x + ((j - 2) * w) / 4, y, out + 0.007, j % 2 ? 0.056 : 0.091, h, 0.087, wood)
    for (const s of [-1, 1]) {
      k.at(x + (s * w) / 2, y, out / 2, (s * Math.PI) / 2, () => {
        panel(k, 0, 0, 0, out, h, glass)
        for (const a of [-1, 1]) {
          k.box(a * (out / 2 - 0.044), 0, 0, 0.091, h, 0.118, wood)
          k.box(0, a * (h / 2 - 0.045), 0, out, 0.092, 0.119, wood)
        }
        if (!i)
          for (let j = 0; j < 27; j++) panel(k, 0, (j - 13) * 0.053, -0.062, out - 0.139, 0.044, '#dfdfd6')
      })
      k.box(x, y + s * (h / 2 - 0.041), out, w, 0.087, 0.11, wood)
      k.box(x + s * 1.688, y, -1.147, 0.119, 1.683, 2.356, cream)
      k.box(x, y + s * 0.774, -0.669, w + 0.024, 0.131, 3.219, cream)
    }
    k.box(x, y, -2.271, w, 1.66, 0.132, '#756e61')
    k.box(x, y + 0.692, -0.86, 1.473, 0.032, 0.144, 'light:#edeade')
    k.box(x, y - 0.629, -0.08, 2.86, 0.083, 0.743, '#cc9460')
    k.box(x + 0.364, y - 0.373, -0.121, 0.073, 0.472, 0.079, '#9d9b96')
    k.box(x + 0.364, y - 0.226, -0.138, 0.608, 0.362, 0.059, '#9d9b96')
    if (!i)
      for (let j = 0; j < 27; j++) panel(k, x, y + (j - 13) * 0.053, out - 0.085, w - 0.065, 0.043, '#e7e4d9')
    k.box(x, y - 0.778, out, w + 0.15, 0.071, 0.226, wood)
  }
  k.box(x, 3.513, out / 2, w, 1.09, out, render)
  k.box(x, 6.408, out / 2, w, 1.61, out, render)
  k.box(x, 8.816, out / 2, w + 0.144, 0.177, out + 0.21, wood)
  k.box(x, 8.925, out / 2, w + 0.267, 0.117, out + 0.331, 'metal:#4d5151')
  k.box(x, 2.953, out / 2, w + 0.07, 0.085, out + 0.061, 'matte:#b3a897')
  for (let i = 0; i < 6; i++) k.box(x, 2.908, 0.062 + 0.146 * i, w - 0.044, 0.015, 0.14, '#ccb895')
  // Leave the former advertising panel blank as it appears in July 2026.
  k.box(x, 3.519, out + 0.022, w - 0.083, 0.98, 0.033, '#f9f8f1')
  for (const y of [3.053, 3.981])
    for (let i = -3; i <= 3; i++)
      k.cyl(x + i * 0.538, y, out + 0.046, 0.019, 0.019, 0.012, 'metal:#76736d', 7, Math.PI / 2)
}

export function schoolFront(k: Kit, w: number, base: number, eaves: number, foot: number) {
  const windows = [0.758, 2.218, 3.709].map((x): Hole => ({ x, sill: foot + 0.88, w: 0.922, h: 1.737 }))
  const door = { x: 6.75, sill: foot + 0.269, w: 1.578, h: 2.464 }
  pierced(k, rect(0, base, w, 2.95), [...windows, door], brick, 0.241)
  groundWindows(k, windows)
  entrance(k, door.x, foot)
  carving(k, foot)
  pierced(
    k,
    rect(0, 2.95, w, eaves),
    [4.863, 7.949].map((y) => ({ x: 6.709, sill: y - 0.704, w: 3.329, h: 1.408 })),
    render,
    0.107
  )
  for (const x of [1.15, 3.15])
    for (const y of [4.45, 7.15]) {
      smallPanes(k, x, y - 0.681, 1.255, 1.362, 2, { cols: 1, rows: 1, frame: wood, z: 0.043 })
      panel(k, x, y + 0.55, 0.079, 1.142, 0.123, '#cec8b9')
    }
  oriel(k)
  for (const x of [0.101, 2.149, 4.151]) k.box(x, 5.778, 0.058, 0.139, 5.618, 0.134, render)
  k.box(w / 2, 2.964, 0.116, w, 0.142, 0.251, wood)
  k.box(w / 2, 3.051, 0.14, w + 0.055, 0.052, 0.306, 'metal:#92897f')
  k.box(8.968, 2.931, 0.192, 1.566, 0.13, 0.392, wood)
  for (let i = 0; i < 4; i++)
    k.box(9.285, 2.598 + i * 0.079, 0.055 + i * 0.031, 0.206, 0.077, 0.115 + i * 0.062, brick)
  k.box(5.176, foot + 0.17, 0.028, 0.043, 0.37, 0.065, 'metal:#857f76')
  k.box(5.314, foot + 0.34, 0.028, 0.31, 0.043, 0.065, 'metal:#857f76')
}
