import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { flatRoof } from '../regional/bandedWall'
import { threshold, walls } from '../regional/placeParts'
import { table, chair } from '../regional/girtonReading'
import { nanoscienceLab } from './nanoscienceLab'
import type { BuildingDetail } from './types'

// BDP's Nanoscience Centre. Cambridge Architecture 52 (2005), p. 4,
// shows separate ranges joined by a glazed corridor with a door at each end.
// https://www.noguidedbus.com/pdf/CAMBS_ARC_2005_52.pdf#page=4
const graphite = 'metal:#393f41'
const flashing = 'metal:#b9bcb9'
const clear = 'glass:#536f77'
const pane = 'plateGlass:#8fa9ab'
const flank = 'metal:#666f71'

/** Flush glass with the pale transom and a closed pair of leaves. */
function screen(k: Kit, w: number, h: number, floor?: number | 'desks') {
  const n = typeof floor === 'number' ? 2 : Math.max(1, Math.round(w / 1.45))
  if (floor === 'desks') {
    // The last three panes face the desks beside the link.
    const open = (3 * w) / n
    panel(k, -open / 2, h / 2, 0.025, w - open, h - 0.29, clear)
    panel(k, (w - open) / 2, h / 2, 0.025, open, h - 0.29, pane)
  } else panel(k, 0, h / 2, 0.025, w - 0.04, h - 0.29, floor === undefined ? clear : pane)
  for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * (w - 0.07), h / 2, 0.092, 0.065, h, 0.16, flashing)
  if (typeof floor !== 'number') {
    for (const y of [0.23, 2.58, h - 0.22]) k.box(0, y, 0.086, w, 0.09, 0.15, flashing)
    return
  }
  k.box(0, h - 0.062, 0.066, w, 0.196, 0.167, flashing)
  k.box(0, floor + 0.067, 0.054, w, 0.235, 0.143, graphite)
  for (const s of [-1, 1]) {
    k.box(s * 1.044, floor + 1.21, 0.176, 0.077, 2.42, 0.079, graphite)
    k.box(s * 0.521, floor + 0.106, 0.143, 1.042, 0.211, 0.103, graphite)
    k.box(s * 0.16, floor + 1.04, 0.29, 0.038, 0.68, 0.09, flashing)
    for (const y of [0.74, 1.34]) k.box(s * 0.16, floor + y, 0.154, 0.038, 0.042, 0.269, flashing)
    panel(k, s * 0.523, floor + 1.348, 0.16, 0.978, 0.042, '#d1d4cf')
  }
  k.box(0, floor + 2.402, 0.17, w, 0.125, 0.16, graphite)
  k.box(0, floor + 2.57, 0.72, 2.83, 0.13, 1.5, graphite)
  k.box(0, floor - 0.045, 0.35, 2.28, 0.09, 0.72, 'stone:#aaa899')
}

// Visitors attend by arrangement. Engineering places the sign-in screen in
// the entrance lobby. The plan shows the research desks to the east.
// https://www.building-estate-services.eng.cam.ac.uk/department-access-and-opening-hours
function link(k: Kit, y: number) {
  const wall = '#c4c6b6'
  k.box(0, y - 0.069, -1.14, 2.665, 0.138, 2.307, 'honedStone:#969b91')
  k.box(-1.308, y - 0.07, -4.14, 9.344, 0.14, 4.108, 'honedStone:#969b91')
  k.box(0.05, y + 0.021, -0.915, 2.035, 0.041, 1.706, 'matte:#484f52')
  k.box(0.089, 2.13, -8.016, 2.455, 4.271, 0.107, wall)
  k.box(0.089, 1.64, -7.946, 2.208, 1.222, 0.033, clear)
  k.box(0.089, y - 0.069, -7.09, 2.433, 0.138, 2.192, 'honedStone:#969b91')
  for (const z of [-1.12, -3.748, -6.026]) k.box(0.017, 4.248, z, 1.436, 0.085, 0.425, 'light:#e3e0cb')
  // Sign-in display faces the walkway behind the outer doors.
  k.box(1.282, 2.127, -1.79, 0.081, 4.24, 1.093, flashing)
  k.box(1.194, 1.405, -1.735, 0.102, 0.464, 0.724, graphite)
  k.at(1.137, 1.405, -1.735, -Math.PI / 2, () => {
    panel(k, 0, 0, 0, 0.67, 0.412, '#608997')
    panel(k, -0.168, 0.123, 0.012, 0.264, 0.041, '#d3ded6')
  })
  k.box(-5.98, 2.133, -4.214, 0.117, 4.266, 4.18, wall)
  k.box(-3.479, 2.133, -6.176, 5.145, 4.266, 0.118, wall)
  for (const x of [-2.36, -3.96]) {
    k.at(x, y, -3.835, 0, () => {
      table(k, 1.47, 0.793, '#c9ad83', flashing, 0.744)
      k.box(0, 1.089, -0.038, 0.482, 0.333, 0.073, graphite)
      k.box(0, 0.838, -0.038, 0.068, 0.177, 0.072, flashing)
      k.at(0, 0, 0.856, Math.PI, () => chair(k, '#697d70', graphite))
    })
  }
}

const model: BuildingDetail = {
  id: 'w14473066',
  name: 'Nanoscience Centre',
  view: [-1594.9, -648.9, -1601.3, -637.5, 2.35],
  eaves: 4.35,
  roofRise: 3.3,
  wall: graphite,
  mass(k, site) {
    if (site.points.length !== 23) return false
    // Vertex 16 is W054-A. Keep the office and the social pod roofs
    // separate from the lower, raked service wall.
    const ring = site.points.filter((_, i) => i !== 16)
    flatRoof(k, ring.slice(6, 19), 4.35, 'matte:#5d6263')
    flatRoof(k, ring.slice(0, 6), 4.35, 'matte:#5d6263')
    walls(
      k,
      site,
      4.35,
      (face, base, i) => {
        const { w, h } = face
        const edge = i >= 16 ? i + 1 : i
        if (edge === 19) return
        if (edge === 20) {
          k.at(-w / 2, 0, 0, 0, () => nanoscienceLab(k, w, base))
          return
        }
        const pod = edge < 5
        const entrance = edge === 7 || edge === 15
        const cladding = pod ? 'metal:#8c5340' : graphite
        if (entrance) {
          const door = threshold(k, site, face, 0)
          if (edge === 15) link(k, door)
          screen(k, w, h, door)
          return
        }
        if (edge === 13) {
          panel(k, 0, (0.23 + base) / 2, 0, w, 0.23 - base, cladding)
          panel(k, 0, h - 0.112, 0, w, 0.225, cladding)
        } else panel(k, 0, (h + base) / 2, 0, w, h - base, cladding)
        if (edge === 5 || edge === 22 || edge === 10 || edge === 13 || edge === 1) {
          screen(k, w, h, edge === 13 ? 'desks' : undefined)
        } else if (edge === 11 || edge === 12) {
          const n = Math.floor(w / 2.25)
          for (let j = 0; j < n; j++) {
            const x = ((j + 0.5) / n - 0.5) * w
            panel(k, x, 2.13, 0.027, w / n - 0.22, 2.5, clear)
            k.box(x, 2.13, 0.08, 0.06, 2.53, 0.11, flashing)
            k.box(x, 0.85, 0.13, w / n - 0.1, 0.11, 0.29, flashing)
          }
          k.box(0, 3.56, 0.36, w, 0.13, 0.85, flashing)
        } else if (edge === 21) {
          // Keep the existing screened west return.
          const n = Math.round(w / 3.55)
          for (let j = 0; j < n; j++) {
            const x = ((j + 0.5) / n - 0.5) * w
            k.box(x, 2.2, 0.04, w / n - 0.11, 3.7, 0.09, j % 5 === 1 ? flank : 'metal:#494e4d')
            for (let s = 0; s < 9; s++) panel(k, x, 1.14 + s * 0.255, 0.093, w / n - 0.2, 0.064, graphite)
          }
        }
        if (edge !== 21) k.box(0, h, 0, w + 0.02, 0.15, 0.28, flashing)
      },
      ring
    )
    return true
  },
}
export default model
