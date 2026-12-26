import type { Kit } from '../kit'
import { panel, reveal } from '../regional/westCambridgeLabs'
import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// Henry Rose Interiors, Cherry Hinton Road. Retain the two-storey red
// brick shell and flat roof described by the council in January 2023.
// There is a separate stair entry beside the showroom and two independent
// balconies at the back. See the site record for sources and uncertainties.

const frame = 'enamel:#323a3c'
const trim = 'enamel:#e5e4dd'
const stone = 'portland:#cfc5b1'
const brass = 'metal:#bda276'
const steel = 'metal:#b1b2ae'

function casement(k: Kit, x: number, y: number, w: number, h: number) {
  reveal(k, x, y, 0.018, w, h, 0.075, trim, 'glass:#40505c')
  k.box(x, y - h / 2 - 0.069, 0.076, w + 0.21, 0.112, 0.2, stone)
  k.box(x, y + h / 2 + 0.092, 0.039, w + 0.2, 0.16, 0.112, 'brick:#874734')
  for (const s of [-1, 1]) {
    k.box(x + s * w * 0.235, y, 0.062, 0.054, h - 0.07, 0.074, trim)
  }
  panel(k, x, y + h * 0.22, 0.102, w - 0.1, 0.052, trim)
}

// A short run of sample cupboards behind each sheet of plate glass.
// Pulls and the projecting worktop sit in front of the drawer faces.
// The second display has a sink and tap, the first has a built-in oven.
function display(k: Kit, x: number, sink: boolean) {
  const wood = sink ? 'matte:#aa7955' : 'matte:#4f6462'
  const worktop = sink ? 'portland:#c6c3b4' : 'portland:#e5ddcf'
  const width = 5.7
  panel(k, x, 1.51, 0.014, width, 2.49, 'matte:#383535')
  panel(k, x, 1.53, 0.028, width - 0.22, 1.6, sink ? 'matte:#685e55' : 'matte:#726a60')
  panel(k, x, 0.72, 0.056, width - 0.26, 0.87, 'matte:#2e302e')
  for (let i = -3; i <= 3; i++) {
    const u = x + i * 0.758
    if (!sink && !i) {
      k.box(u, 0.798, 0.102, 0.74, 0.72, 0.069, steel)
      panel(k, u, 0.75, 0.15, 0.66, 0.51, 'glass:#23282b')
      k.box(u, 0.98, 0.174, 0.58, 0.034, 0.048, steel)
      for (const s of [-1, 1]) panel(k, u + s * 0.245, 1.09, 0.145, 0.072, 0.048, frame)
    } else {
      panel(k, u, 0.774, 0.096, 0.741, 0.73, wood)
      panel(k, u, 0.93, 0.103, 0.737, 0.016, 'matte:#443e39')
      k.box(u, 1.037, 0.123, 0.24, 0.027, 0.051, sink ? steel : brass)
    }
    if (Math.abs(i) > 1) {
      k.box(u, 2.14, 0.08, 0.733, 0.708, 0.082, sink ? 'matte:#dacbb5' : wood)
      panel(k, u + Math.sign(i) * 0.3, 1.94, 0.131, 0.024, 0.163, brass)
    }
  }
  k.box(x, 1.182, 0.126, width - 0.19, 0.07, 0.195, worktop)
  if (sink) {
    k.box(x, 1.232, 0.136, 0.91, 0.047, 0.13, steel)
    k.box(x + 0.25, 1.412, 0.127, 0.036, 0.39, 0.039, steel)
    k.box(x + 0.121, 1.61, 0.127, 0.296, 0.035, 0.04, steel)
    k.box(x - 0.01, 1.584, 0.127, 0.036, 0.093, 0.04, steel)
    k.box(x, 2.05, 0.079, 1.67, 0.059, 0.14, wood)
  } else {
    k.box(x, 2.196, 0.067, 0.46, 0.89, 0.062, steel)
    k.box(x, 1.855, 0.103, 1.18, 0.162, 0.15, frame)
    panel(k, x, 1.792, 0.19, 0.92, 0.025, '#f3dfb4')
  }
  panel(k, x, 1.51, 0.25, width, 2.49, 'plateGlass:#a1bac2')
  k.box(x, 0.113, 0.121, width, 0.309, 0.286, frame)
  k.box(x, 0.276, 0.169, width + 0.04, 0.069, 0.254, 'enamel:#465052')
  for (const i of [-3, -1, 1, 3]) k.box(x + (i * width) / 6, 1.5, 0.235, 0.062, 2.457, 0.116, frame)
  k.box(x, 2.466, 0.249, width, 0.047, 0.076, frame)
}

function showroom(k: Kit, w: number) {
  display(k, -4.63, false)
  display(k, 3.11, true)
  const door = -0.76
  k.box(door, 1.366, 0.062, 1.81, 2.76, 0.132, frame)
  for (const s of [-1, 1]) {
    panel(k, door + s * 0.425, 1.207, 0.146, 0.764, 2.1, 'glass:#34424a')
    k.box(door + s * 0.115, 1.118, 0.191, 0.031, 0.77, 0.069, brass)
    panel(k, door + s * 0.427, 1.591, 0.158, 0.76, 0.025, '#cad0c9')
  }
  panel(k, door, 2.541, 0.151, 1.658, 0.322, 'glass:#46565c')
  k.box(door, 0.038, 0.146, 1.87, 0.083, 0.283, stone)
  k.box(door, 2.97, 0.131, 13.5, 0.495, 0.298, frame)
  k.box(door, 3.23, 0.151, 13.6, 0.049, 0.338, 'metal:#8f8c81')
  // Trading name in plain type. The exact fascia and lettering are unknown.
  k.sign(door, 2.965, 0.291, 4.96, 0.384, 'Henry Rose Interiors', '#323a3c', '#f0eadd')
  const stair = w / 2 - 0.974
  reveal(k, stair, 1.27, 0.029, 1.21, 2.52, 0.079, trim, 'enamel:#445053')
  panel(k, stair, 1.552, 0.07, 0.869, 1.05, 'glass:#495c65')
  panel(k, stair, 2.288, 0.07, 1.034, 0.282, 'glass:#485a62')
  k.box(stair + 0.419, 0.898, 0.077, 0.092, 0.054, 0.09, brass)
  k.box(stair, 0.693, 0.058, 0.29, 0.062, 0.041, brass)
  k.box(stair, 0.049, 0.095, 1.35, 0.093, 0.243, stone)
  for (const s of [-1, 1]) {
    casement(k, s * 5.71, 4.599, 2.39, 1.49)
    casement(k, s * 2.17, 4.599, 2.14, 1.49)
    k.box(s * (w / 2 - 0.122), 4.689, 0.049, 0.262, 2.92, 0.118, 'brick:#914d3a')
  }
  k.box(0, 5.942, 0.07, w + 0.056, 0.137, 0.149, stone)
}

function balconies(k: Kit) {
  for (const s of [-1, 1]) {
    const x = s * 2.23
    reveal(k, x, 4.291, 0.019, 1.68, 2.16, 0.074, trim, 'glass:#47515a')
    k.box(x, 4.285, 0.071, 0.062, 2.06, 0.061, trim)
    k.box(x, 3.126, 0.153, 2.62, 0.133, 0.399, stone)
    k.box(x, 4.196, 0.325, 2.61, 0.055, 0.05, frame)
    for (let i = -6; i <= 6; i++) k.box(x + i * 0.211, 3.687, 0.325, 0.024, 1.017, 0.031, frame)
    for (const end of [-1, 1]) k.box(x + end * 1.269, 4.196, 0.168, 0.041, 0.055, 0.334, frame)
    casement(k, x, 1.754, 1.6, 1.09)
  }
  k.box(0, 2.975, 0.086, 0.105, 6.012, 0.11, 'metal:#4c4a44')
}

const detail: BuildingDetail = {
  id: 'w172294623',
  name: 'Henry Rose Interiors',
  view: [2035.12, 1826.5, 2032.05, 1835.1, 3.55],
  wall: 'brick:#a75d47',
  roof: 'felt:#555356',
  eaves: 6.4,
  roofRise: 0,
  facade(k, { a, w, h }) {
    k.box(0, h + 0.071, -0.024, w + 0.062, 0.167, 0.259, stone)
    if (near(a, 2039.7, 1837)) showroom(k, w)
    else if (near(a, 2024.6, 1846.9)) balconies(k)
    else if (near(a, 2025.9, 1841.6) || near(a, 2033.4, 1849.1)) {
      casement(k, 0, 4.47, 1.93, 1.26)
      casement(k, 0, 1.98, 1.57, 0.68)
      k.box(w / 2 - 0.271, 3.14, 0.087, 0.094, 6.34, 0.114, 'metal:#474543')
    }
    // The neighbouring shops meet both end walls of the main range.
    return true
  },
}

export default detail
