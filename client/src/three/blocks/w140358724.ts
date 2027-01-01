import type { Kit } from '../kit'
import { disc, sliders } from '../regional/leisureFacades'
import { endYaw, wingYaw } from '../regional/places/plans/orchardTravelodge'
import { panel, sheet } from './botolphMasonry'
import { bistro, counter } from './displayJoinery'
import { frame, roomWindow, screen } from './orchardHotels'
import type { BuildingDetail } from './types'

// N Chadwick, September 2019, https://www.geograph.org.uk/photo/6659019,
// and the current operator gallery. The red shopfront wraps around the
// cladding. The first white pier is a glazed stair, not another guest bay.
const wall = 'render:#f4f2ed'
const stock = 'stock:#d9b485'
const grey = 'metal:#495563'
const shadow = '#282d35'
const red = 'enamel:#bd162f'
const navy = '#172946'
const steel = 'metal:#dedbd4'

function coping(k: Kit, x: number, h: number, z: number, w: number, d: number) {
  k.box(x, h - 0.343, z, w + 0.284, 0.217, d + 0.284, shadow)
  k.box(x, h - 0.115, z, w + 0.449, 0.263, d + 0.449, grey)
}

function cladding(k: Kit, w: number, xs: number[], lights: number[], seed: number) {
  panel(k, 0, 7.516, 0.008, w, 8.57, grey, 0.87, 1)
  for (let i = 1; i <= 9; i++) panel(k, 0, 3.21 + i * 0.869, 0.011, w, 0.023, shadow)
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i]
    for (const s of [-1, 1]) panel(k, x + s * 0.605, 7.505, 0.012, 0.022, 8.66, shadow)
    for (let j = 0; j < 3; j++)
      roomWindow(k, x, 4.614 + j * 2.812, 1.134, 1.151, seed + i * 4 + j, (seed + j + 4 * i) % 6 === 2)
  }
  for (const x of lights) {
    k.box(x, 11.302, 0.078, 0.149, 0.314, 0.172, frame)
    k.cyl(x, 11.332, 0.169, 0.067, 0.067, 0.394, steel, 6)
    k.cyl(x, 11.135, 0.169, 0.063, 0.063, 0.026, 'light:#efe8c4', 6)
  }
}

function endBlock(k: Kit) {
  const w = 14.96
  k.box(-w / 2, 7.582, -14.827, w, 8.902, 19.134, grey)
  coping(k, -w / 2, 12.121, -14.827, w, 19.134)
  k.at(-w / 2, 0, -5.26, 0, () => {
    cladding(k, w, [-0.425], [-0.425, 5.182], 3)
    for (const x of [-7.02, -3.36, 3.012, 5.934, 7.051]) panel(k, x, 7.48, 0.013, 0.021, 8.64, shadow)
    k.box(-4.237, 9.478, 0.127, 4.677, 2.896, 0.198, 'enamel:#192755')
    disc(k, -4.719, 9.942, 0.232, 0.794, '#f5efed', 0.635)
    disc(k, -4.719, 9.942, 0.243, 0.708, '#c6374d', 0.542)
    disc(k, -4.719, 9.736, 0.253, 0.613, '#2164a0', 0.337)
    k.sign(-4.236, 8.989, 0.257, 4.467, 1.048, 'Travelodge', 'transparent', '#f7f4ee', 0, {
      font: 'Arial',
      height: 0.821,
      weight: 600,
      border: false,
    })
  })
  k.at(0, 0, -9.077, Math.PI / 2, () => {
    cladding(k, 7.634, [-1.802, 1.451], [-3.15, -0.272], 6)
    for (let i = 0; i < 2; i++) roomWindow(k, i * 3.25 - 1.798, 1.578, 1.124, 1.218, 50 + i)
  })
  k.at(-w, 0, -14.827, -Math.PI / 2, () =>
    cladding(k, 19.134, [7.331, 3.528, -0.101, -3.74, -7.277], [7.331, 0.007, -6.91], 16)
  )
  // Solid back of house, with the public reception lights on the car park.
  k.box(-3.938, 1.342, -9.09, 7.876, 3.694, 7.66, wall)
  k.box(-7.477, 1.332, -20.383, 14.964, 3.739, 8.026, stock)
  k.box(-7.824, 1.365, -14.38, 0.198, 3.645, 4.24, wall)
  k.box(-4.019, 1.324, -12.61, 8.047, 3.764, 0.227, wall)
  k.at(-14.956, 0, -10.806, -Math.PI / 2, () => {
    for (const s of [-1, 1]) k.at(s * 3.83, 0, 0, 0, () => screen(k, 3.328, 0.145, 2.566, 3))
    sliders(k, 0, 0.013, 4.326, frame)
    k.box(0, 2.837, 0, 11.03, 0.79, 0.182, grey)
    k.box(0, 0.036, 0, 11.052, 0.123, 0.133, frame)
    k.box(0, 2.616, 0.768, 5.335, 0.167, 1.756, frame)
    k.box(0, 2.699, 0.809, 5.453, 0.099, 1.79, red)
    k.box(0.06, 0.116, -0.901, 3.778, 0.022, 1.684, '#474446')
    k.at(-2.136, 0.091, -4.68, 0, () => counter(k, 3.79, '#153d75', '#efe6d8'))
    panel(k, -2.716, 1.494, -6.974, 4.86, 2.77, navy)
    k.sign(-2.716, 1.88, -6.94, 2.295, 0.578, 'Travelodge', 'transparent', '#f4f3e8', 0, { border: false })
  })
}

function stair(k: Kit) {
  k.box(-0.98, 6.379, -14.579, 8.166, 13.572, 3.952, wall)
  coping(k, -0.98, 13.266, -14.579, 8.166, 3.952)
  k.box(1.723, 5.864, -19.149, 3.485, 12.707, 5.478, wall)
  coping(k, 1.722, 12.411, -19.149, 3.485, 5.478)
  k.box(0.872, 5.747, -23.06, 1.91, 12.534, 2.832, wall)
  k.at(2.762, 0, -12.438, 0, () => screen(k, 1.134, 0.47, 10.932, 1, true))
  k.at(3.341, 0, -14.333, Math.PI / 2, () => screen(k, 3.79, 0.47, 10.932, 4, true))
  k.box(2.759, 0.082, -14.402, 1.163, 0.769, 3.944, wall)
  k.box(2.759, 10.957, -14.402, 1.163, 0.081, 3.944, frame)
  k.box(0.69, 1.05, -12.559, 1.12, 2.176, 0.178, frame)
  panel(k, 0.69, 1.088, -12.453, 0.946, 1.967, 'glass:#32404a')
  k.box(0.296, 1.125, -12.416, 0.046, 0.457, 0.048, steel)
  panel(k, 0.697, 1.551, -12.434, 0.393, 0.202, '#d5ddcc')
}

// Stepped parapets under a continuous rise towards the A14. EA one-metre
// surface heights drop by a little over a metre halfway along the wing.
function slope(k: Kit, l: number, r: number, e: number, back: number) {
  const w = r - l,
    x = (l + r) / 2,
    d = 15.172
  const start = l < 0 ? -8.974 : l
  sheet(k, [l, e, 0], [r, e, 0], [r, back, -d], [start, back, -d], grey)
  sheet(k, [l, -0.647, 0], [start, -0.647, -d], [start, back, -d], [l, e, 0], wall)
  sheet(k, [r, -0.647, 0], [r, -0.647, -d], [r, back, -d], [r, e, 0], wall)
  panel(k, (r + start) / 2, back / 2 - 0.324, -d, r - start, back + 0.648, wall)
  k.box(x, 1.051, -0.51, w, 3.403, 1.023, stock)
  panel(k, x, (e + 2.746) / 2, 0, w, e - 2.752, wall, 1, 0.874)
  k.box(x, 2.781, 0.023, w, 0.103, 0.137, 'metal:#beae92')
  k.box(x, e - 0.161, -0.064, w + 0.336, 0.338, 0.482, grey)
  panel(k, x, e - 0.415, 0.119, w, 0.164, shadow)
  k.box(x, e - 1.149, 0.034, w, 0.078, 0.134, frame)
  k.at((r + start) / 2, 0, -d, Math.PI, () => {
    const count = Math.floor((r - start) / 3.29)
    for (let j = 0; j < count; j++)
      for (let i = 0; i < (e > 10 ? 4 : 3); i++)
        roomWindow(k, (j - (count - 1) / 2) * 3.291, 1.702 + i * 2.789, 1.111, 1.149, 17 + j * 3 + i)
    k.box(0, back - 0.18, 0.04, r - start, 0.367, 0.304, grey)
  })
}

function bedrooms(k: Kit) {
  slope(k, -0.584, 46.78, 10.063, 13.118)
  slope(k, 46.78, 92.191, 9.175, 11.713)
  for (const [x, w, y] of [
    [5.037, 11.253, 10.482],
    [40.05, 11.94, 10.423],
    [63.813, 6.366, 9.472],
    [87.237, 6.39, 9.48],
  ]) {
    k.box(x, y - 0.61, -0.176, w, 1.221, 0.461, wall)
    coping(k, x, y, 0.003, w, 0.331)
  }
  // Horizontal cedar boards occupy alternating full-height strips, with
  // buff brick below the rendered infill. Leave the heads free of seams.
  const tones = ['#59351f', '#69412b', '#775036', '#623c29', '#71412a']
  for (let i = 0; i < 28; i++) {
    const x = 2.609 + i * 3.214,
      h = i < 14 ? 8.876 : 8.538
    const timber = i % 5 === 0 || i % 5 === 1 || i === 3 || i === 13
    if (timber) {
      const u = i ? x - 0.31 : 1.471,
        w = i ? 2.493 : 3.943
      const rise = (h + 0.39) / 51,
        l = u - w / 2,
        r = u + w / 2,
        z = 0.039
      for (let j = 0; j < 51; j++) {
        const a = -0.39 + j * rise,
          b = a + rise
        const colour = 'weatheredOak:' + tones[(i * 2 + j * 7 + Math.floor(j / 3)) % 5]
        k.tri([l, a, z], [r, a, z], [r, b, z], colour, [
          [a, 0],
          [a, w],
          [b, w],
        ])
        k.tri([l, a, z], [r, b, z], [l, b, z], colour, [
          [a, 0],
          [b, w],
          [b, 0],
        ])
      }
      k.box(u, h, 0.048, w, 0.126, 0.176, grey)
    }
    k.at(x, 0, timber ? 0.044 : 0.008, 0, () => {
      for (let j = 0; j < 3; j++) {
        const y = 1.594 + j * 2.827 + (i < 14 ? 0.193 : 0.013)
        roomWindow(k, 0, y, 1.147, 1.163, 7 + i * 2 + j, j > 0 && (i < 3 || (i * 17 + j) % 7 < 2))
      }
    })
  }
  for (const x of [20.286, 33.487, 45.998, 68.443, 84.88]) {
    const h = x < 46.8 ? 9.667 : 8.894
    k.cyl(x, h / 2, 0.114, 0.056, 0.056, h + 0.32, grey, 7)
    for (const y of [0.384, 3.147, 6.251]) k.box(x, y, 0.113, 0.152, 0.07, 0.153, frame)
  }
}

// The refitted café faces the lawn on three sides. A deep blue tiled bar,
// book divider and high stools sit behind the first row of two-tops.
function cafe(k: Kit) {
  k.box(-7.48, -0.204, -8.21, 14.944, 0.586, 16.433, 'castConcrete:#a3977f')
  k.box(-7.48, 2.994, -8.204, 14.91, 0.685, 16.408, '#ebe7da')
  k.at(-7.48, 0, 0, 0, () => screen(k, 14.96, 0.1, 2.655, 10))
  k.box(-7.48, 2.979, -2.556, 15.317, 0.741, 5.532, red)
  k.box(-7.48, 2.578, -2.569, 15.111, 0.128, 5.456, '#59202b')
  for (const s of [-1, 1]) {
    const x = -7.48 + s * 7.48
    k.at(x, 0, -2.639, (s * Math.PI) / 2, () => screen(k, 5.278, 0.1, 2.656, 4))
    k.box(x, 1.269, -5.103, 0.322, 2.713, 0.463, red)
  }
  k.at(-7.48, 0.092, 0, 0, () => {
    // Stagger paired plank runs and turn their grain at the centre seam.
    const oak = ['#a2714c', '#b58053', '#93654c', '#ba916e', '#8d5a42']
    for (let i = 0; i < 14; i++)
      for (let j = 0; j < 22; j++) {
        const l = i * 1.06 - 7.42,
          r = l + 1.06,
          z = -0.333 - j * 0.256,
          y = 0.006
        const a = z + (i % 2 ? 0.0 : 0.299),
          b = z + (i % 2 ? 0.299 : 0)
        sheet(
          k,
          [l, y, a],
          [r, y, b],
          [r, y, b - 0.256],
          [l, y, a - 0.256],
          'weatheredOak:' + oak[(i * 23 + j * 9 + Math.floor(j / 3)) % 5]
        )
      }
    k.box(-3.468, 0.01, -10.728, 7.552, 0.019, 10.591, 'weatheredOak:#aa795e')
    k.box(3.311, 1.304, -5.382, 7.823, 2.608, 0.275, navy)
    k.at(3.696, 0, -4.164, 0, () => counter(k, 4.137, 'enamel:#233f59', '#f6e8d8'))
    for (let i = 0; i <= 27; i++) panel(k, 1.731 + i * 0.144, 0.458, -3.844, 0.011, 0.708, '#99aeb4')
    for (let j = 1; j < 4; j++) panel(k, 3.668, 0.104 + j * 0.177, -3.844, 3.982, 0.009, '#99aeb4')
    for (let j = 0; j < 4; j++) {
      const x = 2.432 + j * 0.813
      k.cyl(x, 0.676, -3.424, 0.174, 0.177, 0.094, '#855535', 9)
      for (const s of [-1, 1]) k.box(x + s * 0.135, 0.325, -3.424, 0.032, 0.65, 0.169, 'metal:#8d7052')
      panel(k, x, 1.749, -5.233, 0.576, 0.831, '#a7895c')
      panel(k, x, 1.749, -5.219, 0.543, 0.79, j % 2 ? '#d4b284' : '#eee1c9')
      for (let n = 0; n < 6; n++) panel(k, x, 1.555 + n * 0.071, -5.215, 0.311, 0.012, '#836855')
    }
    k.box(1.146, 1.591, -5.174, 1.35, 1.234, 0.148, 'foliage:#2f603c')
    k.sign(1.146, 1.772, -5.076, 0.667, 0.45, '85', 'transparent', '#f6fff3', 0, {
      font: 'Georgia',
      height: 0.862,
      border: false,
    })
    k.sign(1.146, 1.416, -5.076, 1.166, 0.299, 'bar cafe', 'transparent', '#f6fff3', 0, {
      font: 'Georgia',
      height: 0.893,
      border: false,
    })
    for (const x of [3.137, 3.303, 3.463]) {
      k.cyl(x, 1.115, -4.192, 0.031, 0.033, 0.467, steel, 7)
      k.rod(x, 1.294, -4.198, x, 1.281, -4.372, 0.027, 'metal:#c69d5a', 7)
      k.rod(x, 1.223, -4.134, x, 1.224, -4.195, 0.063, navy, 8)
    }
    k.box(5.152, 1.197, -4.257, 0.647, 0.469, 0.467, frame)
    panel(k, 5.152, 1.17, -4.014, 0.442, 0.218, '#111622')
    for (const x of [5.069, 5.245]) k.cyl(x, 1.006, -3.966, 0.049, 0.039, 0.081, '#eee3cd', 8)
    // Bookcase overlooking the dining room, with a lower display screen.
    k.box(-3.612, 1.186, -4.167, 3.64, 2.37, 0.276, '#273543')
    for (const x of [-5.355, -4.709, -2.598, -1.928]) k.box(x, 1.181, -3.975, 0.036, 2.362, 0.26, '#c59f74')
    for (let i = 0; i < 5; i++) {
      const y = 0.141 + i * 0.532
      k.box(-3.616, y, -3.963, 3.588, 0.027, 0.259, '#b29776')
      if (i < 4)
        for (let j = 0; j < 7; j++) {
          const h = 0.176 + 0.051 * ((i * 3 + j * 2) % 5)
          k.box(
            (i % 2 ? -5.286 : -2.543) + j * 0.073,
            y + h / 2,
            -3.966,
            0.067,
            h,
            0.188,
            ['#a38b79', '#caa874', '#86b4b0', '#cf6053'][(i + j) % 4]
          )
        }
    }
    panel(k, -3.666, 1.751, -3.808, 1.783, 0.886, '#24272c')
    panel(k, -3.666, 1.751, -3.794, 1.706, 0.812, 'glass:#344354')
    for (const [i, x] of [-6.176, -3.95, -1.645, 0.676, 2.974, 5.352].entries()) {
      k.at(x, 0.009, -0.958, 0.039 * Math.sin(i), () =>
        bistro(k, i % 2 ? '#c7a07c' : '#e2dbcd', ['#bf5e64', '#378a99', '#965238'][i % 3])
      )
      if (i < 4) k.at(x, 0.009, -2.825, -0.11, () => bistro(k, '#dab177', i % 2 ? '#717083' : '#407b8b'))
      const y = x < 0 ? 2.099 : 2.214,
        z = x < 0 ? -1.633 : -3.995
      k.cyl(x, (y + 2.543) / 2, z, 0.012, 0.012, 2.543 - y, shadow, 6)
      k.cyl(x, y, z, 0.042, 0.231, 0.109, shadow, 9)
      k.cyl(x, y - 0.097, z, 0.046, 0.044, 0.123, 'light:#fff3ce', 8)
    }
    for (let j = 1; j <= 8; j++) k.box(-7.223 + 1.577 * j, 2.548, -2.737, 0.168, 0.019, 0.164, 'light:#ffefc8')
    for (const z of [-6.665, -8.748, -10.864]) {
      k.at(-4.556, 0.009, z, 0, () => bistro(k, '#d2bb93', '#9b674c'))
      k.box(-4.568, 2.54, z, 0.169, 0.024, 0.152, 'light:#ffebc3')
    }
  })
}

export default {
  id: 'w140358724',
  name: 'Travelodge Cambridge Orchard Park',
  aliases: ['Travelodge Orchard Park'],
  view: [198.483, -3458.908, 197.74, -3470.89, 3.611],
  eaves: 10.063,
  roofRise: 3.203,
  mass(k) {
    k.at(197.74, 0, -3470.89, endYaw, () => {
      endBlock(k)
      stair(k)
      cafe(k)
    })
    k.at(218.05, 0, -3484.41, wingYaw, () => bedrooms(k))
    return true
  },
} satisfies BuildingDetail
