import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { sashWindow } from './sashWindow'
import { arch, limestone, weathered } from './studentServices'
import type { BuildingDetail } from './types'

// Hubbard & Moore, Arts School, 1911.
// https://historicengland.org.uk/listing/the-list/list-entry/1121119
// The RIBA East 2021 section separates the projecting stone hall from
// the library above and shows the one-storey lecture theatre to its south.
// https://www.riba.org/explore/awards/uk-awards/regional-awards/2021/east/cambridge-student-services-centre/
const brick = 'brick:#ae6750'
const gauged = 'brick:#da885e'
const china = '#f2eee3'
const glass = 'glass:#405261'
const pipe = 'metal:#4c4540'
const eaves = 13.55
const floors = [2.624, 7.387, 11.358]

function sash(k: Kit, x: number, y: number, w: number, h: number, z: number, archHead = false, narrow = false) {
  k.box(x, y, z + 0.02, w + 0.138, h + 0.125, 0.056, '#614c3c')
  panel(k, x, y, z + 0.057, w, h, china)
  panel(k, x, y, z + 0.068, w - 0.125, h - 0.122, glass)
  if (narrow) panel(k, x, y, z + 0.075, 0.036, h, china)
  else for (const s of [-1, 1]) panel(k, x + (s * w) / 6, y, z + 0.075, 0.032, h, china)
  for (const s of [-1, 1]) panel(k, x, y + (s * h) / 4, z + 0.079, w, 0.029, china)
  k.box(x, y, z + 0.08, w, 0.063, 0.048, china)
  k.box(x, y - h / 2 - 0.073, z + 0.052, w + 0.23, 0.104, 0.154, limestone)
  if (archHead) {
    panel(k, x, y + h / 2 + 0.19, z + 0.061, w + 0.198, 0.3, gauged)
    k.box(x, y + h / 2 + 0.192, z + 0.051, 0.18, 0.345, 0.099, limestone)
  }
}

function cornice(k: Kit, w: number, z: number) {
  k.box(0, eaves - 0.384, z, w + 0.26, 0.098, 0.428, weathered)
  k.box(0, eaves - 0.165, z + 0.04, w + 0.43, 0.207, 0.454, limestone)
  k.box(0, eaves - 0.016, z + 0.077, w + 0.535, 0.102, 0.544, weathered)
  const n = Math.round(w / 0.413)
  for (let i = 0; i < n; i++)
    k.box(((i - (n - 1) / 2) * w) / n, eaves - 0.306, z + 0.19, 0.137, 0.156, 0.17, limestone)
}

function oculus(k: Kit, x: number, y: number, z: number, blind = false) {
  for (const [r, d, tint] of [
    [0.616, 0, weathered],
    [0.527, 0.053, limestone],
    [0.378, 0.064, blind ? weathered : glass],
  ] as const) {
    k.cyl(x, y, z + d, r, r, 0.109, tint, 20, Math.PI / 2)
  }
  if (!blind)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.117, y, z + 0.13, 0.028, 0.7, 0.022, china)
      k.box(x, y + s * 0.117, z + 0.13, 0.707, 0.028, 0.022, china)
    }
}

function pediment(k: Kit) {
  const r = 3.237,
    rise = 2.192
  k.tri([-r, eaves, 0.156], [r, eaves, 0.156], [0, eaves + rise, 0.156], limestone)
  for (const side of [-1, 1]) {
    k.tri([side * r, eaves, 0.156], [0, eaves + rise, 0.156], [0, eaves, -2.279], weathered)
    const turn = -side * Math.atan2(rise, r)
    k.box(
      (side * r) / 2,
      eaves + rise / 2,
      0.208,
      Math.hypot(r, rise) + 0.293,
      0.275,
      0.454,
      limestone,
      0,
      0,
      turn
    )
    k.box(
      (side * r) / 2,
      eaves + rise / 2 + 0.164,
      0.209,
      Math.hypot(r, rise) + 0.418,
      0.088,
      0.577,
      weathered,
      0,
      0,
      turn
    )
    for (let i = 1; i < 9; i++)
      k.box((side * r * i) / 9, eaves + rise * (1 - i / 9) - 0.217, 0.26, 0.139, 0.162, 0.194, limestone)
  }
  oculus(k, 0, eaves + 0.809, 0.187)
}

function west(k: Kit, w: number) {
  k.box(0, 8.986, 0.036, 5.58, 8.958, 0.133, limestone)
  for (const side of [-1, 1]) {
    k.box(side * (w / 2 - 0.211), 8.993, 0.013, 0.454, 8.96, 0.153, limestone)
    for (const x of [3.478, 5.146])
      for (const y of floors.slice(1)) sash(k, x * side, y, 1.156, 2.399, 0.01, true)
    for (const x of [0.875, 2.654]) {
      k.box(side * x, 9.026, 0.127, x < 1 ? 0.241 : 0.357, 8.716, 0.192, limestone)
      k.box(side * x, 13.036, 0.154, x < 1 ? 0.33 : 0.474, 0.192, 0.24, weathered)
    }
  }
  for (const x of [-1.752, 0, 1.752]) {
    for (const y of floors.slice(1)) sash(k, x, y, 1.156, 2.399, 0.123)
    for (const y of [8.79, 9.929]) k.box(x, y, 0.149, 1.456, 0.099, 0.132, limestone)
    for (let i = -2; i <= 2; i++) panel(k, x + i * 0.099, 9.055, 0.12, 0.055, 0.149, '#483b34')
  }
  cornice(k, w, 0.097)
  pediment(k)
}

function westHall(k: Kit) {
  // Ground line from [99.21,19.42] to [104.82,30.94]. The main doors
  // occupy the right-hand part of the advanced centre, between the pairs.
  k.at(102.015, 0, 25.18, Math.atan2(-11.52, 5.61), () => {
    const foot = k.scope === 'district' ? -1.21 : -0.05
    k.box(0, (4.64 + foot) / 2, -0.88, 12.813, 4.64 - foot, 1.76, limestone)
    k.box(0, 2.172, 0.016, 5.429, 4.809, 0.099, limestone)
    for (const side of [-1, 1]) {
      for (const x of [3.536, 5.178]) {
        sashWindow(k, x * side, 2.654, 0.025, 1.253, 2.655, 3, china)
        k.box(x * side, 1.252, 0.049, 1.436, 0.138, 0.157, weathered)
      }
      k.cyl(4.358 * side, 2.668, 0.04, 0.106, 0.106, 2.628, limestone, 10)
      for (const y of [1.365, 3.985]) k.box(side * 4.358, y, 0.073, 0.279, 0.119, 0.24, limestone)
      k.box(4.454 * side, 0.98, 0.073, 3.866, 0.099, 0.144, weathered)
      k.box(4.454 * side, 0.23, 0.042, 3.866, 0.427, 0.125, weathered)
      for (let i = -2; i <= 2; i++) panel(k, 4.31 * side + i * 0.085, 0.531, 0.042, 0.042, 0.129, '#604e3e')
    }
    sashWindow(k, -1.591, 2.654, 0.088, 1.354, 2.655, 3, china)
    k.box(-1.591, 1.252, 0.127, 1.651, 0.144, 0.173, weathered)
    const entry = 0.988
    k.box(entry, 1.998, 0.075, 2.482, 4.016, 0.061, '#675748')
    k.box(entry, 1.437, 0.102, 1.814, 2.915, 0.071, '#322922')
    arch(k, entry, 2.86, 0.185, 0.857, 0.846, 0.133, weathered, glass)
    for (const side of [-1, 1]) {
      const x = entry + side * 1.057
      k.cyl(x, 1.991, 0.089, 0.151, 0.151, 3.96, limestone, 12)
      for (const y of [0.157, 3.885]) k.box(x, y, 0.091, 0.42, 0.199, 0.29, weathered)
      for (const y of [0.664, 2.024]) panel(k, entry + side * 0.425, y, 0.147, 0.664, 1.095, '#514034')
      k.box(entry + side * 0.071, 1.203, 0.179, 0.042, 0.412, 0.05, 'metal:#ac915e')
    }
    k.box(0, 4.174, 0.046, 12.89, 0.287, 0.243, limestone)
    k.box(0, 4.406, 0.035, 12.907, 0.156, 0.323, weathered)
    k.box(0, 4.61, 0.121, 12.884, 0.175, 0.257, limestone)
    for (const x of [-6.135, -2.66, 2.66, 6.135]) k.box(x, 5.07, 0.043, 0.539, 0.921, 0.409, limestone)
    for (let i = -15; i <= 15; i++) {
      if (Math.abs(i) === 7) continue
      const x = i * 0.37
      k.cyl(x, 5.027, 0.046, 0.071, 0.071, 0.719, limestone, 6)
      k.cyl(x, 4.93, 0.046, 0.111, 0.111, 0.194, limestone, 6)
    }
    k.box(0, 5.466, 0.063, 12.925, 0.163, 0.447, limestone)
    k.at(-6.406, 0, -0.873, -Math.PI / 2, () => {
      sashWindow(k, 0, 2.654, 0.019, 1.171, 2.664, 3, china)
      k.box(0, 1.252, 0.061, 1.374, 0.133, 0.154, weathered)
      k.box(0, 4.413, 0.024, 1.946, 0.173, 0.305, weathered)
    })
  })
}

function north(k: Kit, w: number) {
  k.box(0, 0.281, 0.053, w, 0.607, 0.182, weathered)
  k.box(0, 4.402, 0.056, w, 0.284, 0.243, limestone)
  k.box(0, 4.589, 0.053, w, 0.098, 0.292, weathered)
  const end = 4.21
  const bay = (w - 2 * end) / 3
  for (const s of [-1, 1]) {
    const x = (s * (w - end)) / 2
    k.box(x, 6.731, 0.018, end, 13.496, 0.126, brick)
    k.box(x, 6.739, 0.073, 1.273, 13.536, 0.166, brick)
    for (const sign of [-1, 1]) {
      panel(k, x + sign * 0.634, 6.707, 0.165, 0.193, 13.365, gauged)
      k.box(x + sign * 1.935, 6.75, 0.071, 0.396, 13.545, 0.168, limestone)
      for (const y of floors) sash(k, x + sign * 1.22, y, 0.764, 2.384, 0.095, true, true)
    }
    // Narrow chimney breasts rise above the hipped roof.
    k.box(x, 15.49, -1.209, 1.374, 7.075, 2.499, brick)
    for (const y of [16.62, 18.775, 19.045]) k.box(x, y, -1.209, 1.53, 0.169, 2.68, weathered)
  }
  for (const centre of [-bay, 0, bay]) {
    oculus(k, centre, 11.524, 0.041, true)
    for (const side of [-1, 1])
      for (const y of floors.slice(0, 2)) sash(k, centre + side * 0.855, y, 1.231, 2.517, 0.013, true)
  }
  for (const x of [-1.5 * bay, -bay / 2, bay / 2, 1.5 * bay]) {
    k.cyl(x, 6.279, 0.17, 0.058, 0.058, 12.725, pipe, 8)
    k.box(x, 12.657, 0.162, 0.337, 0.426, 0.276, pipe)
    k.box(x, 12.875, 0.156, 0.396, 0.075, 0.339, pipe)
  }
  cornice(k, w, 0.065)
}

function lunette(k: Kit, x: number, y: number, r: number) {
  arch(k, x, y, 0.129, r, r, 0.134, weathered, glass)
  for (const arc of [1, 0.55, 0.31]) arch(k, x, y, 0.144, r * arc, r * arc, 0.032, china)
  for (let i = -3; i <= 3; i++) {
    const a = (i * Math.PI) / 8
    k.box(
      x + Math.sin(a) * r * 0.664,
      y + Math.cos(a) * r * 0.664,
      0.138,
      0.035,
      r * 0.695,
      0.027,
      china,
      0,
      0,
      -a
    )
  }
  k.box(x, y - 0.059, 0.067, r * 2 + 0.449, 0.126, 0.178, limestone)
}

function theatre(k: Kit) {
  // The three roof lanterns behind the lunettes can be seen from the court.
  k.at(125.865, 0, 33.195, Math.atan2(4.65, 10.51), () => {
    const hall = 'stock:#b9a485'
    // Neither party line runs square to the front. Follow each mapped
    // cheek to the back wall instead of leaving a gap at the New Wing.
    const foot = k.scope === 'district' ? -1.21 : -0.05
    const mid = (5.22 + foot) / 2
    k.box(0, mid, -0.116, 11.493, 5.22 - foot, 0.232, hall)
    for (const [x, z, angle, length] of [
      [-5.947, -5.453, -Math.PI / 2 + 0.0368, 10.914],
      [5.561, -5.512, Math.PI / 2 + 0.0336, 11.03],
    ]) {
      k.at(x, 0, z, angle, () => k.box(0, mid, -0.128, length, 5.22 - foot, 0.194, hall))
    }
    const left: [number, number, number] = [-5.746, 5.22, 0]
    const far: [number, number, number] = [5.375, 5.22, -11.023]
    k.tri(left, [5.746, 5.22, 0], far, 'metal:#828983')
    k.tri(left, far, [-6.148, 5.22, -10.905], 'metal:#828983')
    k.box(0, 4.187, 0.035, 11.519, 0.138, 0.209, weathered)
    k.box(0, 5.222, -0.008, 11.572, 0.196, 0.308, limestone)
    k.box(1.683, 2.014, 0.037, 8.123, 0.144, 0.157, limestone)
    k.box(1.683, 0.344, 0.034, 8.124, 0.769, 0.162, weathered)
    for (const x of [-1.037, 1.57, 4.177]) {
      lunette(k, x, 2.156, 1.017)
      for (const z of [-2.854, -7.829]) {
        k.box(x, 5.401, z, 2.374, 0.463, 2.684, 'metal:#8e938b')
        for (const side of [-1, 1]) {
          k.box(x + side * 0.597, 5.834, z, 1.29, 0.085, 2.688, 'glass:#798d90', 0, 0, -side * 0.333)
          for (const d of [-1.312, 0, 1.312])
            k.box(x + side * 0.597, 5.891, z + d, 1.325, 0.061, 0.07, pipe, 0, 0, -side * 0.333)
        }
        k.box(x, 6.062, z, 0.088, 0.073, 2.771, pipe)
      }
    }
    const entry = -3.825
    k.box(entry, 1.228, 0.031, 1.771, 2.512, 0.111, '#30271f')
    for (const side of [-1, 1]) {
      const x = entry + side * 1.124
      panel(k, entry + side * 0.436, 1.225, 0.102, 0.843, 2.41, '#654530')
      panel(k, entry + side * 0.436, 1.225, 0.111, 0.628, 2.162, '#483125')
      panel(k, entry + side * 0.436, 1.225, 0.123, 0.535, 2.052, '#725038')
      k.box(entry + side * 0.08, 1.097, 0.163, 0.042, 0.318, 0.039, 'metal:#987653')
      k.cyl(x, 1.878, 0.072, 0.168, 0.168, 3.786, limestone, 12)
      for (const y of [0.155, 3.671]) k.box(x, y, 0.072, 0.45, 0.18, 0.321, limestone)
      k.box(x, 3.851, 0.142, 0.731, 0.181, 0.387, weathered)
    }
    lunette(k, entry, 2.443, 0.839)
    k.box(entry, 3.424, 0.125, 0.242, 0.378, 0.205, limestone)
    arch(k, entry, 3.889, 0.17, 1.369, 0.577, 0.168, limestone)
  })
}

export default {
  id: 'w1204681318',
  name: 'Arts School west pediment',
  view: [90.219, 17.126, 101.728, 24.57, 6.31],
  wall: brick,
  roof: 'slate:#8a8280',
  eaves,
  shell(b) {
    // Retain the survey over the high range only. The EA grid floors
    // lower returns to 15 m, which would bury the lecture theatre.
    return {
      ...b,
      points: [
        [106.35, 30.21],
        [100.74, 18.68],
        [119.54, 9.57],
        [124.27, 19.29],
        [125.29, 18.8],
        [126.32, 20.94],
      ],
    }
  },
  facade(k, { a, w }) {
    switch (a[0]) {
      case 100.74:
        west(k, w)
        break
      case 119.54:
        north(k, w)
        break
      case 106.35:
        // Three paired lights over the lower lecture theatre roof.
        k.box(0, 9.17, 0.022, w, 8.684, 0.117, 'stock:#cbb489')
        for (const x of [w / 2 - 2.169, w / 2 - 5.221, w / 2 - 8.273]) {
          sash(k, x, 9.675, 1.968, 1.554, 0.092)
        }
        k.box(0, 13.286, 0.052, w, 0.194, 0.284, weathered)
        break
      case 124.27:
        for (const x of [0.871, 2.33, 3.789]) {
          sash(k, x, 9.862, 1.15, 3.14, 0.015)
          arch(k, x, 10.568, 0.128, 0.467, 0.472, 0.043, china)
        }
        break
    }
    return true
  },
  extra(k) {
    westHall(k)
    theatre(k)
  },
} satisfies BuildingDetail
