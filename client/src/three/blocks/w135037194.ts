import type { Kit } from '../kit'
import { coventShop } from '../regional/millCoventShops'
import { bar, bevel, panel, quad } from '../regional/millPanels'
import { sashLight, stopEnd } from '../regional/millPenguin'
import { counter } from './displayJoinery'
import { millRoom } from './millCoventRooms'
import type { BuildingDetail } from './types'

// April 2026. The shirts on stands in the 2009 view have given way to
// hanging garments behind a low counter. Both sign bands remain.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=G94TeiINnXHDlImGlg_6eA&heading=210.9&pitch=14&fov=90
// https://www.geograph.org.uk/photo/1633064
// https://millroadtraders.wordpress.com/2013/11/15/penguin-dry-cleaners/
const green = '#36654e',
  white = '#f4f3ec',
  ink = '#201e25',
  red = '#a34c43'

// Small striped end motifs in the top board. The outline is an approximation.
function emblem(k: Kit, x: number) {
  const z = 0.292
  panel(k, x, 3.335, z, 0.122, 0.094, ink)
  panel(k, x, 2.962, z, 0.225, 0.027, ink)
  for (const s of [-1, 1]) {
    const u = x + s * 0.068,
      v = x + s * 0.157
    quad(k, [u, 3.319, z], [v, 3.074, z], [v - s * 0.041, 3.046, z], [u - s * 0.019, 3.296, z], ink)
    panel(k, x + s * 0.049, 3.04, z, 0.065, 0.125, red)
    panel(k, x + s * 0.034, 3.177, z, 0.029, 0.032, ink)
  }
  panel(k, x, 3.246, z, 0.026, 0.03, ink)
  panel(k, x, 3.122, z, 0.026, 0.03, ink)
}

function signage(k: Kit, w: number) {
  k.box(0, 3.178, 0.129, w - 0.016, 0.681, 0.27, white)
  bar(k, 0, 3.525, 0.321, w, 0.066, 0.33, ink)
  for (const side of [-1, 1]) {
    panel(k, side * (w / 2 - 0.047), 3.177, 0.272, 0.029, 0.614, red)
    panel(k, 0, 3.177 + side * 0.302, 0.276, w - 0.068, 0.024, red)
    emblem(k, side * (w / 2 - 0.314))
  }
  const lettering = { weight: 900, font: '"Arial Black","DejaVu Sans",sans-serif', height: 0.94 }
  // The long line reaches Kit's width cap. Crop five blank rows per edge.
  k.sign(0, 3.219, 0.287, w - 0.897, (0.448 * 95) / 105, '1 HOUR CLEANING', 'transparent', ink, 0, {
    ...lettering,
    height: (lettering.height * 105) / 95,
  })
  k.sign(1.178, 2.979, 0.28, 1.164, 0.133, 'WHEN POSSIBLE', 'transparent', ink, 0, lettering)
  k.box(0, 2.284, 0.191, w - 0.439, 0.474, 0.094, green)
  k.sign(0, 2.284, 0.247, w - 0.501, 0.411, 'PENGUIN DRY CLEANERS', white, ink, 0, {
    ...lettering,
    height: 0.859,
    tracking: 0.021,
  })
}

function cleaningRoom(k: Kit) {
  millRoom(k, -2.387, 2.385, 2.186, 5.822, 2.759, '#d4d4c4', '#9e9c8e')
  k.at(-0.184, 0, -2.876, 0, () => counter(k, 2.334, green, '#cac1a8'))
  for (let i = 0; i < 4; i++) {
    k.box(-0.689, 0.966 + i * 0.053, -2.875, 0.518, 0.052, 0.337, i % 2 ? '#8299af' : white, 0, i * 0.036)
    panel(k, -0.784, 0.966 + i * 0.053, -2.681, 0.094, 0.041, '#f7eacc')
  }
  // Two enamel-fronted cleaning machines and a high rail of bagged suits.
  for (const x of [-1.654, -0.557]) {
    k.box(x, 0.703, -5.17, 1.055, 1.406, 0.989, '#bbbcb7')
    k.box(x, 1.245, -4.649, 0.894, 0.156, 0.057, '#52595b')
    panel(k, x + 0.211, 1.246, -4.61, 0.235, 0.072, '#abe0dc')
    k.cyl(x, 0.689, -4.661, 0.369, 0.369, 0.126, 'metal:#e3e1d8', 12, Math.PI / 2)
    k.cyl(x, 0.689, -4.581, 0.287, 0.297, 0.056, '#2b3942', 12, Math.PI / 2)
    k.box(x, 1.44, -5.156, 1.093, 0.069, 1.094, white)
  }
  k.box(1.082, 2.147, -4.615, 2.069, 0.036, 0.039, 'metal:#b3b5b0')
  for (const s of [-1, 1]) k.box(1.082 + s * 0.964, 2.459, -4.615, 0.027, 0.602, 0.028, ink)
  for (let i = 0; i < 10; i++) {
    const x = 0.217 + i * 0.189
    k.box(x, 2.062, -4.615, 0.016, 0.187, 0.021, ink)
    k.at(x, 1.952, -4.613, 0.388, () => {
      const fabric = ['#4f6273', '#7c7266', '#afa89d', '#504d58'][i % 4]
      k.box(0, -0.668, 0, 0.141, 1.186, 0.493, fabric)
      for (const s of [-1, 1]) k.box(0, -0.045, 0.102 * s, 0.139, 0.091, 0.246, fabric, 0.386 * s)
      k.box(-0.047, -0.56, 0.25, 0.018, 0.961, 0.008, '#c9cbc4')
      k.box(0.008, -0.2, 0.257, 0.094, 0.132, 0.008, i % 3 ? white : '#d1a868')
    })
  }
}

function garments(k: Kit) {
  for (const s of [-1, 1]) {
    const x = s * 1.619
    k.box(x, 1.794, 0.032, 1.483, 0.023, 0.047, '#a9a79d')
    panel(k, x, 1.801, 0.064, 1.483, 0.008, '#d6d8cd')
    for (const j of [-1, 1]) k.box(x + j * 0.683, 2.297, 0.042, 0.018, 1.021, 0.022, '#797772')
    k.box(x, 0.428, -0.18, 1.461, 0.746, 0.546, '#638779')
    panel(k, x, 0.465, 0.099, 1.407, 0.441, '#deded6')
    bar(k, x, 0.822, 0.126, 1.49, 0.049, 0.617, '#978f83')
  }
  const cloth = ['#536379', '#aca59a', '#574d4b', '#584955', '#3f485a', '#ddd4bf', '#72655f']
  for (let i = 0; i < 12; i++) {
    const x = (i < 6 ? -1.619 : 1.619) + ((i % 6) - 2.5) * 0.228 + 0.022 * Math.sin(i * 1.75),
      hem = 0.994 + Math.sin(i * 4.8) * 0.096
    const shade = cloth[(i * 3 + Math.floor(i / 3) + 5) % cloth.length]
    const z = 0.049 + 0.023 * (i % 2)
    const shoulder = 0.106 + 0.014 * Math.cos(i * 2.97),
      lean = Math.sin(i * 2.65) * 0.052,
      bottom = x + lean
    k.box(x + lean * 0.5, (hem + 1.603) / 2, z - 0.152, 0.154, 1.603 - hem, 0.302, shade)
    k.box(x, 1.618, z - 0.142, 0.129, 0.095, 0.261, shade)
    panel(k, x, 1.744, z - 0.005, 0.01, 0.112, '#c5b99d')
    k.tri([x - shoulder, 1.608, z], [x, 1.715, z], [x + shoulder, 1.608, z], shade)
    quad(
      k,
      [x - shoulder, 1.608, z],
      [x + shoulder, 1.608, z],
      [bottom + 0.103, hem, z],
      [bottom - 0.092, hem - 0.038, z],
      shade
    )
    quad(
      k,
      [x - shoulder, 1.606, z + 0.007],
      [x - 0.05, 1.646, z + 0.017],
      [bottom - 0.019, hem + 0.05, z + 0.017],
      [bottom - 0.091, hem + 0.065, z + 0.023],
      i % 5 === 1 ? '#b3a79a' : i % 3 === 0 ? '#767679' : '#343743'
    )
    k.tri(
      [x - 0.082, 1.629, z + 0.019],
      [x - 0.042, 1.653, z + 0.021],
      [bottom - 0.041, hem + 0.119, z + 0.021],
      '#91877e'
    )
    k.tri([x, 1.68, z + 0.019], [x + 0.039, 1.657, z + 0.017], [x + 0.061, 1.512, z + 0.011], '#a19484')
    if (i % 3 === 0) {
      panel(k, x + 0.024, 1.686, z + 0.028, 0.073, 0.043, i % 2 ? '#c68d78' : '#86a3b2')
      panel(k, x + 0.024, 1.686, z + 0.034, 0.045, 0.008, '#f8eac5')
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = -1.392 + Math.sin(i * 2) * 0.026,
      y = 0.874 + i * 0.057
    bar(k, x, y, 0.141, 0.377, 0.056, 0.262, i % 2 ? '#c6c4b8' : '#8293a8')
    panel(k, x + 0.03, y, 0.148, 0.037, 0.056, '#fcf3df')
  }
}

function notices(k: Kit) {
  // Small collection notices low on the right pane.
  for (const [i, tint] of ['#b8b4a1', '#708290', '#993e33'].entries()) {
    const x = 1.146 + i * 0.202
    panel(k, x, 0.675, 0.182, 0.185, 0.285, tint)
    for (const y of [0.729, 0.688]) panel(k, x, y, 0.189, 0.134, 0.019, '#dbdaca')
  }
}

function cleaners(k: Kit, w: number) {
  stopEnd(k, w, 5.88)
  for (const [x, width] of [
    [-1.095, 1.251],
    [1.161, 0.805],
  ]) {
    sashLight(k, x, 4.476, 0.022, width, 1.616, 'glass:#72818e', white, 0.493)
    k.box(x, 5.434, 0.049, width + 0.292, 0.235, 0.123, white)
    k.box(x, 3.618, 0.094, width + 0.142, 0.108, 0.206, '#d8d1c4')
    panel(k, x, 5.302, 0.058, width + 0.058, 0.046, '#5b5349')
  }
  k.at(0, 0.061, 0, 0, () => cleaningRoom(k))
  k.at(0, 0, -0.571, 0, () => garments(k))
  bevel(k, 0, 1.074, 0.114, 1.66, 2, 0.08, 0.08, '#3b403b')
  notices(k)
  signage(k, w)
  // Continuous transom glass behind the centre post and glazing bars.
  k.box(0, 2.666, 0.151, 1.682, 0.339, 0.017, 'plateGlass:#c4cfca')
  const width = w / 2 - 1.074
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.115)
    k.box(x, 1.408, 0.115, 0.211, 2.898, 0.271, '#ece8dc')
    k.box(x, 0.121, 0.133, 0.226, 0.338, 0.292, '#cbc9bd')
    const centre = s * (0.838 + width / 2)
    k.box(centre, 1.075, 0.173, width - 0.038, 1.975, 0.01, 'plateGlass:#a8b9b9')
    bar(k, centre, 0.107, 0.234, width, 0.138, 0.234, green)
    k.box(centre, 2.673, 0.154, width, 0.348, 0.018, 'plateGlass:#c7d1cf')
    k.box(s * 0.419, 1.059, 0.149, 0.803, 1.971, 0.01, 'plateGlass:#b0c0bf')
    // The lower white panels belong to the individual leaves, visible
    // below the handles in Keith Edkins's 25 December 2009 photograph.
    panel(k, s * 0.419, 0.425, 0.162, 0.789, 0.537, green)
    panel(k, s * 0.419, 0.437, 0.17, 0.649, 0.396, '#e0e2dc')
    for (const u of [s * 0.819, s * (w / 2 - 0.245)]) k.box(u, 1.421, 0.155, 0.069, 2.878, 0.129, green)
    k.box(s * 0.419, 0.117, 0.152, 0.82, 0.139, 0.093, green)
    k.box(s * 0.087, 1.095, 0.207, 0.039, 0.428, 0.127, 'metal:#c1b49c')
    for (const j of [0.406, 1.611]) panel(k, s * j, 2.68, 0.182, 0.026, 0.335, green)
  }
  // Lettering on the left leaf, with a small collection sticker opposite.
  for (let j = 0; j < 5; j++)
    panel(k, -0.425, 1.679 - j * 0.072, 0.163, j ? 0.327 : 0.401, j ? 0.014 : 0.033, white)
  panel(k, 0.431, 1.557, 0.166, 0.152, 0.186, '#ddd8c6')
  panel(k, 0.431, 1.601, 0.174, 0.126, 0.056, '#705553')
  k.box(0, 1.415, 0.158, 0.079, 2.923, 0.126, green)
  bar(k, 0, 2.822, 0.225, w - 0.415, 0.041, 0.135, green)
  k.box(0, 0.026, 0.12, 1.681, 0.076, 0.267, 'stone:#a69b8b')
}

const model: BuildingDetail = {
  id: 'w135037194',
  name: 'Penguin Dry Cleaners',
  aliases: ['36 Mill Road'],
  shopOpenings: [{ from: [1163.8, 331.5], to: [1159.3, 328.8], head: 2.819, span: [0.043, 0.957] }],
  view: [1164.84, 316.62, 1161.55, 330.15, 3.36],
  ...coventShop(
    { front: [1163.8, 331.5], wall: 'stock:#e4e9ed:#b4ab9d:0.84', eaves: 5.88, ridge: 7.52, end: 'east' },
    cleaners
  ),
}
export default model
