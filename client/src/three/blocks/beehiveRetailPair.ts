import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { door, downpipe, fronted, pierced, roof, sectional, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { Elevation } from './types'

// Beehive Centre B1, viewed from the car park. Geograph 6221470, 7372687
// and 7841794 give twelve bays. The August 2024 existing plan CD2.22
// puts the division one bay north of the line between the two map ways.
// Keep the two map solids intact and carry the red soffit across that line.
type Unit = '10A' | '10B'
type Display = (k: Kit, bay: number, width: number) => void
type Board = (k: Kit) => void

const white = 'enamel:#f1f1ea'
const alloy = 'metal:#c5c9c9'
const shadow = 'metal:#515b62'
const red = 'enamel:#af262e'
const grey = 'enamel:#bcbbb3'
const cladding = 'enamel:#dedfde'
const brick = 'brick:#b47f66'

// CD2.01A p9, existing aerial. Continuous shallow roof with translucent
// strips, vents near the north entrance and a transverse row at the south.
// Use each mapped end separately, as the ASDA end is slightly out of square.
function covering(k: Kit, site: Feature, h: number, showroom: boolean) {
  fronted(k, site, 2, (w, d, at) => {
    const mid = d / 2
    const y = (s: number) => h + 2 * (1 - Math.abs(s - mid) / mid)
    function strip(a: number, b: number, u: number, v: number, lift: number, tint: string) {
      roof(
        k,
        at,
        [
          [a, u, y(u) + lift],
          [b, u, y(u) + lift],
          [b, v, y(v) + lift],
          [a, v, y(v) + lift],
        ],
        tint
      )
    }
    for (const start of [0, mid]) strip(0, 1, start, start + mid, 0, 'metal:#c5c5bd')
    const [x, z] = at(0, mid),
      [X, Z] = at(1, mid)
    k.rod(x, h + 2, z, X, h + 2, Z, 0.106, alloy, 6)
    for (let j = 0; j < 6; j++) {
      const a = (j + 0.33) / 6
      for (const t of [5.6, 11, 16.4, mid + 0.7, mid + 6.2, mid + 11.7]) {
        strip(a, a + 0.042, t, t + 3.3, 0.045, 'metal:#a2a39e')
      }
    }
    if (!showroom) {
      for (let i = 0; i < 10; i++) {
        const t = 5 + i * 3.95
        strip(1 - 3.6 / w, 1 - 1.1 / w, t, t + 1.12, 0.05, 'metal:#aea998')
      }
    }
    if (showroom) {
      for (const s of [0.68, 0.72]) {
        const [u, v] = at(s, 7)
        k.cyl(u, y(7) + 0.3, v, 0.23, 0.23, 0.8, shadow, 8)
        k.cyl(u, y(7) + 0.75, v, 0.25, 0.39, 0.13, alloy, 8)
      }
    }
  })
}

// Rolled front fascia and soffit. Its return closes the projecting nose
// only at the two outside ends of the building.
function lip(k: Kit, l: number, r: number, h: number, tint: string, end?: number) {
  const profile: Vec2[] = [
    [0, h],
    [1.27, h - 0.08],
    [1.43, h - 0.15],
    [1.45, h - 0.26],
    [1.34, h - 0.4],
    [1.06, h - 0.49],
    [0, h - 0.56],
  ]
  for (let i = 1; i < profile.length; i++) {
    const [z, y] = profile[i - 1],
      [Z, Y] = profile[i]
    sheet(
      k,
      [
        [l, Y, Z],
        [r, Y, Z],
        [r, y, z],
        [l, y, z],
      ],
      tint
    )
  }
  if (end !== undefined) {
    const reach = end === l ? 0.72 : 0.21
    panel(k, end + ((end === l ? 1 : -1) * reach) / 2, h - 0.28, 0, reach, 0.56, tint)
    sheet(
      k,
      (end === l ? profile.reverse() : profile).map(([z, y]) => [end, y, z]),
      tint
    )
  }
}

// The sign stands between two white masts under a projecting metal visor.
// Carry the low parts of the frame at the wall line. The two diagonals
// support the outer ends clear of the walk, which has no post colliders.
function canopy(k: Kit, x: number, h: number, board: Board) {
  const out = 4.4,
    top = h + 1,
    base = top - 3.93
  k.at(x, 0, 0, 0, () => {
    for (const s of [-1, 1]) {
      const u = s * 3.04
      k.cyl(u, top - 0.98, out, 0.12, 0.12, 6.16, white, 10)
      k.cyl(u, top + 2.11, out, 0.164, 0.164, 0.055, white, 10)
      k.box(u, top, 2.6, 0.16, 0.3, 5.48, white)
      k.box(u, h + 0.21, 0.33, 0.17, 1.4, 0.18, white)
      k.box(u, h - 0.06, 2.26, 0.12, 0.15, 4.38, white)
      k.rod(u, 2.6, 0.08, u, base + 0.07, out, 0.088, white)
      k.rod(u, base + 0.07, out, u, top, 1.07, 0.069, white)
    }
    k.box(0, top + 0.14, 2.68, 6.08, 0.12, 5.65, alloy)
    for (let j = 0; j < 8; j++) k.box(0, top + 0.043, 0.1 + j * 0.74, 5.98, 0.076, 0.135, shadow)
    k.box(0, top + 0.19, 5.5, 6.29, 0.13, 0.11, white)
    k.box(0, base + 0.03, out, 6.12, 0.12, 0.14, white)
    k.box(0, top - 0.21, out, 6.12, 0.12, 0.16, white)
    k.at(0, base + 1.88, out, 0, () => board(k))
  })
}

// One clear outer sheet. The tall panes above the transom show the slab,
// ceiling fittings and a darker upper room behind the silver divisions.
function shopBay(display: Display, j: number, entry: boolean, showroom: boolean) {
  return (k: Kit, w: number, h: number, deep: number) => {
    const face = deep - 0.087
    panel(k, 0, h / 2, 0.005, w, h, showroom ? '#747978' : '#554e47')
    panel(k, 0, (3.18 + h) / 2, 0.012, w, h - 3.18, showroom ? '#394246' : '#433f39')
    k.box(0, 0.024, deep / 2, w, 0.044, deep, showroom ? 'stone:#c5bbae' : '#a8a093')
    k.box(0, 3.16, deep / 2 - 0.09, w, 0.16, deep - 0.19, '#999890')
    for (const s of [-1, 1]) {
      k.box(s * w * 0.25, 3.061, 1.3, 1.23, 0.05, 0.13, '#fff6cf')
      k.box(s * w * 0.25, h - 0.024, 0.85, 1.06, 0.05, 0.16, '#e9dbc1')
    }
    if (entry) {
      panel(k, 0, 1.37, 0.035, 4.36, 2.74, 'glass:#344145')
      for (const s of [-1, 1]) {
        k.box(s * 1.14, 1.38, 0.08, 0.077, 2.7, 0.095, alloy)
        k.box(s * 0.038, 1.29, face + 0.042, 0.062, 2.47, 0.08, alloy)
        k.box(s * 0.145, 1.17, face + 0.108, 0.037, 0.51, 0.09, shadow)
        panel(k, s * 0.11, 1.5, face + 0.104, 0.148, 0.147, white)
      }
      k.box(0, 2.66, face, 3.02, 0.225, 0.24, alloy)
      k.box(0, 2.62, face + 0.146, 0.21, 0.078, 0.083, shadow)
      k.box(0, 0.037, deep - 0.09, 2.98, 0.045, 0.36, 'metal:#9c9d97')
    } else {
      display(k, j, w)
    }
    panel(k, 0, h / 2, face - 0.034, w, h, 'plateGlass:#afc2c6')
    for (const u of entry ? [-w / 2 + 0.04, -1.41, 1.41, w / 2 - 0.04] : [-w / 2 + 0.04, 0, w / 2 - 0.04])
      k.box(u, h / 2, face, 0.061, h, 0.104, alloy)
    for (const v of [0.102, 1.42, 2.82, 4.56, h - 0.033]) k.box(0, v, face + 0.006, w, 0.069, 0.109, alloy)
    panel(k, 0, 1.01, face + 0.002, w - 0.16, 0.061, showroom ? '#7abc62' : '#e1dfd6')
  }
}

function front(
  k: Kit,
  site: Feature,
  face: Elevation,
  base: number,
  showroom: boolean,
  board: Board,
  display: Display
) {
  const { w, h } = face,
    half = w / 2,
    step = w / 6
  const bays = showroom ? 5 : 3,
    entrance = showroom ? 2 : 1,
    centre = (entrance - 2.5) * step
  const opening: Opening[] = []
  const floor = threshold(k, site, face, centre) + 0.055
  for (let j = 0; j < bays; j++) {
    const x = (j - 2.5) * step
    const y = j === entrance ? floor : Math.max(floor + 0.086, threshold(k, site, face, x) + 0.135)
    opening.push({
      x,
      y,
      w: step - 0.51,
      h: h - 0.5 - y,
      deep: 2.58,
      plain: true,
      lining: '#747778',
      fill: shopBay(display, j, j === entrance, showroom),
    })
  }
  if (showroom) {
    const x = half - step + 1.22,
      y = threshold(k, site, face, x) + 0.06
    opening.push({ x, y, w: 1.26, h: 2.18, deep: 0.115, plain: true, fill: door(red, shadow) })
    k.box(x, y + 2.53, 0.086, 0.4, 0.12, 0.18, white)
    k.cyl(half - 1.21, h - 2.13, 0.071, 0.151, 0.151, 0.1, shadow, 10, Math.PI / 2)
  }
  pierced(k, [-half, half], [base, h], cladding, opening)
  for (let j = 0; j <= 6; j++) {
    if (j === 6 && showroom) continue
    const x = -half + step * j + (j === 0 && showroom ? 0.25 : j === 6 ? -0.25 : 0)
    const tint = showroom ? grey : red
    k.cyl(x, (h + base - 0.48) / 2, -0.05, 0.286, 0.286, h - base - 0.48, tint, 12)
  }
  for (let j = bays; j < 6; j++) {
    const x = (j - 2.5) * step
    for (let row = 1; row <= 5; row++) {
      if (showroom && row < 3) continue
      panel(k, x, h - 0.56 - row * 1.065, 0.012, step - 0.33, 0.024, '#a1a5a9')
    }
    if (!showroom) {
      const top = j === 4 ? 1.52 : 0.72
      panel(k, x, (base + top) / 2, 0.017, step - 0.389, top - base, j === 4 ? brick : shadow)
    }
  }
  if (showroom) lip(k, -half - 0.72, half - step + 0.8, h, grey, -half - 0.72)
  lip(
    k,
    showroom ? half - step + 0.8 : -half,
    showroom ? half : half + 0.21,
    h,
    red,
    showroom ? undefined : half + 0.21
  )
  canopy(k, centre, h, board)
}

// The goods yard is against Coldhams Lane on 10B and beside the railway
// on 10A. Keep the south passage entirely open, including at ground level.
function service(k: Kit, site: Feature, face: Elevation, base: number, rear: boolean, showroom: boolean) {
  const { w, h } = face,
    half = w / 2
  const openings: Opening[] = []
  const loading = showroom ? !rear : rear
  const shutter = showroom ? -7.3 : -5.8
  if (loading) {
    openings.push({
      x: shutter,
      y: threshold(k, site, face, shutter) + 0.06,
      w: 4.06,
      h: 4.26,
      plain: true,
      deep: 0.18,
      fill: sectional('metal:#838a90'),
    })
    k.box(shutter, 4.88, 0.33, 4.5, 0.18, 0.95, shadow)
  }
  const exit = rear ? (showroom ? 11.35 : 6.42) : showroom ? 9.32 : 15.86
  openings.push({
    x: exit,
    y: threshold(k, site, face, exit) + 0.065,
    w: 1.22,
    h: 2.22,
    deep: 0.124,
    plain: true,
    fill: door('enamel:#536065', alloy),
  })
  k.box(exit, 3.12, 0.098, 0.43, 0.12, 0.18, white)
  pierced(k, [-half, half], [base, h], brick, openings)
  const toe = 3.25
  for (let j = 0; j < 4; j++) {
    const lift = (h - toe) / 4
    const y = toe + (j + 0.5) * lift
    const line = (l: number, r: number) => panel(k, (l + r) / 2, y, 0.026, r - l, lift - 0.023, cladding)
    if (loading && j < 2) {
      line(-half, shutter - 2.1)
      line(shutter + 2.1, half)
    } else line(-half, half)
  }
  if (rear) {
    k.box(0, h - 0.063, 0.068, w, 0.19, 0.24, shadow)
    for (const x of [-half + 0.49, 0.53, half - 0.54]) downpipe(k, x, base, h - 0.23, shadow)
  } else {
    k.tri([-half, h, 0], [half, h, 0], [0, h + 2, 0], cladding)
    for (const s of [-1, 1]) {
      k.rod(s * half, h, 0, 0, h + 2, 0, 0.104, alloy, 7)
      downpipe(k, s * (half - 0.42), base, h - 0.17, shadow)
    }
  }
  for (const x of rear ? [-13.45, 12.68] : [-13.48, 1.21, 13.77]) {
    panel(k, x, h - 1.65, 0.061, 2.62, 0.84, shadow)
    for (let j = 0; j < 5; j++) panel(k, x, h - 1.95 + j * 0.15, 0.078, 2.55, 0.056, alloy)
  }
}

export function retailPair(k: Kit, site: Feature, h: number, unit: Unit, board: Board, display: Display) {
  if (site.points.length !== 4) return false
  const showroom = unit === '10B'
  covering(k, site, h, showroom)
  walls(k, site, h, (face, base, i) => {
    if (i === 2) front(k, site, face, base, showroom, board, display)
    else if (i === 0 || i === (showroom ? 1 : 3)) service(k, site, face, base, i === 0, showroom)
    // One internal division for the whole pair, with no coincident skins.
    else if (showroom) {
      const { w } = face
      panel(k, 0, (h + base) / 2, 0, w, h - base, cladding)
      k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, h + 2, 0], cladding)
    }
  })
  return true
}
