import type { Kit } from '../kit'
import { onPlot } from '../regional/millRoadWork'
import { pitched, stack } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { sash } from './barnwellFronts'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Former Globe PH. Alan Murray-Rust, 25 December 2019, looking west
// from the Abbey. The canted shop bay is also visible in Geograph 6351753.
// https://www.geograph.org.uk/photo/6351751
// https://historicengland.org.uk/listing/the-list/list-entry/1126146
// The former betting shop in the west bay has since closed. Current
// operators, window details and dates are recorded with the site.
const wall = 'render:#ece8df'
const trim = '#e8e4d9'
const green = 'enamel:#406450'
const glass = 'plateGlass:#afc0bf'
const brown = 'enamel:#47322b'
const black = '#393732'
const tile = 'plainClay:#78614c'
const blue = 'enamel:#304964'
const stock = 'stock:#ded3b5:#9c917a:0.63'
const top = 2.728

function label(k: Kit, x: number, y: number, w: number, text: string, colour: string, script = false) {
  k.box(x, y, 0.063, w, 0.417, 0.128, colour)
  k.sign(x, y, 0.133, w - 0.075, 0.35, text, 'transparent', '#fff0d1', 0, {
    font: script ? 'Georgia,serif' : 'Arial,sans-serif',
    height: 0.72,
    weight: script ? 500 : 700,
    border: false,
  })
}

// Closed retail rooms. Leave the tall shelving behind the till visible
// from the two angled lights either side of the door.
function store(k: Kit) {
  k.at(3.08, 0, 0, 0, () => lining(k, 6.16, top, 4.08, '#e3ded1', '#b9aba0'))
  const packs = ['#a6442e', '#c18932', '#6e8559', '#ecdaac', '#476879']
  k.at(2.87, 0, -3.815, 0, () => shelves(k, 3.13, '#e6dfce', packs, 3))
  k.at(0.285, 0, -1.985, Math.PI / 2, () => shelves(k, 2.05, '#e2dccb', packs, 3))
  k.at(3.736, 0, -2.427, 0, () => counter(k, 2.515, '#73604a', '#aaa395'))
  for (const [a, b] of [
    [0, 1.447],
    [4.803, 6.16],
  ]) {
    k.box((a + b) / 2, top / 2, -0.084, b - a, top, 0.167, wall)
    k.box((a + b) / 2, 0.168, 0.026, b - a, 0.336, 0.088, black)
  }
  panel(k, 0.796, 1.496, 0.012, 0.446, 0.657, '#44433f')
  panel(k, 0.796, 1.503, 0.017, 0.393, 0.605, '#e4ba43')
  // The canted bay continues up as a three-light sash. The front
  // opening has a glazed fanlight over the new store's blue door.
  const corners = [
    [1.447, 0],
    [1.964, 0.545],
    [4.286, 0.545],
    [4.803, 0],
  ]
  for (let i = 1; i < corners.length; i++) {
    const [x, z] = corners[i - 1],
      [u, v] = corners[i],
      w = Math.hypot(x - u, z - v)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      const main = i === 2
      const y = main ? 0 : 0.64
      panel(k, 0, (2.22 + y) / 2, 0.018, w, 2.22 - y, glass)
      if (!main) k.box(0, 0.318, 0, w, 0.636, 0.113, blue)
      else {
        k.box(0, 0.334, 0.024, w, 0.668, 0.094, blue)
        k.box(0, 0.151, 0.091, 0.891, 0.302, 0.083, blue)
        for (const dx of [-0.445, 0.445]) k.box(dx, 1.085, 0.075, 0.096, 2.17, 0.104, blue)
        k.box(0.334, 1.085, 0.131, 0.041, 0.306, 0.074, 'metal:#b3b6b3')
      }
      k.box(0, 1.69, 0.061, w, 0.074, 0.083, blue)
      k.box(0, 2.452, 0.032, w, 0.533, 0.172, blue)
      if (main) k.at(0, 0, 0.086, 0, () => label(k, 0, 2.451, w, 'NEWMARKET ROAD STORE', blue))
      if (main) k.box(0, 4.249, -0.264, w, 3.071, 0.53, wall)
      k.box(0, 4.032, -0.038, w, 2.509, 0.08, green)
      sash(k, 0, 2.977, w - 0.068, 2.157, green, 2)
      for (const dx of [-w / 2, w / 2]) k.box(dx, 2.729, 0.051, 0.073, 5.423, 0.112, green)
      k.box(0, 5.385, 0.039, w + 0.095, 0.112, 0.188, green)
    })
  }
}

function takeaway(k: Kit) {
  // Chipboard counter, stools and menu boards from the interior
  // photograph in The Cambridge Foodies, 1 September 2023.
  k.at(9.026, 0, 0, 0, () => lining(k, 5.726, top, 3.91, '#bb9469', '#71655c'))
  k.at(8.739, 0, -2.45, 0, () => counter(k, 3.77, '#b98c56', '#3d3a34'))
  for (let i = 0; i < 3; i++) {
    const x = 7.344 + 1.49 * i
    panel(k, x, 1.907, -3.802, 1.385, 0.83, '#282526')
    k.sign(x, 2.155, -3.789, 1.159, 0.167, ['BURGERS', 'WINGS', 'GRILLS'][i], 'transparent', '#f1b737', 0, {
      border: false,
    })
    for (let j = 0; j < 5; j++) {
      panel(k, x - 0.091, 2.006 - j * 0.09, -3.785, 0.892, 0.021, '#e9d7bb')
      panel(k, x + 0.508, 2.006 - j * 0.09, -3.785, 0.121, 0.021, '#d89c47')
    }
  }
  k.box(8.118, 1.048, -0.377, 2.81, 0.068, 0.526, '#9b7950')
  for (const x of [7.441, 8.763]) {
    k.box(x, 0.744, -0.847, 0.408, 0.072, 0.401, '#52483e')
    for (const s of [-1, 1]) k.box(x + s * 0.146, 0.365, -0.847, 0.041, 0.71, 0.321, 'metal:#595758')
  }
  for (const [a, b] of [
    [6.16, 6.636],
    [9.556, 9.808],
    [10.885, 11.89],
  ])
    k.box((a + b) / 2, top / 2, -0.092, b - a, top, 0.184, wall)
  k.box(8.096, 0.337, -0.076, 2.92, 0.674, 0.152, wall)
  panel(k, 8.096, 1.423, 0.012, 2.92, 1.527, glass)
  panel(k, 10.347, 1.086, 0.012, 1.077, 2.174, glass)
  for (const x of [6.65, 8.112, 9.529, 9.826, 10.849]) k.box(x, 1.112, 0.042, 0.068, 2.224, 0.103, black)
  k.box(10.338, 0.158, 0.045, 1.062, 0.316, 0.102, black)
  k.box(9.984, 1.076, 0.129, 0.04, 0.515, 0.08, 'metal:#afada8')
  k.box(9.008, 2.44, -0.035, 5.799, 0.575, 0.097, wall)
  label(k, 9.055, 2.406, 4.783, 'THE GRILL BROTHERS', '#302b28')
  k.box(9.055, 2.167, 0.091, 4.823, 0.062, 0.117, '#e39932')
  panel(k, 10.338, 1.717, 0.025, 0.653, 0.193, '#233d67')
  k.sign(10.338, 1.717, 0.032, 0.647, 0.176, 'WING BROTHERS', 'transparent', '#f8f3df', 0, {
    height: 0.62,
    border: false,
  })
}

// Glazing wraps the corner round to the entrance on Ditton Walk.
function dining(k: Kit) {
  k.box(14.965, -0.037, -6.938, 6.147, 0.074, 13.876, '#735649')
  k.box(14.965, top + 0.008, -6.938, 6.147, 0.034, 13.876, '#f3ebd7')
  k.box(11.942, top / 2, -6.938, 0.098, top, 13.876, '#9a745d')
  k.box(14.965, top / 2, -13.846, 6.147, top, 0.089, '#916f58')
  k.box(15.022, 1.253, -10.291, 5.974, 2.505, 0.081, '#765341')
  for (const [x, z, a] of [
    [15.306, -1.372, 0],
    [16.958, -3.459, Math.PI / 2],
    [16.919, -8.703, Math.PI / 2],
  ]) {
    k.at(x, 0, z, a, () => bistro(k, '#865738', '#6e322b'))
    k.box(x, 2.368, z, 0.041, 0.717, 0.041, brown)
    k.box(x, 2.008, z, 0.311, 0.167, 0.217, 'light:#efbc68')
  }
  k.at(15.433, 0, -11.795, Math.PI / 2, () => counter(k, 1.94, '#5e3e30', '#dad1c6'))
  // Panelled screens behind the two street-facing tables. The room depth
  // and spacing are estimated from undated interior views on BooknBook.
  // https://www.booknbook.uk/restaurant/pipasha/profile
  for (const z of [-3.462, -8.531]) {
    k.at(13.639, 0, z, Math.PI / 2, () => {
      panel(k, 0, 1.303, 0, 2.433, 2.606, '#51342b')
      panel(k, 0, 1.615, 0.012, 2.187, 1.696, 'light:#b6988c')
      for (let i = -5; i <= 5; i++) panel(k, i * 0.195, 1.614, 0.026, 0.041, 1.713, '#5e4138')
      for (let i = -4; i <= 4; i++) panel(k, 0, 1.614 + i * 0.182, 0.035, 2.214, 0.038, '#5e4138')
    })
  }
  // The old public-house plinth runs continuously below the windows.
  function openings(w: number, windows: [number, number, boolean?][]) {
    let cursor = 0
    for (const [x, d, door] of windows) {
      const start = x - d / 2,
        end = x + d / 2,
        bottom = door ? 0.046 : 0.673
      k.box((cursor + start) / 2, top / 2, -0.089, start - cursor, top, 0.178, wall)
      k.box(x, bottom / 2, -0.092, d, bottom, 0.18, wall)
      k.box(x, 2.351, -0.092, d, 0.754, 0.18, wall)
      panel(k, x, (1.992 + bottom) / 2, 0.018, d, 1.992 - bottom, glass)
      for (const dx of [start, end]) k.box(dx, (1.992 + bottom) / 2, 0.045, 0.078, 1.992 - bottom, 0.101, brown)
      k.box(x, bottom, 0.035, d, 0.089, 0.126, brown)
      if (door) k.box(x + 0.39, 0.992, 0.107, 0.045, 0.316, 0.072, 'metal:#beac8a')
      k.box(x, 2.187, 0.248, d + 0.251, 0.086, 0.643, brown, 0.285)
      k.box(x, 2.035, 0.547, d + 0.248, 0.207, 0.05, brown)
      k.sign(x, 2.035, 0.582, d * 0.741, 0.181, 'Pipasha', 'transparent', '#f8e3bc', 0, {
        font: 'Georgia,serif',
        weight: 500,
        height: 0.82,
        border: false,
      })
      cursor = end
    }
    k.box((cursor + w) / 2, top / 2, -0.089, w - cursor, top, 0.178, wall)
    k.box(w / 2, 0.164, 0.008, w, 0.328, 0.059, black)
  }
  k.at(11.89, 0, 0, 0, () => openings(6.205, [[3.425, 1.847]]))
  k.at(18.095, 0, 0, Math.PI / 2, () => {
    openings(14.482, [
      [3.542, 1.847],
      [7.529, 1.074, true],
      [9.261, 1.383],
      [12.713, 1.476],
    ])
    label(k, 10.768, 2.562, 4.16, 'Pipasha', brown, true)
    k.box(1.289, 3.989, 0.094, 1.443, 1.639, 0.179, brown)
    k.sign(1.289, 4.379, 0.19, 1.338, 0.497, 'Pipasha', 'transparent', '#f8e3bc', 0, {
      font: 'Georgia,serif',
      weight: 500,
      height: 0.82,
      border: false,
    })
    k.sign(1.289, 3.68, 0.19, 1.211, 0.279, 'INDIAN CUISINE', 'transparent', '#e8d6b7', 0, {
      height: 0.55,
      border: false,
    })
  })
}

function roofline(k: Kit) {
  // Two distinct tiled ridges and the narrower slate wing on Ditton Walk.
  k.box(3.088, 4.337, -4.598, 6.174, 3.222, 9.196, wall)
  k.at(3.088, 0, -4.598, 0, () =>
    pitched(k, {
      w: 3.087,
      d: 4.598,
      eaves: 5.938,
      ridge: 9.536,
      finish: tile,
      wall,
      over: 0.155,
      verge: 0.092,
      trim: black,
    })
  )
  k.box(12.133, 4.19, -3.187, 11.919, 2.936, 6.374, wall)
  k.at(12.133, 0, -3.187, 0, () =>
    pitched(k, {
      w: 5.96,
      d: 3.187,
      eaves: 5.642,
      ridge: 8.732,
      finish: tile,
      wall,
      over: 0.094,
      verge: 0.073,
      trim,
    })
  )
  k.box(14.793, 3.927, -10.421, 6.516, 2.446, 8.132, wall)
  k.at(14.793, 0, -10.421, Math.PI / 2, () =>
    pitched(k, {
      w: 4.064,
      d: 3.258,
      eaves: 5.135,
      ridge: 7.341,
      finish: 'slate:#535253',
      wall,
      over: 0.119,
      trim: black,
    })
  )
  k.box(8.804, 3.116, -7.791, 5.272, 0.781, 2.86, wall)
  k.box(8.804, 3.533, -7.791, 5.332, 0.115, 2.922, 'metal:#525255')
  k.box(10.5, 3.118, -10.386, 2.141, 0.812, 2.666, wall)
  k.box(10.5, 3.571, -10.386, 2.192, 0.121, 2.738, 'metal:#525255')
  for (const [x, d] of [
    [7.264, 1.07],
    [10.059, 0.989],
    [13.995, 1.808],
  ])
    sash(k, x, 3.193, d, 1.716, green, 2)
  k.box(15.497, 4.106, 0.062, 0.117, 1.914, 0.171, green)
  k.box(15.497, 3.154, 0.057, 2.948, 0.198, 0.157, green)
  panel(k, 17.217, 3.967, 0.009, 0.513, 1.017, '#b19879')
  k.box(11.824, 2.804, 0.092, 12.422, 0.104, 0.159, trim)
  for (const x of [6.052, 11.437]) k.box(x, 2.779, 0.079, 0.086, 5.59, 0.088, gutter)
  k.at(18.095, 0, 0, Math.PI / 2, () => {
    sash(k, 3.52, 3.153, 1.261, 1.699, green, 2)
    sash(k, 3.237, 5.857, 0.669, 1.033, trim, 1)
    k.box(3.19, 5.549, 0.04, 6.413, 0.117, 0.119, trim)
    k.box(6.084, 2.501, 0.048, 0.104, 4.998, 0.097, gutter)
  })
  k.at(18.051, 0, 0, Math.PI / 2, () => {
    for (const x of [9.081, 12.948]) sash(k, x, 2.957, 0.924, 1.519, black, 1)
    k.box(6.924, 2.48, 0.064, 0.099, 4.974, 0.094, gutter)
  })
  k.at(3.088, 0, -9.196, Math.PI, () => {
    for (const x of [-1.744, 0.064, 1.915]) plainSash(k, x, 4.473, 0.016, 0.857, 1.297)
  })
  k.at(14.796, 0, -14.488, Math.PI, () => {
    for (const x of [-1.533, 1.437]) plainSash(k, x, 3.891, 0.016, 0.898, 1.384)
  })
  for (const [x, z, from, to] of [
    [5.679, -4.396, 8.423, 10.014],
    [13.588, -3.294, 8.068, 9.213],
    [14.755, -7.291, 6.646, 8.266],
    [17.245, -9.826, 5.029, 7.507],
  ])
    stack(k, x, z, from, to, stock)
}

const gutter = 'metal:#373633'
export default {
  id: 'w169741628',
  name: 'The former Globe public house',
  aliases: ['Newmarket Road Store', 'The Grill Brothers', 'The Wing Brothers', 'Pipasha'],
  view: [2553.704, -1035.844, 2526.62, -1052.91, 3.79],
  wall,
  roof: tile,
  eaves: 5.64,
  roofRise: 3.89,
  mass(k, site) {
    onPlot(k, site, [2509, -1057.1], [2526.6, -1052.9], ({ floor, foot }) => {
      const y = floor(11, 0)
      const base = Math.min(foot([0, 0], [18.1, 0]), foot([18.1, 0], [18.1, 14.49]))
      k.at(0, y, 0, 0, () => {
        const low = Math.min(-0.084, base - y)
        k.box(9.043, low / 2, -4.588, 18.088, -low, 9.176, stock)
        k.box(14.794, low / 2, -11.83, 6.521, -low, 5.329, stock)
        k.box(10.486, low / 2, -10.413, 2.096, -low, 2.49, stock)
        // Closed fronts. The display rooms occupy only the part visible
        // through the glass. Keep the former pub's mapped footprint solid.
        k.box(5.706, 1.359, -9.107, 11.414, 2.758, 0.195, wall)
        k.box(0.075, 1.372, -4.656, 0.147, 2.769, 9.306, wall)
        k.box(9.509, 1.365, -10.467, 0.212, 2.761, 2.483, wall)
        k.box(10.535, 1.366, -11.593, 2.116, 2.749, 0.219, wall)
        k.box(11.663, 1.383, -13.02, 0.264, 2.785, 2.926, wall)
        k.box(14.793, 1.344, -14.33, 6.51, 2.754, 0.309, wall)
        store(k)
        takeaway(k)
        dining(k)
        roofline(k)
      })
    })
    return true
  },
} satisfies BuildingDetail
