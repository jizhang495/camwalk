import type { Kit } from '../kit'
import { pergola, yaw } from '../regional/places/plans/orchardCommunity'
import { masonry, opening, panel, sheet, type Opening } from './botolphMasonry'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// Jeff Gogarty, 20 Aug 2023, https://www.geograph.org.uk/photo/7578171.
// The council's 2025–26 photos confirm the shallow off-centre arc, timber
// canopy and glazed pairs on both elevations of the large hall.
const wall = 'render:#f4e7c9'
const trim = 'metal:#edeae3'
const tin = 'metal:#768899'
const shadow = '#344452'
const timber = 'weatheredOak:#594a41'
const cream = '#c9bfab'
const w = 6.827
const d = 26.14
const height = (x: number) => 5.56 - 0.0267 * (x + 2.48) ** 2

function barrel(k: Kit) {
  // The crown lies well towards the entrance side. Use the same profile
  // for the wall heads and the folded blue fascia around the overhang.
  const strips = 24
  for (let i = 0; i < strips; i++) {
    const l = (i * 14.92) / strips - 7.46,
      r = ((i + 1) * 14.92) / strips - 7.46
    const a = height(l),
      b = height(r),
      back = -d - 0.61
    sheet(k, [l, a, 0.61], [r, b, 0.61], [r, b, back], [l, a, back], tin)
    sheet(k, [l, a - 0.46, back], [r, b - 0.46, back], [r, b - 0.46, 0.61], [l, a - 0.46, 0.61], shadow)
    k.box(l, a + 0.014, -d / 2, 0.033, 0.037, d + 1.22, 'metal:#92a2b1')
    for (const z of [0.61, back]) {
      sheet(k, [l, a - 0.32, z], [r, b - 0.32, z], [r, b, z], [l, a, z], tin, 0.84, 1.04)
      sheet(k, [l, a - 0.46, z], [r, b - 0.46, z], [r, b - 0.32, z], [l, a - 0.32, z], 'metal:#516274')
      k.box(l, a - 0.227, z, 0.014, 0.45, 0.017, shadow)
    }
    const x = Math.max(-w, l),
      u = Math.min(w, r)
    if (x < u)
      for (const z of [0, -d])
        sheet(
          k,
          [x, 2.33, z],
          [u, 2.33, z],
          [u, height(u) - 0.416, z],
          [x, height(x) - 0.416, z],
          wall,
          1,
          0.82
        )
  }
  for (const s of [-1, 1]) {
    const x = s * 7.46,
      h = height(x)
    k.box(x, h - 0.16, -d / 2, 0.063, 0.323, d + 1.237, tin)
    k.box(x, h - 0.39, -d / 2, 0.064, 0.139, d + 1.24, 'metal:#516274')
    for (let i = 0; i < 7; i++) k.box(x + s * 0.035, h - 0.15, (-d * i) / 7, 0.01, 0.308, 0.017, shadow)
    for (const z of [-0.6, -d + 0.63]) {
      const u = s * (w + 0.061),
        e = height(s * w) - 0.658
      k.cyl(u, (e - 0.21) / 2, z, 0.052, 0.052, e + 0.21, 'metal:#617683', 8)
      k.rod(u, e - 0.01, z, x, h - 0.39, z, 0.053, 'metal:#617683', 7)
      for (const y of [0.33, 2.31]) k.box(u, y, z, 0.116, 0.042, 0.122, tin)
    }
  }
}

// The sliding blinds are stacked to one side in the council's hall photos.
// Retain daylight and the opposing sightlines through the closed glazing.
function doors(k: Kit, o: Opening, entrance = false) {
  const { x, w, sill, head } = o,
    mid = (sill + head) / 2
  panel(k, x, mid, -0.105, w - 0.052, head - sill - 0.028, clearPane)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.05), mid, -0.097, 0.102, head - sill, 0.087, trim)
    k.box(x, mid + (s * (head - sill - 0.084)) / 2, -0.094, w, 0.085, 0.089, trim)
    k.box(x + s * 0.044, mid, -0.085, 0.077, head - sill, 0.08, trim)
    k.box(x + s * 0.091, 1.01, -0.03, 0.164, 0.273, 0.04, trim)
    if (!entrance) k.box(x + s * (w / 4), 1.01, -0.186, w / 2 - 0.115, 0.051, 0.065, 'metal:#696c68')
    else k.box(x + s * 0.112, 1.09, 0.011, 0.037, 0.539, 0.052, 'metal:#615e55')
    for (const y of [0.36, 1.22, 2.016])
      k.box(x + s * (w / 2 - 0.086), y, -0.044, 0.067, 0.069, 0.054, 'metal:#a5a39a')
  }
  k.box(x, 0.039, -0.051, w + 0.042, 0.079, 0.194, 'metal:#969895')
  if (entrance) {
    k.box(x, 2.252, -0.076, w, 0.111, 0.134, trim)
    return
  }
  for (let i = 0; i < 9; i++)
    k.box(
      x + w / 2 - 0.086 - i * 0.049,
      mid,
      -0.246,
      0.085,
      head - sill - 0.086,
      0.023,
      i % 2 ? '#758083' : '#879097',
      0,
      -0.932
    )
  k.box(x, head + 0.138, 0.039, 0.364, 0.111, 0.1, '#ac9e7b')
  k.box(x, head + 0.138, 0.097, 0.321, 0.074, 0.046, '#f7f3dc')
}

function hallEnd(k: Kit) {
  const holes = [-4.151, -1.796, 0.559].map((x) => opening(x, 2.296, 0.067, 2.284))
  masonry(k, 2 * w, -0.43, 2.33, wall, holes)
  for (const o of holes) {
    doors(k, o)
    // The photographed end faces the green with blinds pulled farther
    // across than the side pair. Keep a clear sightline down the hall.
    for (let i = 0; i < 7; i++)
      k.box(o.x - o.w / 2 + 0.11 + i * 0.061, 1.17, -0.255, 0.105, 2.125, 0.023, '#7b8688', 0, 0.923)
  }
  for (const x of [-2.71, -2.04, -1.37, -0.7, -0.03]) {
    k.box(x, 3.648, 0.024, 0.48, 0.456, 0.052, 'metal:#b9b09c')
    panel(k, x, 3.648, 0.052, 0.422, 0.41, '#5e5d57')
    for (let i = -3; i <= 3; i++) k.box(x, 3.648 + i * 0.054, 0.066, 0.418, 0.027, 0.05, '#b1a990', 0.34)
  }
  const mast = 'metal:#5b6162'
  k.cyl(-0.866, 5.233, 0.129, 0.026, 0.026, 4.467, mast, 7)
  for (const y of [3.177, 4.225]) k.box(-0.866, y, 0.09, 0.122, 0.116, 0.197, mast)
  k.box(-0.866, 6.017, 0.132, 0.133, 0.282, 0.162, tin)
  k.box(-1.216, 7.182, 0.133, 0.859, 0.027, 0.03, mast)
  for (let i = 0; i < 7; i++) k.box(-0.971 - i * 0.103, 7.182, 0.132, 0.021, 0.023, 0.287 + i * 0.033, mast)
  k.box(-0.778, 7.294, 0.132, 0.029, 0.537, 0.03, mast, 0, 0, 0.33)
  k.box(1.824, 3.596, 0.028, 0.289, 0.347, 0.067, '#eac344')
  k.tri([1.82, 3.748, 0.064], [1.705, 3.527, 0.064], [1.935, 3.527, 0.064], '#493e35')
  k.rod(2.305, 3.737, 0, 2.305, 3.695, 0.18, 0.127, tin, 8)
  k.rod(2.305, 3.701, 0.168, 2.305, 3.67, 0.19, 0.099, '#e7e6cf', 8)
}

function forecourt(k: Kit) {
  const holes = [2.341, 4.686, 9.096].map((t) => opening(d / 2 - t, 2.29, 0.067, 2.308))
  const entry = opening(d / 2 - 15.54, 2.48, 0.067, 3.113)
  const band = opening(d / 2 - 22.781, 3.866, 1.805, 2.432)
  masonry(k, d, -0.43, height(-w) - 0.42, wall, [...holes, entry, band])
  for (const o of holes) doors(k, o)
  doors(k, entry, true)
  // Translucent blocks over the small hall. A ribbed screen either side
  // of the front doors holds the notice case next to the outer handle.
  panel(k, band.x, 2.119, -0.095, band.w, 0.627, 'glass:#6b8c87')
  for (let i = -9; i <= 9; i++) panel(k, band.x + i * 0.202, 2.119, -0.076, 0.017, 0.62, '#babfb2')
  for (let j = 0; j < 4; j++) panel(k, band.x, 1.816 + j * 0.2, -0.074, band.w, 0.022, '#bac4b6')
  for (const s of [-1, 1]) {
    const x = entry.x + s * 2.2
    k.box(x, 1.419, 0.036, 1.894, 3.386, 0.09, 'ribbedMetal:#435044')
    for (const u of [x - 0.923, x + 0.923]) k.box(u, 1.574, 0.092, 0.072, 3.159, 0.094, trim)
    k.box(x, 1.522, 0.111, 1.776, 1.158, 0.083, trim)
    if (s < 0) {
      panel(k, x, 1.52, 0.157, 1.661, 1.069, '#4b617d')
      for (let i = 0; i < 8; i++) {
        const a = x - 0.601 + (i % 4) * 0.398,
          y = i < 4 ? 1.253 : 1.765
        panel(k, a, y, 0.163, 0.325, 0.43, ['#b5c2c9', '#e0c698', '#ece8dd', '#dfd5bf'][i % 4])
        panel(k, a, y + 0.104, 0.166, 0.24, 0.076, i % 3 ? '#889594' : '#b65642')
        for (let j = 0; j < 3; j++) panel(k, a, y - 0.041 - j * 0.046, 0.166, 0.22, 0.012, '#6c7878')
      }
    }
  }
  k.box(entry.x, 3.174, 0.886, 8.875, 0.114, 1.833, 'metal:#a4b3bb')
  for (const x of [d / 2 - 19.87, d / 2 - 11.386]) {
    k.box(x, 1.469, 1.653, 0.098, 3.281, 0.098, tin)
    k.rod(x, 2.84, 1.654, x, 3.162, 0.594, 0.038, tin, 6)
  }
  const x = d / 2 - 6.95
  for (const s of [-1, 1]) k.box(x + s * 0.592, 0.612, 0.214, 0.065, 1.328, 0.065, tin)
  k.box(x, 1.295, 0.245, 1.34, 0.628, 0.072, 'metal:#33383b', -0.913)
  for (const s of [-1, 1]) {
    const u = x + s * 0.31
    k.box(u, 1.333, 0.271, 0.558, 0.458, 0.014, 'metal:#45474a', -0.913)
    for (let i = -2; i <= 2; i++)
      k.box(u, 1.339 + i * 0.037, 0.284 - i * 0.046, 0.423, 0.009, 0.009, '#868484', -0.913)
  }
}

// The council lists halls of 13.5 x 6.5 m and 10 x 6 m. Estimate the
// partitions from the paired doors and the glass-block strip. Nothing
// here opens the venue or creates a walking route through the building.
// https://www.orchardpark.gov.uk/bookings/multipurpose-hall/
// https://www.orchardpark.gov.uk/bookings/small-hall/
function room(k: Kit, x: number, z: number, width: number, depth: number) {
  const left = x - width / 2
  k.box(x, 0.035, z, width, 0.071, depth, '#bc9e6c')
  k.box(x, 3.107, z, width, 0.052, depth, cream)
  for (let i = 1; i < depth / 0.186; i++)
    k.box(x, 0.072, z - depth / 2 + i * 0.186, width, 0.003, 0.008, '#b99d74')
  for (let i = 1; i < width / 0.6; i++) k.box(left + i * 0.6, 3.078, z, 0.013, 0.011, depth, '#b8b5a7')
  for (let i = 1; i < depth / 0.6; i++) k.box(x, 3.078, z - depth / 2 + i * 0.6, width, 0.011, 0.013, '#b8b5a7')
  for (let i = 1; i < width / 0.6 - 1; i += 5) {
    for (const row of [2, 7])
      k.box(left + 0.6 * i + 0.3, 3.06, z - depth / 2 + row * 0.6 + 0.3, 0.565, 0.042, 0.565, 'light:#f2eedf')
    k.box(left + 0.6 * i + 0.3, 3.065, z - depth / 2 + 3.3, 0.414, 0.038, 0.376, '#85877d')
  }
}
function rooms(k: Kit) {
  room(k, 0, -3.335, 13.638, 6.644)
  room(k, -1.786, -23.034, 10.065, 6.159)
  const maple = '#c6ab7d'
  for (const z of [-6.704, -19.884]) {
    k.box(0, 1.472, z, 13.627, 3.364, 0.138, '#a79880')
    for (const s of [-1, 1]) {
      const sign = z < -10 ? -1 : 1
      k.box(1.82 + s * 0.426, 1.168, z + sign * 0.093, 0.841, 2.19, 0.061, maple)
      k.box(1.82 + s * 0.057, 1.124, z + sign * 0.145, 0.04, 0.366, 0.061, 'metal:#a69574')
    }
  }
  k.box(3.291, 1.458, -23, 0.127, 3.312, 6.26, cream)
  // A narrow dropped edge where the curved roof meets the ceiling.
  k.box(6.454, 2.914, -3.331, 0.718, 0.341, 6.592, cream)
  k.box(6.704, 1.454, -3.337, 0.183, 2.718, 6.619, '#b2a488')
  k.box(-4.19, 1.836, -6.62, 1.737, 1.36, 0.046, '#f3efdd')
  k.box(-4.19, 1.136, -6.56, 1.857, 0.085, 0.215, 'metal:#b7afa0')
  for (const z of [-0.67, -25.524]) {
    for (const s of [-1, 1]) {
      const t = z + s * 0.174
      k.cyl(-6.666, 0.867, t, 0.097, 0.097, 0.421, '#a62920', 8)
      k.cyl(-6.666, 1.1, t, 0.05, 0.096, 0.072, '#af3527', 8)
      k.box(-6.665, 1.166, t, 0.055, 0.048, 0.145, shadow)
      k.box(-6.571, 0.881, t, 0.023, 0.115, 0.109, '#ddd1ac')
      k.box(-6.776, 1.418, t, 0.02, 0.157, 0.12, '#c6a88e')
    }
  }
  k.rod(-6.787, 2.268, -3.493, -6.703, 2.268, -3.493, 0.14, '#c5bfb3', 12)
  k.rod(-6.695, 2.27, -3.493, -6.695, 2.331, -3.464, 0.009, shadow, 4)
  k.rod(-6.695, 2.27, -3.493, -6.695, 2.226, -3.56, 0.009, shadow, 4)
  // Entrance lobby, with a lower mat and a closed inner pair. Keep the
  // little service room separate from the hall hire floor.
  k.box(-4.161, 0.036, -13.285, 5.314, 0.077, 13.016, '#8d8979')
  k.box(-4.161, 3.184, -13.285, 5.314, 0.063, 13.016, cream)
  k.box(-1.546, 1.571, -13.285, 0.117, 3.244, 13.016, cream)
  k.box(-4.159, 1.57, -11.664, 5.31, 3.261, 0.123, cream)
  k.box(-5.937, 0.081, -15.543, 1.657, 0.013, 2.44, '#555954')
  for (const z of [-13.25, -16.63]) {
    k.box(-4.301, 3.136, z, 0.642, 0.037, 0.642, 'light:#f4f2e9')
    k.box(-1.651, 1.182, z, 0.092, 2.182, 1.217, maple)
    k.box(-1.707, 1.564, z, 0.021, 0.862, 0.337, 'glass:#5a676c')
  }
  k.box(-2.091, 0.561, -9.242, 0.882, 1.018, 4.54, 'metal:#aeb4b0')
  k.box(-2.107, 1.083, -9.242, 0.991, 0.051, 4.571, 'metal:#d3d5d1')
  for (let i = 0; i < 5; i++) {
    k.box(-1.875, 1.928, -7.44 - i * 0.892, 0.531, 0.693, 0.891, 'metal:#bcc2c1')
    k.box(-2.156, 1.851, -7.774 - i * 0.892, 0.052, 0.118, 0.062, shadow)
  }
}

function trellis(k: Kit) {
  for (const [x, t] of pergola) {
    k.at(x, 0, -t, 0, () => {
      for (let side = 0; side < 4; side++)
        k.at(0, 0, 0, (side * Math.PI) / 2, () => {
          sheet(
            k,
            [-0.075, -0.163, 0.075],
            [0.075, -0.163, 0.075],
            [0.075, 2.971, 0.075],
            [-0.075, 2.971, 0.075],
            timber,
            0.54,
            1.05
          )
        })
    })
    for (const s of [-1, 1]) {
      if (x === -8.49 && (s < 0 || t > 0)) k.rod(x, 2.529, -t, x, 2.97, -t + s * 0.39, 0.069, timber, 4)
      if (t < 0 && (s > 0 || x > -8.49) && (s < 0 || x < 2.34))
        k.rod(x, 2.529, -t, x + s * 0.39, 2.97, -t, 0.069, timber, 4)
    }
    if (t > 0) {
      k.box(x - 0.084, 1.894, -t, 0.025, 0.272, 0.18, '#cc9062')
      for (let j = 0; j < 3; j++) k.box(x - 0.098, 1.92 - 0.042 * j, -t, 0.008, 0.022, 0.126, '#85523c')
    }
  }
  for (const x of [-8.49, -6.91]) k.box(x, 2.96, -4.859, 0.113, 0.196, 12.416, timber)
  for (const z of [0.071, 1.21]) k.box(-3.063, 2.924, z, 11.107, 0.207, 0.125, timber)
  for (let i = 0; i < 8; i++) k.box(-7.719, 3.039, -0.471 - 1.49 * i, 2.026, 0.134, 0.104, timber)
  for (let i = 0; i < 9; i++) k.box(2.31 - 1.309 * i, 3.045, 0.682, 0.114, 0.139, 1.575, timber)
  // Bare vine wires carried on the weathered crosspieces.
  for (let i = 0; i < 28; i++) {
    const t = 1.18 - 0.425 * i,
      y = i % 2 ? 2.882 : 3.073
    k.rod(-8.561, y, t, -8.561, 5.955 - y, t - 0.425, 0.008, '#413b2d', 4)
  }
}

export default {
  id: 'w70091624',
  name: 'The Orchard Community Centre',
  aliases: ['Orchard Park Community Centre'],
  view: [265.75, -3313.09, 269.47, -3316.76, 1.727],
  eaves: 2.87,
  roofRise: 2.69,
  mass(k) {
    k.at(284.525, 0, -3309.02, yaw, () => {
      barrel(k)
      rooms(k)
      hallEnd(k)
      k.at(-w, 0, -d / 2, -Math.PI / 2, () => forecourt(k))
      k.at(0, 0, -d, Math.PI, () => {
        const holes = [4.336, 1.95].map((x) => opening(x, 2.284, 0.067, 2.302))
        masonry(k, 2 * w, -0.43, 2.33, wall, holes)
        for (const o of holes) doors(k, o)
      })
      k.at(w, 0, -d / 2, Math.PI / 2, () => {
        const strip = opening(2.329, 2.532, 1.451, 2.368)
        masonry(k, d, -0.43, height(w) - 0.403, wall, [strip])
        panel(k, strip.x, 1.909, -0.106, strip.w, 0.917, 'glass:#384851')
        for (let i = -10; i <= 10; i++) panel(k, strip.x + i * 0.116, 1.909, -0.089, 0.076, 0.844, '#394356')
        for (const s of [-1, 1]) k.box(strip.x, 1.909 + s * 0.436, -0.065, 2.582, 0.051, 0.101, trim)
      })
      trellis(k)
    })
    return true
  },
} satisfies BuildingDetail
