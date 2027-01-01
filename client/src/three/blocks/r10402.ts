import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { threshold, walls } from '../regional/placeParts'
import { cover, strip } from '../regional/wallFrame'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// H. H. Dunn's Shire Hall and the later Octagon extension. The 2012
// Castle and Victoria Road conservation appraisal, Appendix 11.1, gives
// the bay count, twelve-over-twelve lights, balcony, globes and dormers.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/CASTLE%20CAA.pdf#page=49
// Refer to the site record for the sale history. Keep both OSM lightwells.
const brick = 'stock:#f5efdc'
const ashlar = 'stone:#e2d9c6'
const flecked = 'mixedStock:#ffdc90:#a28254:1'
const dress = 'honedStone:#d7cdb8'
const coping = limestone('#958e79', 0.65)
const glazing = 'glass:#43505a'
const ivory = '#e8e5dc'
const lead = 'metal:#575b5e'
const eaves = 11.9
const ridge = 16.8
const parapet = 12.33
const octagon = 12.15
const westDoor = 18.75

// Use thin planes for the bars. The main lights have twelve panes per half,
// the short attic windows have eight and the basement lights have two.
function lights(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  z: number,
  glass?: string
) {
  const a = x - w / 2,
    b = x + w / 2
  sheet(k, a - 0.09, b + 0.09, y - 0.09, y + h + 0.09, z - 0.03, '#4b443c')
  const frame = glass ? 0.026 : 0.04
  sheet(k, a - frame, b + frame, y - frame, y + h + frame, z - 0.01, ivory)
  if (glass) windowGlass(k, x, y + h / 2, z, w - 2 * frame, h - 2 * frame, 0, false, glass)
  else sheet(k, a + 0.04, b - 0.04, y + 0.04, y + h - 0.04, z, glazing)
  for (let j = 1; j < cols; j++) {
    const u = a + (j * w) / cols
    sheet(k, u - 0.016, u + 0.016, y, y + h, z + 0.012, ivory)
  }
  for (let j = 1; j < rows; j++) {
    const v = y + (j * h) / rows,
      d = j === rows / 2 ? frame : 0.015
    sheet(k, a, b, v - d, v + d, z + 0.019, ivory)
  }
}

function sash(k: Kit, x: number, y: number, w: number, h: number, front: boolean, ends = false) {
  if (ends) k.box(x, y + h / 2, 0.028, w + 0.48, h + 0.44, 0.15, ashlar)
  lights(k, x, y, w, h, front ? 4 : 2, front ? 6 : 2, 0.145)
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

// Stephen Craven, 27 April 2024, looking from the drive towards the NW corner.
// https://www.geograph.org.uk/photo/7796869
// Only the three bays nearest that corner carry the west cornice around it.
function cornice(k: Kit, x: number, w: number) {
  for (const y of [8.78, 11.39]) {
    k.box(x, y, 0.056, w, 0.26, 0.28, dress)
    k.box(x, y + 0.18, 0.089, w + 0.06, 0.11, 0.39, coping)
  }
}

function dormer(k: Kit, x: number) {
  k.box(x, 13.42, -1.29, 1.55, 2.14, 1.93, 'metal:#77948b')
  k.box(x, 14.56, -1.26, 1.76, 0.14, 2.12, '#c1c5bc')
  lights(k, x, 12.63, 1.22, 1.73, 4, 4, -0.27, 'glass:#596664')
}

function northWall(k: Kit, w: number, base: number) {
  // Distances back from the corner. Suggest the setback at the stair with
  // a shallow recess so the outside face stays close to the collision line.
  const left = -14.15,
    right = -9.35
  for (const [a, b, recess] of [
    [-w, left, 0],
    [left, right, 0.28],
    [right, 0, 0],
  ]) {
    k.box((a + b) / 2, (parapet + base) / 2, -0.32 - recess / 2, b - a, parapet - base, 0.64 - recess, flecked)
    k.box((a + b) / 2, parapet, -0.15 - recess, b - a, 0.09, 0.42, coping)
  }
  cornice(k, -4.62, 9.53)
  k.box(-0.9, (1.12 + base) / 2, 0, 1.85, 1.12 - base, 0.17, dress)
  // The centre of the older range is a half-landing, out of step with
  // the three tall windows on either side. Several office blinds are down.
  const blind = 'glass:#ced4c3'
  for (const x of [-35, -32.05, -29.1, -22.8, -19.7, -16.6, -7.2, -4.4, -1.55]) {
    for (const [y, h] of [
      [1.86, 2.25],
      [5.3, 2.35],
      [9.28, 1.71],
    ]) {
      const drawn = y < 3 || (x === -4.4 && y > 9) || (x === -1.55 && y < 9)
      lights(k, x, y, 1.13, h, 4, y > 9 ? 4 : 6, 0.05, drawn ? blind : glazing)
      k.box(x, y - 0.078, 0.036, 1.44, 0.1, 0.19, '#c5bcaa')
      if (y === 5.3 && (x === -4.4 || x === -1.55)) {
        const top = x === -4.4 ? y + h * 0.58 : y + h
        sheet(k, x - 0.53, x + 0.53, y + 0.04, top - 0.03, 0.055, 'glass:#a8b1a8')
        for (let v = y + 0.1; v < top - 0.04; v += 0.065)
          sheet(k, x - 0.53, x + 0.53, v, v + 0.014, 0.058, '#7a827d')
      }
    }
  }
  for (const y of [3.87, 7.47]) lights(k, -25.93, y, 1.23, 2.39, 4, 6, 0.05, glazing)
  k.at(-11.77, 0, -0.28, 0, () => {
    for (const x of [-0.89, 0.89]) {
      for (const y of [2.91, 6.21, 9.44]) {
        for (const side of [-1, 1]) lights(k, x + side * 0.34, y, 0.49, 1.11, 2, 3, 0.05, 'glass:#3b4041')
        k.box(x, y - 0.085, 0.029, 1.45, 0.086, 0.17, '#b4ab99')
      }
    }
    for (const x of [-1.89, 0]) {
      const pipe = x ? 'metal:#292b29' : 'metal:#af9b80'
      k.cyl(x, (12.3 + base) / 2, 0.13, 0.065, 0.065, 12.3 - base, pipe, 6)
      for (const y of [1.05, 4.53, 7.94, 11.24]) k.box(x, y, 0.1, 0.18, 0.085, 0.23, pipe)
    }
  })
  for (const x of [-31.2, -28.25, -22.2, -19.05, -8.25, -3.96]) dormer(k, x)
  // Thin safety rails above the long range, stopping before the corner hip.
  k.at(-24, 0, -2.24, -0.035, () => {
    for (const y of [15.46, 15.79]) k.box(0, y, 0, 23.2, 0.04, 0.04, lead)
    for (let i = -6; i <= 6; i++) k.box(1.93 * i, 15.38, 0, 0.045, 0.93, 0.045, lead)
  })
}

// Closed west door. The head of w1065710027 is 18.75 m from the corner.
function westSteps(k: Kit, ground: number) {
  const landing = 0.94,
    rail = 'metal:#444541'
  const rise = (landing - ground) / 7
  for (let i = 0; i < 7; i++)
    k.box(0, ground + rise * (i + 0.5), 1.02 - i * 0.13, 2.82, rise, 2.06 - 0.26 * i, dress)
  k.box(0, 2.58, 0.12, 1.86, 3.34, 0.26, '#37322b')
  for (const s of [-1, 1]) {
    k.box(s * 0.44, 2.28, 0.25, 0.8, 2.56, 0.1, '#614d3b')
    for (const y of [1.61, 2.89]) k.box(s * 0.44, y, 0.302, 0.63, 1.08, 0.03, '#4f4135')
    k.box(s * 0.13, 2.02, 0.35, 0.045, 0.28, 0.05, 'metal:#b3a079')
    k.box(s * 1.1, 2.63, 0.155, 0.4, 3.45, 0.44, dress)
    k.box(s * 1.39, (ground + landing) / 2, 1.015, 0.35, landing - ground, 2.05, coping)
    k.box(s * 1.39, landing, 1.015, 0.41, 0.1, 2.12, dress)
    k.box(s * 1.39, landing + 0.44, 0.38, 0.065, 0.88, 0.065, rail)
    k.box(s * 1.39, landing + 0.15, 1.91, 0.065, 0.3, 0.065, rail)
    k.rod(s * 1.39, landing + 0.89, 0.34, s * 1.39, landing + 0.27, 1.99, 0.043, rail, 6)
  }
  lights(k, 0, 3.72, 1.54, 0.42, 4, 1, 0.29)
  k.box(0, 4.46, 0.18, 2.95, 0.28, 0.56, dress)
  k.box(0, 4.65, 0.19, 3.1, 0.12, 0.67, coping)
  // Pale shield above the lintel. The relief is indistinct from the bend.
  k.box(0, 6.55, 0.059, 1.11, 1.26, 0.18, dress)
  k.tri([-0.56, 5.93, 0.15], [0, 5.53, 0.15], [0.56, 5.93, 0.15], dress)
  k.cyl(0, 6.55, 0.149, 0.41, 0.41, 0.055, 'honedStone:#bfb5a0', 10, Math.PI / 2)
}

function westWall(k: Kit, w: number, base: number, ground: number) {
  k.box(0, (parapet + base) / 2, -0.146, w + 0.04, parapet - base, 0.292, flecked)
  k.box(0, parapet, -0.15, w + 0.1, 0.09, 0.42, coping)
  k.box(0, 1.05, 0.024, w + 0.1, 0.18, 0.33, dress)
  cornice(k, 0, w + 0.28)
  for (let j = -5; j <= 5; j++) {
    const end = Math.abs(j) === 5
    const x = westDoor - w / 2 + j * (end ? 3.08 : 2.92)
    dormer(k, x)
    if (end) {
      k.box(x, (11.5 + base) / 2, 0.018, 2.76, 11.5 - base, 0.16, dress)
      for (const y of [4.52, 7.96, 11.39]) k.box(x, y, 0.119, 3.11, 0.18, 0.4, coping)
      const arch = (t: number): Point => [x + 1.36 * t, 11.59 + 0.5 * (1 - t * t), 0.28]
      for (let i = -4; i < 4; i++) {
        const a = arch(i / 4),
          b = arch((i + 1) / 4)
        k.tri([x, 11.55, 0.28], b, a, coping)
        strip(k, a, b, 0.11, 0.19, dress)
      }
    }
    if (!j) k.at(x, 0, 0, 0, () => westSteps(k, ground))
    else if (!end) {
      k.box(x, 0.34, 0.032, 1.46, 1.25, 0.16, dress)
      lights(k, x, 0.018, 0.86, 0.77, 2, 2, 0.15, 'glass:#433e36')
    }
    for (const [y, h] of [
      [1.72, 2.28],
      [5.2, 2.31],
      [9.24, 1.64],
    ]) {
      if (!j && y < 9) continue
      // Fine stone jambs project beyond the glazing. Leave a shadow line
      // around the frame even on the wider pilasters of the two end bays.
      const z = end ? 0.1 : 0
      for (const s of [-1, 1]) k.box(x + s * 0.733, y + h / 2, z + 0.06, 0.17, h + 0.13, 0.19, dress)
      k.box(x, y + h + 0.14, z + 0.06, 1.64, 0.15, 0.19, dress)
      lights(k, x, y, 1.2, h, 4, y > 9 ? 4 : 6, z + 0.054, 'glass:#4a5557')
      k.box(x, y - 0.111, z + 0.08, 1.72, 0.11, 0.23, '#b0a795')
    }
  }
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
  const high = (u: number, v: number, y = ridge): Point => [a[0] + u * c - v * s, y, a[1] - u * s - v * c]
  const low = ([x, z]: Vec2): Point => [x, eaves, z]
  const left = high(5.7, 4.2),
    right = high(49.15, 4.2),
    middle = high(25.45, 4.2)
  const west = high(5.5, 35.05),
    east = high(48.86, 35.16),
    centre = high(25.35, 35.1)
  const tile = coat('plain:#403624')
  const pitch = (loop: Point[], peaks: Point[]) =>
    loop.forEach((q, i) => {
      const j = (i + 1) % loop.length
      cover(k, [q, loop[j], peaks[j], peaks[i]], tile)
    })
  // The EA surface reaches 15 m within two metres of the north parapet.
  // Break the pitch at that shoulder, keeping the old ridges and courts.
  const rim = [a, b, p[2], p[20]].map(low)
  const peaks = [left, right, east, west]
  const t = (15 - eaves) / (ridge - eaves)
  const shoulder = rim.map(([x, , z], i): Point => [x + t * (peaks[i][0] - x), 15, z + t * (peaks[i][2] - z)])
  shoulder[3] = high(1.34, 38.59, 15)
  pitch(rim, shoulder)
  pitch(shoulder, peaks)
  pitch(holes[0].map(low), [centre, middle, left, west])
  pitch(holes[1].map(low), [east, right, middle, centre])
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
    const at = (ix: number): Point => [rear[ix][0], octagon - 0.32, rear[ix][1]]
    k.tri(at(i), at(l), at(j), lead)
  }
  // Close the upper wall above the link.
  const [x, z] = p[3],
    [u, v] = p[19]
  k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () =>
    k.box(0, 11.33, -0.12, Math.hypot(x - u, z - v), 1.14, 0.16, brick)
  )
}

export default {
  id: 'r10402',
  name: 'Shire Hall',
  view: [-241, -969.46, -224.9, -982.2, 6.15],
  wall: brick,
  roof: 'slate:#71685b',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 21 || site.holes?.length !== 2 || site.holes.some((r) => r.length !== 4))
      return false
    walls(k, site, eaves, (f, base, i) => {
      const front = i === 0
      const later = i >= 3 && i <= 18
      const w = f.w
      if (i === 19) return k.at(w / 2, 0, 0, 0, () => northWall(k, w, base))
      if (i === 20) return westWall(k, w, base, threshold(k, site, f, westDoor - w / 2))
      const h = later ? octagon : eaves
      k.box(0, (h + base) / 2, -0.146, w + 0.04, h - base, 0.292, later ? 'stock:#c5c1ad:#8e876e:0.53' : brick)
      k.box(0, h - 0.08, 0.02, w + 0.09, 0.16, 0.32, later ? lead : ashlar)
      if (later) {
        // Dark horizontal window bands between the brick piers of the
        // 1960s extension. Narrow vertical lights flank the western link.
        if (i === 16 || i === 18) {
          const x = w / 2 - 0.86
          for (const y of [0.87, 4.51, 8.15]) {
            sheet(k, x - 0.64, x + 0.64, y, y + 2.65, 0.044, 'glass:#343530')
            sheet(k, x - 0.64, x + 0.64, y + 2.65, y + 3.64, 0.044, '#b2a281')
            k.box(x, y + 2.08, 0.06, 1.29, 0.077, 0.076, '#bfbfb4')
          }
          return
        }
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
        if ((front || i === 1) && j > 0 && j < n - 1) {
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
