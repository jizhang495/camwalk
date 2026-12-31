import { counter } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { basin, styling } from './kiteSalons'
import { bead, bistro, cup, disc, shelves } from './shopProps'

const ink = '#2e2926'
const pale = '#fff0d9'
const oak = '#b7814c'
const walnut = '#664333'
const steel = 'metal:#c0c3be'
const glass = 'plateGlass:#bfd0d3'
const sides = [-1, 1]

// A flush horizontal finish, seen from above (trays) or below (lights).
function surface(k: Kit, x: number, y: number, z: number, w: number, d: number, tint: string, down = false) {
  const l = x - w / 2,
    r = x + w / 2
  const near = z + (down ? -d : d) / 2,
    far = 2 * z - near
  k.tri([l, y, near], [r, y, near], [r, y, far], tint)
  k.tri([l, y, near], [r, y, far], [l, y, far], tint)
}

export function pendant(k: Kit, h: number, shade: string) {
  const top = Math.min(2.217, h - 0.03)
  const bottom = top - 0.19
  k.box(0, (h + top) / 2, 0, 0.018, h - top, 0.018, 'metal:#c59c55')
  cup(k, 0, (top + bottom) / 2, 0, 0.081, 0.214, 0.19, shade, 7)
  for (let i = 0; i < 7; i++) {
    const a = (i * Math.PI * 2) / 7,
      b = ((i + 1) * Math.PI * 2) / 7
    k.tri(
      [0, bottom, 0],
      [0.214 * Math.cos(a), bottom, 0.214 * Math.sin(a)],
      [0.214 * Math.cos(b), bottom, 0.214 * Math.sin(b)],
      'light:#ffdc9a'
    )
  }
}

// The Hills Road terraces are divided square to the front, but the party
// walls at the ends of each plot run obliquely. Keep both glazed returns
// (the bakery and the supermarket) open to the same room as their fronts.
export function hillsRoom(
  k: Kit,
  w: number,
  h: number,
  d: number,
  wall: string,
  floor: string,
  inset: number,
  leftGlass = 0,
  rightGlass = 0
) {
  const end = rightGlass ? w + 0.06 * d : w
  const plane = (y: number, finish: string, up: boolean) => {
    const a: [number, number, number] = [0, y, -0.005]
    const b: [number, number, number] = [w, y, -0.005]
    const c: [number, number, number] = [end, y, -d]
    const e: [number, number, number] = [inset, y, -d]
    k.tri(a, up ? b : e, c, finish)
    k.tri(a, c, up ? e : b, finish)
  }
  plane(0, floor, true)
  plane(h, '#e9ddc8', false)
  panel(k, (inset + end) / 2, h / 2, -d, end - inset, h, wall)
  for (const side of sides) {
    const start = side < 0 ? leftGlass : rightGlass
    const slope = (side < 0 ? inset : end - w) / d
    const length = (d - start) * Math.hypot(1, slope)
    const x = (side < 0 ? 0 : w) + (slope * (start + d)) / 2
    k.at(x, 0, -(start + d) / 2, -Math.atan(slope) - (side * Math.PI) / 2, () => {
      panel(k, 0, h / 2, 0.049, length, h, wall)
      panel(k, 0, 0.065, 0.067, length, 0.13, walnut)
    })
  }
  const n = Math.ceil(w / 2.6)
  for (let i = 0; i < n; i++) {
    const u = inset + ((w - inset) * (i + 0.5)) / n
    surface(k, u, h - 0.008, -d * 0.55, 0.096, d * 0.62, steel, true)
    surface(k, u, h - 0.012, -d * 0.55, 0.082, d * 0.6, 'light:#fff0d4', true)
  }
}

function bench(k: Kit, w: number, paint: string) {
  k.box(0, 0.214, 0, w - 0.06, 0.428, 0.444, walnut)
  k.box(0, 0.468, 0, w, 0.08, 0.495, paint)
  k.box(0, 0.68, -0.212, w, 0.36, 0.081, paint)
}

// Two illuminated tiers. The upper shelf sits back so the lower trays
// are visible over the stall riser from the opposite side of the street.
export function pastryCase(k: Kit, w: number, stock: 'tarts' | 'slices' | 'mithai' | 'baklava') {
  const trim = stock === 'tarts' ? oak : stock === 'slices' ? ink : 'metal:#bb9256'
  k.box(0, 0.352, 0, w - 0.065, 0.704, 0.55, trim)
  panel(k, 0, 0.664, 0.28, w - 0.065, 0.026, pale)
  panel(k, 0, 0.967, 0.311, w, 0.524, glass)
  for (const s of sides) k.box(s * (w / 2 - 0.017), 0.967, 0.306, 0.034, 0.524, 0.034, trim)
  k.box(0, 1.231, 0.007, w, 0.032, 0.642, glass)
  k.box(0, 1.213, 0.29, w, 0.031, 0.041, trim)
  surface(k, 0, 1.193, 0.253, w - 0.05, 0.051, 'light:#ffdda0', true)
  const pitch = { tarts: 0.43, mithai: 0.33, baklava: 0.241, slices: 0.241 }
  const count = Math.floor((w - 0.085) / pitch[stock])
  for (const row of [0, 1]) {
    const y = 0.74 + row * 0.242,
      z = 0.132 - row * 0.122
    k.box(0, y - 0.018, z - 0.118, w, 0.036, 0.56, trim)
    for (let i = 0; i < count; i++) {
      const x = (w - 0.085) * ((i + 0.5) / count - 0.5)
      if (stock === 'mithai' || stock === 'baklava') {
        if (row && stock === 'mithai') {
          for (const side of sides) bead(k, x + side * 0.057, y + 0.05, z, 0.061, 0.057, 0.063, '#ec9322')
        } else {
          k.box(x, y + 0.04, z, 0.192, 0.08, 0.169, stock === 'baklava' ? '#d29443' : '#f2cf85')
          surface(k, x, y + 0.083, z, 0.134, 0.082, '#9a963f')
        }
      } else if (row) {
        const horns = stock === 'slices'
        bead(k, x, y + 0.048, z, horns ? 0.084 : 0.139, 0.062, 0.095, '#b96a28')
        if (horns) {
          for (const s of sides) bead(k, x + s * 0.072, y + 0.032, z + 0.041, 0.041, 0.033, 0.066, '#dc9b48')
        } else panel(k, x, y + 0.05, z + 0.097, 0.065, 0.019, '#dc9b48')
      } else if (stock === 'slices') {
        k.box(x, y + 0.056, z, 0.14, 0.112, 0.168, '#eab969')
        k.box(x, y + 0.12, z, 0.14, 0.016, 0.168, '#5e3421')
      } else {
        cup(k, x, y + 0.028, z, 0.101, 0.081, 0.056, '#e6ac56')
        bead(k, x, y + 0.059, z, 0.084, 0.044, 0.074, i % 2 ? '#a52c2f' : '#75364e')
      }
      if (i % 3 === 1) panel(k, x, y + 0.027, z + 0.142, 0.116, 0.058, stock === 'slices' ? ink : pale)
    }
  }
}

function breadRack(k: Kit, wood: string) {
  for (const s of sides) k.box(s * 1.44, 1.076, 0, 0.052, 2.152, 0.389, wood)
  for (const y of [0.41, 0.83, 1.25, 2.116]) {
    k.box(0, y, 0, 2.84, 0.044, 0.388, wood)
    if (y > 2) continue
    if (y > 1) {
      k.box(0, y + 0.145, 0.176, 2.84, 0.164, 0.03, wood)
      for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 0.293
        cup(k, x, y + 0.387, 0, 0.057, 0.065, 0.73, i % 3 ? '#cf8533' : '#dba052', 4)
        for (const dy of [0.45, 0.58]) panel(k, x, y + dy, 0.064, 0.059, 0.016, '#f4cd88')
      }
    } else
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 0.534
        bead(k, x, y + 0.123, 0.023, 0.225, 0.118, 0.165, (i + (y > 0.5 ? 1 : 0)) % 2 ? '#a2562a' : '#d99241')
        panel(k, x, y + 0.146, 0.159, 0.1, 0.02, '#f1c178')
      }
  }
}

function till(k: Kit, width: number, paint: string, top: string) {
  k.box(0, 0.445, 0, width - 0.06, 0.89, 0.59, paint)
  k.box(0, 0.915, 0, width, 0.05, 0.65, top)
  const u = width * 0.22
  k.box(u, 0.993, 0, 0.09, 0.106, 0.09, ink)
  k.box(u, 1.141, 0, 0.299, 0.2, 0.045, ink, 0.24)
  panel(k, u, 1.141, 0.036, 0.167, 0.067, '#607d82')
}

// No. 28. Low seating under the return, bread and fruit tarts.
// https://maisonclement.co.uk/locations/
export function maisonClement(k: Kit, w: number, h: number) {
  hillsRoom(k, w, h, 4.9, '#ecd9b9', '#96704d', 0, 0, 2.62)
  k.at(2.28, 0, -2.58, 0, () => pastryCase(k, 2.62, 'tarts'))
  k.at(4.26, 0, -2.58, 0, () => till(k, 1.34, oak, pale))
  k.at(2.86, 0, -4.662, 0, () => breadRack(k, oak))
  k.at(w - 0.32, 0, -1.59, -Math.PI / 2, () => bench(k, 2.2, '#455c62'))
  for (const x of [1.78, 3.14]) k.at(x, 0, -2.58, 0, () => pendant(k, h, '#bb7744'))
}

// No. 44. Dark tickets, smaller L-shaped counter and window seating.
// https://the-cambridge-oven.wheree.com/
export function cambridgeOven(k: Kit, w: number, h: number) {
  hillsRoom(k, w, h, 5.37, '#d9c8af', '#817468', 0)
  k.at(w - 1.57, 0, -0.46, Math.PI, () => bench(k, 2.08, '#607e83'))
  k.at(w - 0.67, 0, -2.24, -Math.PI / 2, () => pastryCase(k, 1.66, 'slices'))
  k.at(w - 1.353, 0, -3.405, 0, () => pastryCase(k, 2.02, 'slices'))
  k.at(w - 3.04, 0, -3.405, 0, () => counter(k, 1.35, '#51747d', pale))
  k.at(2.09, 0, -5.13, 0, () => breadRack(k, walnut))
  k.at(1.15, 0, -1.76, 0, () => pendant(k, h, ink))
}

// No. 30. The three barber stations step along the skew party wall.
// https://booksy.com/en-gb/140485_studio-30-barbers_barber_148251_cambridge
export function studio30(k: Kit, w: number, h: number) {
  const green = '#27493e'
  hillsRoom(k, w, h, 6.04, '#c4ad8c', '#87654c', 0.61)
  for (const z of [-1.26, -3.03, -4.8])
    k.at(0.134 - z * 0.1, 0, z, Math.PI / 2 - 0.1, () => styling(k, walnut, ink))
  k.at(w - 1.31, 0, -1.42, 0, () => counter(k, 1.8, green, oak))
  k.at(w - 0.42, 0, -3.48, -Math.PI / 2, () => bench(k, 1.77, green))
  k.at(w - 1.54, 0, -5.927, 0, () => basin(k))
  for (let i = 0; i < 3; i++)
    k.box(w - 1.937, 0.984 + i * 0.085, -1.41, 0.341, 0.084, 0.26, i === 1 ? '#d0b489' : pale)
  k.sign(3.241, 1.661, -6.031, 2.097, 0.489, 'STUDIO 30', green, pale)
}

function drinks(k: Kit, colour: string) {
  k.box(0, 1.01, 0, 1.36, 2.02, 0.55, ink)
  k.box(0, 1.886, 0.28, 1.308, 0.204, 0.047, colour)
  for (let row = 0; row < 4; row++) {
    const y = 0.224 + 0.392 * row
    k.box(0, y + 0.151, 0.285, 1.254, 0.35, 0.012, '#3c4649')
    for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 0.13
      const tint = ['#cc3731', '#c58038', '#35774d', '#aad2d8'][(row + (i >> 2)) % 4]
      cup(k, x, y + 0.135, 0.343, 0.049, 0.051, 0.24, tint)
      panel(k, x, y + 0.149, 0.393, 0.077, 0.058, pale)
    }
    k.box(0, y, 0.346, 1.27, 0.029, 0.141, steel)
  }
  panel(k, 0, 0.974, 0.418, 1.29, 1.594, glass)
}

// Nos. 32–34. Stacked cartons and drinks dispenser in the shop photo.
// https://www.glutoapp.com/de/lokal/20795/domino-s-pizza-cambridge-central
export function pizzaCentral(k: Kit, w: number, h: number) {
  const blue = '#00658c'
  hillsRoom(k, w, h, 5.22, '#d7c2ab', '#968c81', 0.2)
  k.at(w * 0.49, 0, -2.88, 0, () => {
    counter(k, 4.4, blue, steel)
    k.box(0, 0.578, 0.322, 4.375, 0.072, 0.022, '#db3643')
    k.sign(0, 0.431, 0.334, 1.634, 0.225, 'Collection', blue, pale, 0, { border: false })
    for (const s of sides)
      for (let i = 0; i < (s < 0 ? 6 : 4); i++) {
        const y = 0.968 + i * 0.056
        k.box(s * 1.678, y, 0, 0.402, 0.054, 0.398, pale)
        k.box(s * 1.678, y, 0.2, 0.338, 0.033, 0.007, i % 2 ? blue : '#b92838')
      }
  })
  k.at(3.47, 0, -4.69, 0, () => {
    k.box(0, 0.759, 0, 3.14, 1.518, 0.85, steel)
    for (const y of [0.949, 1.31]) {
      k.box(-0.122, y, 0.432, 2.533, 0.16, 0.022, ink)
      k.box(-0.122, y - 0.039, 0.448, 2.406, 0.019, 0.015, 'light:#e98738')
      k.cyl(1.34, y, 0.44, 0.054, 0.054, 0.037, ink, 8, Math.PI / 2)
    }
    k.box(0, 1.948, 0, 3.32, 0.34, 0.986, 'metal:#7c8284')
  })
  k.at(w - 1.17, 0, -3.647, -0.45, () => drinks(k, blue))
  k.at(0.69, 0, -1.961, Math.PI / 2, () => bench(k, 2.6, '#bc3940'))
}

// No. 48. A hot griddle and a two-tier sweet cabinet along the left,
// marble-topped tables at the other side of the ten-seat restaurant.
// https://cambridgefoodies.me.uk/2023/06/14/tawa-bites-hills-road/
export function tawaBites(k: Kit, w: number, h: number) {
  const saffron = '#d97926'
  hillsRoom(k, w, h, 6.85, '#d1b899', '#675344', 0)
  // The shorter end faces the window. Leave the door's sightline
  // free on the left, with the hot griddle in view behind it.
  k.at(1.008, 0, -2.684, Math.PI / 2, () => pastryCase(k, 2.38, 'mithai'))
  k.at(2.081, 0, -1.834, 0, () => pastryCase(k, 1.46, 'mithai'))
  k.at(2.081, 0, -1.834, 0, () => pendant(k, h, saffron))
  k.at(1.393, 0, -4.97, 0, () => {
    till(k, 2.235, '#463833', steel)
    k.box(-0.46, 0.969, 0, 0.922, 0.058, 0.515, ink)
    cup(k, -0.491, 1.015, 0.021, 0.209, 0.211, 0.033, '#e1ad4e', 8)
    for (const [i, paint] of ['#a63a27', '#d99936', '#57754a'].entries()) {
      const u = -0.233 + i * 0.132
      cup(k, u, 1.084, 0.21, 0.051, 0.058, 0.172, paint)
      cup(k, u, 1.202, 0.21, 0.021, 0.042, 0.064, pale)
    }
    k.box(-0.487, h - 0.316, 0, 1.374, 0.632, 0.803, 'metal:#8f877d')
    panel(k, -0.487, h - 0.59, 0.406, 1.322, 0.035, saffron)
  })
  k.at(2.754, 0, -6.481, 0, () => {
    shelves(k, 1.36, ink, ['#cc3731', '#c58038', '#35774d', '#aad2d8'], 3)
    panel(k, 0, 2.02, 0.178, 1.36, 0.16, saffron)
    panel(k, 0, 1.02, 0.178, 1.29, 1.84, glass)
  })
  for (const z of [-1.31, -3.457, -5.604]) {
    k.at(w - 1.397, 0, z, 0, () => {
      bistro(k, '#e1dcd2', '#8c432e')
      pendant(k, h, saffron)
      cup(k, -0.064, 0.766, -0.059, 0.171, 0.162, 0.032, steel, 7)
      for (const [i, paint] of ['#c36122', '#e6bf5e', '#608344'].entries()) {
        const x = (i - 1) * 0.094
        cup(k, x - 0.064, 0.811, -0.059, 0.038, 0.045, 0.058, paint, 4)
      }
    })
  }
  k.sign(4.716, 1.567, -6.84, 1.657, 0.42, 'TAWA BITES', ink, '#ffce6d')
}

// No. 50. Dispensary counter, waiting bench and toiletry shelves.
// https://www.nhs.uk/services/pharmacy/gft-davies-and-co/XFRH66
export function davies(k: Kit, w: number, h: number) {
  const green = '#176a4f'
  hillsRoom(k, w, h, 5.825, '#d6ded3', '#abaca3', 0.78)
  const creams = ['#719caf', '#e1d9bd', '#9daa75', '#ead8d3', '#b17674']
  k.at(w - 0.269, 0, -2.235, -Math.PI / 2, () => shelves(k, 2.62, pale, creams, 5))
  k.at(0.567, 0, -1.91, Math.PI / 2 - 0.133, () => shelves(k, 2.3, pale, creams, 5))
  k.at(3.454, 0, -5.561, 0, () => shelves(k, 4.428, pale, ['#e9dfca', '#9cbdc8', '#f1ebd6'], 6))
  k.at(3.256, 0, -4.131, 0, () => {
    counter(k, 3.39, '#e2e8dc', '#486083')
    for (const s of sides)
      k.box(0, 0.494, 0.326 + s * 0.002, s < 0 ? 0.364 : 0.114, s < 0 ? 0.114 : 0.364, 0.016, green)
    k.sign(0, h - 0.245, -1.195, 2.016, 0.322, 'Prescriptions', green, pale)
  })
  k.at(1.68, 0, -0.435, Math.PI, () => bench(k, 1.841, '#415e7b'))
}

// No. 52. The Russell Street corner looks into the same sales floor.
// Produce by the left window, two self-checkouts opposite the till.
// https://www.geograph.org.uk/photo/6963994
export function coopHills(k: Kit, w: number, h: number) {
  const turquoise = '#0696af'
  const cartons = ['#dbba54', '#789d66', '#b54739', '#dac7a2', '#6085a1']
  hillsRoom(k, w - 0.06, h, 6.95, '#d9dad0', '#9c9588', 1.35, 2.7)
  for (const x of [3.27, 6.334, 9.395]) {
    k.at(x, 0, -6.683, 0, () => {
      shelves(k, 2.952, steel, cartons, 5)
      k.box(0, 2.197, 0, 2.952, 0.196, 0.343, turquoise)
      k.box(0, 2.091, 0.168, 2.871, 0.023, 0.065, 'light:#fffae8')
    })
  }
  // Short aisles leave the end displays visible over the counters.
  for (const x of [3.51, 5.979, 8.477]) {
    k.box(x, 0.741, -4.67, 1.255, 1.482, 2.449, '#676661')
    for (let row = 0; row < 4; row++) {
      const y = 0.252 + 0.311 * row
      k.box(x, y, -3.311, 1.292, 0.046, 0.313, steel)
      for (let i = 0; i < 4; i++) {
        const u = x + (i - 1.5) * 0.31
        k.box(u, y + 0.131, -3.308, 0.28, 0.216, 0.202, cartons[(i + row) % cartons.length])
        panel(k, u, y + 0.136, -3.204, 0.19, 0.077, pale)
      }
    }
    k.box(x, 1.476, -3.311, 1.279, 0.119, 0.329, turquoise)
  }
  k.at(3.426, 0, -1.734, 0, () => counter(k, 3.643, '#53636b', steel))
  for (const x of [8.258, 9.65]) {
    k.box(x, 0.443, -1.616, 1.021, 0.886, 0.648, '#52616b')
    k.box(x, 0.911, -1.616, 1.095, 0.055, 0.689, steel)
    k.box(x, 1.097, -1.645, 0.085, 0.34, 0.082, ink)
    k.box(x, 1.29, -1.657, 0.419, 0.323, 0.075, ink, 0.16)
    k.box(x, 1.294, -1.616, 0.374, 0.268, 0.012, turquoise, 0.16)
    k.box(x + 0.357, 1.036, -1.433, 0.166, 0.212, 0.071, ink, -0.231)
  }
  for (const [i, paint] of ['#b3382c', '#ec9532', '#8da443'].entries()) {
    const x = 0.892 + i * 0.688
    k.box(x, 0.403, -0.596, 0.677, 0.806, 0.622, walnut)
    k.box(x, 0.821, -0.596, 0.667, 0.121, 0.608, '#775337')
    for (let j = 0; j < 5; j++)
      k.ball(x + (j - 2) * 0.123, 0.903 + (j % 2) * 0.046, -0.449 - (j % 2) * 0.124, 0.068, 0.073, 0.071, paint)
    panel(k, x, 0.755, -0.28, 0.147, 0.063, pale)
  }
  k.at(10.807, 0, -3.93, -Math.PI / 2, () => drinks(k, turquoise))
  // White dots on each side of the meeting stiles.
  for (const x of [6.24, 7]) {
    for (const y of [0.976, 1.503])
      for (let i = -2; i <= 2; i++) disc(k, x + i * 0.13, y, 0.018, 0.021, pale, 6)
  }
}
