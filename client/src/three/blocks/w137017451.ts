import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import type { Vec2 } from '../../geo'
import { panel } from '../wallPanel'
import { laneFooting } from './caiusLane'
import { archedHead, gable, hopper, midpoint, onEdge, pitch } from './caiusCourts'

// The clock (30 August 2000) and Waterhouse apse (11 September 2000).
// https://www.cambridge2000.com/cambridge2000/html/0008/P8302288.html
// https://www.cambridge2000.com/cambridge2000/html/0009/P9112475.html
const ashlar = 'stone:#bda37d'
const limestone = 'portland:#d5c6aa'
const pale = 'portland:#e1d7c2'
const bronze = 'metal:#414349'
const slate = 'slate:#847f73'
const glass = 'leaded:#485061'
const parapet = 8.92

function blindPanel(k: Kit, x: number, width: number, z: number) {
  panel(k, x, 8.23, z + 0.015, width, 0.92, 'stone:#b7a78c')
  panel(k, x, 8.624, z + 0.02, width, 0.084, '#796954')
  for (const side of [-1, 1]) k.box(x + (side * width) / 2, 8.23, z + 0.039, 0.089, 1.07, 0.13, pale)
  k.box(x, 8.74, z + 0.045, width + 0.16, 0.12, 0.187, limestone)
  k.box(x, 7.76, z + 0.04, width + 0.095, 0.095, 0.129, limestone)
}

function chapelLight(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    // Three round heads under a shallow containing arch. Only the centre
    // light rises to the crown. The others stop below the two spandrels.
    panel(k, 0, 4.22, 0.022, 2.42, 3.5, '#47382e')
    archedHead(k, 0, 5.97, 0.022, 1.21, 0.41, 0.078, limestone, '#47382e')
    for (let i = -1; i <= 1; i++) {
      const u = 0.69 * i,
        top = i === 0 ? 5.93 : 5.805
      panel(k, u, (2.64 + top) / 2, 0.04, 0.582, top - 2.64, glass)
      archedHead(k, u, top, 0.04, 0.291, 0.292, 0.069, ashlar, glass)
      panel(k, u, 4.357, 0.051, 0.022, 3.446, '#686461')
    }
    for (const y of [3.31, 4.04, 4.72, 5.44]) panel(k, 0, y, 0.052, 1.963, 0.03, '#756964')
    for (const side of [-1, 1]) {
      k.box(side * 0.345, 4.24, 0.086, 0.103, 3.33, 0.12, ashlar)
      k.box(side * 1.068, 4.237, 0.077, 0.151, 3.31, 0.143, 'stone:#897050')
      k.box(side * 1.207, 4.209, 0.092, 0.131, 3.55, 0.215, limestone)
    }
    k.box(0, 2.547, 0.089, 2.466, 0.203, 0.266, pale, 0.21)
    blindPanel(k, 0, 2.03, 0)
  })
}

function belfry(k: Kit) {
  const lead = 'metal:#6d6c66'
  // The clock chamber is corbelled out from the west pier.
  k.cyl(0, 6.373, -0.196, 0.751, 0.442, 1.497, ashlar, 8)
  k.cyl(0, 7.243, -0.084, 1.112, 0.738, 0.433, ashlar, 8)
  k.cyl(0, 7.475, 0, 1.18, 1.18, 0.171, limestone, 8)
  k.cyl(0, 8.243, 0, 1.15, 1.15, 1.404, limestone, 8)
  k.cyl(0, 8.994, 0, 1.187, 1.187, 0.142, pale, 8)
  k.cyl(0, 9.191, 0, 1.054, 1.054, 0.283, limestone, 16)
  // The dial faces south, toward Caius Court.
  k.box(0, 8.23, 1.078, 1.021, 1.057, 0.229, pale)
  k.box(0, 8.23, 1.201, 0.862, 0.862, 0.047, '#657578')
  k.cyl(0, 8.23, 1.235, 0.421, 0.421, 0.039, '#e4eadc', 24, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const t = (i * Math.PI) / 6
    k.box(0.357 * Math.sin(t), 8.23 + 0.357 * Math.cos(t), 1.266, 0.041, 0.087, 0.022, bronze, 0, 0, -t)
  }
  k.rod(0, 8.23, 1.285, -0.19, 8.356, 1.285, 0.028, bronze)
  k.rod(0, 8.23, 1.285, 0.33, 8.3, 1.285, 0.021, bronze)
  // Open arcade around a hanging bell, with the dome built in diminishing rings.
  for (let i = 0; i < 8; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      k.box(0.342, 10.06, 0.824, 0.21, 1.512, 0.27, limestone, 0, Math.PI / 8)
      for (const y of [9.394, 10.723]) k.box(0.342, y, 0.824, 0.279, 0.154, 0.319, pale, 0, Math.PI / 8)
      archedHead(k, 0, 10.752, 0.976, 0.236, 0.27, 0.121, limestone)
    })
  }
  k.box(0, 10.895, 0, 0.116, 0.497, 0.134, bronze)
  k.cyl(0, 10.341, 0, 0.175, 0.287, 0.617, 'metal:#475c55')
  k.cyl(0, 9.978, 0, 0.287, 0.381, 0.124, 'metal:#40544b')
  k.cyl(0, 11.198, 0, 1.004, 1.004, 0.193, limestone, 16)
  k.cyl(0, 11.459, 0, 1.056, 1.056, 0.33, ashlar, 16)
  k.cyl(0, 11.677, 0, 1.139, 1.139, 0.125, bronze, 16)
  // One continuous skin avoids the internal caps and separate cylinder
  // geometries of stacked, individually tapered rings.
  const dome = (i: number, j: number): [number, number, number] => {
    const angle = (i * Math.PI) / 8,
      latitude = (j * Math.PI) / 8
    const r = Math.cos(latitude)
    return [r * Math.sin(angle), 11.737 + 1.06 * Math.sin(latitude), r * Math.cos(angle)]
  }
  for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 4; j++) {
      const a = dome(i, j),
        b = dome(i + 1, j),
        c = dome(i, j + 1)
      k.tri(a, b, c, lead)
      if (j < 3) k.tri(b, dome(i + 1, j + 1), c, lead)
    }
  }
}

function buttress(k: Kit, x: number, base: number, clock: boolean, falsePier: boolean) {
  k.at(x, 0, 0, 0, () => {
    if (!falsePier) {
      k.box(0, (5.19 + base) / 2, 0.076, 1.031, 5.19 - base, 0.298, pale)
      k.box(0, (0.53 + base) / 2, 0.071, 1.075, 0.53 - base, 0.355, limestone)
      k.box(0, 5.616, 0.142, 1.029, 1.057, 0.29, 'stone:#aa9f8a', -0.205)
    }
    k.box(0, 5.201, 0.126, 1.096, 0.106, 0.421, limestone)
    k.box(0, 6.733, 0.077, 1.044, 1.287, 0.292, clock ? ashlar : limestone)
    k.box(0, 7.463, 0.116, 1.369, 0.196, 0.464, pale)
    if (clock) {
      belfry(k)
    } else {
      k.box(0, 8.234, 0.033, 0.975, 1.373, 0.263, pale)
      blindPanel(k, 0, 0.659, 0.167)
    }
  })
}

function apse(k: Kit, p: Vec2[], h: number) {
  const [x, z] = midpoint(p[7], p[14])
  // The windows follow the curve independently of the seven map chords.
  for (let i = 7; i < 14; i++) {
    const a = p[i],
      b = p[i + 1]
    onEdge(k, a, b, (w) => {
      k.box(0, 0.417, 0.029, w + 0.051, 1.061, 0.16, limestone)
      k.box(0, 0.769, 0.037, w + 0.083, 0.118, 0.249, ashlar)
      k.box(0, 2.36, 0.047, w + 0.115, 0.127, 0.273, limestone)
      k.box(0, h - 0.115, 0.053, w + 0.115, 0.243, 0.292, limestone)
    })
    k.tri([a[0], h, a[1]], [b[0], h, b[1]], [x, 9.794, z], 'slate:#686967', [
      [0, 0],
      [Math.hypot(a[0] - b[0], a[1] - b[1]), 0],
      [0.59, 3.49],
    ])
  }
  const east = Math.atan2(p[7][0] - x, p[7][1] - z)
  for (let i = 0; i < 5; i++) {
    k.at(x, 0, z, east + ((i + 0.5) * Math.PI) / 5, () => {
      k.at(0, 0, 2.889, 0, () => {
        k.box(0, 4.765, -0.192, 1.27, 4.643, 0.394, ashlar)
        panel(k, 0, 4.459, 0.024, 0.908, 3.769, glass)
        archedHead(k, 0, 6.343, 0.024, 0.454, 0.494, 0.098, limestone, glass)
        for (const s of [-1, 1]) k.box(s * 0.514, 4.4, 0.047, 0.127, 3.881, 0.139, limestone)
        k.box(0, 2.479, 0.029, 1.311, 0.173, 0.228, pale, 0.168)
        k.box(0, 7.048, 0.026, 1.336, 0.135, 0.201, limestone)
        for (const y of [3.311, 4.07, 4.852, 5.606, 6.344]) panel(k, 0, y, 0.043, 0.91, 0.025, '#746961')
      })
    })
  }
  for (const i of [2, 3])
    k.at(x, 0, z, east + (i * Math.PI) / 5, () => k.at(0, 0, 2.754, 0, () => hopper(k, 0, 7.42, -0.16)))
}

export default {
  id: 'w137017451',
  name: 'Gonville & Caius · Chapel in the Old Courts',
  view: [-22.225, -203.144, -24.307, -219.855, 5.3],
  wall: ashlar,
  roof: slate,
  roofRise: 0,
  facade(k, face) {
    const { w, z } = face
    if (w < 18) return true
    const north = z < -228
    const base = laneFooting(k, 'w137017451', face)
    const span = north ? 19.74 : w
    // Measure both elevations eastwards from the west wall. On the south
    // side the last 21-foot bay shortens to 17 feet beside the east range.
    const at = (distance: number) => (north ? -1 : 1) * (distance - w / 2)
    const mid = at(span / 2)
    // The courts sit lower than the apse. Step the plinth down with
    // the court paving while keeping the stringcourses level.
    const plinth = Math.min(0.423, base + 0.748)
    k.box(mid, (plinth + base) / 2, 0.027, span, plinth - base, 0.127, limestone)
    k.box(mid, 2.425, 0.047, span, 0.142, 0.193, limestone)
    k.box(mid, 6.708, 0.046, span, 0.118, 0.131, 'stone:#968360')
    k.box(mid, 7.163, 0.087, span, 0.116, 0.228, '#70624d')
    for (let u = 0.119; u < span; u += 0.207) panel(k, at(u), 7.17, 0.215, 0.096, 0.097, limestone)
    k.box(mid, 7.299, 0.091, span, 0.167, 0.31, limestone)
    k.box(mid, 7.517, 0.104, span, 0.256, 0.429, pale)
    for (const u of [3.67, 10.07, north ? 16.47 : 16.04]) chapelLight(k, at(u))
    for (const u of [0.47, 6.87, 13.27, north ? 19.67 : 18.45]) {
      const clock = !north && u < 1,
        falsePier = !north && u > 18
      buttress(k, at(u), base, clock, falsePier)
      const pipe = u < 1 || (!north && !falsePier) ? u + 0.649 : u - 0.655
      if (!clock) hopper(k, at(pipe), 6.539, base)
    }
    return true
  },
  extra(k, { points: p }, h) {
    const west = midpoint(p[0], p[2]),
      east = midpoint(p[6], p[15])
    const split = (p[3][0] - west[0]) / (east[0] - west[0])
    const bend: Vec2 = [p[3][0], west[1] + split * (east[1] - west[1])]
    // Carry the low stone attic over the nave only. The east apse
    // springs below it and keeps its own semi-conical covering.
    for (const [a, b] of [
      [2, 3],
      [3, 6],
      [15, 0],
      [6, 15],
      [0, 2],
    ]) {
      onEdge(k, p[a], p[b], (w) => {
        k.box(0, (h + parapet) / 2 - 0.056, -0.145, w + 0.014, parapet - h + 0.118, 0.29, limestone)
        k.box(0, parapet - 0.069, -0.083, w + 0.078, 0.139, 0.407, 'stone:#a59881')
        if (a === 0 || a === 6) {
          gable(k, w, parapet, 10.8, limestone, pale)
          if (a === 6) {
            k.box(0, 11.171, 0, 0.131, 0.889, 0.178, pale)
            k.box(0, 11.358, 0, 0.586, 0.127, 0.183, pale)
            k.box(0, 10.892, 0, 0.438, 0.184, 0.317, limestone)
          }
        }
      })
    }
    pitch(k, p[2], p[3], west, bend, parapet, 10.8, slate)
    pitch(k, p[3], p[6], bend, east, parapet, 10.8, slate)
    pitch(k, p[15], p[0], east, west, parapet, 10.8, slate)
    k.rod(west[0], 10.8, west[1], east[0], 10.8, east[1], 0.094, limestone, 6)
    apse(k, p, h)
  },
} satisfies BuildingDetail
