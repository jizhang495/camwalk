import type { Kit } from '../kit'
import { panel } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The Fisher Building's Great Court faces the western end of Silver Street.
// The projecting entrance and gate centres are OSM nodes n1613188373
// and n2315743613. The right return is seen behind the Porters' Lodge.
// https://history.queens.cam.ac.uk/college/buildings/fisher-building-history
// https://www.cambridge2000.com/cambridge2000/html/0002/P2260199.html
// Weathered red brick, small clay tiles and rectangular lights on the
// Silver Street front. David Howard, 2 May 2021.
// https://www.geograph.org.uk/photo/6829496
// The gate, tower and lower arched lights are clearest in Alan Hughes'
// view from the opposite pavement, 14 June 2026.
// https://www.geograph.org.uk/photo/8347368
const brick = 'brick:#929099:#a39987:0.97',
  header = 'brick:#806f69:#837766:0.88',
  clay = 'plainClay:#574b40'
const iron = 'metal:#31302f',
  weatheredIron = 'enamel:#302d29',
  wood = '#774038',
  glass = 'leaded:#81796f',
  sill = 'stone:#d6be99'
const sides = [-1, 1] as const

function silverLights(k: Kit, x: number, y: number, w: number, h: number, n: number, arch?: 'open' | 'glazed') {
  const bay = w / n
  const timber = '#764930'
  const lead = 'metal:#343330'
  // Each casement sees much the same sky as its neighbours. Vary the
  // brightness across a window without alternating dark and pale panels.
  const shade = ['glass:#58616a', 'glass:#707980', 'glass:#404950', 'glass:#51585b'][
    Math.abs(Math.round(x * 3 + y * 1.4)) % 4
  ]
  k.box(x, y, 0.009, w + 0.12, h + 0.1, 0.028, '#382820')
  k.box(x, y, 0.027, w, h, 0.022, timber)
  // The outer timber is set back behind dark brick returns, with a deep
  // shadow just under the soldier head.
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.03), y, 0.055, 0.065, h + 0.065, 0.125, header)
    k.box(x + s * (w / 2 - 0.023), y, 0.058, 0.044, h, 0.041, timber)
  }
  k.box(x, y + h / 2, 0.063, w, 0.051, 0.102, '#36241e')
  for (let i = 0; i < n; i++) {
    const u = x + bay * (i + 0.5 - n / 2)
    const light = [0.92, 1.12, 0.78, 0.99][i % 4]
    panel(k, u, y, 0.051, bay - 0.058, h - 0.072, shade, light * 0.62, light * 1.18)
    if (n > 2 && y > 6 && (i === 0 || i === n - 1)) {
      const edge = (i ? 1 : -1) * (bay / 2 - 0.084)
      panel(k, u + edge, y - 0.014, 0.055, 0.092, h - 0.106, 'glass:#b2afa4', 0.71, 1)
    }
    panel(k, u, y, 0.058, 0.017, h - 0.06, lead)
    if (i && !(arch && i === 2)) k.box(u - bay / 2, y, 0.061, 0.054, h, 0.062, timber)
  }
  const rows = Math.round(h / 0.245)
  for (let j = 1; j < rows; j++) panel(k, x, y + h * (j / rows - 0.5), 0.062, w - 0.045, 0.016, lead)
  if (arch) {
    // A round-headed light sits inside the square brick opening. The
    // side panes remain rectangular and the centre is shaded far back.
    const r = bay - 0.058
    const spring = y + h / 2 - r - 0.25
    const bottom = y - h / 2 + 0.028
    const trim = '#887c69'
    const dark = arch === 'open' ? 'glass:#1b1c1f' : 'glass:#31383c'
    panel(k, x, (bottom + spring) / 2, 0.078, 2 * r, spring - bottom, dark, 0.65, 1)
    for (const s of sides) k.box(x + s * r, (bottom + spring) / 2, 0.091, 0.036, spring - bottom, 0.047, trim)
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 10
      const b = ((i + 1) * Math.PI) / 10
      const u = x + r * Math.cos(a),
        v = spring + r * Math.sin(a)
      const U = x + r * Math.cos(b),
        V = spring + r * Math.sin(b)
      k.tri([x, spring, 0.078], [u, v, 0.078], [U, V, 0.078], dark)
      k.rod(u, v, 0.091, U, V, 0.091, 0.019, trim, 5)
    }
    if (arch === 'glazed') {
      panel(k, x, (spring + bottom + r) / 2, 0.091, 0.031, spring - bottom + r, trim)
      for (let j = 1; j <= 4; j++) panel(k, x, bottom + ((spring - bottom) * j) / 4, 0.092, 2 * r, 0.021, trim)
      for (const s of sides) k.rod(x, spring, 0.087, x + s * r * 0.71, spring + r * 0.71, 0.087, 0.011, trim, 4)
    }
  }
  // Turn the stretcher courses upright for the soldier lintel.
  k.box(x, y + h / 2 + 0.13, 0.055, 0.212, w + 0.16, 0.125, header, 0, 0, Math.PI / 2)
  k.box(x, y - h / 2 - 0.044, 0.061, w + 0.12, 0.089, 0.145, 'stone:#a79479')
}

function lights(k: Kit, x: number, y: number, w: number, h: number, n: number) {
  const dx = w / n
  k.box(x, y, 0.041, w + 0.21, h + 0.181, 0.091, '#472d23')
  k.box(x, y, 0.072, w + 0.055, h + 0.056, 0.071, wood)
  for (let i = 0; i < n; i++) {
    const u = x + dx * (i + 0.5 - n / 2)
    k.box(u, y, 0.105, dx - 0.071, h - 0.068, 0.026, glass)
    k.box(u, y + h * 0.17, 0.124, dx, 0.039, 0.041, wood)
    k.box(u, y, 0.124, 0.018, h, 0.028, iron)
  }
  k.box(x, y + h / 2 + 0.191, 0.073, w + 0.268, 0.202, 0.155, header)
  k.box(x, y - h / 2 - 0.099, 0.095, w + 0.297, 0.141, 0.192, sill)
}

function gable(k: Kit, w: number, h: number, peak = 2.481) {
  // The sides of each shoulder turn into the steep central peak.
  const profile = [
    [0, peak],
    [0.26, 0.721],
    [0.334, 0.703],
    [0.353, 0.439],
    [0.389, 0.244],
    [0.432, 0.098],
    [0.5, 0],
  ]
  for (const s of sides) {
    for (let j = 1; j < profile.length; j++) {
      const [a, b] = profile[j - 1],
        [c, d] = profile[j],
        left = a * w * s,
        right = c * w * s
      k.tri([0, h - 0.04, 0.057], [left, h + b, 0.057], [right, h + d, 0.057], brick)
      k.rod(left, h + b, 0.087, right, h + d, 0.087, 0.069, j === 1 ? 'stone:#9b8c74' : header, 7)
    }
    const ridge = h + peak - 0.039
    const slope = Math.hypot(w * 0.41, peak - 0.028)
    k.tri([0, ridge, -4.34], [0, ridge, 0.029], [w * 0.41 * s, h - 0.011, 0.029], clay, [
      [0, slope],
      [4.369, slope],
      [4.369, 0],
    ])
    k.tri([0, ridge, -4.34], [w * 0.41 * s, h - 0.011, 0.029], [w * 0.41 * s, h - 0.011, -4.34], clay, [
      [0, slope],
      [4.369, 0],
      [0, 0],
    ])
  }
  k.box(0, h + 1.021, 0.089, 0.091, 0.47, 0.041, iron)
  k.box(0, h + peak - 0.096, -2.161, 0.134, 0.151, 4.449, header)
  k.box(w * 0.251, h + 1.172, -3.911, 1.057, 3.851, 1.181, brick)
  k.box(w * 0.251, h + 3.055, -3.911, 1.129, 0.148, 1.221, header)
}

// The recessed bays between the gables have low hipped dormers.
// Keep the sill below the surveyed eaves, with cheeks into the roof.
function dormer(k: Kit, x: number, y: number) {
  k.box(x, y, -0.54, 1.5, 1.25, 1.51, '#48372c')
  k.at(x, y, 0.22, 0, () => silverLights(k, 0, 0, 1.19, 1.09, 2))
  const eave = y + 0.79
  k.box(x, eave - 0.028, -0.46, 1.8, 0.085, 1.7, iron)
  k.tri([x - 0.9, eave, 0.39], [x + 0.9, eave, 0.39], [x, eave + 0.65, -0.36], clay, [
    [0, 0],
    [1.8, 0],
    [0.9, Math.hypot(0.75, 0.65)],
  ])
  const slope = Math.hypot(0.9, 0.65)
  for (const s of sides) {
    const u = x + s * 0.9
    k.tri([u, eave, 0.39], [u, eave, -1.93], [x, eave + 0.65, -0.36], clay, [
      [0, 0],
      [2.32, 0],
      [0.75, slope],
    ])
    k.tri([x, eave + 0.65, -0.36], [u, eave, -1.93], [x, eave + 0.65, -1.93], clay, [
      [0.75, slope],
      [2.32, 0],
      [2.32, slope],
    ])
    k.rod(u, eave, 0.39, x, eave + 0.65, -0.36, 0.042, header, 5)
  }
}

function tower(k: Kit) {
  const w = 6.55,
    h = 14.56
  const top = 11.13
  k.box(0, top / 2, -1.164, w, top, 2.442, brick)
  // The exposed upper courses are sootier than the sheltered court.
  k.box(0, (h + top) / 2, -1.164, w, h - top, 2.442, 'brick:#7c8186:#90816e:0.96')
  k.box(0, h - 0.074, -1.163, w + 0.125, 0.172, 2.59, header)
  // The parapet storey is plain on either side of the two-light
  // opening. Only the lower storeys have narrow flanking windows.
  for (const y of [3.42, 6.15, 8.78, top]) k.box(0, y, 0.085, w, 0.083, 0.086, header)
  k.at(0, 0, 0.059, 0, () => {
    for (const s of sides) {
      for (const y of [1.94, 4.67, 7.42, 9.96]) silverLights(k, 2.36 * s, y, 0.54, 1.37, 1)
    }
    silverLights(k, 0, 4.66, 2.03, 1.81, 4, 'open')
    silverLights(k, 0, 7.42, 2.01, 1.45, 4)
    silverLights(k, 0, 9.96, 1.62, 1.28, 3)
    silverLights(k, 0, 12.41, 1.17, 1.22, 2)
  })
  k.cyl(1.85, 7.19, 0.155, 0.049, 0.049, 14.38, weatheredIron, 7)
  // Paired opening on the short east return, with a hopper and offsets
  // where the downpipe meets the wider mapped corner below the eaves.
  k.at(w / 2, 0, -1.49, Math.PI / 2, () => silverLights(k, 0, 12.43, 0.91, 1.23, 2))
  k.cyl(3.38, 12.45, -0.54, 0.048, 0.048, 2.78, weatheredIron, 6)
  k.box(3.41, 13.88, -0.54, 0.271, 0.195, 0.266, iron)
  k.rod(3.38, 11.08, -0.54, 3.6, 10.85, -0.54, 0.051, weatheredIron, 6)
  k.cyl(3.6, 5.43, -0.54, 0.054, 0.054, 10.86, weatheredIron, 6)
  for (const y of [2.84, 5.86, 8.91, 10.64]) k.box(3.53, y, -0.54, 0.24, 0.068, 0.137, iron)
  for (const s of sides) {
    k.box(s * 1.01, 1.16, 0.119, 0.248, 2.32, 0.342, header)
    k.box(s * 1.01, 2.31, 0.192, 0.389, 0.12, 0.336, sill)
  }
  const shade = '#242322'
  k.box(0, 1.16, 0.082, 1.8, 2.32, 0.076, shade)
  for (let i = 0; i < 17; i++) {
    const step = Math.PI / 17
    const a = i * step
    const b = a + step
    const mid = (a + b) / 2
    k.tri(
      [0, 2.32, 0.12],
      [0.91 * Math.cos(a), 2.32 + 0.91 * Math.sin(a), 0.12],
      [0.91 * Math.cos(b), 2.32 + 0.91 * Math.sin(b), 0.12],
      shade
    )
    k.box(1.01 * Math.cos(mid), 2.32 + 1.01 * Math.sin(mid), 0.168, 0.228, 0.185, 0.21, header, 0, 0, mid)
  }
}

// The two pier ornaments repeat on the gate leaves at a smaller scale.
// Describe the spread wings and perch, leaving the fine heraldry unresolved.
function wings(k: Kit, x: number, y: number, z: number, size: number, tint: string) {
  k.ball(x, y + size * 0.33, z, size * 0.139, size * 0.238, size * 0.12, tint)
  k.rod(x, y, z, x, y + size * 0.59, z, size * 0.048, tint, 5)
  k.rod(x, y + size * 0.57, z, x + size * 0.18, y + size * 0.51, z, size * 0.054, tint, 5)
  for (const s of sides) {
    const outer = x + size * s * 0.43
    k.tri(
      [x, y + size * 0.19, z],
      [outer, y + size * 0.71, z - size * 0.13],
      [x + size * s * 0.24, y + size, z - size * 0.17],
      tint
    )
    k.rod(x, y + size * 0.27, z, outer, y + size * 0.84, z - size * 0.095, size * 0.042, tint, 5)
  }
}

function gate(k: Kit) {
  const pier = 'brick:#88908d:#998e7b:0.95'
  const enamel = 'enamel:#10412f'
  for (const s of sides) {
    const u = s * 2.358
    k.box(u, 1.618, 0, 0.794, 3.236, 0.791, pier)
    k.box(u, 3.228, 0, 0.86, 0.093, 0.86, header)
    k.box(u, 3.34, 0, 0.88, 0.139, 0.88, weatheredIron)
    k.box(u, 3.428, 0, 0.919, 0.049, 0.919, iron)
    k.cyl(u, 3.552, 0, 0.088, 0.308, 0.224, weatheredIron, 8)
    k.cyl(u, 3.683, 0, 0.14, 0.14, 0.044, iron, 8)
    wings(k, u, 3.696, 0, 0.437, 'metal:#c6a356')
    k.box(u, 3.019, 0.402, 0.119, 0.105, 0.039, '#726b60')
    k.cyl(u, 3.015, 0.442, 0.048, 0.061, 0.068, '#bab4a3', 7, Math.PI / 2)
    k.cyl(u, 3.015, 0.478, 0.029, 0.029, 0.014, iron, 7, Math.PI / 2)
    // Two separately framed leaves retain the surveyed entrance axis.
    const x = s * 0.98
    for (const edge of [0.043, 1.91]) k.box(s * edge, 1.476, 0, 0.054, 2.712, 0.067, iron)
    for (let i = -6; i <= 6; i++) {
      const bar = x + i * 0.134
      k.box(bar, 1.482, 0, 0.025, 2.724, 0.029, iron)
      k.cyl(bar, 2.914, 0, 0, 0.034, 0.154, iron, 4)
    }
    for (const y of [0.25, 0.8, 2.663]) k.box(x, y, 0.023, 1.952, 0.046, 0.052, iron)
    k.box(x, 1.548, 0.028, 0.255, 0.313, 0.047, enamel)
    wings(k, x, 1.71, 0.077, 0.274, '#b9b6a9')
    k.cyl(x, 1.61, 0.059, 0.021, 0.021, 0.018, '#bdc2af', 6, Math.PI / 2)
  }
  // One dark green notice on the right-hand pier. No readable legend.
  k.box(2.358, 1.985, 0.409, 0.304, 0.485, 0.048, enamel)
  wings(k, 2.358, 2.036, 0.445, 0.102, '#d7c8a4')
  for (const y of [1.878, 1.928]) k.box(2.358, y, 0.44, 0.163, 0.012, 0.016, '#cfc3a7')
}

export default {
  id: 'w148215558',
  name: 'Fisher Building',
  aliases: ['Queens’ College Fisher Building', 'Fisher Gate'],
  view: [-181, 270, -184, 254, 6.124],
  wall: brick,
  roof: clay,
  facade(k, { x, z, w, h, yaw }) {
    if (z > 280 && x > -223 && x < -214) return true
    const facing = Math.cos(yaw) > 0.337 && Math.sin(yaw) > -0.75
    if (!facing) return false
    // The two west gables face almost due south. The first east gable
    // and the pair of dormers beyond it turn to follow Silver Street.
    const west = x > -243 && x < -223 && z > 279.8 && Math.cos(yaw) > 0.98
    const east = x > -213 && x < -210 && z > 277 && w > 7
    const silver = west || (x > -215 && z > 245 && Math.sin(yaw) > 0.31)
    const opening = silver ? silverLights : lights
    const front =
      w >= 3.18 &&
      (east ||
        (z > 280.448 && x < -223) ||
        (x > -200 && x < -181 && Math.abs(Math.round(x) + 189) > 1) ||
        (x > -181 && x < -175 && w > 4) ||
        (x > -204 && x < -197 && w > 5) ||
        (x < -247 && z > 272 && Math.round(x) % 2 === 0))
    k.box(0, 0.299, 0.045, w, 0.593, 0.109, header)
    if (!silver || !front) k.box(0, h - 0.106, 0.033, w, 0.202, 0.172, header)
    if (w < 3.18) {
      if (w > 2.26) for (const y of [1.793, 4.978, 8.341]) opening(k, 0, y, 0.679, 1.53, 1)
      return true
    }
    if (front) gable(k, w, h, east ? 2.83 : 2.481)
    if (west && !front) dormer(k, 0, 10.68)
    if (silver && x > -208 && x < -205 && z > 273 && w > 5) {
      for (const s of sides) dormer(k, s * 1.38, 10.65)
    }
    const n = front ? 1 : Math.max(1, Math.round(w / 3.12))
    for (let j = 0; j < n; j++) {
      const u = w * ((j + 0.5) / n - 0.5)
      if (front && (west || east)) {
        silverLights(k, u, 1.82, 2.13, 1.63, 4)
        silverLights(k, u, 4.7, 2.13, 1.79, 4, 'glazed')
        silverLights(k, u, 7.81, 2.13, 1.51, 4)
      } else {
        for (const y of [1.821, 4.899, 8.012]) opening(k, u, y, front ? 2.291 : 1.286, 1.651, front ? 4 : 2)
      }
      // The upper lights straddle the 11.2 m eaves. Carry them out to
      // the gable face so the brickwork never masks the tops of the panes.
      if (front) k.at(0, 0, silver ? 0.057 : 0, 0, () => opening(k, u, 10.761, 1.63, 1.204, 3))
    }
    for (const s of sides) {
      k.box(s * (w / 2 - 0.19), h / 2, 0.053, 0.198, h, 0.128, header)
      if (!front) k.cyl(s * (w / 2 - 0.103), h / 2, 0.197, 0.044, 0.044, h, iron, 8)
    }
    return true
  },
  extra(k) {
    k.at(-218.09, 0, 282.98, 0.219, () => tower(k))
    k.at(-214.83, 0, 295.3, 0.262, () => gate(k))
  },
} satisfies BuildingDetail
