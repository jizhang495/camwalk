import { panel, sheet, stroke } from './blocks/botolphMasonry'
import { dressForm } from './blocks/displayForms'
import { knitTable, wardrobe } from './trinityTailoring'
import type { Kit } from './kit'
import { sheetSign } from './regional/kingStreetEast'
import { shadedReveal } from './trinityReveal'

// 19 Trinity Street. Tilman2007, Commons 199924475 (23 May 2026) for
// the hanging sign and displays. Manske's 19.jpg gives the front proportions.
// The shop occupies both skins of the shared Blue Boar wall.
const wood = '#522f27',
  lip = '#925f44',
  dark = '#301f20',
  grey = 'honedStone:#656970',
  pale = 'honedStone:#ccc6bd',
  charcoal = '#35383f',
  plate = 'plateGlass:#8b999f',
  brass = 'metal:#bea172'
const door = 3.07,
  bay = 1.754,
  spring = 2.57

// Each arch has a moulded edge, a curved soffit and a grille of small
// lights above it. The higher middle arch turns back to the door fanlight.
function arch(k: Kit, x: number, middle: boolean) {
  const rise = middle ? 0.391 : 0.248
  const y = (t: number) => spring + 4 * rise * t * (1 - t)
  const start = x - bay / 2,
    back = middle ? 0.123 : 0.278
  for (let i = 0; i < 12; i++) {
    const l = start + (i * bay) / 12,
      r = start + ((i + 1) * bay) / 12,
      a = y(i / 12),
      b = y((i + 1) / 12)
    sheet(k, [l, a, 0.312], [r, b, 0.312], [r, b + 0.093, 0.312], [l, a + 0.093, 0.312], wood, 0.6, 1.26)
    sheet(k, [l, a, back], [r, b, back], [r, b, 0.312], [l, a, 0.312], dark, 0.49, 1)
    stroke(k, l, a + 0.071, r, b + 0.071, 0.316, 0.016, lip)
    sheet(k, [l, a + 0.053, 0.267], [r, b + 0.053, 0.267], [r, 3.32, 0.267], [l, 3.32, 0.267], 'glass:#675d54')
    k.tri([x, spring, back], [r, b, back], [l, a, back], plate)
  }
  for (let i = 1; i < 10; i++) {
    const u = start + (bay * i) / 10,
      base = y(i / 10)
    k.box(u, (3.3 + base) / 2, 0.282, 0.025, 3.3 - base, 0.038, wood)
    if (middle) panel(k, u, (spring + base) / 2, 0.13, 0.023, base - spring, dark)
  }
  for (const v of [2.79, 2.951, 3.113]) {
    const span = (bay / 2) * (1 - Math.sqrt(Math.max(0, 1 - (v - spring - 0.044) / rise)))
    for (const s of [-1, 1]) panel(k, x + (s * (bay - span)) / 2, v, 0.303, span, 0.029, dark)
  }
  if (middle) k.box(x, spring, 0.125, bay, 0.07, 0.079, wood)
}

function display(k: Kit, x: number) {
  const w = bay - 0.079
  k.box(x, 0.281, 0.117, w, 0.647, 0.265, wood)
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 4
    panel(k, u, 0.338, 0.251, w / 2 - 0.085, 0.33, dark)
    k.box(u, 0.338, 0.256, w / 2 - 0.127, 0.281, 0.028, wood)
    panel(k, u, 0.338, 0.272, w / 2 - 0.192, 0.215, '#673a27', 0.54, 1.38)
    for (const v of [0.221, 0.461]) panel(k, u, v, 0.274, w / 2 - 0.163, 0.022, v < 0.3 ? lip : dark)
    panel(k, u, 0.338, 0.275, 0.052, 0.22, wood)
    k.box(x + (s * w) / 2, 1.656, 0.143, 0.043, 2.198, 0.267, wood)
  }
  for (const v of [0.123, 0.538, 0.61]) k.box(x, v, 0.232, w, 0.041, 0.157, v === 0.61 ? lip : dark)
  // Continue the panelled base back as a display platform. No back
  // panels behind the stock, so the two windows overlook the same room.
  k.box(x, 0.337, -0.37, w, 0.542, 0.728, wood)
  k.box(x, 0.607, -0.315, w, 0.052, 0.891, '#ad8058')
  k.box(x, 2.547, -0.212, w, 0.035, 0.855, dark)
  for (const u of [-0.574, 0.496]) {
    k.box(x + u, 2.537, 0.113, 0.078, 0.068, 0.081, dark)
    k.box(x + u, 2.501, 0.126, 0.06, 0.016, 0.068, '!#ffecba')
  }
  k.box(x, (spring + 0.623) / 2, 0.278, w, spring - 0.623, 0.004, plate)
  for (const u of [-0.59, 0.59]) {
    panel(k, x + u, 1.598, 0.281, 0.014, 1.949, dark)
    panel(k, x + u + 0.009, 1.598, 0.282, 0.005, 1.949, '#b1a182')
    panel(k, x + u * 0.45, 2.407, 0.281, 0.012, 0.381, dark)
  }
  for (const v of [2.225, 2.388, 2.547]) panel(k, x, v, 0.283, w, 0.017, dark)
}

function shoulderBag(k: Kit, x: number, y: number, z: number, colour: string) {
  for (const s of [-1, 1]) {
    k.rod(x + s * 0.112, y + 0.096, z, x, y + 0.367, z, 0.011, '#b28e69', 6)
    k.box(x + s * 0.121, y, z, 0.069, 0.204, 0.083, colour, 0, 0, s * 0.091)
  }
  k.box(x, y, z, 0.238, 0.224, 0.129, colour)
  panel(k, x, y, z + 0.066, 0.229, 0.219, '!' + colour, 0.23, 0.79)
  panel(k, x, y + 0.013, z + 0.069, 0.217, 0.016, wood)
  k.box(x, y + 0.012, z + 0.074, 0.034, 0.038, 0.019, brass)
}

function stock(k: Kit) {
  // Folded linen and bags on a stepped stand beside the north rail.
  shoulderBag(k, 0.909, 1.706, 0.153, '#635144')
  k.box(0.909, 2.325, 0.153, 0.013, 0.514, 0.013, brass)
  k.box(1.687, 2.073, 0.144, 0.828, 0.023, 0.026, brass)
  for (const x of [1.315, 2.035]) k.box(x, 2.32, 0.144, 0.014, 0.492, 0.014, brass)
  shoulderBag(k, 1.462, 1.706, 0.165, '#e2c89e')
  shoulderBag(k, 1.862, 1.706, 0.124, '#ac734d')
  for (const [x, top, count] of [
    [1.468, 0.997, 3],
    [1.873, 1.246, 3],
    [0.91, 0.634, 3],
  ]) {
    if (top > 0.7) {
      k.box(x, (top + 0.61) / 2, 0.142, 0.025, top - 0.61, 0.025, brass)
      k.box(x, top - 0.016, 0.147, 0.398, 0.032, 0.237, '#ba8d60')
    }
    for (let i = 0; i < count; i++) {
      const y = top + 0.033 + i * 0.066
      const u = x - 0.014 * i,
        cloth = ['#756458', '#baa287', '#e4d5b7'][i]
      k.box(u, y, 0.153, 0.371 - i * 0.018, 0.066, 0.201, cloth)
      panel(k, u, y, 0.255, 0.368 - i * 0.018, 0.06, '!' + cloth, 0.18, 0.82)
    }
  }
  // The May window has pale blue and ivory garments hanging beside a form.
  k.at(0, 0, -0.193, 0, () => dressForm(k, 4.317, 0.633, '#9e906f', 'skirt'))
  shoulderBag(k, 4.323, 1.453, 0.187, '#734429')
  k.box(5.101, 2.357, 0.129, 1.109, 0.024, 0.026, brass)
  for (const x of [4.607, 5.593]) k.box(x, 2.528, 0.126, 0.016, 0.343, 0.016, brass)
  for (const s of [-1, 1]) {
    const x = 5.101 + s * 0.237,
      hem = s < 0 ? 0.824 : 1.493,
      fabric = s < 0 ? '!#89b1dc' : '!#e6d6ba'
    k.box(x, 2.319, 0.127, 0.014, 0.087, 0.014, brass)
    if (s > 0) k.box(x, 1.148, 0.106, 0.365, 0.752, 0.086, '#443c38')
    k.tri([x - 0.188, 2.194, 0.137], [x + 0.188, 2.194, 0.137], [x, 2.283, 0.137], fabric)
    for (const side of [-1, 1]) {
      const shoulder = x + side * 0.188
      k.rod(x, 2.283, 0.126, shoulder, 2.193, 0.126, 0.015, '#bf9564', 6)
      if (s > 0) k.rod(shoulder, 2.137, 0.145, x + side * 0.198, 1.657, 0.127, 0.054, '#e4d6c2', 8)
    }
    for (let j = 0; j < 8; j++) {
      const u = (j - 4) / 4,
        v = u + 0.25,
        z = j % 2 ? 0.17 : 0.203,
        d = 0.373 - z
      sheet(
        k,
        [x + u * 0.224, hem, z],
        [x + v * 0.224, hem, d],
        [x + v * 0.187, 2.256 - 0.062 * Math.abs(v), d],
        [x + u * 0.187, 2.256 - 0.062 * Math.abs(u), z],
        fabric,
        j % 2 ? 0.46 : 0.66,
        j % 2 ? 0.78 : 1.01
      )
    }
    k.tri([x - 0.074, 2.26, 0.209], [x, 2.152, 0.212], [x + 0.074, 2.26, 0.209], wood)
    for (const side of [-1, 1]) {
      stroke(k, x + side * 0.067, 2.263, x + side * 0.017, 2.154, 0.216, 0.038, fabric)
      if (s < 0) k.rod(x + side * 0.171, 2.144, 0.15, x + side * 0.189, 1.958, 0.147, 0.048, '#90b3d7')
    }
    panel(k, x, 1.931, 0.208, 0.024, 0.461, s < 0 ? '#6789aa' : '#c6b6a4')
    if (s < 0) panel(k, x, 1.684, 0.208, 0.394, 0.026, '#755c4a')
    for (let j = 0; j < 4; j++) panel(k, x, 2.11 - 0.113 * j, 0.213, 0.017, 0.017, pale)
  }
}

function entrance(k: Kit) {
  const inset = -0.367
  shadedReveal(k, door, [0.57, inset], [0.831, 0.274], spring, wood, 0.38)
  for (const s of [-1, 1]) {
    k.box(door + s * 0.537, 1.307, inset, 0.084, 2.54, 0.115, dark)
    k.box(door + s * 0.461, 1.27, inset, 0.082, 2.372, 0.083, wood)
    k.at(door + s * 0.7, 0, -0.046, -s * 1.184, () => {
      k.box(0, 1.281, 0, 0.704, 2.562, 0.035, wood)
      for (let i = 0; i < 4; i++) k.box(0, 1.836 + 0.177 * i, 0.022, 0.332, 0.138, 0.013, 'glass:#62554b')
    })
    k.cyl(door - 0.435, 1.164, inset + s * 0.11, 0.015, 0.015, 0.347, brass, 8)
    for (const y of [1.02, 1.308]) k.box(door - 0.435, y, inset + s * 0.073, 0.027, 0.021, 0.077, brass)
  }
  k.box(door, 0.184, inset, 0.878, 0.199, 0.073, wood)
  k.box(door, 2.475, inset, 1.117, 0.184, 0.104, wood)
  k.box(door, 1.333, inset, 0.853, 2.114, 0.006, plate)
  k.box(door, 0.034, -0.211, bay - 0.075, 0.072, 0.43, 'honedStone:#d5c7b2')
  for (let i = -2; i <= 2; i++) k.box(door + 0.248 * i, 0.071, -0.173, 0.009, 0.004, 0.372, '#8c7766')
  k.box(door, 0.008, 0.18, bay - 0.075, 0.124, 0.365, 'honedStone:#d5c7b2')
  k.box(door, 0.076, 0.229, 1.05, 0.012, 0.245, '#69594c')
  for (let j = 0; j < 6; j++) k.box(door, 0.085, 0.127 + j * 0.041, 1.042, 0.007, 0.015, 'metal:#b1ac9c')
}

// Depth inferred from the northern party wall. The tiled reveal opens
// onto oak boards, with a long high shelf on either side of the aisle.
function salesFloor(k: Kit) {
  const oak = 'weatheredOak:#ae8059'
  const linen = [
    '#724d39',
    '#5c4738',
    '#e6ded1',
    '#e6ded1',
    '#a49776',
    '#748997',
    '#748997',
    '#526477',
    '#413437',
    '#d1a078',
  ]
  const plaster = 'plaster:#eadabe'
  const ceiling = 3.19
  k.box(door, -0.042, -3.419, 5.4, 0.214, 6.86, 'weatheredOak:#986c51')
  k.box(door, ceiling, -3.419, 5.4, 0.112, 6.86, '#d9ccba')
  k.box(door, 1.586, -6.791, 5.4, 3.172, 0.12, plaster)
  for (const s of [-1, 1]) {
    const side = door + s * 2.665
    k.box(side, 1.588, -3.37, 0.092, 3.176, 6.847, plaster)
    k.box(side - s * 0.056, 0.165, -3.39, 0.043, 0.2, 6.718, wood)
    k.box(side - s * 0.233, 2.56, -3.39, 0.532, 0.076, 6.7, oak)
    for (const z of [-1.855, -4.064]) {
      k.at(side - s * 0.366, 0.065, z, (-s * Math.PI) / 2, () =>
        wardrobe(k, oak, z < -3 ? linen.slice().reverse() : linen)
      )
    }
    // Grey and blue fitting curtains flank the till.
    const x = door + s * 1.84
    k.box(x, 2.492, -6.018, 1.253, 0.037, 0.037, brass)
    for (const dx of [-0.607, 0.607]) k.box(x + dx, 1.295, -6.314, 0.072, 2.46, 0.8, oak)
    for (let i = 0; i < 9; i++)
      k.box(
        x + (i - 4) * 0.127,
        1.329,
        -6.045 + (i % 2) * 0.064,
        0.154,
        2.309,
        0.064,
        s < 0 ? '#897e72' : '#567280',
        0,
        i % 2 ? 0.354 : -0.354
      )
  }
  k.at(door - 0.324, 0.065, -3.644, 0, () => knitTable(k, oak, linen))
  k.box(door, 0.534, -5.58, 1.824, 0.938, 0.578, wood)
  k.box(door, 1.052, -5.58, 1.936, 0.098, 0.674, oak)
  k.box(door + 0.426, 1.259, -5.58, 0.302, 0.276, 0.069, charcoal, -0.206)
  shoulderBag(k, door - 0.436, 1.214, -5.488, '#b86641')
  k.sign(door, 2.058, -6.719, 1.208, 0.366, 'TOAST', 'transparent', '#442e25', 0, {
    font: 'Arial',
    weight: 700,
  })
  for (const z of [-1.453, -3.659, -5.502]) {
    k.box(door, 3.07, z, 5.26, 0.134, 0.158, oak)
    for (const s of [-1, 1]) {
      const x = door + s * 1.132
      k.box(x, 2.828, z, 0.012, 0.362, 0.012, dark)
      k.cyl(x, 2.55, z, 0.11, 0.2, 0.206, '#d4ac76', 12)
      k.cyl(x, 2.444, z, 0.178, 0.178, 0.012, '!#fff1cc', 12)
    }
  }
}

// The separately signed bookshop passage stays closed at the mapped wall.
function passage(k: Kit, w: number) {
  const x = (6.101 + w - 0.368) / 2,
    span = w - 6.469
  panel(k, x, 1.619, 0.016, span, 3.252, '#201c22', 0.28, 0.77)
  for (const s of [-1, 1]) {
    const u = x + (s * span) / 2,
      a = s > 0 ? 3.228 : 0,
      b = 3.228 - a,
      back = -s * 0.399
    k.at(u, 0, 0.27, -s * 0.69, () => {
      sheet(k, [back, a, 0], [back, b, 0], [0, b, 0], [0, a, 0], 'stock:#b5a696', 0.16, 0.78)
    })
  }
  k.box(x, 0.016, 0.142, span, 0.106, 0.261, 'flags:#928778')
  k.box(x, 3.598, 0.122, span + 0.034, 0.813, 0.302, grey)
  k.box(x, 3.21, 0.155, span + 0.038, 0.068, 0.351, grey)
  // Keep the little book board inside the return. An illustrated open
  // book stands in for the changing announcements in the older view.
  k.at(x + 0.669, 0.069, 0.153, -0.215, () => {
    for (const s of [-1, 1]) {
      k.box(s * 0.271, 0.535, 0, 0.036, 1.07, 0.041, '#a27a53')
      k.box(s * 0.271, 0.511, -0.044, 0.031, 1.023, 0.031, '#886346', 0.098)
    }
    k.box(0, 0.586, 0, 0.533, 0.943, 0.028, '#a27a53')
    panel(k, 0, 0.586, 0.016, 0.509, 0.875, '#25413f')
    k.sign(0, 0.869, 0.022, 0.409, 0.124, 'heffers', 'transparent', '#fff2d5', 0, { weight: 400 })
    for (const s of [-1, 1]) {
      k.box(s * 0.095, 0.594, 0.026, 0.187, 0.215, 0.015, '#efd598', 0, 0, s * 0.18)
      stroke(k, 0, 0.448, s * 0.206, 0.484, 0.031, 0.024, '#ed855b')
      for (let i = 0; i < 4; i++)
        stroke(k, s * 0.029, 0.545 + i * 0.033, s * 0.154, 0.565 + i * 0.033, 0.036, 0.009, dark)
    }
  })
  for (const u of [-0.681, 0.681]) k.box(x + u, 3.052, 0.159, 0.018, 0.254, 0.021, dark)
  k.box(x, 2.747, 0.161, 1.694, 0.392, 0.047, '#87552e')
  sheetSign(k, [x, 2.747, 0.188], 1.641, 0.34, 320, (ctx, width, height) => {
    ctx.fillStyle = '#212635'
    ctx.fillRect(0, 0, width, height)
    ctx.textAlign = 'center'
    ctx.font = 'bold 47px Georgia'
    const ink = ['#7ad9eb', '#f1bb53', '#e67677', '#f7e8b2']
    Array.from('CHILDREN’S').forEach((c, i) => {
      const t = (i - 4.5) * 0.126
      ctx.save()
      ctx.translate(158 + 215 * Math.sin(t), 55 + 215 * (1 - Math.cos(t)))
      ctx.rotate(t)
      ctx.fillStyle = ink[i % ink.length]
      ctx.fillText(c, 0, 0, 26)
      ctx.restore()
    })
    ctx.fillStyle = '#ffedd5'
    ctx.font = '71px Georgia'
    ctx.fillText('heffers', 389, 89, 207)
  })
}

function name(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Opaque backing keeps the thin white outline through the mip levels.
  ctx.fillStyle = charcoal
  ctx.fillRect(0, 0, w, h)
  ctx.font = '900 ' + h + 'px Arial'
  ctx.lineWidth = h * 0.049
  ctx.strokeStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.strokeText('TOAST', w / 2, h * 0.86, w * 0.94)
}

function pier(k: Kit, x: number) {
  k.box(x, 1.643, 0.12, 0.365, 3.372, 0.304, grey)
  k.box(x, 0.255, 0.126, 0.392, 0.633, 0.341, 'honedStone:#bcb9b5')
  k.box(x, 0.574, 0.139, 0.388, 0.049, 0.348, pale)
  for (const v of [3.219, 3.302, 3.363]) k.box(x, v, 0.131, 0.414, 0.037, 0.373, grey)
  k.box(x, 3.662, 0.093, 0.332, 0.642, 0.208, 'honedStone:#867e76')
  // Three carved lobes curl out over each polished jamb.
  const profile = [
    [3.348, 0.27],
    [3.468, 0.248],
    [3.712, 0.372],
    [3.815, 0.371],
    [3.879, 0.278],
    [3.96, 0.279],
  ]
  for (let j = 1; j < profile.length; j++) {
    const [y, z] = profile[j - 1],
      [v, d] = profile[j]
    for (const n of [-1, 0, 1]) {
      const a = x + n * 0.111 - 0.049,
        b = a + 0.098
      sheet(k, [a, y, z], [b, y, z], [b, v, d], [a, v, d], pale)
      sheet(k, [a, y, z], [a, v, d], [a, v, 0.19], [a, y, 0.19], '#aba8a2', 0.72, 0.45)
      sheet(k, [b, y, 0.19], [b, v, 0.19], [b, v, d], [b, y, z], '#aba8a2', 0.45, 0.72)
    }
  }
  k.box(x, 3.962, 0.159, 0.404, 0.068, 0.35, pale)
}

function cornice(k: Kit, w: number, top: number) {
  k.box(w / 2, top - 0.107, 0.126, w, 0.254, 0.34, 'honedStone:#928e87')
  k.box(w / 2, top - 0.015, 0.152, w, 0.048, 0.418, 'honedStone:#79756c')
  k.box(w / 2, top - 0.185, 0.139, w, 0.021, 0.358, 'honedStone:#b6ada2')
  const y = top - 0.132
  for (let j = 0; j < 44; j++) {
    const x = (w * (j + 0.5)) / 44
    for (const side of [-1, 1]) {
      const u = x + side * 0.058
      stroke(k, x, y - 0.012, u, y + 0.018, 0.301, 0.023, '#b4aca0')
      stroke(k, u, y + 0.018, u + side * 0.018, y + 0.057, 0.301, 0.019, '#746c61')
    }
  }
}

export function toastFront(k: Kit, w: number, top: number) {
  for (const i of [-1, 0, 1]) {
    const x = door + i * bay
    if (i) display(k, x)
    arch(k, x, !i)
  }
  salesFloor(k)
  k.at(0, 0, -0.2, 0, () => stock(k))
  entrance(k)
  passage(k, w)
  for (const i of [-1.5, -0.5, 0.5, 1.5]) {
    const x = door + i * bay
    k.box(x, 1.642, 0.143, 0.108, 3.349, 0.3, wood)
    for (const v of [0.16, 0.576, spring]) k.box(x, v, 0.266, 0.136, 0.06, 0.101, lip)
  }
  for (const x of [0.192, 5.919, w - 0.184]) pier(k, x)
  cornice(k, w, top)
  // Small amber fitting at the north end of the 2026 frontage.
  k.box(0.428, 3.031, 0.335, 0.153, 0.252, 0.132, 'enamel:#272524')
  k.box(0.428, 3.024, 0.389, 0.126, 0.184, 0.109, '!#e3893e')
  panel(k, 0.428, 3.025, 0.446, 0.064, 0.172, '!#ffcf82')
  for (const y of [2.92, 3.129]) k.box(0.428, y, 0.385, 0.167, 0.031, 0.15, dark)
  k.box(door, 3.647, 0.115, 5.363, 0.687, 0.259, charcoal)
  k.box(door, 3.296, 0.148, 5.372, 0.07, 0.35, dark)
  sheetSign(k, [door, 3.631, 0.249], 0.831, 0.311, 512, name, { roughness: 1 })
  // The projecting sign is present in the 2026 view, absent in 19.jpg.
  k.at(5.597, 3.638, 0.762, 0, () => {
    k.box(0, 0, 0, 0.063, 0.398, 0.935, charcoal)
    for (const y of [-0.14, 0.14]) k.box(0, y, -0.501, 0.044, 0.03, 0.186, dark)
    sheetSign(k, [0, 0, 0.036], 0.809, 0.299, 512, name, { yaws: [-Math.PI / 2, Math.PI / 2], roughness: 1 })
  })
}
