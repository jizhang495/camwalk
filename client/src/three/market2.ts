import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { paintedSheet, type Kit } from './kit'
import { masonry, opening, panel, sheet, stroke } from './blocks/botolphMasonry'
import { marketBlind } from './blocks/marketJoinery'
import { windowGlass } from './wallPanel'

// 2 Market Street, viewed from the south. Heights and clear widths follow
// the two surveyed panels of Magnus Manske's 2016 view. The solid backing
// ends at z = 0. Keep the whole display behind a single pane at z = .13.
const sage = 'paintedStock:#a6ad94',
  olive = '#7e8443',
  trim = '#949852',
  shade = '#545831',
  white = '#f5f2e8',
  glass = 'plateGlass:#9eaeb1',
  steel = 'metal:#b5b5ac'

// The photograph shows four panes across each sash. Use the shared
// triangular glazing here to keep the instanced Venetian blinds out of
// the two rooms. The upper room has pale fabric at the sides.
function sash(k: Kit, x: number, w: number, sill: number, head: number) {
  const high = sill > 6,
    inner = w - 0.164,
    y = (sill + head) / 2,
    h = head - sill,
    half = h / 2 - 0.064,
    paint = '#dcdad0'
  for (const s of [-1, 1]) {
    const z = s > 0 ? -0.077 : -0.102,
      v = y + (s * half) / 2,
      tint = high ? (s > 0 ? '#737f8d' : '#5b5b60') : s > 0 ? '#8b959e' : '#202531'
    const drape = high ? 0.121 : 0
    windowGlass(k, x, v, z, inner - drape * 2, half, 3, s < 0, 'glass:' + tint)
    if (high) {
      for (const side of [-1, 1])
        for (let i = 0; i < 3; i++) {
          const u = x + side * (inner / 2 - ((i + 0.5) * drape) / 3)
          panel(k, u, v, z, drape / 3, half, i === 1 ? 'glass:#897d74' : 'glass:#aca698', 0.83, 0.49)
        }
    }
    k.box(x + (s * (w - 0.082)) / 2, y, -0.067, 0.082, h, 0.087, paint)
    k.box(x, y + (s * (h - 0.064)) / 2, -0.069, inner, 0.064, 0.081, paint)
    for (const col of [-1, 0, 1]) k.box(x + (col * inner) / 4, v, z + 0.011, 0.019, half, 0.023, paint)
    k.box(x, v, z + 0.014, inner, 0.021, 0.026, paint)
  }
  k.box(x, y, -0.059, inner, 0.043, 0.098, '#cbc9c2')
  k.box(x, y - 0.03, -0.069, inner, 0.019, 0.074, '#74695f')
}

function upstairs(k: Kit, w: number) {
  const lights = [opening(0.066, 1.49, 4.214, 5.983, 0.112), opening(0.055, 1.405, 6.986, 8.704, 0.112)]
  k.at(w / 2, 0, 0.124, 0, () => {
    masonry(k, w, 4.021, 10.316, sage, lights, '#78755e')
    for (const { x, w, sill, head } of lights) {
      sash(k, x, w, sill, head - 0.084)
      k.box(x, head - 0.042, -0.069, w, 0.084, 0.074, '#69614e')
      k.box(x, sill - 0.042, 0, w + 0.16, 0.086, 0.217, '#999d84')
      k.box(x, sill - 0.008, 0.061, w + 0.17, 0.026, 0.115, '#bbbcae')
    }
  })
  // The parapet is flush above a very thin string line.
  k.box(w / 2, 9.354, 0.135, w, 0.032, 0.043, '#a2a58c')
  k.box(w / 2, 10.32, 0.018, w, 0.081, 0.31, 'stone:#817965')
  for (const right of [false, true]) {
    const x = right ? w - 0.157 : 0.133,
      radius = right ? 0.046 : 0.071,
      paint = right ? 'enamel:#858783' : 'enamel:#8b8c6d',
      z = radius + 0.142,
      top = right ? 9.31 : 10.21
    const edge = right ? w : 0,
      back = right ? 0 : 0.124,
      front = right ? 0.124 : 0
    sheet(k, [edge, 4.021, back], [edge, 10.316, back], [edge, 10.316, front], [edge, 4.021, front], sage)
    k.rod(x, 4.26, z, x, top, z, radius, paint)
    k.rod(x, 4.28, z, right ? w - 0.063 : x, 4.036, 0.117, radius, paint)
    if (!right) k.rod(x, 10.17, z, x, 10.247, 0.121, radius, paint)
    for (const y of right ? [4.48, 5.1, 6.48, 7.8, 8.75] : [4.49, 5.96, 7.64, 8.86, 9.99])
      k.cyl(x, y, z, radius + 0.021, radius + 0.021, 0.045, paint, 8)
  }
  k.box(w - 0.157, 9.337, 0.201, 0.238, 0.176, 0.19, 'enamel:#76797a')
  k.box(w - 0.157, 9.428, 0.209, 0.282, 0.038, 0.215, '#565458')
  k.box(1.55, 4.407, 0.205, 0.29, 0.428, 0.16, '#cdc29c')
  for (let i = 0; i < 4; i++) panel(k, 1.55, 4.437 + 0.032 * i, 0.287, 0.126, 0.014, '#7d755e')
}

// Geograph 7532568 shows a square board suspended from the bracket and
// lettering running from bottom left to top right. Share one line of type.
function blade(k: Kit) {
  const x = 0.956,
    rod = 'metal:#684530'
  const { map, onBeforeRender } = paintedSheet(352, 80, (ctx) => {
    ctx.font = '700 79px Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = white
    ctx.fillText('scribbler', 176, 44, 340)
  })
  const ink = new MeshStandardMaterial({ map, alphaTest: 0.42, roughness: 0.54 })
  ink.onBeforeRender = onBeforeRender
  const letters = new PlaneGeometry(0.875, 0.199).rotateZ(Math.PI / 4)
  k.rod(x, 5.142, 0.121, x, 5.142, 1.164, 0.024, rod)
  k.cyl(x, 5.142, 0.145, 0.074, 0.074, 0.049, rod, 12, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.rod(x + s * 0.402, 5.726, 0.124, x, 5.142, 0.722, 0.008, rod, 6)
    k.rod(x, 5.142, 0.635 + 0.287 * s, x, 4.92, 0.635 + 0.287 * s, 0.011, rod, 6)
    const print = new Mesh(letters, ink)
    print.rotation.y = (s * Math.PI) / 2
    print.position.set(x + s * 0.027, 4.54, 0.635)
    k.mountSign(print)
  }
  k.box(x, 4.54, 0.635, 0.045, 0.781, 0.816, '#8e952c')
}

const papers = ['#79a7b4', '#b45750', '#d6bc80', '#477678', '#d9bd9b', '#833f4a', '#deab5e', '#768ea4']

// Recessed ranks of small packs at the back of the window. The front
// ledges project a further 6 cm and carry the individual printed cards.
function rack(k: Kit, x: number, low: number, pitch: number, rows: number, seed: number) {
  const wraps = ['#775645', '#47615e', '#986e58', '#745353', '#435664', '#a88357']
  for (let j = 0; j < rows; j++) {
    const base = low + j * pitch
    k.box(x, base, 0.023, 0.379, 0.019, 0.027, '#644638')
    for (let i = 0; i < 2; i++) {
      const n = seed + 3 * j + i,
        u = x + (i - 0.5) * 0.177,
        h = pitch - 0.034 - (n % 3) * 0.016
      panel(k, u, base + h / 2 + 0.01, 0.026, 0.162, h, wraps[n % wraps.length], 0.59, 0.91)
      panel(k, u, base + h * 0.75, 0.03, n % 2 ? 0.092 : 0.064, 0.022, '#ba9f7e')
    }
  }
}

// Small folded cards and two larger suspended samples. Use the same
// print motifs at both sizes, with one plain paper back per card.
function card(k: Kit, x: number, y: number, z: number, w: number, n: number) {
  const h = w * 1.32,
    ink = n % 2 ? '#fbefdc' : '#2f4651'
  panel(k, x, y, z, w, h, papers[n % papers.length])
  const point = (a: number, b: number): [number, number, number] => [x + a * w, y + b * h, z + 0.003]
  if (n % 3 === 0) {
    k.tri(point(-0.34, -0.149), point(-0.04, -0.149), point(-0.04, 0.341), ink)
    k.tri(point(0.045, -0.149), point(0.32, -0.149), point(0.045, 0.222), '#f4d487')
    panel(k, x, y - h * 0.213, z + 0.003, w * 0.717, h * 0.069, '#523e35')
  } else if (n % 3 === 1) {
    panel(k, x, y, z + 0.003, w * 0.671, h * 0.366, ink)
    for (const s of [-1, 1]) stroke(k, x + s * w * 0.326, y + h * 0.158, x, y, z + 0.006, w * 0.035, '#b36a55')
  } else {
    k.tri(point(-0.36, 0.094), point(0.36, 0.094), point(0, 0.29), ink)
    panel(k, x, y - h * 0.068, z + 0.003, w * 0.556, h * 0.318, '#f2dfb3')
    panel(k, x, y - h * 0.12, z + 0.006, w * 0.151, h * 0.216, '#476168')
  }
}

function display(k: Kit, w: number, right: boolean) {
  const start = right ? 3 : 7
  // Recessed field below the glazing with a raised moulding around it.
  k.box(0, 0.463, 0.067, w, 0.69, 0.142, olive)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.13), 0.467, 0.144, 0.045, 0.314, 0.041, trim)
    k.box(0, 0.467 + s * 0.177, 0.148, w - 0.215, 0.04, 0.051, s > 0 ? shade : trim)
  }
  k.box(0, 0.824, 0.101, w, 0.059, 0.216, trim)
  k.box(0, 0.773, 0.146, w, 0.042, 0.057, shade)
  marketBlind(k, 0, 0.85, 3.49, w, 0.012, '#52372a')
  for (const side of [-1, 1]) rack(k, side * (w / 2 - 0.225), 1.143, 0.275, 5, start + side)
  // The lower cards sit on two tiers. Leave a little stock visible behind
  // the suspended sample at the sides of the display.
  for (let row = 0; row < 2; row++) {
    const count = 5 - row,
      foot = 0.861 + 0.19 * row
    k.box(0, foot, 0.056, 1.108 - row * 0.2, 0.023, 0.091 - row * 0.028, '#987d57')
    for (let j = 0; j < count; j++) {
      const n = start + row * 5 + j,
        width = 0.162 + (n % 3) * 0.013
      card(k, (j - (count - 1) / 2) * 0.214, foot + 0.012 + width * 0.66, 0.095 - row * 0.026, width, n)
    }
  }
  k.box(0, 2.848, 0.064, w - 0.05, 0.029, 0.067, '#635343')
  const shift = right ? -0.065 : 0.048
  for (const s of [-1, 1]) {
    const x = shift + s * 0.323
    k.box(x, 2.394, 0.066, 0.012, 2.186, 0.013, steel)
    k.cyl(s * 0.425, 2.802, 0.059, 0.048, 0.048, 0.112, '#392f25', 8, -0.556)
    k.cyl(s * 0.425, 2.748, 0.092, 0.044, 0.044, 0.013, '!#ffdda1', 8, -0.556)
  }
  k.box(shift, 1.887, 0.065, 0.659, 0.914, 0.036, '#887a66')
  panel(k, shift, 1.887, 0.085, 0.62, 0.868, white)
  card(k, shift, 1.887, 0.089, 0.572, right ? 6 : 5)
  panel(k, 0, 2.17, 0.13, w, 2.64, glass)
}

// Hint at the card spinner and the rolls of gift wrap behind the entrance.
// There is no traversable interior here. Set the door glass back from the
// side panes and keep the level threshold centred on n2382449978.
function entrance(k: Kit, w: number) {
  marketBlind(k, 0, 0.069, 2.654, w, 0.01, '#3e271c')
  for (const s of [-1, 1]) {
    rack(k, s * 0.523, 1.27, 0.273, 5, 4 + s)
    k.box(s * (w / 2 - 0.076), 1.36, 0.058, 0.112, 2.559, 0.079, shade)
    k.box(s * (w / 2 - 0.14), 1.36, 0.075, 0.024, 2.559, 0.071, '#413622')
  }
  k.box(0, 1.249, 0.03, 0.042, 2.168, 0.034, '#6d5945')
  for (let j = 0; j < 5; j++) {
    const y = 1.026 + j * 0.29
    k.box(0, y, 0.041, 0.694, 0.021, 0.05, '#9a7961')
    for (let i = 0; i < 3; i++) card(k, (i - 1) * 0.206, y + 0.13, 0.053, 0.18, j * 5 + i)
  }
  for (let j = 0; j < 7; j++) {
    const x = (j - 3) * 0.063,
      h = 0.634 + (j % 3) * 0.053
    k.cyl(x, 0.194 + h / 2, 0.044, 0.029, 0.029, h, papers[j], 6)
    panel(k, x, 0.539 + (j % 3) * 0.024, 0.074, 0.051, 0.071, '#c4b094')
  }
  k.box(0, 0.216, 0.045, 0.56, 0.109, 0.071, '#715440')
  k.box(0, 0.093, 0.046, 0.757, 0.134, 0.082, '#493931')
  k.box(0, -0.02, 0.08, w, 0.238, 0.151, '#383327')
  panel(k, 0, 1.369, 0.091, w, 2.56, glass)
  k.box(0, 1.351, 0.103, 0.012, 2.58, 0.023, '#564f45')
  for (const s of [-1, 1]) {
    const x = 0.114 * s
    k.rod(x, 1.064, 0.179, x, 1.574, 0.179, 0.015, 'enamel:#ada798')
    for (const y of [1.064, 1.574]) k.rod(x, y, 0.09, x, y, 0.179, 0.015, steel)
  }
  marketBlind(k, 0, 2.657, 3.49, w, 0.038, '#635c61')
  panel(k, 0, 3.071, 0.13, w, 0.827, glass)
  k.cyl(0, 3.071, 0.144, 0.295, 0.295, 0.018, '#d5ad11', 32, Math.PI / 2)
  k.sign(0, 3.071, 0.157, 0.421, 0.437, '2', 'transparent', white, 0, { font: 'Arial', height: 1.08 })
}

export function market2(k: Kit, w: number) {
  upstairs(k, w)
  blade(k)
  const mid = w / 2,
    half = w * 0.152,
    jamb = 0.447,
    bay = mid - half - jamb
  for (const s of [-1, 1]) {
    const x = mid + s * (mid - jamb / 2)
    k.box(x, 1.865, 0.081, jamb, 4.17, 0.177, olive)
    k.box(x - s * 0.016, 2.826, 0.105, jamb + 0.031, 0.074, 0.237, trim)
    k.box(x - s * 0.007, 2.757, 0.102, jamb + 0.014, 0.039, 0.213, shade)
    k.box(x - s * 0.013, 3.917, 0.101, jamb + 0.025, 0.074, 0.248, trim)
    k.box(mid + s * (mid - jamb), 1.794, 0.148, 0.059, 3.397, 0.105, trim)
    k.box(mid + s * half, 1.778, 0.112, 0.071, 3.44, 0.159, olive)
    const centre = mid + s * (half + bay / 2)
    k.box(centre, -0.005, 0.063, bay, 0.268, 0.155, 'stone:#b1a38a')
    k.at(centre, 0, 0, 0, () => display(k, bay, s > 0))
  }
  k.at(mid, 0, 0, 0, () => entrance(k, half * 2))
  k.box(mid, 2.657, 0.147, w - 2 * jamb, 0.072, 0.116, olive)
  k.box(mid, 3.723, 0.075, w - 2 * jamb, 0.476, 0.166, '#8b903f')
  panel(k, w * 0.461, 3.723, 0.16, 0.011, 0.43, '#686d32')
  k.box(mid, 3.483, 0.128, w - 2 * jamb, 0.044, 0.113, trim)
  k.box(mid, 3.997, 0.124, w, 0.087, 0.28, shade)
  k.box(mid, 4.044, 0.128, w, 0.036, 0.306, trim)
  k.sign(w * 0.68, 3.727, 0.173, w * 0.395, 0.442, 'scribbler', 'transparent', white, 0, {
    font: 'Arial Rounded MT Bold, Arial, sans-serif',
    tracking: -0.025,
    height: 1.23,
    border: false,
    raised: true,
  })
}
