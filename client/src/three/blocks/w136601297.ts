import type { Vec2 } from '../../geo'
import { coreFrontage } from '../coreFrontage'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { collegeGlazing } from './collegeGlazing'
import type { BuildingDetail } from './types'

// Ivy Court, north range. The 2016 appraisal shows both directions on
// Pembroke Street. The secondary gate further east belongs to Chimney Court.
// https://www.greatercambridgeplanning.org/media/ekdh5zit/pembroke-street.pdf#page=2
// https://historicengland.org.uk/listing/the-list/list-entry/1087104
const id = 'w136601297'
const brick = 'brick:#b1b8c2'
// N Chadwick, 22 April 2018 and 16 July 2023. The street wall is much
// more variegated than the red shafts above it and the Pitt range to the east.
// https://www.geograph.org.uk/photo/5897643
// https://www.geograph.org.uk/photo/7818439
const street = 'mixedStock:#d7c8a4:#a9987c:0.75'
const trim = 'portland:#e1d1b7'
const worn = 'portland:#a39480'
const lead = 'metal:#454542'
const recess = 0.15

// The stone steps back to the leaded panes. The returned hoods have
// weathered much darker than the inner faces of the jambs.
function lights(k: Kit, x: number, bottom: number, top: number, single = false) {
  const w = single ? 0.64 : 1.38
  const h = top - bottom,
    y = (top + bottom) / 2
  const jamb = top < 3 ? 'portland:#b6ab98' : trim
  const mullion = 0.114
  const span = single ? w : (w - mullion) / 2
  const rows = Math.round(h / 0.31)
  for (let i = 0; i < (single ? 1 : 2); i++) {
    const u = x - w / 2 + i * (span + mullion) + span / 2
    // In the 2018 view the right lights of the eastern first-floor pairs
    // catch a long strip of sky, while the low windows stay in shade.
    const bright = x < 8 && bottom > 3 && top < 7 && i === 1
    collegeGlazing(k, u, y, -0.126, span + 0.004, h, {
      style: 'leaded',
      seed: u * 17 + y * 11,
      cols: 3,
      rows,
      skyRows: bright ? rows : top < 3 ? 0 : 1,
    })
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.066), y, -0.066, 0.134, h, 0.166, jamb)
    k.box(x + s * (w / 2 - 0.018), y, -0.077, 0.04, h, 0.109, worn)
    const end = x + s * (w / 2 + 0.143)
    k.box(end, top - 0.043, 0.055, 0.073, 0.316, 0.092, worn)
    k.box(end, top - 0.195, 0.064, 0.106, 0.068, 0.107, worn)
  }
  if (!single) {
    // Keep the nose behind the jambs so both lights read along the street.
    k.box(x, y, -0.087, mullion, h, 0.12, jamb)
    k.box(x, y, -0.011, 0.057, h, 0.04, trim)
  }
  k.box(x, bottom - 0.066, -0.044, w + 0.297, 0.132, 0.206, jamb)
  k.box(x, top + 0.061, -0.057, w + 0.287, 0.122, 0.183, worn)
  k.box(x, top + 0.116, 0.041, w + 0.365, 0.073, 0.124, 'portland:#766d60')
  k.box(x, top + 0.168, 0.055, w + 0.392, 0.037, 0.153, worn)
}

function dormer(k: Kit, x: number, h: number) {
  const head = h + 1.036
  const rise = 0.822
  k.box(x, h + 0.306, -1.235, 1.633, 1.464, 2.192, brick)
  lights(k, x, h - 0.296, head - 0.124)
  for (const s of [-1, 1]) {
    const z = s === 1 ? 0 : -2.328
    k.tri([x - s * 0.822, head, z], [x + s * 0.822, head, z], [x, head + rise, z], brick)
    k.box(x + s * 0.411, head + rise / 2, -1.118, 1.238, 0.098, 2.5, 'slate:#8e7769', 0, 0, (-s * Math.PI) / 4)
    k.box(x + s * 0.411, head + rise / 2, 0.133, 1.256, 0.127, 0.053, 'metal:#918e86', 0, 0, (-s * Math.PI) / 4)
  }
  k.box(x, head + rise + 0.083, 0.038, 0.111, 0.22, 0.117, trim)
}

function stack(k: Kit, x: number, h: number, rise: number) {
  const top = h + rise
  const red = 'brick:#bb9a8a'
  k.box(x, h + 0.403, -0.418, 1.556, 1.166, 0.902, brick)
  k.box(x, h + 0.93, -0.412, 1.624, 0.135, 0.971, 'brick:#987f76')
  const low = h + 0.957
  k.box(x, (low + top) / 2, -0.438, 1.46, top - low, 0.61, red)
  for (const j of [-1, 0, 1]) {
    const u = x + 0.501 * j
    k.box(u, (low + top) / 2, -0.413, 0.428, top - low, 0.829, red)
    k.box(u, top - 0.08, -0.408, 0.486, 0.127, 0.922, 'brick:#9d8477')
    k.cyl(u, top + 0.253, -0.398, 0.128, 0.128, 0.523, '#975c47', 8)
  }
  k.box(x, top - 0.242, -0.412, 1.541, 0.077, 0.882, red)
}

export default {
  id,
  name: 'Ivy Court north range, Pembroke College',
  // The unqualified Ivy Court is a residential street to the east.
  aliases: ['Ivy Court north range', 'Pembroke Ivy Court', 'Ivy Court, Pembroke College'],
  view: [109.2, 189.6, 104.34, 201.46, 5.35],
  wall: brick,
  roof: 'slate:#a87c67',
  shell(site) {
    // Recess the backing behind the glass. Keep the mapped wall line
    // for the outer brick face, the collision outline and the door search.
    const [west, east, ...court] = site.points
    const yaw = yawOf(east, west)
    const inset = ([x, z]: Vec2): Vec2 => [x - recess * Math.sin(yaw), z - recess * Math.cos(yaw)]
    return { ...site, points: [inset(west), inset(east), ...court] }
  },
  facade(k, face) {
    const { w, h, yaw } = face
    if (w < 10) return true // Plain end walls against the adjoining ranges.
    if (Math.cos(yaw) > 0) return false
    const fit = coreFrontage(k, face, buildingLevel(id), undefined, 0, true)
    const base = fit?.plinth ?? 0
    k.at(-w / 2, 0, recess, 0, () => {
      // Estimated distances from the east corner towards Trumpington Street.
      // The isolated first-floor light has a blind panel below it.
      const narrow = 10.02
      const centres = [1.07, 4.42, 6.74, narrow, 11.79, 16.86, 22.04, 27.49]
      // Both views show much darker courses around the low windows. Keep
      // the wash continuous across the separate panels beside the reveals.
      const wash = (y: number) => 0.42 + 0.58 * Math.min(1, (y - base) / (3.45 - base))
      function skin(left: number, right: number, bottom: number, top: number) {
        const lo = wash(bottom),
          hi = wash(top)
        k.tri([left, bottom, 0], [right, bottom, 0], [right, top, 0], street, undefined, [lo, lo, hi])
        k.tri([left, bottom, 0], [right, top, 0], [left, top, 0], street, undefined, [lo, hi, hi])
      }
      for (const upper of [false, true]) {
        const lo = upper ? 3.45 : base
        const hi = upper ? h - 0.447 : 3.45
        const top = upper ? 6.105 : 2.43
        let from = 0
        for (const x of centres) {
          const single = x === narrow
          if (single && !upper) continue
          const radius = single ? 0.428 : 0.799
          const bottom = upper ? 4.24 : Math.max(0.545, fit?.sill(x - w / 2, 1.38, false) ?? 0)
          skin(from, x - radius, lo, hi)
          skin(x - radius, x + radius, lo, bottom - 0.095)
          skin(x - radius, x + radius, top + 0.094, hi)
          lights(k, x, bottom, top, single)
          from = x + radius
        }
        skin(from, w, lo, hi)
      }
      for (const x of [0.012, w - 0.012]) k.box(x, (h + base) / 2, -0.099, 0.033, h - base, 0.194, street)
      k.box(w / 2, (base + 0.337) / 2, -0.073, w, 0.337 - base, 0.209, 'mixedStock:#a69575:#8f8065:0.76')
      // Only bridge the spaces between the attic windows. A continuous
      // fascia would obscure the lower panes of the dormers.
      function fascia(a: number, b: number) {
        k.box((a + b) / 2, h - 0.226, -0.086, b - a, 0.456, 0.149, street)
      }
      let edge = 0
      for (const x of centres) {
        if (x === narrow) continue
        fascia(edge, x - 0.79)
        dormer(k, x, h)
        edge = x + 0.79
      }
      fascia(edge, w)
      // The pale rolled lip stands out against a dark continuous gutter.
      k.box(w / 2, h - 0.46, 0.058, w, 0.119, 0.151, lead)
      k.rod(0, h - 0.409, 0.132, w, h - 0.409, 0.132, 0.034, 'metal:#91897d')
      for (const x of [15.31, 23.63]) {
        const foot = fit?.outlet(x - w / 2) ?? 0
        const pipe = 'enamel:#353331'
        k.cyl(x, (h - 0.45 + foot) / 2, 0.066, 0.041, 0.041, h - 0.45 - foot, pipe, 8)
        k.box(x, h - 0.577, 0.066, 0.151, 0.174, 0.142, pipe)
        for (const y of [foot + 0.58, 2.49, 4.41, 6.34]) {
          k.cyl(x, y, 0.066, 0.054, 0.054, 0.068, pipe, 8)
          k.box(x, y, 0.022, 0.173, 0.036, 0.051, lead)
        }
      }
      // Local peaks above the eaves in the 2019 last-return grid.
      // The last two groups are estimated from the westward photograph.
      for (const [x, rise] of [
        [2.74, 3.16],
        [8.48, 2.93],
        [13.93, 2.95],
        [19.54, 2.91],
        [24.85, 2.87],
      ])
        stack(k, x, h, rise)
    })
    return true
  },
} satisfies BuildingDetail
