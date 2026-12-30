import { useEffect, useMemo } from 'react'
import * as T from 'three'
import type { Vec2 } from '../geo'
import { build, disposeGroup, type Kit } from './kit'
import { buildingLevel } from './foundations'
import { Panels } from './MarketPhoto'
import { frameCabinet, opticianReturnLength, passageLane } from './marketPassageLane'
import { counter, lining, shelves } from './blocks/displayJoinery'
import { panel, sheet } from './blocks/botolphMasonry'
import { nightGlow } from './materials'
import { sidneyPhotos } from './sidneyPhotos'
import { trackReflection } from './textureDetail'
import { length, yawOf } from './streetPlan'

// Two faces of the former Joshua Taylor block. All dimensions are metres
// along the surveyed wall. The glazing turns the actual corner of the lane.
type Wall = [Vec2, Vec2]
const paint = '#242933',
  bronze = 'metal:#bc965f',
  alabaster = '#ece3d4'
const sash = '#392f2b',
  soot = '#272426'
const widthOfOptician = 5.9
const rear: Vec2 = [179.55, -266.92]

function arch(
  k: Kit,
  x: number,
  y: number,
  depth: number,
  r: number,
  rise: number,
  width: number,
  tint: string
) {
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 16,
      b = ((i + 1) * Math.PI) / 16
    const u = x + r * Math.cos(a),
      v = y + rise * Math.sin(a)
    const U = x + r * Math.cos(b),
      V = y + rise * Math.sin(b)
    k.box(
      (u + U) / 2,
      (v + V) / 2,
      depth,
      Math.hypot(U - u, V - v) + 0.008,
      width,
      width * 1.17,
      tint,
      0,
      0,
      Math.atan2(V - v, U - u)
    )
  }
}

// Double-hung sashes. Glazing is inset behind stepped joinery so the
// highlights on each meeting rail move independently of the glass.
function windowBay(k: Kit, x: number, y: number, w: number, h: number, pale: boolean, arched = false) {
  const wood = pale ? '#f4ebd8' : sash
  k.box(x, y, 0.155, w + 0.12, h + 0.12, 0.125, soot)
  k.box(x, y, 0.218, w - 0.066, h - 0.05, 0.03, pale ? 'sash:#eeecde' : 'sash:#a99584')
  for (const dx of [-1, 1]) {
    k.box(x + dx * (w / 2 - 0.025), y, 0.243, 0.083, h, 0.116, wood)
    k.box(x + dx * (w / 2 + 0.082), y, 0.198, 0.095, h + 0.11, 0.254, pale ? alabaster : '#ac6145')
  }
  for (const dy of [-1, 1]) k.box(x, y + dy * h * 0.489, 0.244, w, 0.078, 0.122, wood)
  k.box(x, y + 0.021, 0.245, w, 0.049, 0.082, wood)
  if (arched) k.box(x, y, 0.251, 0.061, h, 0.085, sash)
  k.box(x, y - h / 2 - 0.09, 0.21, w + 0.43, 0.138, 0.43, pale ? '#cfbfa6' : '#67534b')
  k.box(x, y - h / 2 - 0.03, 0.277, w + 0.49, 0.063, 0.346, pale ? alabaster : '#514441')
  if (arched) {
    arch(k, x, y + h * 0.43, 0.233, w * 0.5 + 0.085, 0.378, 0.128, '#95462e')
    k.box(x, y + h / 2 + 0.126, 0.26, 0.21, 0.318, 0.21, '#71412e')
  } else {
    k.box(x, y + h / 2 + 0.106, 0.201, w + 0.35, 0.137, 0.267, pale ? alabaster : '#c28c76')
    k.box(x, y + h / 2 + 0.199, 0.239, w + 0.423, 0.059, 0.304, pale ? '#dacdb9' : '#e8b298')
  }
}

function upperFloors(k: Kit, width: number) {
  const g = width - widthOfOptician
  // The Environment Agency surface rises to 14.3 m behind the four-storey
  // red brick parapet, then steps down to the painted corner at No. 57.
  k.box(g / 2, 8.655, -0.216, g, 9.846, 0.696, 'brick:#dfb09a')
  for (let i = 0; i < 5; i++) {
    const x = (g * (i + 0.5)) / 5
    windowBay(k, x, 5.32, 1.58, 2.43, false, true)
    windowBay(k, x, 8.878, 1.49, 2.31, false)
    windowBay(k, x, 11.89, 1.426, 1.89, false)
  }
  for (const y of [7.086, 10.569, 13.294, 13.59]) k.box(g / 2, y, 0.082, g + 0.046, 0.133, 0.387, '#934e38')
  for (const x of [0.104, g - 0.105]) {
    for (let i = 0; i < 18; i++)
      k.box(x, 4.14 + i * 0.532, 0.147, i % 2 ? 0.27 : 0.385, 0.231, 0.122, '#e1aa91')
    k.cyl(x, 8.563, 0.284, 0.066, 0.066, 9.742, 'metal:#362b26', 10)
    for (const y of [5.346, 8.154, 10.784, 13.22]) k.cyl(x, y, 0.284, 0.088, 0.088, 0.102, '#3b302b', 10)
  }
  k.box(g / 2, 13.7, -0.244, g + 0.152, 0.163, 1.157, 'stone:#cfbd9b')
  k.at(g, 0, 0, 0, () => {
    const w = widthOfOptician
    k.box(w / 2, 6.96, -0.21, w, 6.399, 0.682, 'stone:#fff5d9')
    for (const x of [w * 0.26, w * 0.71]) {
      windowBay(k, x, 5.282, 1.25, 2.165, true)
      windowBay(k, x, 8.31, 1.222, 1.93, true)
    }
    for (const y of [6.709, 6.843, 9.769, 9.96, 10.141])
      k.box(w * 0.5, y, 0.095, w + 0.067, 0.107, y > 9 ? 0.475 : 0.316, alabaster)
    for (let j = 0; j < 22; j++) k.box(0.129 + j * 0.266, 9.858, 0.241, 0.11, 0.157, 0.124, '#ddcfb7')
    k.box(w * 0.5, 11.18, -0.612, w, 2.36, 0.14, 'slate:#89919e', -0.523)
    for (const x of [1.663, 4.1]) {
      k.box(x, 10.951, -0.401, 1.334, 1.455, 1.031, '#48413b')
      k.box(x, 10.923, 0.123, 1.119, 1.241, 0.067, 'sash:#f2e6da')
      k.box(x, 11.72, -0.41, 1.563, 0.136, 1.454, 'slate:#77767d')
    }
  })
}

function optician(k: Kit, w: number) {
  k.cyl(0, 3.066, 0.902, 0.356, 0.356, 0.13, paint, 40, 0, 0, Math.PI / 2)
  k.rod(0, 3.068, 0.24, 0, 3.068, 0.607, 0.036, paint)
  k.rod(0, 3.578, 0.19, 0, 3.405, 0.945, 0.029, paint)
  k.rod(0, 3.404, 0.902, 0, 3.465, 0.902, 0.025, paint)
  const cut = [0, w * 0.342, w * 0.658, w]
  k.box(w / 2, 3.405, 0.114, w, 0.747, 0.39, paint)
  for (const [y, h, d] of [
    [2.997, 0.115, 0.383],
    [3.099, 0.062, 0.351],
    [3.706, 0.076, 0.366],
    [3.811, 0.091, 0.424],
    [3.889, 0.048, 0.465],
  ]) {
    k.box(w / 2, y, 0.183, w + 0.067, h, d, paint)
  }
  for (let i = 0; i < 3; i++) {
    const a = cut[i],
      b = cut[i + 1],
      x = (a + b) / 2,
      s = b - a
    const door = i === 1
    if (!door) {
      eyewear(k, x, s)
      k.box(x, 0.247, 0.164, s, 0.475, 0.376, paint)
      for (const y of [0.085, 0.392, 0.465]) k.box(x, y, 0.293, s, 0.058, 0.174, '#343942')
      k.box(x, 0.245, 0.355, s - 0.25, 0.176, 0.028, '#30343b')
    } else {
      // Recessed threshold, top light, returns and brass pull.
      k.box(x, 0.034, 0.19, s, 0.051, 0.518, 'stone:#c4bab1')
      k.box(x, 2.433, 0.164, s, 0.089, 0.128, paint)
      k.box(x, 0.147, 0.027, s, 0.298, 0.034, '#655c55')
      k.box(x, 1.29, 0.124, 0.056, 2.327, 0.042, '#494648')
      for (const dx of [-0.48, 0.48]) k.box(x + dx, 2.804, 0.083, 0.611, 0.021, 0.081, '!#ffebca')
      k.box(x, 0.143, 0.147, s, 0.147, 0.135, paint)
      for (const y of [0.82, 1.34]) k.rod(b - 0.28, y, 0.111, b - 0.28, y, 0.26, 0.014, bronze)
      k.rod(b - 0.28, 0.77, 0.26, b - 0.28, 1.39, 0.26, 0.023, bronze)
    }
    arch(k, x, 2.459, 0.273, s / 2 - 0.044, 0.49, 0.061, paint)
  }
  for (const x of cut) {
    const heavy = x === 0 || x === w
    k.box(x, 1.535, 0.212, heavy ? 0.189 : 0.106, 3.026, heavy ? 0.341 : 0.229, paint)
    k.box(x, 1.568, 0.324, heavy ? 0.084 : 0.039, 2.81, heavy ? 0.139 : 0.04, '#373c44')
    if (heavy) {
      k.box(x, 3.382, 0.319, 0.234, 0.79, 0.275, paint)
      for (const [y, d] of [
        [0.21, 0.305],
        [2.949, 0.248],
        [3.668, 0.285],
        [3.863, 0.329],
      ])
        k.box(x, y, 0.303, d, 0.105, d, paint)
      k.cyl(x, 3.867, 0.371, 0.124, 0.124, 0.198, paint, 14, Math.PI / 2)
    }
  }
}

function passage(k: Kit, w: number) {
  k.box(2.38, 6.971, -0.063, 4.76, 6.453, 0.374, 'render:#f7f5ed')
  for (const x of [1.24, 3.45])
    for (const y of [5.31, 8.341]) {
      k.box(x, y, 0.142, 1.664, 2.282, 0.064, '#e4d7c0')
      k.box(x, y, 0.176, 1.539, 2.093, 0.021, '#f7e9cd')
      k.box(x, y - 1.118, 0.177, 1.75, 0.096, 0.157, alabaster)
    }
  k.box(2.387, 10.056, 0.085, 4.89, 0.229, 0.429, alabaster)
  passageLane(k, w, 4.76)
}

// The two window runs meet at an acute angle. Trace the actual lane
// edge so the sales room reaches the last timber case without crossing it.
function opticalRoom(k: Kit, w: number, turn: number) {
  const rear = -Math.sin(turn) * opticianReturnLength
  const width = w + Math.cos(turn) * opticianReturnLength
  const oak = '#75543d'
  const y = 0.067
  sheet(k, [0, y, 0], [w, y, 0], [width, y, rear], [0, y, rear], '#887566')
  sheet(k, [0, 3.001, rear], [width, 3.001, rear], [w, 3.001, 0], [0, 3.001, 0], alabaster)
  k.box(0.026, 1.529, rear / 2, 0.052, 2.981, -rear, oak)
  k.box(width / 2, 1.529, rear + 0.026, width, 2.981, 0.052, oak)
  for (const x of [1.15, 3.183]) {
    k.box(x, 2.952, rear / 2, 0.096, 0.07, 6.94, bronze)
    k.box(x, 2.912, rear / 2, 0.067, 0.017, 6.886, 'light:#ffedc7')
  }
  k.box(0.194, 0.253, -2.69, 0.201, 0.374, 3.597, oak)
  k.box(2.212, 0.253, rear + 0.161, 3.593, 0.374, 0.201, oak)
  for (let i = 0; i < 3; i++) {
    k.at(0.079, 0, -1.48 - i * 1.21, Math.PI / 2, () => frameCabinet(k, 0, i))
    k.at(0.989 + i * 1.223, 0, rear + 0.064, 0, () => frameCabinet(k, 0, i + 3))
  }
  k.at(2.153, y, -6.695, 0, () => counter(k, 2.941, paint, '#e0c697'))
  for (const x of [1.469, 3.866]) {
    k.box(x, 0.462, -2.532, 0.783, 0.79, 1.754, oak)
    k.box(x, 0.852, -2.532, 0.821, 0.057, 1.796, bronze)
    for (let j = 0; j < 3; j++) {
      const z = -1.983 - j * 0.557
      k.box(x, 0.895, z, 0.642, 0.029, 0.476, '#e7dbcb')
      for (const s of [-1, 1]) {
        k.box(x + s * 0.142, 0.955, z, 0.197, 0.093, 0.267, j % 2 ? '#604532' : paint)
        k.box(x + s * 0.142, 0.977, z + 0.138, 0.166, 0.008, 0.009, bronze)
      }
    }
    for (const s of [-1, 1]) {
      k.box(x + s * 0.327, 1.002, -2.532, 0.024, 0.245, 0.025, bronze)
    }
    k.box(x, 1.128, -2.532, 0.823, 0.017, 1.739, 'plateGlass:#cad8dc')
  }
}

// The brass rims, bridge and velvet display steps sit just behind the
// reflective surface. Keep the small components in the existing batches.
function eyewear(k: Kit, x: number, w: number) {
  const span = w - 0.32
  for (const s of [-1, 1]) k.box(x + s * (span / 2 - 0.012), 0.664, 0.158, 0.021, 0.382, 0.022, bronze)
  for (let r = 0; r < 2; r++) {
    const y = 0.61 + r * 0.236
    k.box(x, y, 0.201, span, 0.059, 0.163, '#47372f')
    k.box(x, y - 0.022, 0.284, span, 0.016, 0.006, '!#e0ba7f')
    for (let i = 0; i < 5; i++) {
      const u = x + (i - 2) * span * 0.197
      const metal = (r + i) % 2 === 1 ? 'metal:#d8a970' : '#231f22'
      k.box(u, y + 0.046, 0.223, 0.178, 0.038, 0.099, '#cdbda9')
      for (const side of [-1, 1]) {
        const cx = u + side * 0.038
        for (let n = 0; n < 10; n++) {
          const a = (n * Math.PI) / 5,
            b = a + Math.PI / 5
          k.rod(
            cx + 0.031 * Math.cos(a),
            y + 0.096 + 0.023 * Math.sin(a),
            0.261,
            cx + 0.031 * Math.cos(b),
            y + 0.096 + 0.023 * Math.sin(b),
            0.261,
            0.0033,
            metal,
            5
          )
        }
        k.rod(cx + 0.031 * side, y + 0.099, 0.26, cx + 0.026 * side, y + 0.09, 0.172, 0.0034, metal, 5)
      }
      k.rod(u - 0.01, y + 0.103, 0.261, u + 0.01, y + 0.103, 0.261, 0.0034, metal, 5)
    }
  }
}

const shopBays = [0, 0.208, 0.393, 0.584, 0.785, 1]
// Keep the aisles visible between Superdrug's two sets of doors. The
// front cases still carry the individually labelled packs and bottles.
function pharmacyFloor(k: Kit, w: number) {
  const white = '#ece9e4'
  const pink = '#bf3871'
  const stock = ['#e5bcce', '#95846c', '#477786', '#b35478', '#c0ced6', '#4e5352', '#ceb770']
  k.at(w / 2, 0.085, 0.066, 0, () => lining(k, w - 0.066, 2.628, 6.351, white, '#bcb4a6'))
  k.at(2.357, 0.085, -4.732, 0, () => counter(k, 4.013, '#659849', white))
  k.sign(2.339, 2.103, -6.221, 3.236, 0.552, '✚ pharmacy', white, '#528144')
  for (const [i, x] of [5.995, 8.765, 11.535, 14.305].entries()) {
    k.at(x, 0.085, -6.021, 0, () => shelves(k, 2.742, i % 2 ? paint : white, stock, 5))
    k.box(x, 2.279, -5.971, 2.742, 0.195, 0.417, i % 2 ? paint : pink)
    k.box(x, 2.173, -5.78, 2.621, 0.027, 0.064, 'light:#fff8df')
  }
  // The optician end is visible obliquely through the right-hand
  // doors. Face the makeup testers into the aisle along that wall.
  k.at(w - 0.297, 0.085, -2.764, -Math.PI / 2, () => {
    for (const u of [-1.476, 0, 1.476]) {
      k.box(u, 1.003, -0.149, 1.438, 2.006, 0.107, paint)
      k.box(u, 0.333, 0.023, 1.438, 0.666, 0.441, paint)
      k.box(u, 1.952, 0.016, 1.438, 0.121, 0.348, pink)
      panel(k, u, 1.904, 0.193, 1.357, 0.021, 'light:#fff8df')
      for (let r = 0; r < 4; r++) {
        const y = 0.663 + r * 0.312
        k.box(u, y, 0.04, 1.424, 0.045, 0.336, white)
        for (let j = 0; j < 7; j++) {
          const x = u + (j - 3) * 0.192
          const tint = stock[(j + 2 * r) % stock.length]
          const h = r < 2 ? 0.156 : 0.204
          k.box(x, y + h / 2 + 0.023, 0.075, 0.164, h, 0.141, tint)
          panel(k, x, y + h, 0.148, 0.136, 0.032, white)
          panel(k, x, y, 0.211, 0.076, 0.031, pink)
        }
      }
    }
  })
  for (const [i, x] of [1.829, 6.858, 9.175, 11.517].entries()) {
    const z = -2.538 - (i % 2) * 0.379
    k.box(x, 0.18, z, 1.14, 0.19, 2.639, paint)
    k.box(x, 0.851, z, 0.067, 1.209, 2.577, white)
    for (let r = 0; r < 4; r++) {
      const y = 0.285 + r * 0.308
      k.box(x, y, z, 1.093, 0.035, 2.633, white)
      k.box(x, y, z + 1.309, 1.086, 0.046, 0.036, i % 2 ? pink : paint)
      for (let j = 0; j < 4; j++) {
        const u = x + (j - 1.5) * 0.248
        const c = stock[(j + 2 * r + i) % stock.length]
        const h = 0.164 + ((i + r + j) % 3) * 0.028
        k.box(u, y + h / 2 + 0.018, z + 1.132, 0.198, h, 0.236, c)
        k.box(u, y + 0.118, z + 1.253, 0.151, 0.049, 0.011, white)
        k.box(x, y + h / 2 + 0.018, z + 0.674 - j * 0.533, 0.987, h, 0.476, c)
      }
    }
    k.box(x, 1.446, z, 1.157, 0.128, 2.649, i % 2 ? pink : paint)
  }
}

function pharmacy(k: Kit, w: number) {
  pharmacyFloor(k, w)
  k.box(w / 2, 3.409, 0.113, w, 0.627, 0.387, '#201e21')
  for (const y of [3.065, 3.75, 3.832]) k.box(w / 2, y, 0.209, w, 0.085, 0.347, '#29282a')
  k.box(w / 2, 2.834, 0.118, w, 0.44, 0.317, '#e6ded1')
  for (let i = 0; i < shopBays.length - 1; i++) {
    const x0 = w * shopBays[i],
      x1 = w * shopBays[i + 1],
      x = (x0 + x1) / 2,
      s = x1 - x0
    const door = i === 1 || i === 4
    if (!door) {
      k.box(x, 0.181, 0.167, s, 0.327, 0.321, '#28282b')
      for (const side of [-1, 1])
        k.box(x + side * (s / 2 - 0.136), 1.176, 0.159, 0.036, 1.714, 0.123, alabaster)
      // Street-facing display cases with product and shelf edges at different depths.
      for (let shelf = 0; shelf < 5; shelf++) {
        const y = 0.405 + shelf * 0.312
        k.box(x, y, 0.223, s - 0.14, 0.032, 0.159, shelf % 2 ? '#dbd5d0' : '#ede7e2')
        for (let j = 0; j < 12; j++) {
          const t = Math.floor(j / 3) + shelf * 4 + i
          const c = ['#324b75', '#f6e7d4', '#af6587', '#dbdcc5', '#59989c', '#b79a7d', '#e5dbda'][t % 7]
          const u = x + ((j - 5.5) * (s - 0.42)) / 12
          const h = 0.167 + 0.031 * (t % 4)
          k.box(u, y + h / 2 + 0.019, 0.212, 0.112, h, 0.11, c)
          panel(k, u, y + 0.074, 0.272, 0.104, 0.046, '#f0eadd')
          for (const v of [0.068, 0.08]) panel(k, u, y + v, 0.279, 0.058, 0.004, '#6e6570')
          if (t % 2) k.box(u, y + h + 0.034, 0.218, 0.086, 0.034, 0.074, '#303336')
        }
      }
    } else {
      k.box(x, 0.029, 0.203, s, 0.04, 0.5, 'stone:#747371')
      for (const dx of [-0.035, 0.035]) {
        k.box(x + dx, 1.329, 0.214, 0.037, 2.6, 0.1, 'metal:#c7bcab')
        k.rod(x + dx * 5.1, 0.798, 0.308, x + dx * 5.1, 1.535, 0.308, 0.021, 'metal:#dfdacf')
      }
      k.box(x, 1.231, 0.259, s, 0.063, 0.074, '#a6a29c')
    }
    k.box(x, 2.575, 0.217, s, 0.104, 0.26, '#b7afa3')
    k.box(x, 2.522, 0.237, s - 0.28, 0.017, 0.058, '!#fff6d6')
  }
  for (const f of shopBays) {
    const x = f * w
    k.box(x, 1.537, 0.174, 0.237, 3.052, 0.321, alabaster)
    k.box(x, 0.208, 0.169, 0.26, 0.412, 0.397, '#2f2c2d')
  }
  // The narrow green pharmacy panel stands immediately beside the
  // optician on Sidney Street (John Sutton, Geograph 7939466).
  k.box(w - 0.414, 1.455, 0.227, 0.542, 2.157, 0.056, '#78ae41')
  k.box(w - 0.414, 2.061, 0.262, 0.344, 0.103, 0.014, '#f8f6dd')
  k.box(w - 0.414, 2.061, 0.263, 0.103, 0.344, 0.016, '#f8f6dd')
  const x = w * 0.752
  k.rod(x, 4.68, 0.1, x, 4.68, 1.207, 0.032, paint)
  k.rod(x, 4.39, 0.16, x, 4.68, 1.122, 0.022, paint)
  for (const d of [0.535, 1.06]) k.rod(x, 4.68, d, x, 4.494, d, 0.014, paint)
  k.box(x, 4.013, 0.8, 0.108, 0.992, 0.815, '#282728')
}

// A projecting roundel is visible from both ends of the street in the
// shop photograph. Use the same strokes on each outward-facing disc.
function roundel(x: number, z: number, yaw: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 384
  const c = canvas.getContext('2d')!
  c.translate(192, 192)
  c.fillStyle = '#f6f4e9'
  c.fillRect(-192, -192, 384, 384)
  c.fillStyle = c.strokeStyle = '#212636'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold 32px Georgia'
  for (const [word, direction] of [
    ['OPTICIANS', 1],
    ['DAVID CLULOW', -1],
  ] as const) {
    for (let i = 0; i < word.length; i++) {
      c.save()
      c.rotate(direction * (i - (word.length - 1) * 0.5) * 0.207)
      c.fillText(word[i], 0, -direction * 147)
      c.restore()
    }
  }
  c.lineWidth = 6
  for (const dx of [-56, 56]) {
    c.beginPath()
    c.ellipse(dx, 2, 44, 38, 0, 0, Math.PI * 2)
    c.stroke()
  }
  c.beginPath()
  c.arc(0, 6, 14, -Math.PI, 0)
  c.stroke()
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  const mat = new T.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0x58534a, roughness: 0.39 })
  const wall = new T.Group()
  wall.position.set(x, 0, z)
  wall.rotation.y = yaw
  for (const side of [-1, 1]) {
    const mesh = new T.Mesh(new T.CircleGeometry(0.318, 40), mat)
    mesh.rotation.y = (side * Math.PI) / 2
    mesh.position.set(side * 0.067, 3.066, 0.902)
    wall.add(mesh)
  }
  return wall
}

function labelSheet(c: CanvasRenderingContext2D, scale: number) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#1e2530'
  c.fillRect(0, 0, 2048, 320)
  c.shadowColor = '#080a10'
  c.shadowBlur = 6 * scale
  c.shadowOffsetY = 8 * scale
  c.font = 'bold 142px Georgia,serif'
  const brass = c.createLinearGradient(0, 96, 0, 232)
  brass.addColorStop(0, '#fff7d3')
  brass.addColorStop(0.57, '#d3ac64')
  brass.addColorStop(1, '#f5d299')
  c.fillStyle = brass
  c.fillText('David Clulow', 702, 164, 838)
  c.font = 'bold 80px Georgia,serif'
  c.fillStyle = '#a8d1cf'
  c.fillText('O P T I C I A N S', 1503, 184, 574)
  c.fillStyle = '#221f22'
  c.fillRect(0, 320, 2048, 384)
  c.font = 'italic 206px "Segoe Script", cursive'
  c.fillStyle = '#fefbf7'
  c.fillText('Superdrug', 934, 520, 1692)
  c.lineWidth = 9
  c.strokeStyle = '#faf8f1'
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2,
      r = i % 2 ? 39 : 79
    c.lineTo(1712 + r * Math.cos(a), 517 + r * Math.sin(a))
  }
  c.closePath()
  c.stroke()
  c.shadowColor = 'transparent'
  c.fillStyle = '#77b44e'
  c.fillRect(0, 704, 256, 320)
  c.fillStyle = '#fff'
  c.fillRect(100, 802, 56, 163)
  c.fillRect(45, 856, 165, 56)
  c.font = 'bold 33px Arial'
  c.fillText('PHARMACY', 128, 753)
  c.fillStyle = '#f1eadd'
  c.fillRect(256, 704, 1792, 320)
  c.fillStyle = '#659849'
  c.font = '219px "Segoe UI",sans-serif'
  c.fillText('✚ pharmacy', 1145, 862)
}

// Project the corresponding opposite frontage into the window along the
// reflected eye ray. Display stock and the reflection have different parallax.
// Reuse the two opposite elevations from NorthSidney. The closer, more
// oblique passage needs a weaker reflection to keep the stock visible.
function glazing(geometry: T.BufferGeometry, lane: boolean) {
  const opposite = sidneyPhotos.get(lane ? '/sidney-north/market-passage.jpg' : '/sidney-north/books.jpg')
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      opposite: { value: opposite },
      distanceToWall: { value: lane ? 4.42 : 9.4 },
      oppositeLevel: { value: buildingLevel(lane ? 'w1288648590' : 'w135595983') },
      night: nightGlow,
    },
    vertexShader: `
      varying vec3 at,n;
      void main(){
        at=(modelMatrix*vec4(position,1.)).xyz;
        n=normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
      }`,
    fragmentShader: `
      uniform sampler2D opposite;
      uniform float distanceToWall,oppositeLevel,night;
      varying vec3 at,n;
      void main(){
        vec3 ray=reflect(normalize(at-cameraPosition),n);
        float incidence=max(.075,dot(ray,n));
        vec3 q=at+ray*distanceToWall/incidence;
        q.y-=oppositeLevel;
        bool passage=distanceToWall<6.;
        float x=passage ? dot(q.xz-vec2(178.13,-272.75),vec2(.922,-.382)) : dot(q.xz-vec2(212.12,-267.60),vec2(.335,.942));
        // Beyond the bookshop reflect the adjacent wall, avoiding repeated shop signs.
        vec2 st=vec2(x/16.,.23+q.y*.086);
        float outside=1.-smoothstep(-.09,.035,st.x)+smoothstep(.968,1.11,st.x);
        st.y+=.4*outside;
        st=1.-abs(mod(st,2.)-1.);
        vec3 reflected=texture2D(opposite,st).rgb;
        float sky=smoothstep(8.6,14.,q.y);
        vec3 color=mix(reflected,vec3(.71,.83,1.1),sky);
        color=mix(color,vec3(.24,.21,.18),1.-smoothstep(-2.,.1,q.y));
        float fresnel=.087+.58*pow(clamp(1.-incidence,0.,1.),3.);
        if(passage) fresnel*=.56;
        gl_FragColor=vec4((color+.024)*(1.-night*.73),fresnel);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  trackReflection(mat, opposite)
  return new T.Mesh(geometry, mat)
}

const rect = [0, 0, 1, 0, 1, 1, 0, 1] as const
function street(start: Vec2, corner: Vec2) {
  const front: Wall = [start, corner],
    lane: Wall = [corner, rear]
  const W = length(start, corner),
    L = length(corner, rear),
    g = W - widthOfOptician
  const root = build((k) => {
    k.at(start[0], 0, start[1], yawOf(...front), () => {
      upperFloors(k, W)
      pharmacy(k, g)
      k.at(g, 0, 0, 0, () => {
        opticalRoom(k, widthOfOptician, yawOf(...lane) - yawOf(...front))
        optician(k, widthOfOptician)
      })
    })
    k.at(corner[0], 0, corner[1], yawOf(...lane), () => passage(k, L))
  })

  const boards = new Panels(2048, 1024)
  const gold: [number, number, number, number, number, number, number, number] = [
    8, 6, 2040, 6, 2040, 313, 8, 313,
  ]
  boards.patch(front, (g + 0.24) / W, 1 - 0.24 / W, 3.116, 3.698, gold, 0.312)
  // Continue the same paint right along the fascia without stretching
  // the small centred lettering to fill the whole board.
  const blank: typeof gold = [8, 6, 143, 6, 143, 313, 8, 313]
  boards.patch(lane, 0.102 / L, 2.23 / L, 3.103, 3.706, blank, 0.313)
  boards.patch(lane, 2.23 / L, 6.29 / L, 3.103, 3.706, gold, 0.313)
  boards.patch(lane, 6.29 / L, 8.694 / L, 3.103, 3.706, blank, 0.313)
  for (const u of [0.222, 0.731])
    boards.patch(
      front,
      (g * u - 1.991) / W,
      (g * u + 1.991) / W,
      3.122,
      3.718,
      [6, 326, 2042, 326, 2042, 697, 6, 697],
      0.312
    )
  boards.patch(front, 0.012, (g * 0.197) / W, 2.636, 3.012, [264, 712, 2040, 712, 2040, 1017, 264, 1017], 0.281)
  const point = (x: number, z: number): Vec2 => [
    start[0] + ((corner[0] - start[0]) * x - (corner[1] - start[1]) * z) / W,
    start[1] + ((corner[1] - start[1]) * x + (corner[0] - start[0]) * z) / W,
  ]
  for (const side of [-1, 1]) {
    const x = g * 0.752 + 0.057 * side
    boards.patch(
      [point(x, 0.8 + 0.383 * side), point(x, 0.8 - 0.383 * side)],
      0,
      1,
      3.555,
      4.482,
      [7, 711, 249, 711, 249, 1016, 7, 1016],
      0
    )
  }
  const [x, z] = point(g, 0)
  root.add(roundel(x, z, yawOf(...front)))
  const { map, onBeforeRender } = boards.paint(labelSheet)
  const signs = new T.MeshStandardMaterial({
    map,
    emissiveMap: map,
    emissive: 0xcccccc,
    emissiveIntensity: 0.68,
    roughness: 0.44,
  })
  signs.onBeforeRender = onBeforeRender
  root.add(new T.Mesh(boards.geometry(), signs))

  const f = (u: number) => (g + u * widthOfOptician) / W
  const glass = new Panels(1, 1)
  for (let i = 0; i < shopBays.length - 1; i++) {
    const door = i === 1 || i === 4
    glass.patch(
      front,
      (shopBays[i] * g + 0.118) / W,
      (shopBays[i + 1] * g - 0.118) / W,
      door ? 0.105 : 0.343,
      2.52,
      [...rect],
      door ? 0.195 : 0.304
    )
  }
  glass.patch(front, f(0.011), f(0.342), 0.455, 2.965, [...rect], 0.301)
  glass.patch(front, f(0.342), f(0.658), 0.214, 2.965, [...rect], 0.123)
  glass.patch(front, f(0.658), f(0.989), 0.455, 2.965, [...rect], 0.301)
  const side = new Panels(1, 1)
  side.patch(lane, 0.106 / L, 8.69 / L, 0.44, 2.946, [...rect], 0.265)
  root.add(glazing(glass.geometry(), false), glazing(side.geometry(), true))
  return root
}

export function MarketPassage({ start: [x, z], corner: [a, b] }: { start: Vec2; corner: Vec2 }) {
  const model = useMemo(() => street([x, z], [a, b]), [x, z, a, b])
  useEffect(() => () => disposeGroup(model), [model])
  return <primitive object={model} />
}
