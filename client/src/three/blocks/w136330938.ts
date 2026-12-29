import type { BuildingDetail, Elevation } from './types'
import { terrain, type Kit } from '../kit'
import { streetThreshold } from '../coreFrontage'
import { buildingLevel, wallFooting } from '../foundations'
import { sheet } from '../regional/placeParts'
import { masonry, opening, panel, type Opening } from './botolphMasonry'
import { collegeGlazing } from './collegeGlazing'
import { drain } from './garretWindows'
import { near } from './regionalDetails'
import { sash } from './trumpingtonSashes'

const id = 'w136330938'

// The cast lane plate and the earlier painted order are separate fittings.
// https://historicengland.org.uk/images-books/photos/item/CHP01/01/0750
// https://www.greatercambridgeplanning.org/media/1512/historic-core-appraisal-2016-laundress-lane.pdf#page=2
function order(k: Kit) {
  const paint = '#232d35',
    white = '#eee8da',
    font = 'Arial,sans-serif'
  const small = { font, weight: 600, border: false, height: 0.894, tracking: 0.054, pixelsPerMetre: 814 }
  k.box(0, 2.374, 0.092, 1.861, 0.463, 0.086, '#343332')
  k.box(0, 2.376, 0.141, 1.822, 0.426, 0.037, paint)
  k.sign(0, 2.474, 0.163, 1.68, 0.153, 'No Thoroughfare', paint, white, 0, {
    ...small,
    smallCaps: true,
    height: 0.987,
  })
  k.sign(0, 2.326, 0.163, 1.73, 0.127, 'For Carriages or Horses', paint, white, 0, {
    ...small,
    smallCaps: true,
    height: 0.974,
  })
  k.sign(-0.484, 2.221, 0.163, 0.666, 0.059, '24th March 1857', paint, white, 0, small)
  k.box(-0.311, 2.857, 0.086, 1.209, 0.147, 0.044, 'metal:#919587')
  k.sign(-0.311, 2.857, 0.112, 1.193, 0.14, 'LAUNDRESS  LANE', '#c6ccc4', '#374947', 0, {
    font: 'Georgia,serif',
    weight: 500,
    border: false,
    tracking: 0.087,
    height: 0.786,
    pixelsPerMetre: 828,
  })
  for (const s of [-1, 1]) {
    k.ball(-0.311 + 0.58 * s, 2.858, 0.117, 0.008, 0.008, 0.006, 'metal:#63655f')
    for (const v of [-1, 1]) k.ball(0.885 * s, 2.375 + 0.173 * v, 0.16, 0.012, 0.012, 0.008, 'metal:#575851')
  }
  k.box(0.244, 1.98, 0.113, 0.274, 0.34, 0.129, 'metal:#22282c')
  k.rod(0.244, 0.27, 0.064, 0.244, 1.913, 0.064, 0.024, '#dad6c9')
  k.box(1.016, 2.409, 0.11, 0.146, 0.303, 0.118, '#bbb4a4')
  k.rod(1.016, 0.287, 0.061, 1.016, 2.313, 0.061, 0.016, '#dad7c8')
}

function whitewash(k: Kit, face: Elevation) {
  const { w, h } = face
  k.box(0, h / 2, 0.005, w, h, 0.094, 'plaster:#efebe2')
  // The painted base dips at the corner and rises towards Silver Street.
  // Short runs let the terrain painter fit both ends of each strip.
  const paint = 'plaster:#625b54'
  if (k.scope !== 'district') k.box(0, 0.138, 0.044, w, 0.279, 0.066, paint)
  else
    terrain(k, () => {
      const ends = [0, 1.25, 3, w * 0.75, w]
      for (let i = 1; i < ends.length; i++) {
        const a = ends[i - 1],
          b = ends[i]
        k.box((a + b - w) / 2, 0.098, 0.044, b - a, 0.359, 0.066, paint)
      }
    })
  // Shallow raked joints remain visible through the limewash at the corner.
  k.at(-w / 2, 0, 0, 0, () => {
    for (let i = 0; i < 44; i++) {
      const y = 0.274 + i * 0.077
      k.box(1.901, y, 0.053, 3.802, 0.005, 0.004, '#c5bfb2')
      for (let j = 0; j < 16; j++)
        k.box(0.091 + 0.231 * j + (i % 2) * 0.116, y + 0.038, 0.053, 0.004, 0.072, 0.003, '#cec8bc')
    }
    // The lane dips between the corner sign and the green door.
    const notice = streetThreshold(k, id, face, 1.198 - w / 2, 0.16)
    const step = streetThreshold(k, id, face, 4.612 - w / 2)
    k.at(1.198, notice, 0, 0, () => order(k))
    k.box(4.612, step + 1.209, 0.068, 1.352, 2.378, 0.083, '#262d26')
    k.box(4.612, step + 1.202, 0.116, 1.161, 2.262, 0.046, '#293e32')
    for (const s of [-1, 1])
      for (const y of [0.554, 1.616, 2.031]) {
        const ht = y < 1 ? 0.864 : 0.297
        k.box(4.612 + s * 0.251, step + y, 0.141, 0.422, ht, 0.032, '#152a1d')
        k.box(4.612 + s * 0.251, step + y, 0.159, 0.349, ht - 0.061, 0.037, '#2d4536')
      }
    k.box(4.179, step + 1.094, 0.197, 0.136, 0.032, 0.093, 'metal:#a69672')
    // Carry the underside into the crossfall at the low jamb.
    const depth = k.scope === 'district' ? 0.08 : 0
    k.box(4.612, step + 0.055 - depth / 2, 0.128, 1.344, 0.083 + depth, 0.257, 'stone:#b3ab98')
  })
  const bays = Math.round(w / 3.18)
  // Keep the six sashes in a single course. Allow 38 cm beneath
  // the projecting stone at the uphill end of the last sill.
  const end = w / 2 - w / (2 * bays) + 0.745
  const lift = Math.max(0, streetThreshold(k, id, face, end, 0.218) - 0.47)
  for (let j = 0; j < bays; j++) {
    const x = w * ((j + 0.5) / bays - 0.5)
    if (j > 1) sash(k, x, 1.732 + lift, 1.223, 1.492)
    for (const y of [4.765, 7.469]) sash(k, x, y, 1.251, 1.473)
  }
  drain(k, w / 2 - 0.159, h)
}

// From Laundress Green the long west wall has ten regular pairs of lights.
// John Sutton, 31 January 2022. https://www.geograph.org.uk/photo/7084412
// The left edge of the May 2026 Mill view confirms pale painted stock,
// rubbed red sills and offset opening lights (client/public/mill-lane/station.jpg).
const blush = 'paintedStock:#dfc6c4',
  chalk = 'paintedStock:#f3f0e9',
  joinery = '#f6f4ee',
  lip = '#884f42',
  reveal = 0.104

function lights(k: Kit, o: Opening, single: boolean, floor: number, bay: number) {
  const { x, w, sill, head } = o,
    y = (sill + head) / 2,
    h = head - sill,
    z = -o.depth,
    top = head - 0.313,
    low = sill + 0.343
  // A few of the lower rooms have a pale or blue blind behind one leaf.
  // Keep a continuous reflection on the paired window elsewhere.
  const tints = ['glass:#414c5a', 'glass:#526374', 'glass:#586166', 'glass:#384550']
  const tint = tints[(bay * 3 + floor) % 4]
  if ((floor === 1 && bay === 9) || (!floor && (bay === 1 || bay === 5))) {
    panel(k, x - w / 4, y, z, w / 2, h, tint, 0.68, 1.29)
    collegeGlazing(k, x + w / 4, y, z, w / 2, h, {
      style: 'sash',
      seed: bay,
      curtain: 'drawn',
      curtainTint: floor ? 'glass:#6695a5' : 'glass:#adada6',
    })
  } else panel(k, x, y, z, w, h, tint, 0.68, 1.29)
  for (const s of [-1, 1]) {
    panel(k, x + s * (w / 2 - 0.038), y, z + 0.032, 0.076, h, joinery)
    panel(k, x, y + s * (h / 2 - 0.039), z + 0.035, w, 0.078, joinery)
  }
  if (single) panel(k, x, top, z + 0.039, w, 0.046, joinery)
  else {
    k.box(x, y, z + 0.038, 0.065, h, 0.057, joinery)
    panel(k, x - w / 4, top, z + 0.044, w / 2, 0.052, joinery)
    if (floor !== 2) panel(k, x + w / 4, low, z + 0.044, w / 2, 0.052, joinery)
  }
  // The white frame sits in the shadow of a slightly raised brick head.
  // The lower reveal is shielded by the projecting earthenware sill.
  panel(k, x, head - 0.032, -0.014, w, 0.064, '#938679')
  k.box(x, head + 0.049, 0.011, w + 0.152, 0.099, 0.044, bay >= 10 ? '#e9e3db' : '#d3b8b6')
  k.box(x, sill - 0.042, -0.016, w + 0.156, 0.084, 0.239, lip)
}

function eaves(k: Kit, w: number, h: number, base: number, pipe: boolean) {
  k.box(0, h - 0.064, 0.015, w + 0.016, 0.139, 0.284, joinery)
  k.box(0, h - 0.014, 0.168, w + 0.027, 0.049, 0.057, '#55524c')
  const n = Math.ceil(w / 0.865)
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    k.box(x, h - 0.18, 0.078, 0.033, 0.028, 0.241, '#b2a597', -0.657)
  }
  if (!pipe) return
  const u = -w / 2 + 0.134
  k.rod(u, base, 0.066, u, h - 0.293, 0.066, 0.058, '#e5ddd6')
  k.rod(u, h - 0.296, 0.066, u, h - 0.096, 0.134, 0.058, joinery)
  for (const y of [0.76, 3.38, 6.12, 8.64]) k.cyl(u, y, 0.066, 0.078, 0.074, 0.074, joinery, 8)
}

// Small wall lights in the horizontal gaps between window courses.
function lamp(k: Kit, x: number, y: number) {
  k.box(x, y, 0.032, 0.152, 0.123, 0.077, '#8b7d74')
  k.box(x, y, 0.146, 0.045, 0.043, 0.208, joinery)
  k.box(x, y - 0.028, 0.274, 0.172, 0.139, 0.116, '#e4ddd0', 0.334)
  k.box(x, y - 0.053, 0.335, 0.148, 0.097, 0.022, '#999184', 0.334)
}

function riverside(k: Kit, face: Elevation) {
  const { a, b, w, h } = face
  let section: 'west' | 'step' | 'short' | 'end'
  if (near(a, -120.04, 244.45)) section = 'west'
  else if (near(a, -112.79, 261.6)) section = 'step'
  else if (near(a, -111.25, 260.78)) section = 'short'
  else if (near(a, -108.17, 267.7)) section = 'end'
  else return false
  const end = section === 'end',
    colour = end ? chalk : blush,
    half = w / 2,
    base = k.scope === 'district' ? wallFooting(a, b, buildingLevel(id), -0.18) : 0,
    holes: Opening[] = []
  // The photograph shows ten pairs without a blank strip. Retain a
  // window on the mapped return, between the two longer runs.
  const centres = end
    ? [-1.564, 0, 1.564]
    : section === 'step'
      ? [half]
      : section === 'west'
        ? [5.1, 7.165, 9.23, 11.295, 13.36, 15.425, 17.49]
        : [1.24, 3.76]
  const first = { west: 0, step: 7, short: 8, end: 10 }[section]
  k.at(0, 0, 0.123, 0, () => {
    for (const [j, u] of centres.entries()) {
      const x = end ? u : u - half
      for (const [i, sill] of [0.568, 3.648, 6.876].entries()) {
        if (end && !i) continue
        const single = end && !u
        const o = opening(
          x,
          single ? 0.66 : section === 'step' ? 1.14 : 1.339,
          sill,
          sill + [1.535, 1.855, 1.451][i],
          reveal
        )
        holes.push(o)
        lights(k, o, single, i, first + j)
      }
    }
    if (end) {
      // The partly screened entrance faces Mill Lane. Its dark return
      // is a shallow recess. The mapped wall remains closed.
      const foot = streetThreshold(k, id, face, 0, 0.17) + 0.037
      holes.push(opening(0, 1.96, foot, 2.327, reveal))
      panel(k, 0, (2.327 + foot) / 2, -reveal, 1.96, 2.327 - foot, '#242821')
      for (const s of [-1, 1]) {
        const u = s * 0.478
        panel(k, u, (2.281 + foot) / 2, -0.082, 0.938, 2.281 - foot, s < 0 ? '#37594b' : '#263d32')
        for (const y of [0.596, 1.666]) panel(k, u, y, -0.07, 0.729, 0.927, s < 0 ? '#2d4a3d' : '#1d2b25')
      }
      k.box(0, 2.387, 0.013, 2.149, 0.118, 0.135, joinery)
    }
    masonry(k, w, base, h, colour, holes, end ? '#e2ddd2' : '#dec5c3')
    eaves(k, w, h, base, section === 'west' || end)
    for (const side of [-1, 1]) {
      const x = side * half
      const u = side < 0 ? -0.134 : 0,
        v = side < 0 ? 0 : -0.134
      sheet(
        k,
        [
          [x, base, u],
          [x, base, v],
          [x, h, v],
          [x, h, u],
        ],
        colour
      )
    }
    if (section === 'west') {
      for (const u of [11.96, 16.42]) lamp(k, u - half, 2.852)
      lamp(k, 15.94 - half, 5.856)
    } else if (section === 'short') {
      lamp(k, 1.933 - half, 2.852)
      lamp(k, 4.754 - half, 5.856)
    }
  })
  return true
}

// Glazed link and two contrasting walls of Laundress Lane.
// https://www.geograph.org.uk/photo/7362969
export default {
  id,
  name: 'Laundress Lane Buildings',
  view: [-99.22, 264.1, -100.87, 265.51, 2.766],
  wall: 'stock:#d3c2ab',
  facade(k, face) {
    if (riverside(k, face)) return true
    const { w, h, z, yaw } = face
    if (!(Math.sin(yaw) > 0.84 || z > 266)) return false
    if (w > 22 && Math.sin(yaw) > 0.92) {
      whitewash(k, face)
      return true
    }
    const narrow = w < 3.4
    const n = Math.max(1, Math.floor(w / 3.034))
    k.box(0, 0.208, 0.044, w, 0.469, 0.133, 'stock:#a89a84')
    k.box(0, h - 0.154, 0.139, w, 0.152, 0.316, 'metal:#40382f')
    for (let i = 0; i < n; i++) {
      const u = w * ((i + 0.5) / n - 0.5)
      if (narrow) {
        k.box(u, 1.152, 0.073, 1.077, 2.318, 0.146, '#344036')
        for (let j = -3; j <= 3; j++) k.box(u + j * 0.14, 1.127, 0.158, 0.129, 2.203, 0.043, '#435143')
        k.box(u, 2.327, 0.132, 1.247, 0.123, 0.235, 'stone:#bcab8e')
        k.box(u + 0.321, 1.084, 0.211, 0.181, 0.032, 0.081, 'metal:#b5a26c')
      } else sash(k, u, 2.092, 1.252, 1.454)
      sash(k, u, 4.956, 1.29, 1.582)
      sash(k, u, 7.702, 1.242, 1.492)
    }
    drain(k, w / 2 - 0.129, h)
    return true
  },
} satisfies BuildingDetail
