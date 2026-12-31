import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { basket } from '../regional/gwydirParts'
import { archRing } from '../regional/jesusLaneHouses'
import { pubBar, pubSnug } from '../regional/kiteTaprooms'
import { glazed, pitched, sheet, stack } from '../regional/placeParts'
import { deck, fronted, wall } from '../regional/regentShopParts'
import { opening, panel, stroke, type Opening } from './botolphMasonry'
import { bistro } from './displayJoinery'
import { pendant } from './millRoadTaprooms'
import type { BuildingDetail } from './types'

// 59 High Street, Grantchester. Both cross wings and the clay roof survive the 2023 refit.
// https://www.geograph.org.uk/photo/8376621 (John Sutton, 3 August 2026)
// https://www.geograph.org.uk/photo/8219397 (Mr Ignavy, 26 December 2025, south return)
// The EA 1 m returns give the unequal ridges and lower link. Align with the OSM footprint
// and keep the collision walls aligned with the front windows.
const mint = 'paintedStock:#a8c4b8'
const chalk = '#f3f2e9'
const sage = '#a2b6b2'
const ink = '#262b2b'
const roof = 'agedClay:#835943'
const oak = '#52392d'
const quarter = Math.PI / 2

// The paired round heads share one transparent sheet with the two narrow side lights.
function lights(k: Kit, { x, w, sill, head, depth }: Opening, count: number) {
  const h = head - sill,
    y = (sill + head) / 2,
    z = -depth + 0.026,
    bay = (w - 0.07) / count
  panel(k, x, y, -depth, w, h, 'plateGlass:#b1c0bf')
  for (let i = 0; i <= count; i++) k.box(x + (i - count / 2) * bay, y, z, 0.069, h, 0.072, chalk)
  for (const at of [sill + 0.035, head - 0.035]) k.box(x, at, z + 0.004, w, 0.07, 0.078, chalk)
  for (let i = 0; i < count; i++) {
    const centre = x + (i + 0.5 - count / 2) * bay
    if (count === 4 && (i === 0 || i === 3)) {
      k.box(centre, head - 0.39, z + 0.006, bay, 0.061, 0.068, chalk)
      continue
    }
    const r = bay / 2 - 0.034
    archRing(k, centre, head - r - 0.079, r, r, 0.068, z + 0.042, chalk)
  }
  k.box(x, sill - 0.04, 0.05, w + 0.16, 0.088, 0.24, chalk)
}

// A branching tree in opposite colours on the sign and the gable.
function emblem(k: Kit, scale: number, tint: string) {
  const line = (x: number, y: number, u: number, v: number, w: number) =>
    stroke(k, x * scale, y * scale, u * scale, v * scale, 0.002, w * scale, tint)
  line(0, 0, 0, 0.51, 0.052)
  for (const s of [-1, 1]) {
    line(0, 0.05, s * 0.205, -0.02, 0.029)
    for (let i = 0; i < 3; i++) {
      const x = s * (0.098 + i * 0.115),
        y = 0.54 - i * 0.094
      line(0, 0.29 - i * 0.048, x, y, 0.029)
      for (const j of [-1, 0, 1]) {
        const u = x + j * 0.079,
          v = y + 0.087 - 0.04 * Math.abs(j)
        line(x, y, u, v, 0.032)
        line(u, v, u + j * 0.028, v + 0.044, 0.069)
      }
    }
  }
}

function lettering(k: Kit) {
  k.sign(0, 4.89, 0.047, 2.02, 0.39, 'THE GREEN MAN', 'transparent', ink, 0, { border: false, height: 0.95 })
  k.sign(0, 4.59, 0.046, 1.05, 0.137, 'GRANTCHESTER', 'transparent', ink, 0, {
    border: false,
    font: 'Arial,sans-serif',
    tracking: 0.08,
    height: 0.83,
  })
  k.at(0, 5.16, 0.046, 0, () => emblem(k, 1, ink))
  k.cyl(0, 6.32, 0.037, 0.087, 0.087, 0.09, ink, 10, quarter)
}

// The mapped lane w951685718 hugs this wall. Fasten the upright to the porch
// instead of placing a solid post in the lane.
function sign(k: Kit) {
  k.box(0, 1.17, -0.108, 0.114, 2.42, 0.089, chalk)
  k.box(0, 3.32, 0, 0.174, 1.96, 0.166, chalk)
  k.box(-0.56, 4.18, 0, 1.27, 0.08, 0.093, ink)
  k.box(-0.65, 3.43, 0, 0.931, 1.22, 0.091, ink)
  for (const s of [-1, 1]) {
    k.box(-0.65 + s * 0.28, 4.09, 0, 0.04, 0.18, 0.05, ink)
    k.at(-0.65, 3.43, 0, s < 0 ? Math.PI : 0, () => {
      k.sign(0, -0.22, 0.057, 0.824, 0.24, 'THE GREEN MAN', 'transparent', chalk, 0, { border: false })
      k.at(0, -0.031, 0.056, 0, () => emblem(k, 0.74, chalk))
      for (const t of [-1, 1]) {
        k.box(t * 0.418, 0, 0.057, 0.015, 1.14, 0.02, '#d1ba97')
        k.box(0, t * 0.556, 0.058, 0.84, 0.016, 0.017, '#d1ba97')
      }
    })
  }
}

function wing(
  k: Kit,
  x: number,
  width: number,
  front: number,
  back: number,
  eaves: number,
  ridge: number,
  north: boolean
) {
  const mid = (front + back) / 2,
    depth = front - back
  k.box(x, (2.44 + eaves) / 2, mid, width, eaves - 2.44, depth, 'render:#efece2')
  k.at(x, 0, mid, quarter, () =>
    pitched(k, {
      w: depth / 2,
      d: width / 2,
      eaves,
      ridge,
      finish: roof,
      wall: 'render:#efece2',
      over: 0.12,
      verge: 0.14,
      trim: sage,
    })
  )
  k.at(x, 0, front, 0, () => {
    glazed(k, 0, 3.15, 1.04, 0.99, { transom: 0.5, frame: chalk, sill: chalk, glass: 'glass:#737977' })
    if (north) lettering(k)
    // Repeated shallow scallops inside the two pale bargeboards.
    for (const s of [-1, 1])
      for (let i = 0; i < 12; i++) {
        const u = (i + 0.5) / 12,
          a = (x: number) => (s * width * x) / 2,
          b = (x: number) => ridge - 0.199 - (ridge - eaves) * x
        k.tri(
          [a(u - 0.039), b(u - 0.039), 0.169],
          [a(u + 0.039), b(u + 0.039), 0.169],
          [a(u), b(u) - 0.144, 0.169],
          sage
        )
      }
    k.cyl(0, ridge + 0.088, 0.11, 0.03, 0.058, 0.26, 'metal:#783e36', 6)
    k.ball(0, ridge + 0.244, 0.11, 0.065, 0.065, 0.065, '#783e36')
  })
}

function roofs(k: Kit) {
  // North and south cross wings, with the lower ridge and small gabled dormer between.
  wing(k, 2.43, 4.91, -0.96, -10.39, 4.04, 7.23, true)
  wing(k, 14.15, 5.27, -1.12, -10.96, 3.36, 6.08, false)
  k.at(8.23, 0, -4.9, 0, () => {
    k.box(0, 2.8, 0, 12.46, 0.72, 4.95, mint)
    pitched(k, { w: 6.23, d: 2.48, eaves: 3.16, ridge: 6.27, finish: roof, wall: mint, over: 0.08 })
  })
  // Short flat link behind the north stack.
  k.box(5.66, 2.73, -8.85, 1.9, 0.58, 3.06, mint)
  k.box(5.66, 3.04, -8.85, 1.98, 0.09, 3.24, 'metal:#6a6b65')
  k.at(7.26, 0.19, -3.02, 0, () => {
    k.box(0, 3.52, 0, 1.22, 1.22, 1.96, chalk)
    k.at(0, 0, 0, quarter, () =>
      pitched(k, {
        w: 0.98,
        d: 0.61,
        eaves: 4.13,
        ridge: 4.91,
        over: 0.08,
        verge: 0.06,
        wall: chalk,
        trim: sage,
        finish: roof,
      })
    )
    // The right casement stands open in the August view.
    panel(k, 0.24, 3.675, 0.99, 0.53, 0.88, '#241f1d')
    k.at(0, 0, 0.98, 0, () =>
      glazed(k, -0.265, 3.23, 0.55, 0.89, { frame: chalk, transom: 0.52, lights: 1, sill: '' })
    )
    k.at(0.529, 0, 1.016, 0.91, () =>
      glazed(k, -0.26, 3.23, 0.52, 0.89, { frame: chalk, transom: 0.52, lights: 1, sill: '' })
    )
    k.box(0, 3.18, 1.046, 1.15, 0.1, 0.16, chalk)
  })
  stack(k, 0.33, -1.51, 3.71, 7.87, 'stock:#edcf9c', 1)
  stack(k, 0.37, -4.71, 3.91, 7.79, 'stock:#f2c998', 1)
  stack(k, 11.24, -5.29, 4.33, 7.33, 'stock:#deb88d', 2)

  // A continuous shallow, slate-covered porch shelters the recessed entrance.
  sheet(
    k,
    [
      [-0.17, 2.47, 0.32],
      [16.95, 2.47, 0.32],
      [16.95, 3.104, -1.06],
      [-0.17, 3.104, -1.06],
    ],
    'slate:#aba497'
  )
  sheet(
    k,
    [
      [-0.17, 3.104, -1.06],
      [16.95, 3.104, -1.06],
      [16.95, 3.21, -2.51],
      [-0.17, 3.21, -2.51],
    ],
    'slate:#aba497'
  )
  k.box(8.39, 2.416, -1.1, 17.12, 0.078, 2.82, '#bcc3b8')
  k.box(8.39, 2.411, 0.34, 17.16, 0.12, 0.11, sage)
  k.box(8.39, 2.457, 0.413, 17.16, 0.081, 0.083, 'metal:#535856')
  k.at(0.77, 0, 0.155, 0, () => sign(k))
  for (const x of [-0.15, 16.93])
    sheet(
      k,
      [
        [x, 2.45, -2.51],
        [x, 2.46, 0.32],
        [x, 3.104, -1.06],
        [x, 3.21, -2.51],
      ],
      sage
    )
  for (const [x, z] of [
    [0.22, 0.066],
    [4.45, 0.066],
    [16.45, -0.45],
  ]) {
    k.rod(x, 0, z, x, 2.06, z, 0.054, 'metal:#454646', 7)
    k.rod(x, 2.06, z, x, 2.4, 0.412, 0.054, 'metal:#454646', 7)
  }
}

function elevation(k: Kit, ring: Vec2[], foot: number) {
  const door = opening(1.45, 1.15, 0.07, 2.24, 0.135)
  const windows = new Map([
    [6, opening(2.39, 2.39, 0.75, 2.24)],
    [8, opening(4.06, 1.38, 0.79, 2.21)],
    [10, opening(3.52, 2.55, 0.73, 2.24)],
  ])
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length],
      light = windows.get(i)
    const holes = light ? [light] : []
    if (i === 8) holes.push(door)
    const finish = i >= 7 && i <= 9 ? 'paintedStock:#869f95' : mint
    wall(k, a, b, [foot, i === 8 ? 3.17 : 2.46], finish, {
      holes,
      lining: '#8c9c9a',
      trim(w) {
        if (light) lights(k, light, i === 8 ? 2 : 4)
        if (i === 8) {
          // Closed in play, with the bar visible through a single glazed upper panel.
          const { x } = door
          k.box(x, 0.455, -0.079, 1.15, 0.77, 0.096, ink)
          panel(k, x, 1.52, -0.127, 1.15, 1.42, 'plateGlass:#849896')
          for (const s of [-1, 1]) k.box(x + s * 0.525, 1.16, -0.074, 0.1, 2.2, 0.123, ink)
          for (const y of [0.84, 2.18]) k.box(x, y, -0.06, 1.15, 0.13, 0.11, ink)
          k.box(x + 0.43, 1.14, 0.018, 0.044, 0.31, 0.054, 'metal:#b99254')
          k.box(x, 0.038, 0.05, 1.29, 0.1, 0.33, 'stone:#bbb29c')
          for (const u of [0.47, 2.52]) {
            k.box(u, 2.29, 0.14, 0.13, 0.093, 0.16, ink)
            k.box(u, 2.226, 0.154, 0.088, 0.041, 0.083, 'light:#fee5ad')
          }
          k.box(2.52, 1.75, 0.05, 0.57, 0.48, 0.11, 'metal:#caae81')
          panel(k, 2.52, 1.75, 0.113, 0.48, 0.39, '#e6d2ab')
          for (const p of [0.42, 5.58]) {
            k.box(p, 1.45, 0.046, 0.65, 0.93, 0.098, oak)
            panel(k, p, 1.45, 0.104, 0.58, 0.85, ink)
            for (let j = 0; j < 6; j++)
              panel(k, p, 1.71 - j * 0.109, 0.11, j % 3 ? 0.39 : 0.28, 0.021, '#d8d2b6')
          }
        } else {
          k.box(w / 2, 0.151, 0.017, w, 0.32, 0.043, ink)
          if (i === 6) basket(k, 4.13, 1.15, 0.226, ['#e9a845', '#ffdd6a', '#fff0b4', '#df784f'])
          if (i === 0 || i === 2 || i === 4 || i === 5)
            glazed(k, w * 0.52, 0.91, 1.21, 1.12, { frame: chalk, transom: 0.68 })
          if (i === 11) {
            k.box(2.04, 1.58, 0.035, 1.15, 1.17, 0.079, oak)
            panel(k, 2.04, 1.58, 0.084, 1.06, 1.08, ink)
            k.sign(2.04, 1.77, 0.089, 0.93, 0.15, 'THE GREEN MAN', 'transparent', chalk, 0, { border: false })
          }
        }
      },
    })
  })
}

// The plan is a 2022 proposal. CAMRA's account after reopening confirms the L bar,
// low oak beams, snug to the left and dining room to the right. Fittings are estimates.
// https://www.starpubs.co.uk/-/media/project/starpubs/pubs/2302381101-green-man-cambridge/documents/i4s_green-man-v2.pdf#page=6
// https://camra.org.uk/pubs/green-man-grantchester-131500
function rooms(k: Kit, ring: Vec2[]) {
  deck(k, ring, 0.064, 'weatheredOak:#825e42')
  deck(k, ring, 2.43, '#dfcfb6')
  k.at(0, 0.066, 0, 0, () => {
    k.at(5.37, 0, -4.38, 0, () => pubBar(k, 4.1, '#534032', 4))
    k.box(3.61, 0.49, -5.64, 0.56, 0.98, 1.75, oak)
    k.box(3.61, 1.012, -5.64, 0.67, 0.075, 1.82, '#a06640')
    k.at(1.12, 0, -1.41, quarter, () => pubSnug(k, '#48614f'))
    k.at(3.29, 0, -1.15, 0.08, () => bistro(k, oak, '#7d4637'))
    k.at(8.76, 0, -3.54, 0, () => bistro(k, oak, '#456051'))
    k.at(14.18, 0, -1.59, Math.PI, () => pubSnug(k, '#7b4b35'))
    k.at(14.42, 0, -5.31, 0, () => bistro(k, oak, '#586249'))
    for (const [x, z] of [
      [1.55, -1.42],
      [3.29, -1.15],
      [8.81, -3.52],
      [13.93, -2.28],
      [14.52, -5.31],
    ])
      pendant(k, x, z, 2.36, '#516354', 0.42)
    for (const x of [2.08, 4.46, 7.69, 10.95, 13.22, 15.28]) {
      const front = x < 4.5 ? -0.03 : x < 11 ? -2.47 : -0.68
      k.box(x, 2.263, (front - 7.04) / 2, 0.14, 0.192, 7.04 + front, oak)
    }
    k.box(8.42, 1.18, -7.16, 16.48, 2.36, 0.14, 'plaster:#cbb79a')
    k.box(8.42, 0.47, -7.04, 16.46, 0.94, 0.14, oak)
    // Log burner on the left of the entrance, visible from the north window.
    k.box(1.72, 1.18, -5.01, 1.79, 2.36, 0.64, 'brick:#985e45')
    k.box(1.72, 0.627, -4.677, 1.18, 1.25, 0.046, '#3f302a')
    k.box(1.72, 1.29, -4.606, 1.92, 0.143, 0.31, oak)
    k.box(1.72, 0.068, -4.41, 1.88, 0.127, 0.76, 'stone:#78665a')
    k.box(1.72, 0.503, -4.38, 0.76, 0.751, 0.41, ink)
    k.cyl(1.72, 1.065, -4.46, 0.083, 0.083, 0.39, ink, 7)
    panel(k, 1.72, 0.537, -4.162, 0.6, 0.413, 'glass:#49362b')
  })
}

const model: BuildingDetail = {
  id: 'w154730026',
  name: 'The Green Man',
  aliases: ['The Grantchester Green Man', '59 High Street, Grantchester'],
  view: [-1544.05, 2661.1, -1532.66, 2663.45, 2.75],
  eaves: 3.16,
  roofRise: 4.07,
  wall: mint,
  roof,
  mass(k, site) {
    if (site.points.length !== 12) return false
    fronted(k, site, 6, (ring, foot) => {
      elevation(k, ring, foot)
      rooms(k, ring)
      roofs(k)
    })
    return true
  },
}
export default model
