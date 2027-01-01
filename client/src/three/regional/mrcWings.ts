import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { coat } from './homeFinish'
import { pitched } from './placeParts'
import { end, link, middle, neck, pavilion, south, west, type Range } from './places/plans/mrcChaucer'

const brick = coat('brick:#a95337:#967460:0.691').tint
const dark = 'enamel:#434c52'
const steel = 'metal:#8c969a'
const pale = 'enamel:#d1d3cf'

function panels(k: Kit, mid: number, y: number, width: number, height: number, n: number) {
  const step = width / n
  for (let i = 0; i < n; i++) {
    const x = mid + (i + 0.5 - n / 2) * step
    panel(k, x, y, 0.043, step, height, dark)
    windowGlass(k, x, y, 0.047, step - 0.072, height - 0.081, 3 * i + 5, true)
  }
}

// The higher roof is set back from the landscaped entrance. On the
// garden side the grated walkway turns at the glazed stairwell.
function gallery(k: Kit) {
  const rail = 31.574,
    end = 37.382
  const x = -(rail + end) / 2
  const w = end - rail
  k.at(x, 3.486, 0, 0, () => {
    for (const z of [0.159, 1.729]) {
      k.box(0, -0.089, z, w, 0.173, 0.121, steel)
      k.box(0, 1.016, z, w, 0.04, 0.047, steel)
    }
    for (let i = 0; i <= 8; i++) {
      const u = w * (i / 8 - 0.5)
      k.box(u, -0.089, 0.938, 0.068, 0.173, 1.617, steel)
      if (i % 2 === 0) k.box(u, 0.51, 1.735, 0.047, 1.038, 0.042, steel)
    }
    for (let i = 0; i < 16; i++) k.box(0, -0.013, 0.244 + i * 0.094, w, 0.022, 0.044, 'metal:#7e8488')
    for (const y of [0.234, 0.494, 0.756]) k.box(0, y, 1.736, w, 0.037, 0.031, steel)
    for (const s of [-1, 1]) {
      const u = (s * w) / 2
      for (const y of [0.234, 0.494, 0.756, 1.016]) k.box(u, y, 0.929, 0.044, 0.036, 1.616, steel)
      k.box(u, 0.511, 0.143, 0.054, 1.037, 0.063, steel)
    }
  })
}

function access(k: Kit) {
  k.box(link.centre, (link.top - 0.26) / 2, link.middle, link.width, link.top + 0.26, link.depth, dark)
  k.box(link.centre, link.top, link.middle, link.width + 0.072, 0.131, link.depth + 0.211, steel)
  k.at(0, 0, link.front, 0, () => {
    const left = 23.813
    const width = west.left - left
    const mid = left + width / 2
    panels(k, mid, 1.281, width, 2.298, 2)
    panels(k, mid, 3.811, width, 2.668, 2)
    for (const x of [mid - 0.112, mid + 0.112]) k.box(x, 1.116, 0.128, 0.046, 0.516, 0.08, steel)
    panel(k, mid - 0.534, 1.594, 0.057, 0.803, 0.253, '#d9dcd8')
    for (const x of [mid - 0.682, mid + 0.535]) panel(k, x, 4.306, 0.062, 0.317, 0.054, '#d3ccac')
  })
  k.at(west.left, 0, -3.963, -Math.PI / 2, () => {
    const navy = '#173247',
      ink = '#ece8df',
      type = { height: 0.703, border: false }
    k.box(0, 1.567, 0.027, 0.539, 0.542, 0.051, navy)
    for (const [i, str] of ['MRC', 'COGNITION AND', 'BRAIN SCIENCES', 'UNIT'].entries())
      k.sign(0, 1.736 - i * 0.105, 0.056, 0.492, 0.092, str, navy, ink, 0, type)
  })
}

function westWing(k: Kit) {
  const { left, right, front, back, width, centre, middle, top } = west
  k.box(centre, (top - 0.42) / 2, middle, width, top + 0.42, west.depth, brick)
  // Frame the recessed upper band with a thin rim and shallow shadow.
  k.box(centre, top - 0.368, middle, width + 0.139, 0.707, west.depth + 0.139, dark)
  k.box(centre, top + 0.029, middle, width + 0.293, 0.116, west.depth + 0.293, steel)
  k.box(centre, 6.476, -11.532, width, 1.469, 10.818, 'matte:#969896')
  k.box(centre, 7.206, -12.189, width + 0.202, 0.277, 13.043, pale)
  k.box(centre, 7.341, -12.192, width + 0.261, 0.066, 13.127, steel)
  k.at(0, 0, front, 0, () => {
    for (const x of [30.848, 35.997, 41.136, 46.311]) {
      for (const y of [1.451, 4.061]) panels(k, x, y, 3.533, 1.502, 3)
      k.box(x, 3.158, 0.087, 3.696, 0.091, 0.19, 'castConcrete:#bdb7ac')
    }
  })
  k.at(0, 0, back, Math.PI, () => {
    const cover = 'matte:#d1cabe'
    k.box(-centre, 5.113, 0, width, 4.119, 0.051, cover)
    k.box(-40.781, 3.323, 0.082, 17.614, 0.511, 0.135, pale)
    panels(k, -41.041, 4.836, 17.052, 2.486, 14)
    panels(k, -28.517, 4.854, 4.616, 2.514, 4)
    k.box(-41.041, 4.666, 0.09, 17.082, 0.069, 0.073, dark)
    k.box(-41.041, 6.074, 0.092, 17.097, 0.064, 0.083, dark)
    for (const x of [-46.57, -43.791, -40.651, -36.371, -29.185]) {
      panels(k, x, 1.556, 1.025, 1.244, 1)
      k.box(x - 0.592, 1.559, 0.107, 0.144, 1.467, 0.214, 'castConcrete:#c7b491')
    }
    panels(k, -33.514, 1.285, 1.868, 1.983, 2)
    for (const x of [-34.576, -32.454]) k.box(x, 1.298, 0.112, 0.187, 2.086, 0.219, 'castConcrete:#c8b18b')
    k.box(-38.412, 1.597, 0.103, 0.119, 3.168, 0.123, dark)
    for (const x of [-42.541, -37.613, -32.714, -27.814]) k.cyl(x, 7.041, 0.943, 0.162, 0.187, 0.066, dark, 10)
    gallery(k)
  })
  for (const s of [-1, 1]) {
    const x = s > 0 ? right : left
    k.at(x, 0, middle, (s * Math.PI) / 2, () => {
      for (const u of s > 0 ? [-4.361, -1.561, 1.246] : [-4.361])
        for (const y of [1.518, 4.193]) panels(k, u, y, 1.827, 1.511, 2)
    })
  }
}

// Behind the house a low brown roof steps out at each change of width.
// The last, higher pair of pitches is visible over the garden office.
function returnWing(k: Kit, t: Range, ridge: number, hip: number, n: number) {
  const darkRed = coat('brick:#924f39:#907259:0.6').tint
  k.at(t.centre, 0, t.middle, Math.PI / 2, () => {
    k.box(0, (t.top - 0.41) / 2, 0, t.depth, t.top + 0.41, t.width, darkRed)
    pitched(k, {
      w: t.depth / 2,
      d: t.width / 2,
      eaves: t.top,
      ridge,
      finish: 'concreteTile:#9c9281',
      wall: darkRed,
      hips: [hip, hip],
      over: 0.136,
    })
    for (const s of [-1, 1])
      k.at(0, 0, (s * t.width) / 2, s === 1 ? 0 : Math.PI, () => {
        const width = t.depth / n
        for (let i = 0; i < n; i++) {
          const u = width * (i + 0.5 - n / 2)
          if (t === end && s > 0 && u > 2.99) continue
          const w = width * 0.657
          panels(k, u, 1.699, w, 1.424, 2)
          panel(k, u, 1.697, 0.062, w, 0.068, '#855241')
          if (t === end) panels(k, u, 4.234, w, 1.348, 2)
        }
      })
  })
}

function garden(k: Kit) {
  const t = pavilion
  const brown = 'wood:#735746'
  k.box(t.centre, (t.top - 0.249) / 2, t.middle, t.width, t.top + 0.249, t.depth, brown)
  k.box(t.centre, t.top, t.middle, t.width + 0.24, 0.116, t.depth + 0.22, dark)
  k.at(14.552, 0, -82.174, Math.PI / 2, () => {
    pitched(k, {
      w: 5.632,
      d: 3.639,
      eaves: t.top,
      ridge: 5.907,
      finish: coat('mossyClay:#675141').tint,
      wall: brown,
      hips: [2.046, 2.435],
      over: 0.108,
    })
  })
  // Weathered courses stand proud of the layer below. The lower boards
  // are greyer than the shingles under the eave in the September view.
  k.at(t.right, 0, t.middle, Math.PI / 2, () => {
    for (let i = 0; i < 15; i++) {
      const tint = i < 5 ? '#76665e' : i < 11 ? '#735442' : '#634738'
      const y = 0.472 + 0.191 * i
      k.box(0, y, 0.009, t.depth, 0.195, 0.043, 'wood:' + tint, -0.103)
      panel(k, 0, y - 0.082, 0.043, t.depth, 0.019, '#513d32')
      for (let j = 0; j < 32; j++)
        panel(k, (j - 15.77 + 0.434 * (i % 2)) * 0.333, y, 0.043, 0.009, 0.161, '#4b4137')
    }
    k.box(-t.depth / 2 + 0.058, 1.871, 0.129, 0.211, 3.081, 0.263, 'wood:#675c52')
    k.box(0.048, 1.481, 0.064, 1.102, 2.141, 0.092, 'wood:#684d3d')
    panel(k, 0.048, 1.474, 0.114, 0.972, 2.046, 'wood:#927561')
    panel(k, 0.048, 1.643, 0.126, 0.461, 0.872, '#d7c999')
    for (const y of [1.891, 1.567, 1.428]) panel(k, 0.048, y, 0.13, 0.333, 0.032, '#747358')
    k.box(0.048, 2.884, 0.112, 0.321, 0.109, 0.149, pale)
    k.box(2.164, 1.982, 0.092, 1.056, 1.013, 0.135, pale)
    panel(k, 2.164, 1.982, 0.17, 0.894, 0.86, 'glass:#29383a')
  })
}

export function laterWings(k: Kit) {
  access(k)
  westWing(k)
  returnWing(k, neck, 5.091, 1.461, 3)
  returnWing(k, middle, 5.622, 1.522, 5)
  returnWing(k, south, 5.179, 0.967, 9)
  returnWing(k, end, 8.893, 4.249, 7)
  garden(k)
}
