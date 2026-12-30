import type { Kit } from '../kit'
import { revolution } from './downingBars'
import { pane } from './downingPlaceParts'
import type { BuildingDetail } from './types'

// The bar fills both parts of the 1967 James & Bywaters design. All
// dimensions on the street side run west from the Cambridge Tap corner.
const cream = 'paintedStock:#dfd0ae'
const cement = 'plaster:#dfceb3'
const brick = 'stock:#a37c64'
const teal = '#1b8582'
const edge = '#24585b'
const bronze = 'metal:#746555'
const frame = 'metal:#586261'
const glass = 'glass:#304045'
const clear = 'plateGlass:#96b8bb'
const canopy = 'metal:#646f73'
const letter = 'RƎVOLUTION'

function doors(k: Kit, x: number) {
  k.box(x, 0.136, 0.055, 2.478, 0.333, 0.096, '#242b2b')
  k.box(x, 2.448, 0.055, 2.478, 0.118, 0.096, '#242b2b')
  k.box(x, 1.351, 0.055, 0.042, 2.133, 0.096, '#242b2b')
  for (const s of [-1, 1]) {
    const u = x + s * 0.582
    k.box(x + s * 1.173, 1.253, 0.055, 0.134, 2.507, 0.096, '#242b2b')
    k.box(u, 0.169, 0.095, 1.143, 0.292, 0.064, edge)
    k.box(u, 2.435, 0.095, 1.143, 0.094, 0.064, edge)
    for (const j of [-1, 1]) k.box(u + j * 0.544, 1.351, 0.095, 0.057, 2.081, 0.064, edge)
    pane(k, u, 1.351, 0.106, 1.036, 2.081, clear)
    k.box(u, 1.048, 0.147, 1.026, 0.074, 0.053, bronze)
    k.box(x + s * 0.125, 1.195, 0.172, 0.044, 0.647, 0.089, 'metal:#d4c6aa')
  }
}

function shopLight(k: Kit, x: number, w: number, lit: boolean) {
  // Broad panes, deep painted rails and small individual lamps over the
  // bar. Keep bottles and shelves behind a single layer of clear glass.
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.035), 1.572, 0.053, 0.076, 1.739, 0.064, edge)
    k.box(x, 1.561 + s * 0.826, 0.053, w, 0.103, 0.064, edge)
  }
  pane(k, x, 1.561, 0.176, w - 0.146, 1.567, clear)
  if (lit) {
    k.box(x, 0.976, 0.092, w - 0.105, 0.049, 0.153, '#89593c')
    for (const [i, tint] of ['#90612b', '#385544', '#734238', '#907737'].entries()) {
      const u = x + (i - 1.5) * (x > 10 ? -0.173 : 0.164)
      k.box(u, 1.119, 0.073, 0.106, 0.243, 0.088, tint)
      pane(k, u, 1.108, 0.121, 0.078, 0.086, i % 2 ? '#e3bb87' : '#eddec4')
      k.box(u, 1.276, 0.073, 0.057, 0.1, 0.059, tint)
    }
    k.box(x, 2.243, 0.119, 0.065, 0.164, 0.069, bronze)
    k.box(x, 2.135, 0.123, 0.245, 0.121, 0.071, '#ffd193')
  }
  k.box(x, 1.566, 0.165, w, 0.112, 0.091, edge)
  k.box(x, 0.706, 0.154, w + 0.105, 0.068, 0.108, bronze)
}

function groundFloor(k: Kit, w: number) {
  revolution(k)
  k.box(w / 2, 2.986, 0.012, w, 1.014, 0.08, teal)
  for (const [a, b] of [
    [0, 0.292],
    [2.77, 2.818],
    [5.296, 6.684],
    [12.264, 12.54],
    [16.592, 16.78],
    [18.1, 18.672],
    [31.233, w],
  ])
    k.box((a + b) / 2, 1.218, 0.012, b - a, 2.534, 0.08, teal)
  for (const [a, b] of [
    [6.684, 12.264],
    [12.54, 16.592],
    [18.672, 31.233],
  ]) {
    k.box((a + b) / 2, 0.331, 0.012, b - a, 0.78, 0.08, teal)
    k.box((a + b) / 2, 2.448, 0.012, b - a, 0.118, 0.08, teal)
  }
  k.box(w / 2, 3.561, 0.057, w + 0.022, 0.085, 0.228, edge)
  k.box(3.064, 2.841, 0.101, 5.766, 0.613, 0.137, '#10908a')
  k.sign(3.064, 2.841, 0.181, 4.17, 0.547, letter, 'transparent', '#f6f0dc', 0, {
    font: 'Arial, sans-serif',
    tracking: 0.123,
    raised: true,
    height: 0.838,
  })
  doors(k, 1.531)
  doors(k, 4.057)
  k.box(5.852, 1.496, 0.103, 0.761, 0.971, 0.095, bronze)
  pane(k, 5.852, 1.496, 0.158, 0.641, 0.869, '#e6d6c2')
  for (let i = 0; i < 5; i++) pane(k, 5.852, 1.757 - i * 0.132, 0.166, 0.495, 0.024, '#926956')
  // Two separate rolled blinds break at the menu pier. Each has its
  // own end brackets and a narrow painted valance.
  for (const [x, width, count] of [
    [9.474, 5.58, 4],
    [14.566, 4.053, 3],
  ]) {
    const pitch = width / count
    for (let i = 0; i < count; i++) shopLight(k, x - width / 2 + pitch * (i + 0.5), pitch, i === 1)
    k.box(x, 2.98, 0.229, width + 0.227, 0.159, 0.274, '#0b494a')
    k.cyl(x, 3.017, 0.326, 0.072, 0.072, width + 0.127, '#208882', 8, 0, 0, Math.PI / 2)
    for (const s of [-1, 1]) {
      k.box(x + (s * width) / 2, 2.8, 0.123, 0.05, 0.436, 0.207, edge)
      k.box(x + (s * width) / 2, 2.779, 0.237, 0.049, 0.449, 0.051, bronze, -0.463)
    }
  }
  k.box(17.437, 0.059, 0.057, 1.342, 0.211, 0.075, edge)
  k.box(17.437, 2.446, 0.057, 1.342, 0.094, 0.075, edge)
  for (const s of [-1, 1]) k.box(17.437 + s * 0.607, 1.283, 0.057, 0.126, 2.239, 0.075, edge)
  pane(k, 17.437, 1.283, 0.083, 1.094, 2.239, clear)
  k.box(17.89, 1.134, 0.143, 0.062, 0.299, 0.083, bronze)

  // Broader, deeper bays on the higher range, with the return and
  // service recess contained inside the mapped street line.
  k.box(25.079, 2.804, 0.08, 13.067, 0.557, 0.124, '#2a5f60')
  for (let i = 0; i < 6; i++) {
    const u = 19.596 + i * 2.143
    shopLight(k, u, 1.846, i === 1 || i === 3)
    k.box(u - 1.011, 1.642, 0.114, 0.291, 2.887, 0.162, teal)
    k.box(u - 1.011, 2.765, 0.183, 0.161, 0.153, 0.094, frame)
  }
  k.box(25.088, 3.114, 0.097, 13.231, 0.111, 0.202, edge)
  k.box(33.143, 1.522, 0.047, 3.23, 3.087, 0.12, brick)
  for (let i = 0; i < 6; i++) k.box(33.09, 0.352 + 0.437 * i, 0.115, 2.74, 0.038, 0.034, edge)
  k.box(34.15, 1.488, 0.122, 0.584, 0.699, 0.075, '#cccac4')
}

function hangingSign(k: Kit) {
  k.box(18.93, 5.782, 0.517, 0.121, 0.121, 1.055, frame)
  k.at(18.93, 5.827, 0.84, Math.PI / 2, () => {
    for (let j = 0; j < 12; j++) k.box(0, 0, 0, 1.145, 0.039, 0.07, 'metal:#bea25e', 0, 0, (j * Math.PI) / 12)
    k.cyl(0, 0, 0, 0.308, 0.308, 0.153, 'metal:#8b6c40', 16, Math.PI / 2)
    k.box(0, -0.638, 0, 1.429, 0.232, 0.117, '#b42a29')
    for (const s of [-1, 1])
      k.sign(0, -0.638, s * 0.071, 1.382, 0.216, letter, '#b42a29', '#fff2db', s < 0 ? Math.PI : 0, {
        font: 'Arial, sans-serif',
        tracking: 0.11,
        height: 0.921,
      })
  })
}

function terrace(k: Kit) {
  k.box(9.18, 7.033, -0.115, 18.263, 0.137, 0.375, 'stone:#ada087')
  k.box(9.193, 8.108, -0.392, 17.858, 2.034, 0.035, 'plateGlass:#d6e4dd')
  for (let i = 0; i <= 10; i++) {
    const u = 0.233 + i * 1.789
    k.box(u, 8.083, -0.39, 0.088, 2.068, 0.131, canopy)
    if (i % 2 === 0) k.box(u, 9.302, -5.794, 0.139, 0.159, 11.026, canopy, 0.035)
  }
  k.box(9.173, 9.134, -0.393, 18.101, 0.138, 0.158, canopy)
  k.box(9.134, 7.327, -0.875, 17.654, 0.445, 0.517, 'foliage:#688250')
  k.box(9.134, 7.146, -0.875, 17.899, 0.283, 0.686, '#795541')
  k.box(6.834, 9.683, -10.504, 13.271, 0.343, 1.612, 'metal:#909896')
  k.box(6.908, 8.154, -11.421, 13.374, 2.678, 0.283, 'metal:#464d51')
  k.box(15.957, 9.314, -8.847, 4.041, 0.169, 4.83, 'metal:#c9cacc')
  k.box(15.986, 8.178, -11.172, 4.051, 2.482, 0.189, frame)
  for (const u of [0.317, 13.485, 17.95]) k.box(u, 8.306, -10.65, 0.193, 2.653, 0.235, frame)
  // Two air handling units on the far eastern service strip.
  for (const u of [1.064, 2.413]) {
    k.box(u, 7.661, -12.15, 1.154, 1.261, 0.928, 'metal:#abb2ad')
    k.cyl(u, 8.304, -12.15, 0.393, 0.393, 0.069, frame, 10)
  }
}

function upperFloors(k: Kit, w: number) {
  for (let i = 0; i < 6; i++) {
    const u = 1.733 + 2.975 * i
    k.box(u, 5.144, 0.028, 1.645, 1.838, 0.109, 'stone:#cbb693')
    pane(k, u, 5.144, 0.089, 1.519, 1.708, i === 1 ? 'glass:#645344' : i === 0 ? glass : 'glass:#52736b')
    if (i > 1) for (let j = 0; j < 4; j++) pane(k, u, 4.643 + 0.331 * j, 0.097, 1.506, 0.028, '#344543')
    k.box(u, 4.207, 0.091, 1.793, 0.112, 0.211, 'stone:#cbb38d')
    k.box(u, 3.697, 0.069, 0.279, 0.103, 0.193, frame, 0.229)
  }
  terrace(k)
  // Cement-clad third storey, planted roof walk and recessed brick
  // penthouse. The eastern terrace remains open to the sky.
  const start = 18.45,
    mid = (start + w) / 2
  k.box(mid, 8.329, -4.524, w - start, 2.966, 9.046, cement)
  k.box(mid, 5.283, 0.014, w - start, 3.447, 0.081, cement)
  for (const y of [3.634, 6.705, 9.694]) k.box(mid, y, 0.047, w - start, 0.054, 0.073, '#a69482')
  for (let i = 0; i < 8; i++) {
    const u = 19.744 + 1.929 * i
    for (const y of [4.957, 8.172]) {
      const h = y < 6 ? 2.251 : 1.689
      k.box(u, y, 0.054, 1.511, h, 0.122, bronze)
      pane(k, u, y, 0.124, 1.411, h - 0.121, (i + Math.round(y)) % 3 === 0 ? 'glass:#75736a' : glass)
      k.box(u, y - h / 2, 0.091, 1.594, 0.082, 0.199, bronze)
    }
  }
  hangingSign(k)
  k.box(mid, 10.327, -0.214, w - start, 0.976, 0.064, 'glass:#93a3a2')
  for (let i = 0; i <= 8; i++) k.box(start + (i * (w - start)) / 8, 10.312, -0.206, 0.067, 1.029, 0.089, frame)
  k.box(mid, 10.841, -0.214, w - start + 0.088, 0.063, 0.114, frame)
  k.box(26.386, 11.254, -5.598, 14.777, 3.142, 7.889, brick)
  for (let i = 0; i < 6; i++) {
    const u = 20.832 + 2.241 * i
    k.box(u, 11.301, -1.635, 1.278, 1.997, 0.092, '#b8a38c')
    pane(k, u, 11.301, -1.583, 1.152, 1.876, glass)
  }
  k.box(26.354, 12.846, -5.699, 15.224, 0.639, 8.841, 'metal:#8b928f')
  k.box(21.7, 11.423, -10.381, 3.623, 3.381, 4.464, brick)
  k.box(21.319, 13.171, -10.762, 2.826, 0.244, 2.83, frame)
  k.box(24.87, 8.335, -14.347, 8.901, 2.829, 11.596, brick)
  k.box(24.87, 9.776, -14.347, 8.958, 0.187, 11.739, frame)
}

export default {
  id: 'w227825136',
  name: 'Revolution Cambridge',
  aliases: ['Revolution'],
  view: [388.93, 53.18, 386.5, 66.82, 4.36],
  wall: 'stock:#e1cba9',
  eaves: 6.994,
  roof: 'metal:#757676',
  roofRise: 0,
  shopOpenings: [{ from: [394.46, 63.3], to: [362.62, 77.38], span: [0.007, 0.9], head: 2.53 }],
  facade(k, { x, z, w, h }) {
    if (w > 30) {
      k.at(-w / 2, 0, 0, 0, () => {
        // Give the painted brick normal map a metre-based wall projection.
        pane(k, 9.224, 5.281, 0.012, 18.448, 3.414, cream)
        groundFloor(k, w)
        upperFloors(k, w)
      })
      return true
    }
    if (z < 69) return true
    // Service court. The plant and inner walls are kept distinct from
    // the trading front and the shared corner with the Cambridge Tap.
    if (x < 389) k.box(0, h / 2, 0.003, w, h, 0.057, brick)
    else pane(k, 0, h / 2, 0.012, w, h, cream)
    k.box(0, 0.233, 0.044, w, 0.556, 0.121, 'stone:#7a7065')
    k.box(0, h - 0.124, 0.033, w, 0.249, 0.144, frame)
    if (w > 4.8 && x > 366) {
      const count = Math.floor(w / 2.257)
      for (let i = 0; i < count; i++) {
        const u = ((i + 0.5) / count - 0.5) * w
        k.box(u, 4.874, 0.058, 1.368, 1.492, 0.117, bronze)
        pane(k, u, 4.874, 0.127, 1.227, 1.342, glass)
        k.box(u, 5.161, 0.13, 1.287, 0.074, 0.064, frame)
        if (w > 12 && i % 2 === 0) {
          k.box(u, 1.81, 0.081, 1.483, 1.022, 0.14, frame)
          for (let j = 0; j < 5; j++)
            k.box(u, 1.473 + j * 0.167, 0.17, 1.38, 0.091, 0.082, 'metal:#85908e', 0.29)
        }
      }
      k.cyl(w / 2 - 0.227, h / 2, 0.124, 0.061, 0.061, h, frame, 7)
      if (z < 91) {
        const u = w > 12 ? 1.332 : 0
        k.box(u, 1.277, 0.079, 1.821, 2.573, 0.157, frame)
        for (const s of [-1, 1]) k.box(u + s * 0.426, 1.243, 0.169, 0.81, 2.408, 0.041, '#5f716f')
        k.box(u, 1.157, 0.201, 1.576, 0.081, 0.049, 'metal:#bac2bc')
      }
    }
    return true
  },
} satisfies BuildingDetail
