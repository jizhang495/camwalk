import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { pierced, type Opening } from '../regional/ironworksParts'
import { threshold, walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail, Elevation } from './types'
import { eaves, retailRoof, sheetMetal, sliders, steel, trim, yard } from './newmarketRetailPark'

// The north end of the parade. The supermarket is still listed at the Beehive.
// https://www.geograph.org.uk/photo/974230 (29 August 2008, left-hand bays)
// https://www.geograph.org.uk/photo/1989348 (31 July 2010, entrance detail)
// https://www.geograph.org.uk/photo/5600173 (29 June 2017, opposite end)
// The paired sign cases remain blank. Currys moved along the row in October
// 2026 and a move by Asda to this address was still unconfirmed.
const tile = 'matte:#dbab7f',
  joint = 'matte:#a27b5d'
const shoulder = 6.58,
  lintel = 5.19,
  rise = 1.3

// Small terracotta rectangles around much larger silver infill panels.
// Only the narrow grout lines need geometry.
function courses(k: Kit, x: number, w: number, b: number, t: number) {
  const cols = Math.max(2, Math.round(w / 0.68))
  for (let j = 1; j < cols; j++) panel(k, x + w * (j / cols - 0.5), (b + t) / 2, 0.012, 0.019, t - b, joint)
  for (let y = shoulder - 0.278; y > b; y -= 0.278) if (y < t) panel(k, x, y, 0.016, w, 0.016, joint)
}

function infill(k: Kit, w: number, h: number, window: boolean) {
  const pitch = w / 5
  panel(k, 0, h / 2, 0, w, h, 'metal:#acb2b7')
  // The second bay has a four-pane display under a metal head. At the
  // other end the pale metal continues all the way to the apron.
  if (window) {
    panel(k, -pitch / 2, h * 0.37, 0.02, 4 * pitch, h * 0.74, 'glass:#44505c')
    k.box(-pitch / 2, 2.51, 0.055, 4 * pitch, 0.084, 0.08, trim)
    k.box(-pitch / 2, 0.076, 0.06, 4 * pitch, 0.14, 0.115, steel)
  }
  for (let j = 1; j < 5; j++) {
    const x = pitch * (j - 2.5)
    if (window) k.box(x, h * 0.37, 0.045, 0.069, h * 0.74, 0.093, trim)
    panel(k, x, h * (window ? 0.87 : 0.5), 0.014, 0.024, h * (window ? 0.26 : 1), steel)
  }
  for (const f of window ? [0.74] : [0.25, 0.5, 0.74]) panel(k, 0, h * f, 0.032, w, 0.03, steel)
  k.box(0, h - 0.038, 0.065, w, 0.076, 0.125, trim)
}

function portal(k: Kit, w: number, h: number) {
  panel(k, 0, h / 2, 0, w, h, 'glass:#46525b')
  const gap = w * 0.68
  k.at(0, 0, 0.075, 0, () => sliders(k, gap, '#d6d7d2'))
  for (const s of [-1, 1]) {
    k.box((s * gap) / 2, 1.74, 0.098, 0.095, 3.48, 0.18, steel)
    k.box((s * (w + gap)) / 4, 0.085, 0.081, (w - gap) / 2, 0.17, 0.128, steel)
  }
  k.box(0, 2.52, 0.139, w, 0.12, 0.156, trim)
  k.box(0, h - 1.18, 0.286, w + 0.16, 2.78, 0.355, trim)
  panel(k, 0, h - 1.18, 0.478, w - 0.018, 2.61, 'matte:#939aa0')
  k.box(0, h - 2.96, 0.272, w + 0.08, 0.64, 0.301, steel)
  panel(k, 0, h - 2.96, 0.433, w - 0.023, 0.55, '#c0c1ba')
}

function frontage(k: Kit, site: Feature, f: Elevation, base: number) {
  const pitch = f.w / 8,
    opening = pitch * 0.805,
    pier = pitch - opening
  const bays: Opening[] = []
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * pitch,
      entry = i === 2 || i === 6
    const y = threshold(k, site, f, x) + 0.038
    bays.push({
      x,
      y,
      w: opening,
      h: (entry ? shoulder : lintel) - y,
      deep: 0.174,
      lining: trim,
      plain: true,
      fill: entry ? portal : (kit, w, h) => infill(kit, w, h, i === 1),
    })
    if (!entry) courses(k, x, opening, lintel, shoulder)
  }
  pierced(k, [-f.w / 2, f.w / 2], [base, shoulder], tile, bays)
  for (let i = 0; i <= 8; i++) {
    const edge = i === 0 || i === 8,
      x = (i - 4) * pitch
    courses(k, edge ? x - (Math.sign(x) * pier) / 4 : x, edge ? pier / 2 : pier, base, shoulder)
    if (!edge) k.box(x, 7.24, 0.055, 0.15, 1.33, 0.16, steel)
  }
  for (const i of [-2, -1, 2, 3]) {
    const x = i * pitch,
      y = threshold(k, site, f, x) + 1.48
    k.box(x, y, 0.068, 0.99, 1.62, 0.138, trim)
    panel(k, x, y, 0.15, 0.892, 1.514, 'metal:#acb5b9')
    k.box(x, y + 2.09, 0.091, 0.34, 0.216, 0.184, '#ece8d8')
  }
  panel(k, 0, (shoulder + eaves) / 2, 0, f.w, eaves - shoulder, 'glass:#56646a')
  k.box(0, shoulder + 0.042, 0.041, f.w, 0.084, 0.163, steel)
  k.box(0, eaves - 0.035, 1.04, f.w + 0.89, 0.215, 2.29, 'matte:#916847')
  k.box(0, eaves - 0.012, 2.18, f.w + 0.93, 0.308, 0.164, steel)
  k.box(0, eaves + 0.098, 1.022, f.w + 0.88, 0.071, 2.174, sheetMetal)
  for (let i = -4; i <= 4; i++) k.cyl(i * pitch, 7.74, 1.42, 0.095, 0.095, 0.048, '#ddd8b6', 8)
}

export default {
  id: 'w42232565',
  name: 'Cambridge Retail Park units 1 and 2',
  tenantUnverified: true,
  view: [2078.311, -780.964, 2111.797, -754.663, 3.91],
  wall: sheetMetal,
  roof: sheetMetal,
  eaves,
  roofRise: rise,
  mass(k, site) {
    if (site.points.length !== 4) return false
    const [a, b, c, d] = site.points
    retailRoof(k, [c, d, a, b], 2, rise)
    walls(k, site, eaves, (face, base, i) => {
      const half = face.w / 2
      if (i === 2) return frontage(k, site, face, base)
      if (i === 0) return yard(k, site, face, base, [-16.1, 20.5], [-22.2, 13.6])
      if (i === 1) return yard(k, site, face, base, [-18.2, 16.7], [])
      // The first 5.48 m turn into the recess beside Boots. Its party
      // wall ends 35.83 m from the corner, where the loading court begins.
      const start = 35.83 - half
      panel(k, (-half + start) / 2, (eaves + base) / 2, 0, 35.83, eaves - base, sheetMetal)
      k.box(2.72 - half, (base + shoulder) / 2, -0.047, 5.44, shoulder - base, 0.151, tile)
      k.at(2.72 - half, 0, 0.029, 0, () => courses(k, 0, 5.44, base, shoulder))
      k.box(2.72 - half, 7.222, 0.007, 5.44, 1.28, 0.067, 'glass:#576369')
      k.box(2.72 - half, 7.856, 0.134, 5.47, 0.232, 0.334, steel)
      yard(k, site, face, base, [21.8], [], start)
    })
    return true
  },
} satisfies BuildingDetail
