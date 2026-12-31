import type { Kit } from './kit'
import { counter, lining } from './blocks/displayJoinery'
import { framedPrint } from './blocks/shopDisplays'

// Sussex Street from Sidney Street, John Sutton, 2 April 2024.
// https://www.geograph.org.uk/photo/7739795
// The existing shop joinery sets the doors and thresholds on Sussex Street.
const brass = 'metal:#caa365',
  stone = 'portland:#e3cda8',
  shadow = 'portland:#b29b7a',
  ink = '#28272b',
  oak = '#83553c'

// The older N Chadwick survey (Geograph 6671348) supplies the portico and
// door proportions at 25 Sidney Street. Sutton shows the later dark refit
// on the Sussex side. See docs/places/sidney-approaches.md for the tenant.
const bronze = 'enamel:#493e38',
  ecco = { border: false, font: 'Arial, sans-serif', weight: 600, height: 1.02, pixelsPerMetre: 360 }

// Leather and trainer profiles share a sole. A sloping vamp and the
// contrasting heel collar make the pairs legible through the bronze frames.
function shoe(k: Kit, x: number, y: number, z: number, facing: number, style: number) {
  const tone = ['#b87848', '#494343', '#eee3ce', '#9b5b46', '#41516a', '#c49e76'][style % 6]
  const sole = style % 3 ? '#efebe0' : '#372b24'
  k.box(x, y + 0.018, z, 0.302, 0.036, 0.116, sole)
  k.box(x, y + 0.056, z, 0.288, 0.057, 0.107, tone)
  k.box(x - facing * 0.047, y + 0.097, z, 0.173, 0.056, 0.101, tone, 0, 0, -facing * 0.235)
  k.box(x - facing * 0.106, y + 0.136, z, 0.079, 0.021, 0.087, '#423933')
}

// The chamfer and its two long glazed returns enclose a single showroom.
// In entrance space the party line follows the end of Bubble Pop and
// cuts back to meet the final pier on Sussex Street.
function eccoRoom(k: Kit) {
  const cream = '!#e2d1b7',
    ash = '#aa7955'
  const outline = [
    [-2.847, 0],
    [2.847, 0],
    [12.005, -4.412],
    [10.66, -6.93],
    [-2.575, -7.42],
  ]
  for (let i = 0; i < outline.length; i++) {
    const [x, z] = outline[i],
      [u, v] = outline[(i + 1) % outline.length]
    k.tri([3, 0.057, -3.62], [x, 0.057, z], [u, 0.057, v], 'honedStone:#c6b49b')
    k.tri([3, 3.09, -3.62], [u, 3.09, v], [x, 3.09, z], '!#d7c5aa')
  }
  k.box(11.309, 1.557, -5.683, 2.866, 3.101, 0.095, cream, 0, -1.08)
  k.box(0, 0.063, -0.623, 2.807, 0.012, 1.244, '#625747')
  k.box(0, 0.051, 0.102, 3.015, 0.025, 0.211, bronze)

  // Backlit display bays alternate with shoe boxes and an ash till surround.
  k.at(4.045, 0, -7.152, -0.037, () => {
    k.box(0, 1.555, 0, 13.273, 3.11, 0.135, cream)
    k.box(0, 0.324, 0.23, 13.16, 0.539, 0.375, ash)
    k.box(-0.52, 1.782, 0.115, 2.958, 2.543, 0.131, ink)
    k.sign(-0.52, 2.053, 0.188, 1.573, 0.56, 'ecco', 'transparent', '#fff3db', 0, ecco)
    k.box(-0.52, 0.535, 1.571, 2.28, 0.959, 0.702, ash)
    k.box(-0.52, 1.025, 1.571, 2.36, 0.069, 0.766, '#ece2cd')
    k.box(-0.987, 1.143, 1.584, 0.103, 0.176, 0.156, ink)
    k.box(-0.987, 1.342, 1.584, 0.391, 0.247, 0.061, ink, -0.137)
    for (const [i, x] of [-5.445, -3.198, 2.141, 4.45].entries()) {
      k.box(x, 1.53, 0.096, 2.157, 2.818, 0.049, i % 2 ? '!#c2a17d' : '!#dac0a0')
      for (let j = 0; j < 5; j++) {
        const y = 0.618 + 0.399 * j
        k.box(x, y, 0.278, 2.115, 0.044, 0.333, ash)
        k.box(x, y - 0.025, 0.428, 2.045, 0.016, 0.018, 'light:#ffda99')
        if (j === 0) {
          for (let n = 0; n < 5; n++) {
            const u = x + (n - 2) * 0.392
            k.box(u, y + 0.108, 0.291, 0.376, 0.172, 0.247, (n + i) % 2 ? '#746150' : '#d7c4ae')
            k.box(u, y + 0.108, 0.416, 0.109, 0.064, 0.009, '#f1e3d2')
          }
        } else {
          for (const n of [-1, 0, 1]) shoe(k, x + n * 0.626, y + 0.022, 0.322, i % 2 ? 1 : -1, j + i * 3 + n)
        }
      }
    }
  })
  // Short benches to try on shoes, with the low feature table towards Sussex.
  for (const [x, z, r] of [
    [-0.91, -4.48, -0.32],
    [1.24, -3.41, 1.07],
    [7.12, -5.176, 0.27],
  ]) {
    k.at(x, 0.057, z, r, () => {
      for (const side of [-1, 1]) k.box(side * 0.603, 0.19, 0, 0.064, 0.38, 0.465, oak)
      k.box(0, 0.372, 0, 1.49, 0.073, 0.567, ash)
      k.box(0, 0.457, 0, 1.463, 0.111, 0.561, '#91614e')
    })
  }
  k.at(4.108, 0.057, -3.417, 0.397, () => {
    k.box(0, 0.368, 0, 1.886, 0.736, 0.793, ash)
    k.box(0, 0.751, 0, 2.018, 0.081, 0.878, cream)
    k.box(0, 0.87, -0.202, 1.88, 0.16, 0.37, oak)
    for (const d of [-1, 1])
      for (const i of [-1, 0, 1]) shoe(k, i * 0.58, d > 0 ? 0.792 : 0.951, d * 0.201, d, 3 + d + i)
  })
  for (const [x, z, w] of [
    [0.12, -1.99, 4.496],
    [1.452, -5.677, 7.213],
    [6.882, -5.83, 3.242],
    [5.658, -2.862, 2.16],
  ]) {
    k.box(x, 3.042, z, w, 0.106, 0.107, ink)
    for (let i = 0; i < 4; i++) {
      const u = x + (i - 1.5) * w * 0.279
      k.cyl(u, 2.916, z, 0.065, 0.084, 0.174, ink, 8, 0.37)
      k.cyl(u, 2.835, z - 0.032, 0.08, 0.08, 0.012, 'light:#ffebc5', 8, 0.37)
    }
  }
}

export function montaguEntrance(k: Kit, w: number) {
  eccoRoom(k)
  const opening = w * 0.529,
    pier = (w - opening) / 2
  k.box(0, 3.918, 0.125, w, 0.737, 0.284, stone)
  k.box(0, 3.784, 0.269, w, 0.052, 0.092, shadow)
  k.sign(0, 4.017, 0.276, w - 0.548, 0.434, 'MONTAGU HOUSE', 'transparent', '#f9d37e', 0, {
    border: false,
    font: 'Arial, sans-serif',
    height: 0.951,
    tracking: 0.225,
    weight: 500,
    pixelsPerMetre: 375,
    raised: true,
  })
  k.box(0, 4.259, 0.233, w + 0.079, 0.071, 0.271, shadow)
  // Retain the two leaves and centred opening. The glazing and metalwork
  // behind the fascia are estimates, without the former café's posters.
  k.box(0, 3.022, 0.073, opening, 1.084, 0.098, ink)
  k.sign(0, 3.024, 0.128, 1.667, 0.607, 'ecco', 'transparent', '#fcfaf0', 0, ecco)
  k.box(0, 2.461, -0.074, opening - 0.274, 0.041, 0.166, 'light:#ffdaa0')
  for (const s of [-1, 1]) {
    const x = (s * (opening + pier)) / 2,
      u = s * opening * 0.25
    k.box(x, 1.794, 0.119, pier, 3.538, 0.301, stone)
    // Stop the splayed ends with a stone arris where the two returns meet.
    k.box((s * w) / 2, 2.163, 0.119, 0.231, 4.242, 0.283, stone)
    k.box(x, 1.833, 0.273, pier - 0.442, 2.968, 0.043, shadow)
    k.box(x, 1.835, 0.29, pier - 0.543, 2.865, 0.045, stone)
    k.box(x, 0.187, 0.15, pier + 0.047, 0.308, 0.348, shadow)
    k.box(x, 3.48, 0.155, pier + 0.092, 0.144, 0.365, stone)
    k.box(x, 3.586, 0.174, pier + 0.178, 0.089, 0.393, shadow)
    k.box(s * (w / 2 - 0.088), 3.991, 0.231, 0.192, 0.373, 0.182, stone)
    k.box(u, 0.236, 0.155, opening / 2, 0.399, 0.072, bronze)
    k.box(u, 0.127, 0.195, opening / 2 - 0.042, 0.132, 0.022, brass)
    for (const d of [-1, 1]) k.box(u + d * (opening / 4 - 0.05), 1.317, 0.162, 0.102, 2.376, 0.101, bronze)
    k.box(u, 2.458, 0.154, opening / 2, 0.092, 0.114, bronze)
    k.box(u, 1.421, 0.179, opening / 2 - 0.2, 1.981, 0.004, 'plateGlass:#b9c0bb')
    for (const z of [0.071, 0.247]) k.rod(s * 0.13, 0.797, z, s * 0.13, 1.373, z, 0.017, brass)
    for (const y of [0.837, 1.333]) k.box(s * 0.13, y, 0.16, 0.082, 0.023, 0.18, brass)
  }
}

// The two windows turn onto the chamfer. The Sidney Street shelves repeat
// the fittings on the photographed Sussex return, stopping at Bubble Pop.
export function montaguWindows(k: Kit, w: number, sussex: boolean) {
  const n = sussex ? 6 : 4,
    width = w - 0.768,
    step = width / n,
    metal = 'metal:#bcafa3'
  k.box(0, 3.662, 0.092, w, 1.202, 0.216, '#63584e')
  k.box(0, 3.108, 0.168, w, 0.134, 0.268, bronze)
  k.box(0, 3.477, 0.217, 2.285, 0.704, 0.087, ink)
  k.sign(0, 3.468, 0.265, 1.978, 0.577, 'ecco', 'transparent', '#fffaf4', 0, ecco)
  for (const s of [-1, 1]) {
    const x = (s * (width + w)) / 4
    k.box(x, 1.636, 0.097, 0.384, 3.235, 0.321, stone)
    k.box(x, 0.167, 0.147, 0.412, 0.295, 0.349, shadow)
    k.box(x, 3.073, 0.145, 0.42, 0.132, 0.389, stone)
    k.box(s * 1.028, 3.893, 0.432, 0.029, 0.038, 0.529, ink)
    k.box(s * 1.028, 3.859, 0.679, 0.115, 0.075, 0.142, ink, -0.537)
  }
  k.box(0, 0.293, -0.206, width, 0.494, 0.513, '#9b7353')
  k.box(0, 0.542, -0.198, width, 0.042, 0.607, '#d1b18b')
  k.box(0, 0.285, 0.132, width, 0.51, 0.185, bronze)
  for (let i = 0; i <= n; i++) k.box(i * step - width / 2, 1.566, 0.197, 0.079, 3.053, 0.171, bronze)
  for (const y of [0.543, 2.368]) k.box(0, y, 0.205, width, 0.087, 0.17, bronze)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * step - width / 2
    k.box(x, 1.809, 0.258, step - 0.076, 2.459, 0.005, 'plateGlass:#d5dacf')
    k.box(x, 2.729, 0.254, 0.067, 0.641, 0.073, bronze)
    k.box(x, 0.277, 0.227, step - 0.228, 0.317, 0.016, '#15161b')
    for (const s of [-1, 1]) {
      k.box(x + (s * (step - 0.228)) / 6, 0.277, 0.239, 0.024, 0.322, 0.02, metal)
      k.box(x, 0.277 + s * 0.052, 0.24, step - 0.223, 0.021, 0.019, metal)
    }
    k.box(x, 2.824, 0.104, step * 0.79, 0.025, 0.042, 'light:#ffdeb0')
    // Give the glass a clear gap to the pairs and the end piers.
    const count = i % 3 === 1 ? 1 : 3
    const spacing = step * 0.3
    for (const s of [-1, 1])
      k.box(
        x + s * spacing,
        0.689 + (count - 1) * 0.208,
        -0.354,
        0.026,
        0.267 + (count - 1) * 0.416,
        0.035,
        bronze
      )
    for (let j = 0; j < count; j++) {
      const y = 0.8 + j * 0.416
      k.box(x, y, -0.176, step * 0.805, 0.045, 0.421, '#c4996c')
      k.box(x, y - 0.019, 0.037, step * 0.775, 0.014, 0.016, 'light:#ffd098')
      for (const s of [-1, 1]) shoe(k, x + s * step * 0.184, y + 0.0225, -0.109, -s, i + j * 2 + s + 1)
    }
  }
  if (sussex) {
    const u = width / 2 - 0.821
    k.box(u, 3.509, 0.665, 0.048, 0.053, 1.027, ink)
    for (const z of [0.63, 1.042]) k.box(u, 3.412, z, 0.018, 0.213, 0.024, ink)
    k.box(u, 2.979, 0.843, 0.104, 0.714, 0.751, ink)
    for (const s of [-1, 1])
      k.sign(
        u + s * 0.057,
        2.979,
        0.843,
        0.605,
        0.224,
        'ecco',
        'transparent',
        '#fffaf4',
        (s * Math.PI) / 2,
        ecco
      )
  }
}

function pane(k: Kit, x: number, w: number) {
  k.box(x, 1.211, 0.178, w - 0.06, 1.872, 0.005, 'plateGlass:#9faeb4')
}

// John Sutton's December 2025 Sussex Street view, right edge.
// https://www.geograph.org.uk/photo/8222292
// Keep the arch and the large gilt roundel at the Sidney Street end.
// An inner silver fillet follows the curved timber frame.
function archedMirror(k: Kit, x: number, y: number, r: number, rim: string) {
  const mirror = 'glass:#919c9e'
  const z = -0.342
  k.box(x, (y + 0.494) / 2, z, r * 2, y - 0.494, 0.035, mirror)
  for (const s of [-1, 1]) {
    k.box(x + s * r, (y + 0.494) / 2, z, 0.084, y - 0.494, 0.09, rim)
    k.box(x + s * (r - 0.043), (y + 0.494) / 2, z + 0.032, 0.016, y - 0.494, 0.035, 'metal:#dbd7c6')
  }
  const n = 14
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * i) / n,
      b = (Math.PI * (i + 1)) / n,
      t = (a + b) / 2
    k.tri(
      [x, y, z + 0.0175],
      [x + r * Math.cos(a), y + r * Math.sin(a), z + 0.0175],
      [x + r * Math.cos(b), y + r * Math.sin(b), z + 0.0175],
      mirror
    )
    const chord = 2 * r * Math.sin(Math.PI / (2 * n))
    k.box(x + r * Math.cos(t), y + r * Math.sin(t), z, chord + 0.012, 0.084, 0.09, rim, 0, 0, t - Math.PI / 2)
    k.box(
      x + (r - 0.044) * Math.cos(t),
      y + (r - 0.044) * Math.sin(t),
      z + 0.032,
      chord,
      0.018,
      0.035,
      'metal:#dbd7c6',
      0,
      0,
      t - Math.PI / 2
    )
  }
  k.box(x, 0.508, z, 2 * r + 0.056, 0.054, 0.098, rim)
}

function framingWindow(k: Kit, x: number, step: number, i: number) {
  const slate = '#425363'
  k.box(x, 0.181, 0.179, step - 0.028, 0.542, 0.063, slate)
  k.box(x, 0.161, 0.216, step - 0.201, 0.322, 0.018, '#1f2224')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.209, 0.161, 0.234, 0.021, 0.326, 0.022, 'metal:#434543')
    k.box(x, 0.161 + s * 0.064, 0.234, step - 0.212, 0.021, 0.018, 'metal:#635f58')
  }
  k.box(x, 0.461, -0.114, step - 0.043, 0.069, 0.743, slate)
  k.box(x, 0.326, -0.428, step - 0.062, 0.298, 0.076, oak)
  if (i === 0 || i === 5) {
    archedMirror(k, x, i === 0 ? 1.287 : 1.204, i === 0 ? 0.514 : 0.428, i === 0 ? 'metal:#c5c6c6' : brass)
    for (const s of [-1, 1]) framedPrint(k, x + s * 0.413, 0.656, -0.095, 0.29, 0.321, i + (s > 0 ? 1 : 0))
  } else if (i === 1) {
    k.box(x, 1.914, -0.313, 0.014, 0.445, 0.017, brass)
    k.cyl(x, 1.433, -0.284, 0.386, 0.386, 0.066, brass, 22, Math.PI / 2)
    k.cyl(x, 1.433, -0.247, 0.342, 0.342, 0.017, 'glass:#9a9d99', 22, Math.PI / 2)
    for (let j = -1; j <= 1; j++) framedPrint(k, x + 0.397 * j, 0.675, -0.156, 0.328, 0.358, j + 1)
  } else {
    const h = i === 2 ? 0.829 : 0.65
    framedPrint(k, x - 0.216, 0.496 + h / 2, -0.317, 0.814, h, i)
    framedPrint(k, x + 0.342, 0.742, -0.163, 0.493, 0.492, i + 1)
  }
}

// The active shop bays have one continuous clear pane in EastFrontages.
// Set the former shallow ledges back behind it, between the uprights.
export function courtDisplay(k: Kit, w: number, index: number, leaf = 3) {
  const step = w / 6
  if (index < 3) {
    // Carry the doorstep down the same slope as the column bases.
    k.box((leaf - 2.5) * step, -0.198, 0.167, step - 0.099, 0.436, 0.327, 'stone:#97877a')
  }
  if (index === 0) {
    const u = -w / 2 + 1.989
    k.box(u, 3.079, 0.238, 3.436, 0.381, 0.056, '#cfdee0')
    k.sign(u, 3.079, 0.272, 3.212, 0.321, 'cambridge framing centre', 'transparent', '#19202a', 0, {
      border: false,
      font: 'Arial, sans-serif',
      weight: 500,
      height: 0.83,
      tracking: 0.011,
      pixelsPerMetre: 370,
    })
  }
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * step
    if (index === 3) {
      pane(k, x, step)
      k.box(x, 2.463, 0.137, step - 0.057, 0.522, 0.028, 'glass:#494748')
      continue
    }
    if (i === leaf) continue
    k.box(x, 2.111, 0.074, step * 0.698, 0.056, 0.064, bronze)
    k.box(x, 2.079, 0.074, step * 0.69, 0.012, 0.059, 'light:#ffedc0')
    if (index === 0) {
      framingWindow(k, x, step, i)
      continue
    }
    if (i === 0 || i === 4) continue // Floor-mounted window forms.
    const shelf = 0.779
    k.box(x, shelf, -0.201, step - 0.087, 0.036, 0.541, '#aa8563')
    for (const s of [-1, 1])
      k.box(x + s * step * 0.39, (shelf + 0.176) / 2, -0.201, 0.043, shelf - 0.176, 0.387, oak)
    const cloth = index === 1 ? ['#9a5366', '#dbbba7', '#6e5463'] : ['#4f6170', '#dfd1bf', '#645247']
    // Folded stacks, with a higher hanging rail in the tailor's bays.
    for (let j = 0; j < 3 + (i % 2); j++)
      k.box(x + (j % 2) * 0.026, shelf + 0.053 + j * 0.072, -0.169, 0.53, 0.07, 0.332, cloth[(i + j) % 3])
    if (index === 2) {
      k.box(x, 1.983, -0.21, step - 0.08, 0.018, 0.022, brass)
      for (const side of [-1, 1]) {
        k.box(x + side * (step / 2 - 0.061), 1.384, -0.21, 0.021, 1.2, 0.022, brass)
        const u = x + side * 0.29
        k.box(u, 1.923, -0.206, 0.018, 0.126, 0.02, brass)
        const colour = cloth[(i + side + 3) % 3]
        k.box(u, 1.5, -0.199, 0.388, 0.746, 0.125, colour)
        for (const s of [-1, 1]) {
          k.box(u + s * 0.205, 1.54, -0.189, 0.094, 0.641, 0.136, colour, 0, 0, s * 0.102)
          k.box(u + s * 0.081, 1.773, -0.123, 0.061, 0.219, 0.021, '#ecdfc8', 0, 0, -s * 0.47)
        }
        k.tri([u - 0.074, 1.871, -0.134], [u, 1.637, -0.13], [u + 0.074, 1.871, -0.134], '#f9edda')
        k.box(u, 1.627, -0.114, 0.047, 0.406, 0.012, side === 1 ? '#783545' : '#30303a')
      }
    }
  }
}

// The hanging rack and wheeled cases in the original stand partly outside.
// Keep the stock within the case so the approach and stairs remain clear.
function handbag(k: Kit, w: number, tint: string, flap: boolean, hook: number) {
  const h = w * (flap ? 0.614 : 0.745),
    top = hook || h + 0.118,
    grip = hook ? 0.009 : w * 0.151,
    strap = hook ? ink : tint
  k.box(0, h / 2, 0, w * 0.922, h, 0.08, tint)
  for (const s of [-1, 1]) {
    k.box(s * w * 0.452, h / 2, 0, 0.029, h, 0.075, tint, 0, 0, s * (flap ? 0.115 : -0.128))
    k.rod(s * w * 0.264, h - 0.022, 0.018, s * grip, top, 0.012, 0.011, strap, 5)
    k.box(s * w * 0.264, h - 0.02, 0.045, 0.023, 0.024, 0.012, brass)
  }
  k.box(0, top, 0.012, grip * 2 + 0.014, 0.022, 0.019, hook ? brass : strap)
  if (flap) {
    k.tri([-w * 0.462, h, 0.041], [0, h * 0.49, 0.062], [w * 0.462, h, 0.041], 'light:' + tint)
    k.box(0, h * 0.54, 0.063, 0.049, 0.038, 0.013, brass)
    k.box(0, h * 0.572, 0.071, 0.034, 0.011, 0.006, 'light:#edcb87')
  } else {
    for (const s of [-1, 1]) k.box(s * w * 0.26, h * 0.74, 0.041, 0.019, h * 0.491, 0.012, '#493431')
    k.box(0, h * 0.902, 0.043, 0.079, 0.024, 0.013, brass)
  }
}

function luggage(k: Kit, x: number, w: number, i: number) {
  const palette = ['#b43f33', '#995270', '#ce8543', '#3d6686', '#ae3a68', '#bed24a', '#683444']
  // Bring the lower casement forward under the original top rail. Warm
  // strips and small hardware catch the light behind a single clear pane.
  k.box(x, 1.203, 0.275, w - 0.062, 1.874, 0.004, 'plateGlass:#d9d2be')
  for (const y of [0.259, 2.165]) {
    k.box(x, y, 0.22, w, 0.078, 0.147, '#3c302b')
    k.box(x, y, 0.296, w - 0.04, 0.014, 0.009, brass)
  }
  k.box(x, 2.09, 0.155, w * 0.688, 0.028, 0.074, 'light:#ffdd99')
  const shelf = 1.011 + (i % 2) * 0.073,
    hanging = i === 2 || i === 4
  for (const s of [-1, 1]) {
    k.box(x + s * w * 0.391, 1.253, 0.111, 0.023, 1.663, 0.027, brass)
    k.box(x + s * w * 0.38, 1.69, 0.123, 0.012, 0.693, 0.013, 'light:#d1a06d')
  }
  for (let j = 0; j < 2; j++) {
    const y = shelf + j * 0.496
    if (hanging && j) {
      k.box(x, 2.035, 0.183, w - 0.066, 0.021, 0.048, brass)
    } else {
      k.box(x, y, 0.182, w - 0.064, 0.028, 0.171, oak)
      k.box(x, y - 0.017, 0.25, w - 0.158, 0.013, 0.016, 'light:#cc925f')
    }
    const count = j && !hanging && i % 2 === 0 ? 3 : 2
    for (let t = 0; t < count; t++) {
      const tone = (i * 3 + j * 2 + t * 2) % palette.length,
        u = x + (t - (count - 1) / 2) * ((w * 0.826) / count),
        hook = j && hanging ? 2.035 : 0,
        foot = hook ? y - 0.083 + t * 0.071 : y + 0.014,
        size = (count === 3 ? 0.267 : 0.331) + 0.036 * (tone % 3)
      k.at(u, foot, 0.181, t % 2 ? 0.103 : -0.094, () =>
        handbag(k, size, palette[tone], tone % 2 === 0 || tone === 5, hook ? hook - foot : 0)
      )
    }
  }
  for (const s of [-1, 1]) {
    const u = x + s * w * 0.188,
      h = 0.456 + 0.074 * ((s + 1 + i) % 3),
      tint = ['#282834', '#35425b', '#574641', '#844569'][(4 + i + s) % 4]
    k.at(u, 0.332, 0.184, s * 0.128, () => {
      k.box(0, h / 2, 0, 0.417, h, 0.094, tint)
      for (const d of [-1, 1]) {
        k.box(d * 0.158, h / 2, 0.048, 0.022, h - 0.015, 0.016, 'metal:#bebdc4')
        k.box(d * 0.067, h + 0.03, 0, 0.013, 0.068, 0.017, 'metal:#dad6d1')
        k.box(d * 0.17, -0.014, 0.006, 0.044, 0.042, 0.045, ink)
      }
      k.box(0, h + 0.066, 0, 0.169, 0.03, 0.035, ink)
      k.box(0, h - 0.049, 0.05, 0.095, 0.023, 0.012, brass)
      k.box(0, h - 0.009, 0.049, 0.334, 0.011, 0.012, 'light:#b4a798')
    })
  }
}

function repairSign(k: Kit, x: number) {
  k.at(x, 2.61, 0.753, Math.PI / 2, () => {
    k.box(0.16, 0.508, 0, 1.029, 0.036, 0.041, ink)
    for (const s of [-1, 1]) k.box(s * 0.186, 0.452, 0, 0.018, 0.138, 0.024, ink)
    k.box(0, 0, 0, 0.598, 0.833, 0.047, '#f7f2e5')
    // Lobed outline of the leather hide on the two-sided repairs board.
    for (const s of [-1, 1]) {
      const run = (a: number, b: number, c: number, d: number) =>
        k.box(
          (s * (a + c)) / 2,
          (b + d) / 2,
          0,
          Math.hypot(c - a, d - b) + 0.009,
          0.021,
          0.055,
          ink,
          0,
          0,
          Math.atan2(d - b, s * (c - a))
        )
      run(0, 0.25, 0.073, 0.185)
      run(0.073, 0.185, 0.207, 0.167)
      run(0.207, 0.167, 0.126, 0.022)
      run(0.126, 0.022, 0.208, -0.135)
      run(0.208, -0.135, 0.07, -0.17)
      run(0.07, -0.17, 0, -0.238)
      for (const [y, label] of [
        [0.329, 'BAG'],
        [-0.329, 'REPAIRS'],
      ] as const)
        k.sign(0, y, s * 0.026, 0.557, 0.149, label, 'transparent', '#882b29', s === 1 ? 0 : Math.PI, {
          border: false,
          font: 'Arial, sans-serif',
          weight: 800,
          height: 0.9,
          pixelsPerMetre: 500,
        })
    }
  })
}

// Small Ionic porch, centred on the existing raised step.
function porch(k: Kit, x: number, step: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 0.595, 0.114, step - 0.087, 0.9, 0.035, oak)
    k.box(0, 0.589, 0.14, step - 0.273, 0.652, 0.029, '#694127')
    k.box(0, 1.616, 0.122, step - 0.097, 1.162, 0.005, 'plateGlass:#c3b59d')
    k.box(0, 2.054, 0.146, step * 0.453, 0.024, 0.018, 'light:#d6a571')
    k.box(0, 0.593, 0.153, step * 0.601, 0.528, 0.032, oak)
    k.box(0, 1.042, 0.157, step - 0.117, 0.074, 0.058, oak)
    for (const s of [-1, 1]) k.box(s * step * 0.33, 1.202, 0.146, 0.076, 2.048, 0.073, oak)
    for (const s of [-1, 1]) {
      const u = s * (step / 2 + 0.049)
      k.box(u, 1.33, 0.137, 0.212, 2.677, 0.173, stone)
      k.cyl(u, 1.398, 0.228, 0.113, 0.139, 2.494, stone, 14)
      k.cyl(u, 0.089, 0.224, 0.165, 0.165, 0.179, shadow, 14)
      k.cyl(u, 0.195, 0.224, 0.151, 0.151, 0.057, stone, 14)
      k.cyl(u, 2.648, 0.228, 0.134, 0.134, 0.07, shadow, 14)
      for (const side of [-1, 1]) {
        k.cyl(u + side * 0.099, 2.721, 0.312, 0.059, 0.059, 0.091, stone, 10, Math.PI / 2)
        k.cyl(u + side * 0.099, 2.721, 0.36, 0.033, 0.033, 0.013, shadow, 10, Math.PI / 2)
      }
      for (const [y, w, h, d] of [
        [2.797, 0.343, 0.092, 0.319],
        [2.934, 0.302, 0.19, 0.302],
        [3.073, 0.408, 0.095, 0.387],
      ])
        k.box(u, y, 0.224, w, h, d, stone)
    }
    // The semicircular fanlight sits under the triangular roof.
    const radius = step / 2 - 0.074,
      edge = (i: number): [number, number, number] => [
        radius * Math.cos((i * Math.PI) / 12),
        2.263 + radius * Math.sin((i * Math.PI) / 12),
        0.287,
      ]
    k.box(0, 2.222, 0.214, 2 * radius, 0.096, 0.193, oak)
    for (let i = 0; i < 12; i++) {
      const a = ((i + 0.5) * Math.PI) / 12
      k.tri([0, 2.263, 0.287], edge(i), edge(i + 1), 'glass:#272329')
      k.box(
        radius * Math.cos(a),
        2.263 + radius * Math.sin(a),
        0.287,
        0.199,
        0.114,
        0.206,
        stone,
        0,
        0,
        a + Math.PI / 2
      )
    }
    const rise = 0.692
    k.box(0, 3.171, 0.281, 2.044, 0.128, 0.448, shadow)
    k.tri([-0.997, 3.224, 0.443], [0.997, 3.224, 0.443], [0, 3.224 + rise, 0.443], stone)
    for (const s of [-1, 1]) {
      const angle = -s * Math.atan(rise)
      k.box(s * 0.5, 3.218 + rise / 2, 0.294, 1.253, 0.093, 0.506, stone, 0, 0, angle)
      k.box(s * 0.5, 3.278 + rise / 2, 0.297, 1.269, 0.036, 0.517, 'metal:#736d63', 0, 0, angle)
      k.box(s * 0.5, 3.152 + rise / 2, 0.476, 1.185, 0.046, 0.082, shadow, 0, 0, angle)
    }
  })
}

// Only the first floor on the leather shop return has the shallow arch
// and buff key visible above the white sash in Sutton's photograph.
export function leatherHeads(k: Kit, width: number, y: number) {
  for (const x of [-width / 3, 0, width / 3]) {
    const rise = (t: number) => 0.189 * (1 - t * t)
    for (let i = 0; i < 8; i++) {
      const a = i / 4 - 1,
        b = a + 0.25,
        u = x + (a + b) * 0.308,
        v = y + (rise(a) + rise(b)) / 2,
        angle = Math.atan2(rise(b) - rise(a), 0.154)
      k.tri(
        [x, y, 0.114],
        [x + b * 0.616, y + rise(b), 0.114],
        [x + a * 0.616, y + rise(a), 0.114],
        'glass:#475361'
      )
      k.box(u, v + 0.022, 0.112, 0.19, 0.055, 0.056, '#f7f0df', 0, 0, angle)
      k.box(u, v + 0.114, 0.074, 0.191, 0.134, 0.076, '#9a5c49', 0, 0, angle)
    }
    for (const s of [-1, 1]) k.box(x + s * 0.205, y + 0.084, 0.125, 0.018, 0.169, 0.021, '#f7f0df')
    k.box(x, y + 0.374, 0.107, 0.192, 0.261, 0.129, stone)
  }
}

// The shop shares the point at the right jamb with Finisterre. Its
// party wall runs away from the cases, leaving the full width for bags.
function leatherRoom(k: Kit, w: number) {
  const cream = '#ead8b8',
    colours = ['#ab592f', '#623f4b', '#2e4059', '#a33e36', '#626a38']
  lining(k, w, 2.584, 5.72, cream, '#a37651')
  for (const s of [-1, 1]) {
    // Tiered shelves at the back and a worktop for strap and bag repairs.
    const x = s * 2.297
    k.box(x, 1.21, -5.568, 2.896, 2.42, 0.072, '#5b4032')
    for (let i = 0; i < 3; i++) {
      const y = 0.781 + 0.525 * i
      k.box(x, y, -5.417, 2.88, 0.04, 0.345, oak)
      k.box(x, y - 0.027, -5.27, 2.713, 0.014, 0.03, 'light:#efca8e')
      for (let j = 0; j < 5; j++)
        k.at(x + (j - 2) * 0.535, y + 0.02, -5.362, s * 0.17, () =>
          handbag(k, 0.381, colours[(j + 2 * i + 2 + s) % 5], (i + j) % 2 === 0, 0)
        )
    }
    k.box(x, 0.382, -5.384, 2.894, 0.762, 0.451, oak)
  }
  k.box(0, 1.077, -5.589, 1.384, 2.154, 0.078, '#684535')
  k.box(0.531, 1.027, -5.514, 0.178, 0.032, 0.094, brass)
  k.at(-1.944, 0, -4.026, 0, () => counter(k, 3.018, '#633e2b', '#b88b5e'))
  k.box(-2.609, 0.973, -4.026, 0.789, 0.066, 0.469, '#39493c')
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++)
      k.cyl(-2.824 + 0.153 * i, 1.053, -4.026 + s * 0.102, 0.048, 0.048, 0.095, colours[i + 1 + s], 7)
  // Lower islands behind the windows leave the entrance clear.
  for (const x of [-1.903, 2.891]) {
    k.box(x, 0.364, -1.91, 1.603, 0.728, 0.607, '#603f32')
    k.box(x, 0.752, -1.91, 1.702, 0.063, 0.72, '#c19c72')
    for (const j of [-1, 0, 1])
      k.at(x + j * 0.521, 0.784, -1.913, j * 0.278, () => handbag(k, 0.405, colours[j + 2], j === 0, 0))
  }
}

export function leatherFront(k: Kit, w: number) {
  k.at(0, 0.176, 0.083, 0, () => leatherRoom(k, w))
  k.box(0, 0.017, -0.037, w, 0.318, 0.205, stone)
  for (const s of [-1, 1]) k.box(s * (w / 2 + 0.03), 1.34, -0.018, 0.178, 2.82, 0.182, oak)
  const step = w / 6,
    gold = '#ffdb9b',
    lettering = { border: false, weight: 600, height: 0.745, pixelsPerMetre: 400, raised: true }
  for (let i = 0; i <= 6; i++) {
    const u = (i - 3) * step
    k.box(u, 1.21, 0.233, 0.071, 1.987, 0.122, '#372e2c')
    k.box(u, 1.21, 0.295, 0.011, 1.917, 0.008, brass)
  }
  for (let i = 0; i < 6; ++i) {
    if (i === 3) continue
    const x = (i - 2.5) * step
    luggage(k, x, step, i)
    k.box(x, 2.457, 0.121, step - 0.062, 0.52, 0.042, '#302728')
    for (const s of [-1, 1]) k.box(x, 2.457 + 0.224 * s, 0.149, step - 0.117, 0.011, 0.015, brass)
    if (i === 1 || i === 2)
      k.sign(
        x,
        2.458,
        0.146,
        step - 0.225,
        0.279,
        i === 1 ? 'LEATHER' : 'GOODS',
        'transparent',
        gold,
        0,
        lettering
      )
  }
  k.sign(
    -w / 4 - 0.033,
    3.128,
    0.225,
    w / 2 - 0.849,
    0.461,
    'Cambridge Leather Bags',
    'transparent',
    gold,
    0,
    lettering
  )
  for (const y of [2.889, 3.372]) k.box(-w / 4, y, 0.221, w / 2 - 0.369, 0.019, 0.019, brass)
  k.box(-w / 2 + 0.108, 1.57, 0.17, 0.312, 3.14, 0.281, stone)
  k.box(-w / 2 + 0.149, 3.205, 0.172, 0.416, 0.159, 0.278, stone)
  repairSign(k, -w / 2 + 0.665)
  porch(k, step / 2, step)
}
