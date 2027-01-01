import type { Feature, Vec2 } from '../../geo'
import { sashWindow } from '../blocks/sashWindow'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { deck, opening } from './accordiaParts'
import { door, pierced, soldiers, type Opening } from './ironworksParts'
import { bowedRoom } from './newnhamSalon'
import { apron } from './romseyShopParts'
import { sheet, stack, threshold, walls, type P3 } from './placeParts'
import { hip, mix, sash } from './shaftesburyVillas'

// East side of Newnham Road. The Croft appraisal, 2013, pp.55–56,
// describes the three bowed timber shopfronts at 45–49, separate doors
// to the upstairs accommodation, canvas blinds and mansard roof.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf
// N Chadwick, 28 May 2014, https://www.geograph.org.uk/photo/4124265
// Darwin College, handbook for 2023–24, p.15. The pictures predate
// the current barber. See the site records for dated occupier evidence.
// EA 2022 gives a common ridge of 9.9 m but varying eaves (7.2–8 m).
const red = 'brick:#f8ad7c',
  plum = 'mixedStock:#d4b39e:#906d62:0.64',
  stock = 'stone:#cfbaa1',
  slates = 'slate:#5c626c'
const cream = 'matte:#eee6d5',
  bronze = 'metal:#957455',
  glass = 'plateGlass:#93acb2'
const iron = 'metal:#464341',
  blue = 'matte:#284f77',
  claret = 'matte:#82323a'
const colours = ['matte:#a65f37', 'matte:#54585c', 'matte:#a9ac9e']
const frames = ['#eee6d5', '#5f666c', '#c3c1ab']

// The two lights turn back towards the recessed door, on a continuous
// curved stall riser. UVs follow each segment so the fascia stays level.
function shop(index: number): NonNullable<Opening['fill']> {
  return (k, w, h, d) => {
    const paint = colours[index],
      half = w / 2
    const trim = frames[index]
    bowedRoom(k, index, w, h, trim)
    for (const sign of [-1, 1]) {
      const centre = ((half + 1.28) / 2) * sign,
        span = half - 1.28
      const point = (i: number, y: number): P3 => {
        if (i === 6) return [sign * half, y, d - 0.078]
        const a = ((i / 5) * Math.PI) / 2
        return [sign * (1.28 - 0.64 * Math.cos(a)), y, 0.12 + (d - 0.198) * Math.sin(a)]
      }
      for (let i = 0; i < 6; i++) {
        const cut = (b: number, t: number, colour: string) => {
          const a = point(i, b),
            f = point(i + 1, b),
            g = point(i + 1, t),
            m = point(i, t)
          sheet(k, sign > 0 ? [a, f, g, m] : [f, a, m, g], colour)
        }
        cut(0, 0.486, paint)
        cut(0.486, 0.55, trim)
        cut(0.55, h - 0.09, glass)
        cut(h - 0.09, h, trim)
        if (i === 0 || i === 5) {
          const [x, , z] = point(i, 0)
          k.box(x, h / 2, z, 0.061, h, 0.064, trim)
        }
      }
      // Carved spandrels above the straight light, joining it to
      // the curved glass. Leave the pane itself unobstructed.
      for (const side of [-1, 1]) {
        const x = centre + side * (span / 2 - 0.081)
        k.rod(x, h - 0.327, d - 0.039, x - side * 0.121, h - 0.144, d - 0.039, 0.026, trim, 6)
        k.rod(x - side * 0.121, h - 0.144, d - 0.039, x - side * 0.269, h - 0.082, d - 0.039, 0.026, trim, 6)
        const u = x - side * 0.048,
          v = h - 0.137,
          z = d - 0.04
        const tip: P3 = [u, v, z + 0.022]
        const petal = (i: number): P3 => [
          u + 0.042 * Math.cos((i * Math.PI) / 3),
          v + 0.073 * Math.sin((i * Math.PI) / 3),
          z,
        ]
        for (let i = 0; i < 6; i++) k.tri(tip, petal(i), petal(i + 1), trim)
      }
      if (index === 2) k.box(centre, h * 0.59, d - 0.07, 0.043, h * 0.81, 0.049, trim)
      for (const s of [-1, 1]) {
        const x = centre + (s * span) / 4
        panel(k, x, 0.246, d - 0.058, span * 0.39, 0.319, trim)
        panel(k, x, 0.246, d - 0.046, span * 0.36, 0.276, paint)
      }
    }
  }
}

// The wall at the party line includes a narrow entrance to the flat.
function upstairs(k: Kit, x: number, y: number, index: number, side: number) {
  const gothic = (index === 1 && side === 1) || (index === 2 && side === -1)
  const paint = index === 0 ? blue : index === 1 ? claret : gothic ? '#706244' : '#735039'
  const h = 2.29 - y
  if (gothic) {
    k.tri([x - 0.55, 2.26, -0.936], [x + 0.55, 2.26, -0.936], [x, 2.949, -0.936], 'glass:#7a856c')
    for (const s of [-1, 1]) {
      k.rod(x + s * 0.569, 2.26, -0.912, x, 2.99, -0.912, 0.052, stock, 5)
      k.rod(x + s * 0.27, 2.26, -0.906, x, 2.93, -0.906, 0.027, bronze, 4)
    }
  }
  const hood = index === 2 && !gothic ? blue : paint
  k.box(x, 3.102, 0.066, 1.503, 0.412, 0.161, hood)
  k.box(x, 3.357, 0.116, 1.518, 0.098, 0.288, hood)
  if (!gothic)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.595, 2.763, 0.093, 0.136, 0.353, 0.24, hood)
      k.rod(x + s * 0.593, 2.56, 0.031, x + s * 0.593, 2.877, 0.229, 0.059, hood)
    }
  return opening(
    x,
    y,
    1.127,
    2.96 - y,
    (kit, w) => {
      kit.box(0, h / 2, 0.027, w, h, 0.052, paint)
      if (!gothic) panel(kit, 0, h + 0.335, 0.035, w, 0.67, 'glass:#665f57')
      kit.box(0, h, 0.065, w, 0.074, 0.093, paint)
      if (gothic) {
        for (let i = -3; i <= 3; i++) kit.box(i * 0.146, h / 2, 0.058, 0.011, h - 0.071, 0.011, '#412a2a')
      } else {
        for (const s of [-1, 1])
          for (const [f, a] of [
            [0.212, 0.303],
            [0.715, 0.443],
          ]) {
            kit.box(s * 0.238, h * f, 0.067, 0.398, h * a, 0.042, paint)
            kit.box(s * 0.238, h * f, 0.086, 0.331, h * a - 0.083, 0.031, paint)
          }
      }
      kit.box(0, 0.982, 0.091, 0.259, 0.059, 0.047, bronze)
      kit.ball(0.423, 1.029, 0.114, 0.041, 0.041, 0.046, bronze)
    },
    gothic ? 1.01 : 0.22,
    plum
  )
}

function lights(k: Kit, x: number, index: number, j: number): Opening {
  const w = 1.104,
    y = 4.103,
    h = 2.028
  k.box(x, y - 0.05, 0.033, w + 0.173, 0.1, 0.238, stock)
  k.at(x, y + h, 0.012, 0, () => soldiers(k, -w / 2 - 0.113, w / 2 + 0.113, 0, red))
  for (const s of [-1, 1]) panel(k, x + s * (w / 2 + 0.055), y + h / 2, 0.014, 0.112, h, red)
  if ((index === 0 && j > 0) || index === 1) {
    const tint = index === 0 ? blue : claret,
      shade = index === 0 ? '#263d5e' : '#5b2f34'
    for (const side of [-1, 1]) {
      const u = x + side * 0.855
      k.box(u, y + h / 2, 0.061, 0.506, h, 0.069, tint)
      for (let i = 0; i < 12; i++) panel(k, u, y + 0.125 + i * 0.162, 0.097, 0.408, 0.115, shade)
    }
  }
  return opening(
    x,
    y,
    w,
    h,
    (k, w, h) => {
      const curtain = (j + index) % 3 !== 1
      if (curtain) {
        panel(k, 0, h / 2, -0.043, w, h, '#5c5752')
        for (const s of [-1, 1]) panel(k, s * w * 0.39, h / 2, -0.038, w * 0.22, h - 0.06, '#b9b3a5')
      }
      sashWindow(k, 0, h / 2, 0.013, w, h, 3, cream, curtain ? 'plateGlass:#93a6ad' : undefined)
    },
    0.144,
    red
  )
}

// Rounded and triangular pediments over the smaller attic lights.
function dormer(k: Kit, round: boolean) {
  k.box(0, 0.697, -0.49, 1.45, 1.405, 0.99, 'metal:#687078')
  sashWindow(k, 0, 0.672, 0.014, 1.307, 1.32, 3, cream)
  k.box(0, 1.37, -0.516, 1.612, 0.088, 1.37, slates)
  k.box(0, 1.368, 0.143, 1.626, 0.09, 0.113, cream)
  const rim = (t: number): P3 => [
    (t - 0.5) * 1.546,
    1.413 + 0.462 * (round ? Math.sin(t * Math.PI) : 1 - Math.abs(t * 2 - 1)),
    0.127,
  ]
  const n = round ? 8 : 2
  for (let i = 0; i < n; i++) {
    const a = rim(i / n),
      b = rim((i + 1) / n)
    k.tri([0, 1.412, 0.127], b, a, cream)
    sheet(k, [a, [a[0], 1.41, -1.261], [b[0], 1.41, -1.261], b], slates)
    // Thin mouldings flat against the face of the pediment.
    sheet(
      k,
      [
        [a[0], a[1] - 0.049, 0.139],
        [b[0], b[1] - 0.049, 0.139],
        [b[0], b[1] + 0.025, 0.139],
        [a[0], a[1] + 0.025, 0.139],
      ],
      'metal:#655d56'
    )
    sheet(
      k,
      [
        [a[0] * 0.81, a[1] - 0.123, 0.136],
        [b[0] * 0.81, b[1] - 0.123, 0.136],
        [b[0] * 0.81, b[1] - 0.087, 0.136],
        [a[0] * 0.81, a[1] - 0.087, 0.136],
      ],
      '#c2bdae'
    )
  }
}

function frontage(k: Kit, site: Feature, face: Elevation, n: number) {
  const { w } = face,
    unit = w / n
  const cuts: Opening[] = []
  apron(k, [-w / 2, w / 2], 1.107)
  for (let j = 0; j < n; j++) {
    const index = n === 2 ? j : 2
    const mid = unit * (j + (1 - n) / 2)
    const x = mid - (index === 0 ? 0.986 : 0)
    const span = unit - (index === 0 ? 2.831 : 3.316)
    const y = threshold(k, site, face, x) + 0.026
    const tint = colours[index],
      trim = frames[index]
    cuts.push(opening(x, y, span, 2.976 - y, shop(index), 0.87, trim))
    k.box(x, 3.23, 0.069, span + 0.378, 0.513, 0.182, trim)
    k.box(x, 3.545, 0.119, span + 0.542, 0.112, 0.341, trim)
    // Rolled canvas, including the short diagonal supports on each end.
    k.box(x, 3.011, 0.176, span, 0.092, 0.214, tint)
    k.box(x, 3.081, 0.16, span + 0.22, 0.057, 0.24, trim)
    if (index !== 2)
      k.sign(
        x,
        3.286,
        0.164,
        index === 0 ? 4.972 : 3.11,
        0.361,
        index === 0 ? 'FRESH CUT   TURKISH BARBER' : 'lamonica salon',
        trim,
        index === 0 ? '#8b5035' : '#eee8d5',
        0,
        { border: false, tracking: 0.056 }
      )
    for (const s of [-1, 1]) {
      const u = x + s * (span / 2 + 0.111)
      k.box(u, 1.456, 0.042, 0.218, 3.112, 0.154, trim)
      for (const t of [-1, 0, 1])
        panel(k, u + t * 0.05, 1.473, 0.123, 0.018, 2.422, index === 0 ? '#c9bca7' : '#696b60')
      k.box(u, 2.817, 0.103, 0.296, 0.216, 0.214, trim)
      k.rod(u, 2.177, 0.124, u, 3.055, 0.317, 0.013, iron, 5)
      k.rod(u, 2.177, 0.124, u, 1.994, 0.126, 0.018, iron, 5)
      if (index !== 0 || s !== -1) {
        const pos = mid + s * (unit / 2 - 0.77)
        cuts.push(upstairs(k, pos, threshold(k, site, face, pos) + 0.032, index, s))
      }
    }
    const offsets = index === 1 ? [-2.58, 0, 2.58] : [-3.447, -1.146, 1.146, 3.447]
    for (const [i, dx] of offsets.entries()) cuts.push(lights(k, mid + dx, index, i))
    for (const side of [-1, 1])
      k.at(mid + side * 2.32, 7.535, -0.105, 0, () => dormer(k, index === 1 || side === -1))
    if (index !== 1) {
      const u = mid + (index === 0 ? -1 : 1) * (unit / 2 - 0.249)
      for (let i = 0; i < 10; i++) k.box(u, 3.865 + i * 0.326, 0.031, i % 2 ? 0.397 : 0.486, 0.31, 0.092, stock)
    }
    // Stacks rise behind the first pediment and the left edge of No.49.
    if (index !== 1) stack(k, mid - unit / 2 + 0.61, -2.271, 9.231, index === 2 ? 11.139 : 10.96, plum, 3)
  }
  k.box(0, 3.693, 0.045, w, 0.112, 0.151, red)
  k.box(0, 7.084, 0.054, w, 0.127, 0.216, plum)
  k.box(0, 7.24, 0.087, w, 0.146, 0.317, plum)
  k.box(0, 7.448, 0.033, w, 0.244, 0.143, red)
  k.box(0, 7.598, 0.063, w, 0.074, 0.194, iron)
  k.box(0, 9.14, -0.968, w, 0.148, 0.172, stock)
  return cuts
}

export function bowedShops(k: Kit, site: Feature, n: 1 | 2) {
  const front = n === 2 ? 4 : 2
  const p = site.points,
    h = 7.46
  const side = p[front]
  const end: Vec2 = n === 2 ? [-271.98, 566.03] : p[1]
  deck(k, p, h - 0.031, slates)
  const left = mix(side, end, 0.126),
    right = mix(p[front + 1], p[0], 0.126)
  const rearL = mix(end, side, 0.126),
    rearR = mix(p[0], p[front + 1], 0.126)
  const at = (v: Vec2, y: number): P3 => [v[0], y, v[1]]
  const bend = 9.12
  sheet(k, [at(side, h), at(p[front + 1], h), at(right, bend), at(left, bend)], slates)
  sheet(k, [at(p[0], h), at(end, h), at(rearL, bend), at(rearR, bend)], slates)
  for (const [a, b, c, d] of [
    [end, side, left, rearL],
    [p[front + 1], p[0], rearR, right],
  ])
    sheet(k, [at(a, h), at(b, h), at(c, bend), at(d, bend)], red)
  hip(k, [left, right, rearR, rearL], bend, 9.9, slates, 0, 0, red)
  if (n === 2) hip(k, [p[1], p[2], p[3], end], h, 8.96, slates, 0, 0.27, red)
  walls(k, site, h, (face, base, i) => {
    const { w } = face,
      cuts: Opening[] = []
    if (i === front) {
      cuts.push(...frontage(k, site, face, n))
    } else if (i === 0 || (n === 2 && (i === 1 || i === 2))) {
      const bays = Math.max(1, Math.round(w / 3.13))
      for (let j = 0; j < bays; j++) {
        const x = (w / bays) * (j + (1 - bays) / 2)
        cuts.push(sash(k, x, 4.48, 1.14, 1.67))
        if (j === 0 && i === 0) {
          const y = threshold(k, site, face, x) + 0.026
          cuts.push(opening(x, y, 1.09, 2.31 - y, door(colours[n], cream)))
        } else cuts.push(sash(k, x, 1.05, 1.18, 1.47))
      }
    }
    pierced(k, [-w / 2, w / 2], [base, h], i === front ? plum : red, cuts)
  })
}
