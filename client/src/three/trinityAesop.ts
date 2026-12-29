import type { Kit } from './kit'
import { panel } from './blocks/botolphMasonry'

// 35 Trinity Street. See Oskar Proctor's photographs of the two rooms
// at https://jamesplumb.co.uk/environments/aesop-cambridge/ (2022).
const ink = '#251d1a'
const bronze = 'metal:#856041'
const paper = '#eee0bc'
const rush = '#af8553'
const walnut = '#633629'

// Closely packed amber bottles, jars and short pumps. Keep the two ink
// stripes on the wrap labels legible when viewed down a row from outside.
function stock(k: Kit, x: number, y: number, n: number, style: number) {
  const jar = style === 1
  const h = jar ? 0.084 : 0.144
  const amber = style === 2 ? '#613417' : '#42201a'
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) / 2) * 0.092
    k.cyl(u, y + h / 2, 0.115, 0.044, 0.044, h, amber, 7)
    if (jar) k.cyl(u, y + h + 0.012, 0.115, 0.044, 0.044, 0.024, ink, 7)
    else {
      k.cyl(u, y + h + 0.012, 0.115, 0.02, 0.044, 0.024, amber, 7)
      k.cyl(u, y + h + 0.04, 0.115, 0.018, 0.018, 0.036, ink, 7)
      if (!style) k.box(u - 0.016, y + h + 0.062, 0.115, 0.061, 0.01, 0.018, ink)
    }
    const v = y + h * 0.52
    panel(k, u, v, 0.158, 0.078, h * 0.66, paper)
    for (const t of [-0.09, 0.14]) panel(k, u, v + t * h, 0.16, 0.077, h * 0.098, ink)
  }
}

// Pick out the alternating braids along the woven edges.
function braid(k: Kit, x: number, y: number, z: number, w: number) {
  const count = Math.floor(w / 0.053)
  for (let i = 0; i < count; i++)
    k.box(
      x + ((i + 0.5) / count - 0.5) * w,
      y,
      z,
      0.027,
      0.047,
      0.012,
      i % 2 ? '#be995c' : '#926838',
      0,
      0,
      0.38
    )
}

function shelves(k: Kit, length: number, groups: number, rows: number) {
  for (let i = 0; i <= rows; i++) {
    const y = 1.173 + 0.299 * i
    k.box(0, y - 0.011, 0.103, length, 0.022, 0.211, i ? '#52372a' : rush)
    if (!i) {
      k.box(0, y - 0.043, 0.103, length, 0.044, 0.211, rush)
      braid(k, 0, y - 0.033, 0.211, length)
    }
    for (let j = 0; j <= groups; j++)
      k.box((j / groups - 0.5) * (length - 0.224), y - 0.041, 0.098, 0.019, 0.054, 0.217, bronze)
    if (i === rows) break
    for (let j = 0; j < groups; j++) {
      const u = ((j + 0.5) / groups - 0.5) * length
      stock(k, u, y, 6 + ((j + i) % 2), i === 0 ? 0 : 1 + ((i + j) % 2))
    }
  }
}

// Twin porcelain basins straddle a woven hamper on the right-hand wall.
function basins(k: Kit) {
  k.box(0, 0.679, 0.229, 1.042, 0.423, 0.44, rush)
  for (let j = 0; j < 7; j++) braid(k, 0, 0.501 + j * 0.059, 0.452, 1.034)
  k.box(0, 0.89, 0.229, 1.048, 0.032, 0.444, ink)
  for (const s of [-1, 1]) {
    const x = 1.084 * s
    k.box(x, 0.766, 0.235, 1.12, 0.146, 0.463, rush)
    braid(k, x, 0.779, 0.468, 1.113)
    k.box(x, 0.87, 0.235, 1.136, 0.061, 0.479, '#f6f1de')
    k.cyl(x, 0.903, 0.243, 0.174, 0.174, 0.006, '#b4ac99', 12)
    k.cyl(x, 1.026, 0.086, 0.018, 0.018, 0.184, bronze, 8, Math.PI / 2)
    k.cyl(x, 1.012, 0.173, 0.018, 0.018, 0.053, bronze, 8)
    k.box(x, 1.073, 0.089, 0.09, 0.014, 0.021, bronze)
    k.cyl(x, 0.576, 0.216, 0.027, 0.027, 0.244, bronze, 8)
    for (const a of [0.507, 1.605]) k.box(a * s, 0.391, 0.431, 0.024, 0.782, 0.024, ink)
  }
}

function desk(k: Kit) {
  k.box(0, 0.488, 0, 1.043, 0.976, 2.122, walnut)
  k.box(0, 0.972, 0, 1.111, 0.058, 2.183, '#956145')
  k.box(0, 0.067, 0, 1.087, 0.134, 2.159, '#472a1d')
  for (const s of [-1, 1]) {
    k.box(0, 0.516, s * 1.063, 0.781, 0.623, 0.028, '#89503a')
    for (const d of [-0.497, 0.497]) k.box(s * 0.524, 0.516, d, 0.026, 0.623, 0.864, '#7a4834')
  }
  // Tester tray and a small lidded carafe on the counter.
  k.box(0, 1.021, 0.632, 0.776, 0.04, 0.356, '#a57643')
  k.at(-0.13, 1.041, 0.503, 0, () => stock(k, 0, 0, 4, 0))
  k.cyl(0.217, 1.172, 0.635, 0.067, 0.088, 0.264, bronze, 10)
  k.cyl(0.217, 1.314, 0.635, 0.065, 0.08, 0.02, bronze, 10)
  k.box(0.32, 1.185, 0.635, 0.029, 0.117, 0.022, bronze)
  for (const h of [1.129, 1.239]) k.box(0.303, h, 0.635, 0.056, 0.016, 0.022, bronze)
}

function readingRoom(k: Kit) {
  k.box(13.91, 1.618, -9.161, 4.33, 3.263, 0.114, '#39241c')
  k.at(14.364, 0, -9.098, 0, () => shelves(k, 2.078, 2, 4))
  k.box(13.581, 0.008, -7.363, 2.85, 0.016, 2.21, '#722f1d')
  k.box(13.581, 0.018, -7.363, 2.589, 0.006, 1.992, '#84503c')
  k.at(12.745, 0, -7.939, 0.441, () => {
    k.box(0, 0.314, 0, 0.749, 0.267, 0.798, '#6d482c')
    k.box(0, 0.646, -0.316, 0.729, 0.68, 0.199, '#785237', -0.164)
    for (const s of [-1, 1]) {
      k.cyl(0.323 * s, 0.549, 0.024, 0.096, 0.096, 0.73, '#90613c', 9, Math.PI / 2)
      for (const z of [-0.318, 0.292]) k.box(0.312 * s, 0.102, z, 0.061, 0.202, 0.061, walnut)
    }
  })
  k.cyl(13.497, 0.521, -7.849, 0.266, 0.266, 0.04, walnut, 12)
  k.cyl(13.497, 0.263, -7.849, 0.037, 0.074, 0.476, walnut, 8)
  k.cyl(13.497, 0.045, -7.849, 0.181, 0.188, 0.044, walnut, 10)
}

// Same Trinity Street coordinates and floor as the recessed threshold.
// The long shelf is 4.3 m. The positions of the partition and desk are estimated.
export function aesopRoom(k: Kit) {
  for (let i = 0; i < 27; i++) {
    const tone = ['#916544', '#80583d', '#865d43', '#906649', '#896149'][i % 5]
    k.box(11.757 + (i + 0.5) * 0.16, 0.052, -4.584, 0.159, 0.094, 9.194, 'weatheredOak:' + tone)
  }
  k.box(13.919, 0.011, -4.584, 4.32, 0.032, 9.194, '#402a1c')
  k.box(13.919, 3.384, -4.437, 4.32, 0.096, 9.477, '#d2c4a4')
  for (const [x, side] of [
    [11.773, 1],
    [16.067, -1],
  ]) {
    k.box(x, 1.708, -2.67, 0.118, 3.326, 5.502, '#ecddba')
    k.box(x, 1.708, -7.347, 0.118, 3.326, 3.87, '#432d21')
    k.box(x + side * 0.06, 0.214, -2.704, 0.042, 0.243, 5.399, '#dbcca9')
  }
  k.box(14.524, 1.705, -5.446, 3.026, 3.33, 0.168, '#ecddba')
  k.box(12.418, 2.962, -5.446, 1.235, 0.8, 0.168, '#dac9a7')
  k.box(14.74, 0.249, -0.084, 2.665, 0.295, 0.605, walnut)
  k.box(14.74, 0.394, -0.084, 2.71, 0.027, 0.592, '#9e6d47')
  k.at(14.123, 0.1, -2.905, 0, () => desk(k))
  k.at(14.422, 0.1, -5.36, 0, () => shelves(k, 2.429, 3, 5))
  k.at(16.005, 0.1, -2.875, -Math.PI / 2, () => {
    shelves(k, 4.3, 5, 4)
    basins(k)
  })
  k.at(0, 0.1, 0, 0, () => readingRoom(k))
}
