import { counter, lining, shelves } from './displayJoinery'
import { handsetBench } from './pettyCuryFittings'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// https://foneworldcambridge.co.uk/contacts/
// https://www.acuitus.co.uk/uploads/92-3932/27.pdf?dt=20200902171738#page=1
// https://www.love-cambridge.com/wp-content/uploads/2025/12/Petty-Cury-scaled.jpg
const cream = '#f5eedf'
const red = '#d61428'
const white = '#fffdf4'
const trim = '#cec3ad'
const type = { font: 'Arial, sans-serif', height: 0.96, weight: 900, border: false }

// Round heads, impost blocks and raised keystones over the paired and triple lights.
function light(k: Kit, x: number, sill: number, height: number, r: number) {
  const spring = sill + height
  const glass = 'glass:#54555a'
  k.box(x, sill + height / 2, 0.057, r * 2, height, 0.063, glass)
  k.cyl(x, spring, 0.057, r, r, 0.063, glass, 20, Math.PI / 2)
  for (const s of [-1, 1]) {
    const edge = x + s * (r + 0.056)
    k.box(edge, sill + height / 2, 0.115, 0.117, height, 0.16, cream)
    k.box(edge, spring, 0.141, 0.178, 0.095, 0.21, trim)
  }
  for (let i = -5; i <= 5; i++) {
    const angle = (i * Math.PI) / 11
    const dx = (r + 0.06) * Math.sin(angle)
    const y = spring + (r + 0.06) * Math.cos(angle)
    k.box(x + dx, y, 0.133, (r + 0.13) * 0.29, i ? 0.139 : 0.215, i ? 0.18 : 0.25, cream, 0, 0, -angle)
  }
  for (const f of [0.33, 0.67, 1]) k.box(x, sill + height * f, 0.111, 2 * r, 0.044, 0.052, cream)
}

function phone(k: Kit, x: number, y: number, size: number) {
  for (const s of [-1, 1]) {
    k.box(x + s * size * 0.29, y, 0.334, 0.064 * size, size, 0.026, white, 0, 0, -0.17)
    k.box(
      x + s * size * 0.083,
      y + s * size * 0.49,
      0.334,
      0.593 * size,
      0.066 * size,
      0.025,
      white,
      0,
      0,
      -0.17
    )
  }
  k.box(x - 0.061 * size, y - 0.34 * size, 0.336, 0.57 * size, 0.05 * size, 0.023, white, 0, 0, -0.17)
}

function display(k: Kit) {
  const colours = ['#ffb23b', '#233448', '#cbcece', '#6da5c9', '#ce454f', '#e3cbc5', '#444955']
  for (const x of [-1.995, -0.101]) k.box(x, 1.317, 0.131, 0.028, 2.282, 0.037, '#a09b94')
  k.box(-1.05, 2.68, 0.195, 2.08, 0.047, 0.13, '!#fffde7')
  for (let row = 0; row < 6; row++) {
    const y = 0.236 + 0.361 * row
    k.box(-1.05, y, 0.207, 2.05, 0.036, 0.198, white)
    for (let col = 0; col < 10; col++) {
      const x = -1.96 + col * 0.202
      const tint = colours[(col + row * 4 + col * row * 2) % colours.length]
      k.box(x, y + 0.159, 0.179, 0.149, 0.266, 0.057, tint)
      k.box(x - 0.039, y + 0.252, 0.214, 0.048, 0.05, 0.018, '#171a21')
      k.box(x, y + 0.067, 0.222, 0.107, 0.042, 0.022, white)
    }
  }
}

export default {
  id: 'w1211951056',
  shopOpenings: [{ from: [175.47, -127.44], to: [180.05, -128.61], span: [0.055, 0.945], head: 2.81 }],
  name: '34 Petty Cury · Fone World',
  view: [179.03, -123.51, 177.76, -128.03, 3.38],
  wall: '#f6efdd',
  roof: 'slate:#837f7c',
  facade(k, { w, h, z }) {
    if (z < -129) return false
    for (const x of [-0.503, 0.503]) light(k, x, 4.89, 1.59, 0.39)
    for (const x of [-0.639, 0, 0.639]) light(k, x, 8.18, 1.016, 0.223)
    for (const y of [4.82, 8.11]) {
      k.box(0, y, 0.151, 2.42, 0.14, 0.319, trim)
      for (const x of [-1, -0.33, 0.33, 1]) k.box(x, y - 0.144, 0.107, 0.122, 0.166, 0.208, cream)
    }
    for (const s of [-1, 1]) {
      for (let y = 4.7; y < h - 0.45; y += 0.464)
        k.box(s * (w / 2 - 0.118), y, 0.043, 0.236, 0.221, 0.126, cream)
      k.box(s * (w / 2 - 0.112), 2.23, 0.13, 0.224, 4.46, 0.312, cream)
    }
    k.box(0, h - 0.14, 0.09, w, 0.21, 0.24, cream)
    k.box(0, h, 0.148, w, 0.09, 0.368, trim)
    for (let i = -15; i <= 15; i++) k.box(i * 0.149, h - 0.3, 0.119, 0.081, 0.124, 0.163, trim)

    k.box(0, 3.34, 0.142, w - 0.41, 1.1, 0.34, red)
    k.sign(-1.093, 3.475, 0.321, 1.39, 0.595, 'FONE', red, white, 0, type)
    phone(k, -0.154, 3.475, 0.524)
    k.sign(0.982, 3.475, 0.321, 1.729, 0.595, 'WORLD', red, white, 0, type)
    k.sign(0, 2.993, 0.321, 2.82, 0.189, 'Smart Phone & Tablet Specialist', red, white, 0, type)
    k.at(0, 0.078, 0.102, 0, () => {
      lining(k, 4.17, 2.72, 5.67, '#e9e9e7', '#b09d8d')
      k.box(0, 2.191, -5.547, 3.931, 0.516, 0.159, red)
      k.sign(0, 2.191, -5.459, 2.791, 0.248, 'FONE WORLD', red, white, 0, type)
      k.at(0.432, 0, -3.683, 0, () => counter(k, 2.426, white, red))
      k.at(-1.178, 0, -1.787, Math.PI / 2, () => handsetBench(k, red, true))
      k.at(-1.802, 0, -4.157, Math.PI / 2, () =>
        shelves(k, 2.371, white, [red, '#5776a2', '#c4b390', '#292537'], 5)
      )
      // Stacked spares drawers and a bench-mounted magnifier.
      k.box(0.126, 0.951, -5.398, 3.217, 1.902, 0.342, '#493e48')
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 9; j++) {
          const x = 0.126 + (j - 4) * 0.349
          const y = 1.064 + i * 0.229
          k.box(x, y, -5.216, 0.331, 0.211, 0.041, '#afa69a')
          k.box(x, y, -5.192, 0.143, 0.046, 0.016, white)
        }
      k.rod(-0.387, 0.94, -3.897, -0.437, 1.51, -3.897, 0.023, '#282c34')
      k.rod(-0.437, 1.51, -3.897, -0.178, 1.394, -3.716, 0.022, '#282c34')
      k.cyl(-0.127, 1.366, -3.657, 0.118, 0.118, 0.048, red, 12, 0.439)
      k.cyl(-0.127, 1.34, -3.67, 0.096, 0.096, 0.016, '!#ffffef', 12, 0.439)
    })
    k.at(0, 0, -0.075, 0, () => display(k))
    k.box(-1.05, 1.477, 0.263, 2.09, 2.656, 0.01, 'plateGlass:#afc6cf')
    k.box(1.045, 1.408, 0.157, 2.091, 2.786, 0.01, 'plateGlass:#afc6cf')
    for (const y of [0.703, 1.657]) k.box(1.7, y, 0.206, 0.038, 0.031, 0.098, 'metal:#d4d1c1')
    for (const x of [0.44, 1.04, 1.64]) k.box(x, 2.662, 0.104, 0.38, 0.047, 0.085, '!#fff4cc')
    for (const x of [-2.087, 0, 1.812, 2.09]) k.box(x, 1.403, 0.202, 0.087, 2.81, 0.271, red)
    k.box(-1.05, 0.128, 0.184, 2.1, 0.169, 0.252, red)
    k.box(1.048, 0.041, 0.176, 2.045, 0.082, 0.345, trim)
    k.rod(1.7, 0.68, 0.251, 1.7, 1.68, 0.251, 0.021, 'metal:#d4d1c1')
    k.at(-2.066, 0, 0.668, Math.PI / 2, () => {
      k.box(0, 4.224, 0, 1.25, 0.052, 0.081, red)
      k.box(0, 3.715, 0, 0.88, 0.94, 0.111, red)
      for (const s of [-1, 1]) {
        const yaw = s < 0 ? Math.PI : 0
        k.sign(0, 3.733, s * 0.064, 0.604, 0.202, 'FONE', red, white, yaw, type)
        k.sign(0, 3.524, s * 0.064, 0.755, 0.202, 'WORLD', red, white, yaw, type)
        k.box(0, 4.004, s * 0.063, 0.128, 0.2, 0.025, white, 0, 0, -0.17)
        k.box(0, 4.01, s * 0.081, 0.096, 0.14, 0.02, red, 0, 0, -0.17)
      }
    })
    return true
  },
} satisfies BuildingDetail
