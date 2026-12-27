import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { door, pierced } from '../regional/ironworksParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { eaves, retailRoof, sheetMetal, sliders, steel, trim, yard } from './newmarketRetailPark'
import type { BuildingDetail, Elevation } from './types'

// Unit 3. The glazed part stands nearly six metres in front of the silver
// wall. Only the left half of the undulating roof belongs to this unit.
// https://www.geograph.org.uk/photo/4851796 (8 September 2012)
// https://www.geograph.org.uk/photo/6442450 (27 October 2018)
// https://cambridgeretailpark-future.com/wp-content/uploads/2025/05/Cambridge-Retail-Park-Banners-May-2025.pdf#page=1
const navy = '#12315b',
  chalk = '#faf8ee',
  orange = '#df692d'
const rise = 1.2,
  pieces = 12
const wave = (t: number) => 7.85 + 0.91 * Math.cos(t * Math.PI)
const along = ([x, z]: Vec2, [u, v]: Vec2, t: number, y: number): P3 => [x + (u - x) * t, y, z + (v - z) * t]

function cowl(k: Kit, [a, b, c, d]: Vec2[]) {
  for (let i = 0; i < pieces; i++) {
    const l = i / pieces,
      r = (i + 1) / pieces
    sheet(
      k,
      [along(a, b, l, wave(l)), along(a, b, r, wave(r)), along(d, c, r, eaves), along(d, c, l, eaves)],
      sheetMetal
    )
  }
}

// Shallow shelves behind one plate-glass surface. The assortment and
// colours are indicative. Keep the window next to the sliding door clear.
function shelves(k: Kit, w: number, beauty: boolean) {
  const finish = beauty
    ? ['#eee5d6', '#cf8578', '#e8b67e', '#a67275']
    : ['#d5dbd2', '#6a9fba', '#58a799', '#efeee4']
  k.box(0, 0.31, -0.063, w, 0.58, 0.216, beauty ? '#c5c0b9' : navy)
  panel(k, 0, 1.16, -0.148, w, 1.17, '#615b5a')
  for (let j = 0; j < 3; j++) {
    const y = 0.612 + j * 0.37
    k.box(0, y, -0.045, w, 0.061, 0.224, chalk)
    for (let i = 0; i < 6; i++) {
      const x = ((i - 2.5) * w) / 6,
        n = (i + j * 2) % 4,
        h = 0.158 + 0.032 * n
      k.box(x, y + 0.03 + h / 2, -0.019, w * 0.121, h, 0.128, finish[n])
      k.box(x, y + 0.045 + h, -0.019, w * (beauty ? 0.09 : 0.055), 0.035, 0.084, beauty ? trim : chalk)
    }
  }
  k.box(0, 1.766, -0.052, w, 0.053, 0.24, '#ebeadd')
  panel(k, 0, 1.19, 0.086, w, 2.34, 'plateGlass:#afc8ce')
}

function fascia(k: Kit) {
  k.box(0, 0, 0.313, 5.89, 3.05, 0.226, navy)
  k.ball(0, 0.349, 0.434, 1.653, 0.995, 0.054, chalk)
  k.ball(0, 0.349, 0.45, 1.589, 0.938, 0.053, navy)
  k.sign(0, 0.363, 0.521, 2.968, 1.23, 'Boots', 'transparent', chalk, 0, {
    font: '"Brush Script MT", "Segoe Script", cursive',
    height: 0.944,
    border: false,
  })
  k.sign(0, -0.989, 0.445, 3.686, 0.594, 'pharmacy', 'transparent', chalk, 0, {
    font: 'Arial',
    height: 0.94,
    border: false,
  })
  for (const x of [-2.372, 2.372]) {
    k.box(x, -0.96, 0.454, 0.183, 0.59, 0.044, '#61be8d')
    k.box(x, -0.96, 0.463, 0.59, 0.183, 0.044, '#61be8d')
    k.box(x, 0.42, 0.119, 0.104, 1.93, 0.224, trim)
  }
}

function storefront(k: Kit, site: Feature, f: Elevation, base: number) {
  const left = -f.w / 2,
    pitch = (f.w - 4.09) / 6
  const centre = left + 2 * pitch,
    sill = threshold(k, site, f, centre) + 0.025
  // The wall cap follows the curve all the way to the adjoining unit.
  for (let i = 0; i < pieces; i++) {
    const l = left + (i * f.w) / pieces,
      r = left + ((i + 1) * f.w) / pieces
    const h = wave(i / pieces),
      H = wave((i + 1) / pieces)
    sheet(
      k,
      [
        [l, base, -0.18],
        [r, base, -0.18],
        [r, H, -0.18],
        [l, h, -0.18],
      ],
      'glass:#60727a'
    )
    const length = Math.hypot(r - l, H - h),
      slope = Math.atan2(H - h, r - l)
    k.box((l + r) / 2, (h + H) / 2 - 0.098, 0.754, length + 0.01, 0.218, 1.975, '#996342', 0, 0, slope)
    k.box((l + r) / 2, (h + H) / 2 - 0.041, 1.749, length + 0.018, 0.339, 0.144, steel, 0, 0, slope)
  }
  for (let i = 0; i <= 6; i++) {
    const x = left + i * pitch,
      top = wave((i * pitch) / f.w) - 0.121
    const foot = i === 2 ? sill + 2.46 : base
    k.box(x, (foot + top) / 2, -0.002, 0.097, top - foot, 0.36, trim)
  }
  k.at(centre, sill, 0.006, 0, () => sliders(k, 2 * pitch, navy))
  k.at(centre, 4.416, 0, 0, () => fascia(k))
  for (const i of [0, 3, 4, 5]) {
    const x = left + (i + 0.5) * pitch
    k.box(x, (base + 0.205) / 2, -0.016, pitch - 0.073, 0.205 - base, 0.262, trim)
    if (i === 3 || i === 4) k.at(x, 0.204, 0, 0, () => shelves(k, pitch - 0.18, i === 3))
    else k.box(x, 1.182, -0.044, pitch - 0.122, 0.071, 0.105, navy)
  }
  for (const y of [2.58, 4.46, 6.29]) k.box(left + 3 * pitch, y, 0.006, 6 * pitch, 0.083, 0.249, trim)
  // Orange centre screen between the pharmacy and its neighbour.
  const end = left + 6 * pitch,
    w = f.w / 2 - end,
    height = 6.02
  k.box(end + w / 2, (height + base) / 2, 0.022, w, height - base, 0.24, orange)
  for (let i = 1; i < 5; i++) panel(k, end + w / 2, (height * i) / 5, 0.154, w, 0.019, '#b85e36')
  k.box(end + w - 0.117, (wave(1) + base) / 2, 0.03, 0.236, wave(1) - base, 0.334, trim)
  k.box(end + w / 2, height + 0.047, 0.048, w, 0.089, 0.255, steel)
  // Close the two ends of the inset glazing, including the narrow strip
  // under the shared canopy above the orange panel.
  for (const x of [left, f.w / 2]) {
    const h = wave((x - left) / f.w)
    k.box(x, (h + base) / 2, -0.06, 0.079, h - base, 0.264, trim)
  }
}

function setback(k: Kit, site: Feature, face: Elevation, base: number) {
  const w = face.w,
    x = -w * 0.21,
    y = threshold(k, site, face, x) + 0.031
  pierced(k, [-w / 2, w / 2], [base, eaves], 'metal:#b1b0ac', [
    { x, y, w: 1.13, h: 2.27, plain: true, deep: 0.14, fill: door('#575957', trim) },
  ])
  k.box(x, y + 2.53, 0.09, 0.49, 0.139, 0.201, '#e3e1d2')
  k.box(0, 3.54, 0.387, w, 0.15, 0.846, trim)
  k.box(0, 3.738, 0.108, w, 0.218, 0.346, steel)
  k.box(0, 6.6, -0.131, w, 5.58, 0.334, 'metal:#c8c9cd')
  for (let i = 1; i < 8; i++) panel(k, w * (i / 8 - 0.5), 6.6, 0.05, 0.021, 5.57, steel)
  for (let i = 1; i < 4; i++) panel(k, 0, 3.81 + i * 1.395, 0.054, w, 0.019, steel)
  k.box(0, 9.413, 0, w, 0.094, 0.331, steel)
}

export default {
  id: 'w42232563',
  name: 'Boots Newmarket Road',
  aliases: ['Boots Cambridge Retail Park'],
  view: [2062.993, -726.151, 2076.85, -715.27, 3.89],
  wall: sheetMetal,
  roof: sheetMetal,
  eaves,
  roofRise: rise,
  mass(k, site) {
    if (site.points.length !== 6) return false
    const [a, b, c, d, e, f] = site.points
    // Extend the recessed wall to its intersection with the oblique party
    // wall so the single-pitch faces meet the curved extension exactly.
    const dx = d[0] - c[0],
      dz = d[1] - c[1]
    const t = ((c[0] - f[0]) * dz - (c[1] - f[1]) * dx) / ((a[0] - f[0]) * dz - (a[1] - f[1]) * dx)
    const depth = t * Math.hypot(a[0] - f[0], a[1] - f[1])
    const [x, , z] = along(f, a, t, 0),
      g: Vec2 = [x, z]
    retailRoof(k, [c, g, a, b], 1, rise)
    cowl(k, [e, f, g, d])
    walls(k, site, eaves, (face, base, i) => {
      const half = face.w / 2
      if (i === 0) return yard(k, site, face, base, [-5.7], [0.55])
      if (i === 1) return panel(k, 0, (eaves + base) / 2, 0, face.w, eaves - base, sheetMetal)
      if (i === 2) return setback(k, site, face, base)
      if (i === 3) {
        sheet(
          k,
          [
            [-half, base, 0],
            [half, base, 0],
            [half, wave(0), 0],
            [-half, eaves, 0],
          ],
          'glass:#55666b'
        )
        for (let j = 0; j < 3; j++) k.box(-half + (j * face.w) / 3, 4.01, 0.059, 0.093, 8.36, 0.145, trim)
        for (const y of [2.58, 4.46, 6.29]) k.box(0, y, 0.061, face.w, 0.083, 0.143, trim)
        k.box(
          0,
          (eaves + wave(0)) / 2,
          0.098,
          Math.hypot(face.w, wave(0) - eaves),
          0.2,
          0.26,
          steel,
          0,
          0,
          Math.atan2(wave(0) - eaves, face.w)
        )
        return
      }
      if (i === 4) return storefront(k, site, face, base)
      // The opposite side is party wall for its entire length.
      const cut = depth - half
      panel(k, depth / 2, (eaves + base) / 2, -0.022, face.w - depth, eaves - base, sheetMetal)
      sheet(
        k,
        [
          [-half, base, -0.022],
          [cut, base, -0.022],
          [cut, eaves, -0.022],
          [-half, wave(1), -0.022],
        ],
        steel
      )
    })
    return true
  },
} satisfies BuildingDetail
