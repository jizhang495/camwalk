import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { balustrade } from './homeModern'
import { casement, frame } from './orchardAsterParts'
import { coat, dim, panel } from './homeFinish'
import { carport, door, light, pipe, slate, stock } from './orchardFacades'
import { projection, halfBay } from './orchardFoxgloveBay'
import { bentRoof } from './orchardSweetpeaBends'
import { sheet, walls, type P3 } from './placeParts'

const zinc = 'metal:#5c5854',
  white = 'enamel:#efeae0'

export function mullions(k: Kit, x: number, y: number, w: number, h = 1.346, n = w < 0.93 ? 1 : 2) {
  casement(k, x, y, w, h, n, 'none')
  k.box(x, y + h * 0.146, 0.147, w, 0.049, 0.044, frame)
}

export function boards(k: Kit, x: number, w: number, y: number, h: number, pale = false) {
  k.box(x, y, 0.035, w, h, 0.062, pale ? 'matte:#b19a7f' : 'matte:#825f44')
  const count = Math.round(w / 0.151)
  for (let i = 1; i < count; i++)
    k.box(x + w * (i / count - 0.5), y, 0.071, 0.014, h, 0.014, pale ? 'matte:#856f54' : 'matte:#644632')
}

// Projecting steel platforms. The outer posts and side returns sit
// outside the glazing, leaving a narrow shadow along the wall.
export function balcony(k: Kit, x: number, y: number, w: number, paired = false) {
  const d = 1.087,
    r = w / 2
  k.box(x, y - 0.081, d / 2, w + 0.076, 0.166, d + 0.069, frame)
  balustrade(k, x - r, x + r, y, d, 'glass:#636c6c', 1.048)
  for (const s of [-1, 1]) {
    const t = x + s * r
    for (const z of [d, 0.072]) k.box(t, y + 0.516, z, 0.055, 1.063, 0.057, frame)
    k.box(t, y + 1.047, d / 2, 0.059, 0.05, d, frame)
    k.box(t, y + 0.514, d / 2, 0.018, 0.892, d - 0.087, 'glass:#939994')
  }
  if (paired) k.box(x, y + 0.822, d / 2, 0.052, 1.619, d, zinc)
}

// The glazed public-facing lobby stays closed, with a separate store
// on the return. Both have the same low standing-seam roof.
export function foyer(k: Kit, w: number, store: boolean, d = 1.45) {
  if (store) {
    k.box(0, 1.137, 0.051, 1.318, 2.305, 0.127, frame)
    for (let j = 0; j < 26; j++) k.box(0, 0.13 + j * 0.083, 0.131, 1.217, 0.029, 0.066, 'metal:#595555')
    k.box(0, 1.122, 0.166, 0.047, 2.196, 0.043, frame)
  } else {
    k.box(0, 1.133, 0.051, w - 0.048, 2.307, 0.138, frame)
    const pane = (w - 0.294) / 3
    for (let i = -1; i <= 1; i++) windowGlass(k, i * (pane + 0.066), 1.161, 0.139, pane - 0.021, 2.018, 7 + i)
    k.box(0.318, 1.084, 0.183, 0.043, 0.524, 0.067, 'metal:#8b8b82')
    k.box(-w / 2 + 0.093, 1.211, 0.188, 0.172, 0.267, 0.095, 'metal:#787369')
  }
  k.box(0, 2.386, d / 2, w + 0.111, 0.174, d + 0.095, white)
  const slope = Math.atan2(0.532, d),
    length = Math.hypot(d, 0.532)
  k.box(0, 2.716, d / 2, w + 0.199, 0.103, length + 0.129, zinc, slope)
  for (let i = -2; i <= 2; i++) k.box((w * i) / 5, 2.774, d / 2, 0.032, 0.045, length + 0.129, frame, slope)
}

// Faces are specified from each corner into the roof. Reverse the
// order at the opposite end so all roof normals point up.
export function roofPlane(k: Kit, points: P3[], soffit = false) {
  const [a, b, c] = points
  if ((b[2] - a[2]) * (c[0] - a[0]) < (b[0] - a[0]) * (c[2] - a[2])) points.reverse()
  sheet(k, points, slate)
  if (soffit) sheet(k, points.map(([x, y, z]): P3 => [x, y - 0.078, z]).reverse(), white)
}
export function barge(k: Kit, a: P3, b: P3) {
  k.rod(...a, ...b, 0.118, white, 4)
}

const eaves = 5.697,
  ridge = 8.719
const plinth = coat('brick:#b55d43')
const tile = coat('plain:#655347').tint
const trim = 'enamel:#f1efe6',
  iron = 'metal:#292729'

// Timber over the narrow side lights has faded unevenly. At No. 11
// the boards below the sill are darker than those between the two floors.
function windowBay(k: Kit, x: number, brown: string) {
  k.at(x, 0, 0, 0, () => {
    const w = halfBay * 2
    k.box(0, 2.645, projection / 2, w, 5.33, projection, dim(brown, 0.735))
    for (const [bottom, n] of [
      [0.065, 5],
      [2.134, 10],
    ]) {
      for (let i = 0; i < n; i++) {
        const tint = i % 4 === 0 ? dim(brown, 0.87) : i % 3 === 0 ? dim(brown, 1.087) : brown
        k.box(0, bottom + 0.075 + i * 0.149, projection + 0.005, w + 0.018, 0.141, 0.039, tint)
      }
    }
    for (const y of [1.462, 4.342]) {
      for (const sign of [-1, 1])
        k.at(sign * halfBay, 0, projection / 2, (sign * Math.PI) / 2, () => {
          light(k, 0, y, projection - 0.113, 1.219, 1)
        })
      k.at(0, 0, projection, 0, () => light(k, 0, y, w - 0.056, 1.243, 3))
    }
    k.box(0, 5.125, 0.364, w + 0.116, 0.149, 0.758, trim)
    k.box(0, 5.253, 0.392, w + 0.169, 0.114, 0.836, 'metal:#715f54')
  })
}

// The drive can be seen between the iron uprights. The two leaves are
// locked on the street face, with an unlit covered bay behind them.
function gate(k: Kit, x: number, base: number) {
  const half = 1.181
  carport(k, x - half, x + half, base, 2.265, 6.612, plinth)
  k.box(x, 2.267, 0.017, 2 * half + 0.015, 0.066, 0.144, trim)
  for (const u of [-half, 0, half]) k.box(x + u, 1.04, -0.046, 0.056, 2.112, 0.071, iron)
  for (const y of [0.087, 1.885, 2.088]) k.box(x, y, -0.046, half * 2, 0.047, 0.069, iron)
  for (let i = -11; i < 12; i++) if (i) k.box(x + (i * half) / 12, 1.087, -0.05, 0.027, 2.051, 0.038, iron)
  k.box(x + 0.075, 1.048, 0.013, 0.114, 0.096, 0.074, 'metal:#706b5d')
}
function canopy(k: Kit, x: number, paint: string) {
  door(k, x, paint, 'long', false)
  k.box(x, 2.304, 0.358, 1.544, 0.104, 0.798, trim)
  k.box(x, 2.403, 0.387, 1.615, 0.108, 0.88, 'metal:#5c5853')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.587, 2.145, 0.093, 0.075, 0.342, 0.155, trim)
    k.rod(x + s * 0.587, 2.047, 0.119, x + s * 0.587, 2.276, 0.466, 0.083, trim, 4)
  }
}
function addition(k: Kit, base: number, [a, b, d]: [number, number, number]) {
  k.box((a + b) / 2, (2.4 + base) / 2, d / 2, b - a, 2.4 - base, d, plinth.tint)
  k.at(0, 0, d, 0, () => light(k, (a + b) / 2, 1.13, Math.min(2.193, b - a - 0.886), 2.064, 3))
  sheet(
    k,
    [
      [a - 0.13, 2.417, d + 0.151],
      [b + 0.13, 2.417, d + 0.151],
      [b + 0.13, 3.436, -0.021],
      [a - 0.13, 3.436, -0.021],
    ],
    tile
  )
  sheet(
    k,
    [
      [a, 2.397, 0],
      [a, 2.397, d],
      [a, 3.42, 0],
    ],
    stock.tint
  )
  sheet(
    k,
    [
      [b, 2.397, d],
      [b, 2.397, 0],
      [b, 3.42, 0],
    ],
    stock.tint
  )
  k.box((a + b) / 2, 2.361, d + 0.093, b - a + 0.217, 0.13, 0.148, trim)
}

export function house(
  k: Kit,
  site: Feature,
  {
    shell,
    edge,
    bay,
    hand,
    addition: extra,
  }: { shell: Vec2[]; edge?: 'left' | 'right'; bay: number; hand: number; addition?: [number, number, number] },
  brown: string,
  converted = false,
  stack = false
) {
  bentRoof(k, shell, eaves, ridge, stock.tint, tile, edge)
  walls(
    k,
    site,
    eaves,
    ({ w }, base, i) => {
      const l = -w / 2,
        r = w / 2
      if (i === 1 || i === 3) {
        if (i === 3 && edge !== 'left') return
        if (i === 1 && edge !== 'right' && site.id !== 'w262206610') return
        panel(k, l, r, base, 2.255, 0, plinth)
        panel(k, l, r, 2.255, eaves, 0, stock)
        for (const sign of [-1, 1])
          k.rod(sign * (r + 0.083), eaves, 0.082, 0, ridge + 0.124, 0.082, 0.128, trim, 4)
        return
      }
      k.box(0, eaves - 0.092, 0.072, w, 0.175, 0.197, trim)
      k.box(0, eaves + 0.012, 0.157, w, 0.079, 0.175, iron)
      panel(k, l, r, 2.255, eaves, 0, stock)
      if (i === 2) {
        panel(k, l, r, base, 2.255, 0, plinth)
        light(k, -w * 0.266, 4.288, 1.263, 1.137, 2)
        light(k, 0.14, 4.211, 0.622, 1.332, 1)
        light(k, w * 0.306, 4.286, 1.243, 1.128, 2)
        if (extra) {
          addition(k, base, extra)
          if (site.id === 'w262294710') light(k, -bay * 0.748, 1.132, 1.716, 2.11, 2)
          else {
            const gateX = hand * (r - 1.788)
            k.box(gateX, 1.078, 0.031, 2.386, 2.137, 0.092, 'matte:#7d6657')
            for (let j = -7; j <= 7; j++)
              k.box(gateX + j * 0.149, 1.082, 0.086, 0.019, 2.084, 0.024, 'matte:#60483c')
            for (let s of [-1, 1]) k.box(gateX + s * 0.941, 1.662, 0.101, 0.483, 0.067, 0.039, iron)
          }
        } else {
          light(k, -bay * 0.748, 1.132, 1.716, 2.11, 2)
          light(k, bay * 0.793, 1.409, 1.189, 1.211, 2)
        }
        pipe(k, r - 0.157, eaves)
        return
      }
      const opening = -hand * (r - 1.793)
      if (converted) {
        panel(k, l, r, base, 2.255, 0, plinth)
        light(k, opening - 0.653, 1.467, 0.936, 1.243, 2)
        door(k, opening + 0.638, trim, 'long', false)
      } else {
        panel(k, l, opening - 1.181, base, 2.255, 0, plinth)
        panel(k, opening + 1.181, r, base, 2.255, 0, plinth)
        gate(k, opening, base)
      }
      windowBay(k, bay, brown)
      const entry = bay - 2.367 * hand
      canopy(k, entry, 'enamel:#772f21')
      light(k, opening, 4.312, 1.199, 1.127, 2)
      light(k, entry - 2.082 * hand, 3.424, 0.571, 1.174, 1)
      pipe(k, r - 0.177, eaves)
      if (edge === 'left') pipe(k, l + 0.213, eaves)
      if (stack) {
        k.box(bay * 0.937, 8.728, -3.27, 0.741, 0.961, 0.655, 'render:#d6bea5')
        k.box(bay * 0.937, 9.219, -3.27, 0.841, 0.119, 0.756, 'castConcrete:#b29980')
      }
    },
    shell
  )
}
