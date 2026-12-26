import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { threshold, walls } from '../regional/placeParts'
import { cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// H. H. Dunn's Shire Hall and the later Octagon extension. The 2012
// Castle and Victoria Road conservation appraisal, Appendix 11.1, gives
// the bay count, twelve-over-twelve lights, balcony, globes and dormers.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/CASTLE%20CAA.pdf#page=49
// Refer to the site record for the sale history. Keep both OSM lightwells.
const brick = 'stock:#f5efdc'
const ashlar = 'stone:#e2d9c6'
const glazing = 'glass:#43505a'
const ivory = '#e8e5dc'
const lead = 'metal:#575b5e'
const eaves = 11.9
const ridge = 16.8

// A recessed sash. Use thin planes for the bars and a solid projecting sill.
// The street elevation has four lights across, three down on each sash.
function sash(k: Kit, x: number, y: number, w: number, h: number, front: boolean, ends = false) {
  const a = x - w / 2,
    b = x + w / 2
  if (ends) k.box(x, y + h / 2, 0.028, w + 0.48, h + 0.44, 0.15, ashlar)
  sheet(k, a - 0.09, b + 0.09, y - 0.09, y + h + 0.09, 0.115, '#4b443c')
  sheet(k, a - 0.04, b + 0.04, y - 0.04, y + h + 0.04, 0.135, ivory)
  sheet(k, a + 0.04, b - 0.04, y + 0.04, y + h - 0.04, 0.145, glazing)
  const cols = front ? 4 : 2,
    rows = front ? 6 : 2
  for (let j = 1; j < cols; j++) {
    const u = a + (j * w) / cols
    sheet(k, u - 0.016, u + 0.016, y, y + h, 0.157, ivory)
  }
  for (let j = 1; j < rows; j++) {
    const v = y + (j * h) / rows,
      d = j === rows / 2 ? 0.04 : 0.015
    sheet(k, a, b, v - d, v + d, 0.164, ivory)
  }
  if (front) {
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 + 0.083), y + h / 2, 0.099, 0.105, h + 0.12, 0.26, ends ? ashlar : brick)
    k.box(x, y + h + 0.104, 0.1, w + 0.3, 0.132, 0.26, ashlar)
  }
  k.box(x, y - 0.074, 0.107, w + 0.31, 0.123, 0.32, ashlar)
}

function entrance(k: Kit, ground: number) {
  // The mapped stair approaches the middle of the fifteen bays.
  const foot = ground + 0.39
  for (let i = 0; i < 3; i++)
    k.box(0, ground + 0.065 * (i + 1), 0.24 + (2 - i) * 0.29, 3.58 - i * 0.13, 0.13 * (i + 1), 0.47, ashlar)
  k.box(0, (foot + 3.64) / 2, 0.09, 2.31, 3.64 - foot, 0.22, '#2d352f')
  for (const s of [-1, 1]) {
    const x = s * 1.25
    k.box(x, (foot + 3.8) / 2, 0.19, 0.43, 3.8 - foot, 0.4, ashlar)
    for (const y of [foot + 0.19, 3.58]) k.box(x, y, 0.23, 0.59, 0.29, 0.48, ashlar)
    for (const y of [0.24, 0.69]) {
      const h = 3.56 - foot
      k.box(s * 0.535, foot + y * h, 0.213, 0.84, h * 0.36, 0.053, y > 0.5 ? glazing : '#4b564d')
    }
    k.box(s * 0.12, foot + 1.09, 0.272, 0.045, 0.29, 0.052, 'metal:#cdb988')
    k.box(s * 1.52, foot + 0.56, 0.65, 0.31, 1.22, 0.31, ashlar)
    k.ball(s * 1.52, foot + 1.43, 0.65, 0.23, 0.23, 0.23, '#fff1d8')
  }
  k.box(0, 3.92, 0.53, 3.56, 0.29, 1.25, ashlar)
  sash(k, 0, 4.1, 1.93, 2.4, true, true)
  const n = 14
  const arch = (j: number): Point => [
    0.98 * Math.cos((j * Math.PI) / n),
    6.58 + 0.98 * Math.sin((j * Math.PI) / n),
    0.168,
  ]
  for (let j = 0; j < n; j++) {
    const p = arch(j),
      q = arch(j + 1)
    k.tri([0, 6.58, 0.168], p, q, glazing)
    strip(k, p, q, 0.112, 0.17, ashlar)
    if (j > 0 && j % 2 === 0) k.rod(0, 6.58, 0.19, p[0], p[1], 0.19, 0.014, ivory, 4)
  }
  for (const s of [-1, 1]) {
    k.box(s * 1.56, 4.53, 0.59, 0.18, 0.96, 1, ashlar)
    k.box(s * 1.56, 4.56, 1.06, 0.29, 1, 0.29, ashlar)
  }
  for (let j = -6; j <= 6; j++) k.box(j * 0.218, 4.51, 1.06, 0.094, 0.89, 0.12, ashlar)
  k.box(0, 4.97, 1.06, 3.38, 0.135, 0.25, ashlar)
}

// The hipped roof has two valleys open to the courts and one cross ridge
// between them. Connect each actual wall to its ridge, including the skew
// of the eastern parapet. Coordinates of the ridges are estimates in metres
// along the south face and back from it.
function roof(k: Kit, p: Vec2[], holes: Vec2[][]) {
  const [a, b] = p
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  const high = (u: number, v: number): Point => [a[0] + u * c - v * s, ridge, a[1] - u * s - v * c]
  const low = ([x, z]: Vec2): Point => [x, eaves, z]
  const left = high(5.7, 4.2),
    right = high(49.15, 4.2),
    middle = high(25.45, 4.2)
  const west = high(5.5, 35.05),
    east = high(48.86, 35.16),
    centre = high(25.35, 35.1)
  const tile = coat('slate:#5b5f64')
  const pitch = (loop: Vec2[], peaks: Point[]) =>
    loop.forEach((q, i) => {
      const j = (i + 1) % loop.length
      cover(k, [low(q), low(loop[j]), peaks[j], peaks[i]], tile)
    })
  pitch([a, b, p[2], p[20]], [left, right, east, west])
  pitch(holes[0], [centre, middle, left, west])
  pitch(holes[1], [east, right, middle, centre])
  for (const [l, r] of [
    [left, right],
    [west, east],
    [left, west],
    [right, east],
    [middle, centre],
  ])
    strip(k, l, r, 0.108, 0.132, lead)
  // Flat roof over the link and Octagon, behind the original hall.
  const rear = p.slice(3, 20)
  for (const [i, j, l] of ShapeUtils.triangulateShape(
    rear.map(([x, z]) => new Vector2(x, z)),
    []
  )) {
    const at = (ix: number): Point => [rear[ix][0], 10.82, rear[ix][1]]
    k.tri(at(i), at(l), at(j), lead)
  }
  // Close the upper wall above the link.
  const [x, z] = p[2],
    [u, v] = p[20]
  k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () =>
    k.box(0, 11.33, -0.12, Math.hypot(x - u, z - v), 1.14, 0.16, brick)
  )
}

export default {
  id: 'r10402',
  name: 'Shire Hall',
  view: [-241, -969.46, -224.9, -982.2, 6.15],
  wall: brick,
  roof: 'slate:#878b91',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 21 || site.holes?.length !== 2 || site.holes.some((r) => r.length !== 4))
      return false
    walls(k, site, eaves, (f, base, i) => {
      const front = i === 0
      const later = i >= 3 && i <= 18
      const h = later ? 11.14 : eaves
      const w = f.w
      k.box(0, (h + base) / 2, -0.146, w + 0.04, h - base, 0.292, later ? 'brick:#b47d5a' : brick)
      k.box(0, h - 0.08, 0.02, w + 0.09, 0.16, 0.32, later ? lead : ashlar)
      if (later) {
        // Dark horizontal window bands between the brick piers of the
        // 1970s office extension. Short returns at the north stair are blank.
        if (w < 5.6) return
        for (const y of [1.05, 4.51, 7.97]) {
          sheet(k, -w / 2 + 0.62, w / 2 - 0.62, y, y + 1.91, 0.028, glazing)
          k.box(0, y - 0.055, 0.043, w - 1.12, 0.11, 0.16, lead)
          const n = Math.round((w - 1.24) / 1.52)
          for (let j = 1; j < n; j++) {
            const x = (w - 1.24) * (j / n - 0.5)
            sheet(k, x - 0.045, x + 0.045, y, y + 1.91, 0.052, '#30363a')
          }
        }
        return
      }
      const n = front ? 15 : Math.round(w / 3.46)
      k.box(0, 11.22, 0.041, w + 0.21, 0.22, 0.42, ashlar)
      k.box(0, 0.64, 0.026, w + 0.09, 0.18, 0.28, ashlar)
      for (let j = 0; j < n; j++) {
        const x = w * ((j + 0.5) / n - 0.5)
        const main = front && j === 7
        if (main) entrance(k, threshold(k, site, f, 0))
        else {
          sash(k, x, 1.03, 1.47, 2.23, front, front && (!j || j === 14))
          sash(k, x, 4.76, 1.47, 2.21, front, front && (!j || j === 14))
        }
        sash(k, x, 8.47, 1.41, 1.86, front, front && (!j || j === 14))
        if ((front || i === 20 || i === 1) && j > 0 && j < n - 1) {
          // Lead cheeks meet the slates. Leave the ends clear of the hips.
          k.box(x, 13.34, -1.7, 1.65, 2.23, 2.45, lead)
          k.box(x, 14.48, -1.76, 1.83, 0.14, 2.87, lead)
          k.at(x, 12.79, -0.48, 0, () => sash(k, 0, 0, 1.18, 1.39, false))
        }
      }
    })
    for (const court of site.holes)
      walls(
        k,
        site,
        eaves,
        ({ w }, base) => {
          k.box(0, (eaves + base) / 2, -0.1, w + 0.03, eaves - base, 0.2, brick)
          const n = Math.round(w / 3.66)
          for (let j = 0; j < n; j++)
            for (const y of [1.03, 4.76, 8.47]) sash(k, w * ((j + 0.5) / n - 0.5), y, 1.32, 1.87, false)
        },
        court
      )
    roof(k, site.points, site.holes)
    return true
  },
} satisfies BuildingDetail
