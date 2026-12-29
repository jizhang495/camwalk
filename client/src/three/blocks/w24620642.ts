import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { bench } from '../regional/girtonGarden'
import { panel } from '../regional/hughesHall'
import { clockFace } from '../regional/selwynFleche'
import {
  cap,
  deck,
  frame,
  from,
  frustum,
  glass,
  lead,
  metal,
  pipe,
  rect,
  ribbon,
  seen,
  shell,
  stone,
} from '../regional/wolfsonParts'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Lee Seng Tee Library, Wolfson College. Reading room under a low metal roof over an open
// brick ground storey, with a clock tower in the middle of the court side.
// Seen: court side in April 2010, December 2020 and September 2023, south end, roof and
// stair to the east in an air photograph of about 2018.
// https://www.cambridge-colleges.co.uk/wolfson-college/
// https://www.wolfson.cam.ac.uk/sites/default/files/2023-09/leelibray3_2.jpg
// https://commons.wikimedia.org/wiki/File:Lee_Seng_Tee_Library,_Wolfson_College,_Cambridge.jpg
// https://www.wolfson.cam.ac.uk/about/our-history
// West front, reading room and bell, Stephen Craven, 25 August 2025, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/8138687
// Measured: eaves 7.2 m, ridge 8.6 m. Environment Agency lidar, December 2019. The tower was
// scaled from the photographs: stone to 7 m, lead to 9.6 m, slender finial to about 14.2 m.
// Estimated: the garden side north of the stair, and the north end.
const buff = seen('gault:#a27a50'),
  floor = 'flags:#cfc6b4',
  folded = 'metal:#a7b5c4',
  white = '#dfdfd8'
const [sill, head, h] = [3.5, 6.25, 7.15]
// Estimated from the offset of the high strip windows behind the west piers.
const arcade = 1.72

/** Four recessed lights with a darker band of shelving below the transom. */
function readingRoom(k: Kit, l: number, r: number, bay: number) {
  const w = r - l,
    mid = (l + r) / 2,
    transom = 4.7
  panel(k, l, r, sill, head, 0.015, frame)
  windowGlass(k, mid, 4.1, 0.025, w - 0.08, 1.16, bay, true, 'glass:#58605c')
  windowGlass(k, mid, 5.34, 0.025, w - 0.08, 1.25, bay, false, 'glass:#b1bec0')
  for (const y of [3.84, 4.25, 4.59]) panel(k, l, r, y, y + 0.025, 0.045, 'matte:#918d80')
  for (const s of [-1, 1]) {
    const x = mid + s * w * 0.25
    panel(k, x - 0.33, x + 0.33, 6.07, 6.105, 0.048, '#ffe4ac')
  }
  panel(k, l, r, sill, head, 0.065, 'plateGlass:#afbdbe')
  k.box(mid, transom, 0.078, w, 0.055, 0.065, frame)
  for (let j = 1; j < 4; j++) {
    const x = l + (j * w) / 4
    k.box(x, (sill + head) / 2, 0.02, 0.135, head - sill, 0.34, stone)
    k.box(x, (sill + head) / 2, 0.067, 0.185, head - sill, 0.07, frame)
    // Narrow runoff marks on the stone beneath the projecting sill.
    const drop = 0.1 + 0.052 * ((bay + 3 * j) % 5)
    k.tri([x - 0.04, 3.33, 0.204], [x, 3.33 - drop, 0.204], [x + 0.025, 3.33, 0.204], 'matte:#968b76')
  }
}

/** The underside of the overhang, returns and damp feet are darker than the exposed face. */
function pier(k: Kit, x: number) {
  const half = 0.25
  k.box(x, 1.35, -0.12, 2 * half, 2.8, 0.62, '#b5aa95')
  panel(k, x - half, x + half, 0.36, 2.71, 0.194, stone)
  panel(k, x - half, x + half, 0.14, 0.35, 0.194, '#a49a85')
  panel(k, x - half, x + half, 0.02, 0.14, 0.194, '#827866')
}

/** Stone frame over deep brick recesses. The two court wings meet at the clock tower. */
function side(k: Kit, w: number, n: number, court?: 'north' | 'south') {
  const bay = w / n
  k.box(w / 2, 3.02, 0.02, w, 0.62, 0.36, stone)
  k.box(w / 2, 3.42, 0.1, w, 0.14, 0.42, lead)
  k.box(w / 2, 6.55, 0.02, w, 0.62, 0.36, stone)
  k.box(w / 2, h - (court ? 0.16 : 0.12), 0.12, w + 0.2, court ? 0.36 : 0.5, 0.42, court ? folded : lead)
  if (court) {
    k.box(w / 2, 2.695, -arcade / 2, w, 0.04, arcade, '#897c6a')
    pier(k, w - 0.24)
    k.box(w - 0.24, (sill + head) / 2, 0.02, 0.48, head - sill, 0.34, stone)
    for (const i of court === 'north' ? [0, 2, 4] : [2, 4]) {
      const at = i * bay + 0.27
      pipe(k, at, h, 0.26)
      for (const y of [1.5, 3.15, 5.6]) k.box(at, y, 0.26, 0.16, 0.075, 0.12, folded)
    }
  } else panel(k, 0, w, sill, head, 0.03, glass)
  for (let i = 0; i < n; i++) {
    const x = i * bay
    if (court) {
      const l = x + 0.47,
        r = i === n - 1 ? w - 0.48 : x + bay - 0.03
      pier(k, x + 0.22)
      k.box(x + 0.22, (sill + head) / 2, 0.02, 0.5, head - sill, 0.34, stone)
      readingRoom(k, l, r, i + (court === 'north' ? 0 : n))
      k.at(0, 0, 0.07 - arcade, 0, () => {
        const mid = (l + r) / 2
        if (i === (court === 'north' ? n - 1 : 0)) {
          ribbon(k, l, r, 0.05, 2.67, 2)
          windowGlass(k, mid, 1.16, 0.032, r - l, 1.8, i, true, 'glass:#546051')
          k.box(mid, 2.1, 0.1, r - l, 0.085, 0.09, frame)
          for (const s of [-1, 1]) k.box(mid + 0.12 * s, 1.1, 0.15, 0.035, 0.58, 0.045, 'metal:#d3b45c')
        } else if (i === 1 || i === 2) {
          ribbon(k, l + 0.16, r - 0.16, 2.18, 2.59, 3, frame, 0.06)
          windowGlass(k, mid, 2.39, 0.032, r - l - 0.32, 0.39, i, true, 'glass:#818676')
          k.box(mid, 2.15, 0.05, r - l - 0.22, 0.075, 0.14, frame)
          if (i === 1) k.at(mid, 0.03, 0.46, 0, () => bench(k, 'matte:#373431'))
        }
      })
    } else {
      for (let j = 0; j <= 4; j++) {
        const at = x + 0.24 + (j * (bay - 0.48)) / 4
        k.box(at, (sill + head) / 2, 0.02, j % 4 ? 0.17 : 0.48, head - sill, 0.34, stone)
      }
      k.box(x + bay / 2, sill + 0.85, 0.06, bay - 0.5, 0.05, 0.06, frame)
      if (i) pipe(k, x + 0.02, h - 0.2, 0.26)
      k.box(x + 0.22, 1.35, -0.12, 0.5, 2.8, 0.62, stone)
    }
  }
  if (!court) k.box(w - 0.24, 1.35, -0.12, 0.5, 2.8, 0.62, stone)
}

/** Paired figures in white stone. The folds and headdresses are approximations. */
function guardian(k: Kit, x: number, z: number, hat: boolean) {
  k.box(x, 0.33, z, 0.84, 0.72, 0.8, '#ad9b79')
  frustum(k, [x - 0.42, x + 0.42, z - 0.4, z + 0.4], [0.69, 0.8], 0.06, stone)
  k.at(x, 0.8, z, 0, () => {
    k.cyl(0, 0.045, 0, 0.31, 0.34, 0.09, white, 10)
    // A slightly flared hem and shoulders. Each second point draws in to form a fold.
    const profile = [
      [0.085, 0.31],
      [0.25, 0.27],
      [0.92, 0.205],
      [1.29, 0.255],
      [1.4, 0.12],
    ]
    const fold = (i: number, j: number): [number, number, number] => {
      const [y, r] = profile[i],
        a = (j * Math.PI) / 8,
        radius = i < 3 && j % 2 ? r * 0.85 : r
      return [radius * Math.sin(a), y, radius * 0.85 * Math.cos(a)]
    }
    for (let i = 1; i < profile.length; i++) {
      for (let j = 0; j < 16; j++) {
        k.tri(fold(i - 1, j), fold(i - 1, j + 1), fold(i, j + 1), white)
        k.tri(fold(i - 1, j), fold(i, j + 1), fold(i, j), white)
      }
    }
    k.cyl(0, 0.91, 0, 0.215, 0.22, 0.068, '#c1c0b7', 10)
    for (const s of [-1, 1]) {
      k.rod(s * 0.17, 1.28, 0, s * 0.26, 0.96, 0.085, 0.11, white, 7)
      k.rod(s * 0.28, 0.97, 0.08, s * 0.045, 1.055, 0.24, 0.097, white, 7)
      k.rod(s * 0.17, 1.34, 0.12, -s * 0.08, 1.07, 0.217, 0.023, '#c8c7bb', 5)
    }
    k.ball(0, 1.06, 0.25, 0.105, 0.074, 0.075, white)
    k.ball(0, 1.51, 0.035, 0.139, 0.185, 0.148, white)
    k.cyl(0, 1.61, 0.01, 0.158, 0.17, 0.056, '#c8c9c2', 10)
    k.cyl(0, 1.68, 0, hat ? 0.093 : 0.126, 0.152, 0.15, white, 10)
    if (hat) k.ball(0, 1.79, 0, 0.086, 0.08, 0.086, white)
    else k.cyl(0, 1.755, 0, 0.086, 0.126, 0.07, white, 8)
  })
}

/** The court dial has broad counterweighted hands over the Roman chapter ring. */
function dial(k: Kit) {
  const gold = '#ffe490'
  k.box(0, 0, -0.15, 1.46, 1.46, 0.265, 'matte:#4c463c')
  k.cyl(0, 0, -0.006, 0.69, 0.69, 0.022, '#cdb579', 24, Math.PI / 2)
  clockFace(k, 0.66)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    k.box(0.403 * Math.sin(a), 0.403 * Math.cos(a), 0.035, 0.048, 0.025, 0.01, gold, 0, 0, -a)
  }
  // Keep the hands aligned with the shared dial. The tails extend across the boss.
  k.box(0, 0, 0.07, 0.057, 0.69, 0.015, gold, 0, 0, (-5.2 * Math.PI) / 6)
  k.box(0.114, 0.037, 0.087, 0.052, 0.81, 0.016, gold, 0, 0, -0.4 * Math.PI)
  k.cyl(0, 0, 0.101, 0.08, 0.08, 0.024, gold, 10, Math.PI / 2)
}

/** Four pairs of open iron loops above the ball. The exact scroll pattern is uncertain. */
function finial(k: Kit, x: number, z: number) {
  k.box(x, 11.54, z, 0.18, 0.4, 0.18, lead)
  k.rod(x, 11.52, z, x, 14.2, z, 0.019, frame, 6)
  k.ball(x, 12.1, z, 0.12, 0.12, 0.12, frame)
  for (let i = 0; i < 4; i++)
    k.at(x, 12.76, z, (i * Math.PI) / 2, () => {
      for (const s of [-1, 1]) {
        const rim = (j: number, d: number): [number, number, number] => {
          const a = (j * Math.PI) / 5,
            u = (0.29 + d) * Math.cos(a),
            v = (0.092 + d) * Math.sin(a)
          return [0.246 + u * 0.9 - v * 0.435, s * (0.107 + u * 0.435 + v * 0.9), 0]
        }
        for (let j = 0; j < 10; j++) {
          k.tri(rim(j, 0), rim(j + 1, 0), rim(j + 1, -0.039), frame)
          k.tri(rim(j, 0), rim(j + 1, -0.039), rim(j, -0.039), frame)
        }
      }
    })
}

/** The four posts stand on a smaller lead step, with a clear opening on the diagonal. */
function belfry(k: Kit) {
  const bronze = 'metal:#766956'
  k.box(0, 9.395, 0, 1.12, 0.41, 1.12, lead)
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(a * 0.45, 10.18, b * 0.45, 0.13, 1.16, 0.13, lead)
  k.box(0, 10.632, 0, 0.94, 0.2, 0.17, frame)
  k.cyl(0, 10.45, 0, 0.073, 0.095, 0.21, frame, 8)
  k.cyl(0, 10.22, 0, 0.195, 0.25, 0.36, bronze, 12)
  k.cyl(0, 9.985, 0, 0.25, 0.347, 0.119, bronze, 12)
  k.cyl(0, 9.91, 0, 0.35, 0.35, 0.048, 'metal:#968364', 12)
  k.ball(0, 9.84, 0, 0.064, 0.095, 0.064, frame)
  k.box(0, 10.816, 0, 1.22, 0.18, 1.22, lead)
  frustum(k, [-0.6, 0.6, -0.6, 0.6], [10.9, 11.35], 0.52, lead)
}

/** Topiary by the tower cheek and a planter between the guardians. */
function planting(k: Kit, x: number, out: number) {
  const leaves = foliage('#47623e')
  k.at(x - 1.58, 0, 1.28, 0, () => {
    k.cyl(0, 0.25, 0, 0.25, 0.22, 0.54, folded, 10)
    const u = (j: number) => Math.cos((j * Math.PI) / 2) * 0.043
    for (let i = 0; i < 12; i++) {
      k.rod(u(i), 0.51 + i * 0.11, u(i + 1), u(i + 1), 0.62 + i * 0.11, u(i + 2), 0.025, frame, 5)
    }
    leafyShrub(k, [0, 1.78, 0], 0.92, 0.8, leaves, { cards: 52 })
  })
  k.cyl(x, 0.3, out + 0.3, 0.29, 0.2, 0.63, 'matte:#985639', 10)
  leafyShrub(k, [x, 0.6, out + 0.32], 0.87, 1.06, leaves, { cards: 51, seed: 7 })
}

const model: BuildingDetail = {
  id: 'w24620642',
  name: 'Lee Seng Tee Library',
  aliases: ['Lee Library, Wolfson College', 'Wolfson College Library'],
  view: [-1078.5, 621.5, -1063.6, 619.6, 4.5],
  wall: stone,
  roof: metal,
  eaves: h,
  roofRise: 0,
  mass(k: Kit, site) {
    if (site.points.length !== 12) return false
    // From the north end of the court side
    from(k, site.points[6], site.points[11], (w) => {
      const back = -11
      const ring = rect(0, w, back, -0.05)
      deck(k, rect(0, w, back, 0), 0.03, floor)
      shell(k, rect(0.4, w - 0.4, back + 1, -arcade), [-0.3, 2.75], buff, [null])
      // Keep the same brick and mortar, with deeper shade up under the reading room.
      k.tri(
        [0.4, -0.3, -arcade],
        [w - 0.4, -0.3, -arcade],
        [w - 0.4, 2.75, -arcade],
        buff,
        undefined,
        [0.54, 0.54, 0.26]
      )
      k.tri(
        [0.4, -0.3, -arcade],
        [w - 0.4, 2.75, -arcade],
        [0.4, 2.75, -arcade],
        buff,
        undefined,
        [0.54, 0.26, 0.26]
      )
      deck(k, ring, 2.72, stone, true)
      shell(k, ring, [2.72, h], stone, [
        () => {
          side(k, 16.4, 5, 'north')
          k.at(18.85, 0, 0, 0, () => side(k, w - 18.85, 5, 'south'))
        },
        // The south end is glass from side to side
        (d) => {
          ribbon(k, 0.5, d - 0.5, 0.1, 2.7, 5, stone, 0.3, 0.3)
          ribbon(k, 0.4, d - 0.4, sill, head, 5, frame, 0.09)
          for (const x of [0.25, d - 0.25]) k.box(x, h / 2 - 0.2, 0, 0.5, h, 0.4, stone)
          k.box(d / 2, 3.1, 0.05, d, 0.7, 0.36, stone)
          k.box(d / 2, h - 0.12, 0.12, d + 0.2, 0.5, 0.42, lead)
        },
        (d) => {
          side(k, 14.1, 4)
          k.at(20.5, 0, 0, 0, () => side(k, d - 20.5, 4))
        },
        (d) => {
          for (const x of [0.25, d - 0.25]) k.box(x, h / 2 - 0.2, 0, 0.5, h, 0.4, stone)
          ribbon(k, 2, d - 2, sill, head, 6, stone, 0.2, 0.2)
          k.box(d / 2, h - 0.12, 0.12, d + 0.2, 0.5, 0.42, lead)
        },
      ])
      const eaves = h + 0.1,
        ridge = 8.65,
        over = 0.3,
        hip = 4.5
      cap(k, [0, w, back, 0], 'x', {
        eaves,
        ridge,
        finish: metal,
        wall: lead,
        hips: [hip, hip],
        over,
        trim: lead,
      })
      // Standing seams stop at the hips, with lead joints on the fascia below.
      const low = eaves - ((ridge - eaves) * over) / (-back / 2)
      for (let u = 0.16; u < w; u += 0.64) {
        const t = Math.min(1, (Math.min(u, w - u) + over) / (hip + over))
        const y = low + (ridge - low) * t,
          z = over + (back / 2 - over) * t
        k.tri([u, low, over], [u, low + 0.045, over], [u, y + 0.045, z], lead)
        k.tri([u, low, over], [u, y + 0.045, z], [u, y, z], lead)
        panel(k, u - 0.012, u + 0.012, 6.81, 7.12, 0.29, lead)
      }
      // Stair to the east
      shell(k, rect(14.2, 20.5, -14.2, back), [-0.35, 6], stone, [
        null,
        (d) => ribbon(k, 0.5, d - 0.5, 0.1, 5.4, 2),
        (d) => {
          ribbon(k, 0.6, d - 0.6, 0.1, 2.6, 4)
          ribbon(k, 0.6, d - 0.6, 3.4, 5.4, 6)
          k.box(d / 2, 2.95, 0.25, d + 0.2, 0.3, 0.6, lead)
        },
        (d) => ribbon(k, 0.5, d - 0.5, 0.1, 5.4, 2),
      ])
      k.box(17.35, 6.1, -12.6, 6.6, 0.3, 3.5, lead)
      // Clock tower
      const [l, r, out] = [16.35, 18.9, 2.7],
        x = (l + r) / 2
      for (const s of [l + 0.3, r - 0.3]) k.box(s, 3.35, out / 2, 0.6, 7.3, out, stone)
      k.box(x, 3.35, out / 2 - 0.12, r - l - 1.1, 7.3, out - 0.24, buff)
      k.at(x, 5.12, out + 0.05, 0, () => dial(k))
      const top: Vec2[] = rect(l - 0.12, r + 0.12, -0.6, out + 0.12)
      const seams = (d: number) => {
        for (let u = 0.24; u < d; u += 0.52) k.box(u, 7.75, 0.01, 0.033, 1.5, 0.05, lead)
        k.box(d / 2, 7.51, 0.02, d, 0.06, 0.075, lead)
      }
      shell(k, top, [7, 8.5], folded, [seams, seams, seams, seams])
      deck(k, top, 7, lead, true)
      deck(k, top, 8.5, lead)
      const shoulder = rect(l + 0.3, r - 0.3, -0.2, out - 0.2)
      shell(k, shoulder, [8.5, 9.2], folded)
      k.box(x, 8.17, out, 1.3, 1.27, 0.44, 'matte:#242728')
      for (let i = 0; i < 8; i++) k.box(x, 7.63 + i * 0.155, out + 0.27, 1.23, 0.05, 0.17, metal, -0.48)
      for (const s of [-1, 1]) k.box(x + 0.66 * s, 8.18, out + 0.15, 0.075, 1.36, 0.32, metal)
      deck(k, shoulder, 9.2, lead)
      // The smaller lead step still reaches 9.6 m. The finial stays at 14.2 m.
      const z = out / 2 - 0.1
      k.at(x, 0, z, -Math.PI / 4, () => belfry(k))
      finial(k, x, z)
      planting(k, x, out)
      guardian(k, l + 0.25, out + 0.55, false)
      guardian(k, r - 0.25, out + 0.55, true)
    })
    return true
  },
}
export default model
