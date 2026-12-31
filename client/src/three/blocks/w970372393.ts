import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { sheet, type P3 } from '../regional/placeParts'
import { ellipse, segment, arch, deck, downpipe, ribbon, spandrel, wall } from '../regional/regentShopParts'
import {
  band,
  body,
  dormer,
  felt,
  front,
  gablet,
  glass,
  ink,
  paint,
  slate,
  spread,
  stacks,
  type Floor,
} from '../regional/regentTerraceParts'
import { length, yawOf } from '../streetPlan'
import { at, masonry, mix, opening, panel } from './botolphMasonry'
import { parkersTavern } from './regentNorthDisplays'
import type { BuildingDetail } from './types'

// University Arms, the hotel between Regent Street, Park Terrace and Parker's Piece. The tall
// grey block with copper turrets was built for G. J. Skipper between 1903 and 1927. The pale
// wings and the stone porte-cochere are by John Simpson Architects, 2016 to 2018.
// Outline: OpenStreetMap. Roof heights: Environment Agency 1 m lidar, 11 December 2019.
// Piece front: cambridge2000.com P31116065m, March 2019, Geograph 6414067 and 5737478, and a
// Wikimedia Commons view of 2022 filed under Furness Lodge. Porte-cochere: cambridge2000.com
// P80215517m, August 2018, Geograph 5737474, 2018 and 7494898, May 2023.
// North-east return and terrace: N Chadwick, 28 July 2023, Geograph 7873697, CC BY-SA 2.0.
// https://commons.wikimedia.org/wiki/File:University_Arms_-_geograph.org.uk_-_7873697.jpg
// Estimated: sizes of windows and mouldings, most of the Park Terrace front, the openings
// behind Hobbs Pavilion and the roofs behind the parapets, where two small light wells are covered.
const pale = 'stock:#ecd2b8',
  grey = 'stock:#b1a68f',
  lime = 'portland:#ead9bd',
  copper = 'metal:#7fc4b4',
  leafy = '#86c3b5',
  low = -0.75
const yaw = 0.6919

/** Curved wall as short faces, each with one window on every floor. */
function bow(k: Kit, line: Vec2[], high: number, finish: string, floors: Omit<Floor, 'at' | 'w'>[]) {
  line.slice(1).forEach((q, i) => {
    const p = line[i],
      l = Math.hypot(q[0] - p[0], q[1] - p[1])
    front(k, p, q, [low, high], finish, {
      floors:
        l > 1
          ? floors.map((f) => ({ ...f, at: [l / 2], w: Math.min(0.95, l - 0.2), over: f.over && 'flat' }))
          : [],
      trim: () => {
        band(k, l + 0.05, 5.95, 0.3, 0.1, lime)
        band(k, l + 0.05, high - 0.05, 0.32, 0.2, lime)
      },
    })
  })
  deck(k, line, high, lime)
}

/** Verdigris balcony rail along a line. */
function rail(k: Kit, line: Vec2[], y: number, tint = leafy) {
  line.slice(1).forEach((q, i) => {
    const p = line[i],
      n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.6))
    for (const v of [0.08, 0.95]) k.rod(p[0], y + v, p[1], q[0], y + v, q[1], 0.03, tint, 4)
    for (let j = 0; j < n; j++) {
      const at = (t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
      const a = at(j / n)
      k.box(a[0], y + 0.5, a[1], 0.03, 0.9, 0.03, tint)
    }
  })
}

/** The square copper skirt curves in to a round neck, collar and ball finial. */
function turret(k: Kit, x: number, z: number, half: number, angle: number) {
  const top = 18.85
  const patina = 'metal:#528780'
  k.at(x, 0, z, angle, () => {
    for (let s = 0; s < 4; s++)
      k.at(0, 0, 0, (s * Math.PI) / 2, () =>
        k.at(-half, 0, half, 0, () =>
          front(k, [0, 0], [2 * half, 0], [16.3, top], grey, {
            floors: [
              {
                at: [half],
                w: 1.05,
                sill: 16.6,
                head: 18.52,
                look: [2, 4],
                over: s < 2 ? 'round' : undefined,
                stone: lime,
                thin: true,
              },
            ],
            trim: (w) => {
              band(k, w + 0.3, top, 0.3, 0.3, lime, -0.3)
              k.box(half, 16.45, 0.35, 1.7, 0.12, 0.7, lime)
            },
          })
        )
      )
    // Half-width, rise above the cornice and how far the corners have rounded off.
    const profile: P3[] = [
      [half + 0.3, 0, 0],
      [half * 0.89, 0.27, 0.16],
      [half * 0.69, 0.76, 0.36],
      [half * 0.52, 1.46, 0.65],
      [half * 0.4, 2.33, 0.94],
      [half * 0.4, 2.62, 1],
      [half * 0.47, 2.69, 1],
      [half * 0.47, 2.85, 1],
      [half * 0.39, 2.94, 1],
      [half * 0.32, 3.24, 1],
      [0.13, 3.5, 1],
    ]
    const point = ([a, h, round]: P3, u: number): P3 => {
      const d = a * (1 - round + round / Math.hypot(1, u))
      return [u * d, top + 0.15 + h, d]
    }
    for (let s = 0; s < 4; s++)
      k.at(0, 0, 0, (s * Math.PI) / 2, () => {
        for (let i = 1; i < profile.length; i++) {
          const a = profile[i - 1],
            b = profile[i]
          for (const u of [-1, -0.5, 0, 0.5])
            sheet(k, [point(a, u), point(a, u + 0.5), point(b, u + 0.5), point(b, u)], patina)
        }
      })
    k.cyl(0, 23, 0, 0.04, 0.16, 1.12, 'metal:#405d58', 8)
    k.ball(0, 23.18, 0, 0.16, 0.19, 0.16, patina)
  })
}

// Mark Percy, 23 May 2023, Geograph 7494898. The green doors and
// fanlights are behind the drive, with a second order against the brick.
const ashlar = 'honedStone:#ebdec8'
const bed = 'honedStone:#cabb9f'
const spring = 5.47
const bronze = 'metal:#85634b'

/** Fluted stone with a slight swell below mid-height. Shade the hollows
 * and the spaces between adjacent shafts independently of the sun. */
function doric(k: Kit, x: number, rear = false) {
  const z = rear ? 0 : -0.55
  const depth = rear ? 0.35 : 1.3
  const top = spring - 1.09
  const bottom = 0.82
  for (const u of [x - 0.315, x + 0.315]) {
    for (const v of rear ? [0] : [-0.22, -0.88]) {
      // The engaged order against the brick needs just the front half.
      const rib = (i: number) => {
        const a = (i * Math.PI) / 16,
          dx = Math.sin(a),
          dz = Math.cos(a)
        const inward = Math.max(0, u < x ? dx : -dx, rear ? 0 : v < z ? dz : -dz)
        const shade = (1 - 0.42 * inward ** 4) * (i % 2 ? 0.79 : 1)
        const point = (y: number, radius: number, light: number) => {
          const r = radius - (i % 2 ? 0.01 : 0)
          const p: P3 = [u + r * dx, y, v + r * dz * (rear ? 0.43 : 1)]
          const uv: Vec2 = [a * 0.26, y]
          return { p, uv, light: shade * light }
        }
        return [point(bottom, 0.285, 0.76), point(2.12, 0.28, 1), point(top, 0.216, 0.9)]
      }
      let left = rib(-8)
      for (let i = -8; i < (rear ? 8 : 24); i++) {
        const right = rib(i + 1)
        for (let j = 0; j < 2; j++) {
          const [a, b, c, d] = [left[j], right[j], right[j + 1], left[j + 1]]
          k.tri(a.p, b.p, c.p, ashlar, [a.uv, b.uv, c.uv], [a.light, b.light, c.light])
          k.tri(a.p, c.p, d.p, ashlar, [a.uv, c.uv, d.uv], [a.light, c.light, d.light])
        }
        left = right
      }
      if (!rear) {
        k.cyl(u, top + 0.023, v, 0.237, 0.237, 0.058, bed, 16)
        k.cyl(u, top + 0.093, v, 0.303, 0.226, 0.092, ashlar, 16)
      } else k.box(u, top + 0.068, v, 0.53, 0.14, 0.26, ashlar)
    }
  }
  k.box(x, (low + 0.68) / 2, z, 1.29, 0.68 - low, depth, 'honedStone:#ad9075')
  k.box(x, (0.68 + bottom) / 2, z, 1.27, bottom - 0.68, depth - 0.02, bed)
  k.box(x, top + 0.17, z, 1.32, 0.075, depth, ashlar)
  k.box(x, top + 0.248, z, 1.52, 0.096, depth + 0.17, bed)
  k.box(x, top + 0.528, z, 1.36, 0.47, depth, ashlar)
  k.box(x, top + 0.797, z, 1.48, 0.069, depth + 0.17, bed)
  k.box(x, top + 0.916, z, 1.68, 0.173, depth + 0.32, ashlar)
  k.box(x, top + 1.046, z, 1.72, 0.09, depth + 0.38, bed)
}

function hotelDoor(k: Kit, x: number, plaque: string, tavern: boolean) {
  const green = 'enamel:#20513e'
  const trim = '#376852'
  const head = 4.48
  const back = -0.246
  const fan = arch(x, spring, 2.9, 1.45, ellipse, 14)
  spandrel(k, fan, spring + 1.46, 0, ashlar)
  for (let i = 1; i < fan.length; i++) {
    const [a, b] = fan[i - 1],
      [c, d] = fan[i]
    sheet(
      k,
      [
        [a, b, back],
        [c, d, back],
        [c, d, 0],
        [a, b, 0],
      ],
      bed
    )
    k.tri([x, spring, back], [c, d, back], [a, b, back], 'glass:#263939')
  }
  ribbon(k, fan, 0.184, 0.028, 0.089, bed)
  // The glazed squares in the leaves have crossed bars. The dark
  // semicircle above continues their spacing either side of the mullion.
  const pane = (u: number, y: number, size: number) => {
    const clear = tavern && y < head
    if (!clear) panel(k, u, y, back + 0.01, size + 0.075, size + 0.075, '#102d25')
    panel(
      k,
      u,
      y,
      clear ? back - 0.034 : back + 0.019,
      size,
      size,
      clear ? 'plateGlass:#a1b7be' : 'glass:#20363a'
    )
    panel(k, u, y, back + 0.028, 0.028, size, trim)
    panel(k, u, y, back + 0.029, size, 0.028, trim)
    for (const s of [-1, 1]) k.box(u, y, back + 0.047, 0.033, size * 1.39, 0.032, trim, 0, 0, (s * Math.PI) / 4)
  }
  const centres = [1.37, 2.62, 3.85]
  if (tavern) {
    // Six actual lights cut through the right pair of green leaves.
    const lights = [-0.51, 0.51].flatMap((u) => centres.map((y) => opening(u, 0.62, y - 0.31, y + 0.31, 0.034)))
    k.at(x, 0, back, 0, () => masonry(k, 2.04, low, head, green, lights, '#102d25'))
  } else panel(k, x, (low + head) / 2, back, 2.04, head - low, green)
  panel(k, x, (head + 0.59) / 2, back + 0.021, 0.029, head - 0.59, '#132e24')
  for (const s of [-1, 1]) {
    const u = x + s * 0.51
    for (const y of centres) pane(u, y, 0.62)
    pane(u, spring + 0.471, 0.7)
    k.box(x + s * 1.104, (head + 0.52) / 2, 0.045, 0.168, head - 0.52, 0.183, ashlar)
    k.box(x + s * 0.086, 1.78, back + 0.059, 0.037, 0.36, 0.058, bronze)
  }
  k.box(x, head + 0.093, 0.066, 2.424, 0.186, 0.199, ashlar)
  k.box(x, spring - 0.294, 0.067, 3.076, 0.588, 0.194, ashlar)
  k.box(x, spring - 0.074, 0.165, 3.131, 0.11, 0.093, bed)
  k.box(x, 4.879, 0.179, 1.074, 0.374, 0.112, bronze)
  panel(k, x, 4.879, 0.242, 0.997, 0.299, plaque)
}

function sconce(k: Kit, x: number) {
  const y = spring + 1.24
  k.cyl(x, y, 0.047, 0.184, 0.184, 0.109, bronze, 12, Math.PI / 2)
  k.rod(x, y, 0.087, x, y, 0.456, 0.067, bronze)
  k.cyl(x, y, 0.456, 0.043, 0.028, 1.085, bronze, 8)
  k.cyl(x, y + 0.513, 0.456, 0.239, 0.104, 0.174, bronze)
  k.cyl(x, y + 0.619, 0.456, 0.301, 0.301, 0.048, ink)
}

/** Stone porch for cars: three arches on paired columns, one opening at each end. */
function porch(k: Kit, a: Vec2, b: Vec2, inner: [Vec2, Vec2]) {
  const top = 8.9,
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    span = 3.9,
    crown = spring + span / 2,
    xs = [w / 2 - 5.05, w / 2, w / 2 + 5.05]
  k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    const ends = [xs[0] - span / 2, xs[2] + span / 2]
    // Both faces of the arcade, then the soffits between them
    for (const [z, turn] of [
      [0, 0],
      [-1.1, Math.PI],
    ])
      k.at(turn ? w : 0, 0, z, turn, () => {
        wall(k, [0, 0], [w, 0], [crown, top + 0.15], ashlar)
        // The darker lower stones step out towards the pavement, leaving
        // the clear widths through the arcade and the drive unchanged.
        for (const [l, r] of [
          [0, ends[0]],
          [ends[1], w],
        ]) {
          wall(k, [l, 0], [r, 0], [1.45, crown], ashlar)
          wall(k, [l, 0], [r, 0], [low, 1.45], 'portland:#d9b990')
          band(k, r, 1.4, 0.1, 0.069, bed, l)
        }
        for (const [i, x] of xs.entries()) {
          const curve = arch(x, spring, span, span / 2, ellipse, 13)
          spandrel(k, curve, crown, 0, ashlar)
          if (i) panel2(k, xs[i - 1] + span / 2, x - span / 2, spring, crown)
        }
      })
    for (const x of xs) {
      const curve = arch(x, spring, span, span / 2, ellipse, 13)
      const inner = arch(x, spring, span - 0.16, span / 2 - 0.08, ellipse, 13)
      for (let i = 1; i < curve.length; i++) {
        const [[p, q], [r, s]] = [curve[i - 1], curve[i]]
        const [l, h] = [inner[i - 1], inner[i]]
        // A shallow rebate under the front lip, then the deeper soffit.
        sheet(
          k,
          [
            [p, q, -0.16],
            [r, s, -0.16],
            [r, s, 0],
            [p, q, 0],
          ],
          ashlar
        )
        sheet(
          k,
          [
            [...l, -0.16],
            [...h, -0.16],
            [r, s, -0.16],
            [p, q, -0.16],
          ],
          bed
        )
        sheet(
          k,
          [
            [...l, -1.1],
            [...h, -1.1],
            [...h, -0.16],
            [...l, -0.16],
          ],
          bed
        )
        sheet(
          k,
          [
            [p, q, -1.1],
            [r, s, -1.1],
            [...h, -1.1],
            [...l, -1.1],
          ],
          bed
        )
      }
      for (const s of [-1, 1]) {
        const u = x + (s * (span - 0.08)) / 2
        sheet(
          k,
          [
            [u - 0.04, spring, -1.1],
            [u + 0.04, spring, -1.1],
            [u + 0.04, spring, -0.16],
            [u - 0.04, spring, -0.16],
          ],
          bed
        )
      }
    }
    for (const x of ends) {
      const s = x < w / 2 ? 1 : -1
      k.at(x, 0, s > 0 ? 0 : -1.1, (s * Math.PI) / 2, () => wall(k, [0, 0], [1.1, 0], [low, spring], ashlar))
    }
    for (const x of [(xs[0] + xs[1]) / 2, (xs[1] + xs[2]) / 2]) {
      doric(k, x)
      sconce(k, x)
      // The drive deepens by a metre towards the Piece.
      const beam = 4.02 + x / w
      k.box(x, 7.526, -1.1 - beam / 2, 0.71, 0.659, beam, bed)
    }
    // The bed joints turn up the arch, leaving the face flush above the keystone.
    const line = (l: number, r: number, y: number) => panel(k, (l + r) / 2, y, 0.01, r - l, 0.026, '#826f5e')
    for (let i = 0; i <= 6; i++) {
      line(0, ends[0], spring - i * 0.73)
      line(ends[1], w, spring - i * 0.73)
    }
    for (let i = 1; i < 14; i++) {
      const a = (i * Math.PI) / 14
      const s = Math.sin(a),
        c = Math.cos(a)
      for (const x of xs) {
        const point = (r: number, t: number): P3 => [x + r * c - t * s, spring + r * s + t * c, 0.011]
        sheet(k, [point(1.95, -0.012), point(2.5, -0.012), point(2.5, 0.012), point(1.95, 0.012)], '#826f5e')
      }
      if (i > 4) continue
      const dx = 2.5 * c,
        y = spring + 2.5 * s
      line(0, xs[0] - dx, y)
      line(xs[0] + dx, xs[1] - dx, y)
      line(xs[1] + dx, xs[2] - dx, y)
      line(xs[2] + dx, w, y)
    }
    k.sign(w / 2, top - 0.46, 0.016, 14.8, 0.56, 'UNIVERSITY ARMS HOTEL', 'transparent', '#deceb3', 0, {
      border: false,
      weight: 500,
      height: 0.89,
      tracking: 0.64,
      raised: true,
    })
    band(k, w + 0.085, top - 0.142, 0.061, 0.142, bed, -0.085)
    for (const x of spread(68, 0, w)) k.box(x, top, 0.12, 0.135, 0.224, 0.24, ashlar)
    band(k, w + 0.29, top + 0.156, 0.104, 0.33, bed, -0.29)
    band(k, w + 0.37, top + 0.286, 0.164, 0.446, ashlar, -0.37)
    k.box(w / 2, top + 0.42, 0.32, w + 0.6, 0.097, 0.2, copper)
    for (let i = 0; i <= 14; i++) {
      const x = (i * w) / 14
      const size = i === 0 || i === 14 ? 0.44 : 0.23
      // Folded copper fans with taller end ornaments.
      const rim = (j: number): P3 => {
        const a = (j - 5) * 0.16
        const r = j % 2 ? size : size * 0.87
        return [x + r * Math.sin(a), top + 0.451 + r * Math.cos(a), j % 2 ? 0.401 : 0.363]
      }
      for (let j = 0; j < 10; j++) k.tri([x, top + 0.451, 0.375], rim(j + 1), rim(j), copper)
    }
    k.cyl(xs[0], 7.03, -2.8, 0.017, 0.017, 1.59, ink, 6)
    k.cyl(xs[0], 6.215, -2.8, 0.413, 0.381, 0.074, bronze, 16)
    k.cyl(xs[0], 6.121, -2.8, 0.36, 0.189, 0.12, 'light:#eadaba')
  })
  // Ends towards Park Terrace and the Piece
  for (const [p, q] of [
    [inner[0], a],
    [b, inner[1]],
  ]) {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]),
      mouth = { x: l / 2, w: 3.3, sill: low, head: 5.7, depth: 1 }
    wall(k, p, q, [low, top + 0.15], lime, {
      holes: [mouth],
      lining: '#d8c7a8',
      trim: () => {
        for (const s of [-1, 1]) k.box(l / 2 + s * 1.95, 5.95, 0.03, 0.5, 0.9, 0.08, lime, 0, 0, s * 0.25)
        k.box(l / 2, 6.05, 0.16, 0.6, 1.15, 0.34, lime)
        band(k, l, top + 0.24, 0.24, 0.55, lime)
        k.box(l / 2, top + 0.44, 0.35, l, 0.14, 0.2, copper)
      },
    })
    wall(k, q, p, [5.7, top + 0.15], lime)
  }
  // Floor of the drive
  terrain(k, () => k.convexGround([inner[0], a, b, inner[1]], -0.012, 'asphalt:#c6c1b7'))
  const roof: P3[] = [a, b, inner[1], inner[0]].map(([x, z]): P3 => [x, top + 0.3, z]),
    crest: P3[] = [0.28, 0.72, 0.72, 0.28].map((t, i): P3 => {
      const [p, q] = i < 2 ? [a, b] : [inner[0], inner[1]]
      const [x, z] = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
      return [i < 2 ? x + 2.6 : x - 0.2, 10.1, z]
    })
  for (let i = 0; i < 4; i++) sheet(k, [roof[i], roof[(i + 1) % 4], crest[(i + 1) % 4], crest[i]], copper)
  sheet(k, crest, copper)
  // Vault over the drive, seen from below
  sheet(
    k,
    [inner[0], inner[1], b, a].map(([x, z]): P3 => [x, 7.81, z]),
    '#e3d6bf'
  )
}
const panel2 = (k: Kit, l: number, r: number, from: number, to: number) =>
  wall(k, [l, 0], [r, 0], [from, to], ashlar)

const block: BuildingDetail = {
  id: 'w970372393',
  name: 'University Arms',
  aliases: ['University Arms Hotel'],
  view: [504.5, 231.5, 516.3, 221.3, 5],
  eaves: 16,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 40) return false
    const [sin, cos] = [Math.sin(yaw), Math.cos(yaw)]
    // X runs along the Piece front from Regent Street, +Z faces the Piece
    const r = site.points.map(([x, z]): Vec2 => {
      const [u, v] = [x - 554.9, z - 165.3]
      return [u * cos - v * sin, u * sin + v * cos]
    })
    k.at(554.9, 0, 165.3, yaw, () => {
      oldBlock(k, r)
      oldRange(k, r)
      newWings(k, r)
      porch(k, r[1], r[2], [r[0], r[3]])
    })
    return true
  },
}

/** A single pale rail caps the brick parapet in front of the planted terrace. */
function terrace(k: Kit, p: Vec2, q: Vec2, beds: number[]) {
  const w = length(p, q)
  k.at(p[0], 0, p[1], yawOf(p, q), () => {
    k.box(w / 2, 16.77, -0.13, w, 0.74, 0.31, grey)
    k.box(w / 2, 17.4, -0.12, w, 0.094, 0.18, ashlar)
    for (const x of spread(Math.round(w / 1.6), 0, w)) k.box(x, 17.25, -0.12, 0.09, 0.23, 0.1, 'enamel:#4e5752')
    for (const t of beds) {
      const x = w * t
      k.box(x, 16.7, -0.82, 2.32, 0.6, 0.86, 'metal:#59574b')
      for (const i of [-1, 0, 1])
        leafyShrub(k, [x + i * 0.78, 16.98, -0.82], 1.45, i ? 1.29 : 1.46, foliage(i ? '#939746' : '#808839'), {
          seed: x + i,
          cards: 11,
          sides: 5,
        })
    }
  })
}

/** Recessed attic with a shallow folded metal slope rising to the surveyed 19–20 m roof. */
function atticRoof(k: Kit) {
  const attic: Vec2[] = [
    [-16.3, 27.55],
    [10, 23.7],
    [8.25, 4.7],
    [0.6, 4.7],
    [0.6, 8],
    [-16.3, 8],
  ]
  const crest: Vec2[] = [
    [-15.3, 24.95],
    [7.45, 21.6],
    [5.85, 5.7],
    [1.65, 5.7],
    [1.65, 9.1],
    [-15.3, 9.1],
  ]
  const eaves = 18.46,
    high = 19.74
  // The ridge flashing is part of the slope. Share both edges with the roof sheets.
  const fold = crest.map((p, i) => at(mix(p, attic[i], 0.1), high - (high - eaves) * 0.1))
  attic.forEach((p, i) => {
    const j = (i + 1) % attic.length
    const q = attic[j],
      w = length(p, q)
    const windows: Floor = {
      at: spread(Math.round(w / 2.42), 0, w),
      w: 2.08,
      sill: 16.64,
      head: 18.25,
      look: [2, 2],
      frame: '#9a9c92',
      deep: 0.26,
      thin: true,
      ledge: false,
    }
    front(k, p, q, [16.39, eaves], grey, {
      floors: i < 2 ? [windows] : [],
      trim: () => {
        // The dark gutter projects beyond the window heads. Keep the sheet itself bright.
        band(k, w + 0.09, eaves - 0.1, 0.16, 0.38, 'metal:#525c5b', -0.09)
        band(k, w + 0.1, eaves, 0.052, 0.42, 'metal:#a6b1ae', -0.1)
      },
    })
    sheet(k, [at(p, eaves), at(q, eaves), fold[j], fold[i]], 'ribbedMetal:#859292')
    sheet(k, [fold[i], fold[j], at(crest[j], high), at(crest[i], high)], 'metal:#596563')
  })
  deck(k, crest, high, 'metal:#99a3a1')
}

/** The tall grey block of the 1920s, with two bows, balconies and four turrets. */
function oldBlock(k: Kit, r: Vec2[]) {
  const top = 16.5,
    left = -19.4
  const main: Omit<Floor, 'at'>[] = [
    { w: 1.15, sill: 1.9, head: 5.4, look: [3, 6], over: 'round', stone: lime, thin: true },
    { w: 1.05, sill: 7.65, head: 9.5, look: [3, 4], thin: true },
    { w: 1.05, sill: 10.65, head: 12.4, look: [3, 4], thin: true },
    { w: 1.05, sill: 13.6, head: 15.4, look: [3, 4], thin: true },
  ]
  const cellar: Omit<Floor, 'at'> = { w: 1.1, sill: 0, head: 0.75, look: [2, 1], ledge: false, thin: true }
  const run = (p: Vec2, q: Vec2, at: number[], from = low) =>
    front(k, p, q, [from, top], grey, {
      floors: [...main, cellar].filter((f) => f.sill > from).map((f) => ({ ...f, at })),
      trim: (w) => {
        if (from < 0) {
          band(k, w, 5.95, 0.3, 0.1, lime)
          band(k, w, 1.25, 0.2, 0.08, lime)
          for (const y of [2.2, 2.9, 3.6, 4.3, 5]) panel(k, w / 2, y, 0.005, w, 0.04, '#8f8672')
        }
        band(k, w, top - 0.15, 0.4, 0.3, lime)
      },
    })
  const start: Vec2 = [left, r[16][1] - 0.35]
  run(start, r[17], [1.1, 3.1])
  run(r[21], r[22], [1.2, 3.2])
  run(r[26], r[27], [1.6, 4.4, 6.3, 8.2, 11, 12.9, 14.8])
  for (const [a, b] of [
    [17, 21],
    [22, 26],
  ]) {
    bow(k, r.slice(a, b + 1), 13.1, grey, main.slice(0, 3))
    run(r[a], r[b], [1.1, 2.2, 3.3], 13.1)
    rail(k, r.slice(a, b + 1), 13.25)
  }
  // Long balcony at the third floor, then smaller ones
  const face = (x: number) => r[26][1] + ((r[27][1] - r[26][1]) * (x - r[26][0])) / (r[27][0] - r[26][0])
  for (const [a, b, y] of [
    [3.2, 10.6, 13.3],
    [-1.2, 0.5, 7],
  ]) {
    k.box((a + b) / 2, y - 0.08, (face(a) + face(b)) / 2 + 0.45, b - a, 0.16, 0.95, lime, 0, 0.149)
    rail(
      k,
      [
        [a, face(a)],
        [a + 0.1, face(a) + 0.85],
        [b + 0.1, face(b) + 0.85],
        [b, face(b)],
      ],
      y
    )
  }
  for (const i of [17, 22]) k.at(r[i][0] - 0.3, 0, r[i][1] + 0.1, 0.149, () => downpipe(k, 0, 0, 16))
  // North-east end. Two groups of three sashes between the single outer lights.
  run(r[27], r[28], [1.54])
  run(r[28], r[35], [2.56, 4.62, 6.63])
  for (let i = 28; i < 35; i++) {
    const [p, q] = [r[i], r[i + 1]],
      l = Math.hypot(q[0] - p[0], q[1] - p[1])
    front(k, p, q, [low, 5.6], lime, {
      floors: l > 1.2 ? [{ at: [l / 2], w: l - 0.55, sill: 1.4, head: 4.5, look: [2, 4], thin: true }] : [],
      trim: () => band(k, l + 0.05, 5.5, 0.3, 0.2, lime),
    })
  }
  deck(k, r.slice(28, 36), 5.6)
  run(r[35], r[36], [1.15, 3.18, 5.22, 8.42])
  for (const i of [27, 35]) k.at(r[i][0], 0, r[i][1], yawOf(r[i], r[i + 1]), () => downpipe(k, 0.18, 0, 16.14))
  run(r[36], r[37], spread(4, 0, 11.4))
  wall(k, r[37], r[38], [low, top], grey)
  const back: Vec2[] = [
    [-2, 0],
    [-2, 6],
    [left, 6],
  ]
  wall(k, r[38], back[0], [low, top], grey)
  wall(k, back[0], back[1], [13, top], grey)
  wall(k, back[1], back[2], [15, top], grey)
  wall(k, back[2], start, [12, top], grey)
  deck(k, [start, r[17], r[21], r[22], r[26], r[27], r[28], r[35], r[36], r[37], r[38], ...back], top - 0.1)
  atticRoof(k)
  terrace(k, r[17], [10.6, face(10.6)], [0.1, 0.39, 0.7])
  terrace(k, [13.67, 22.12], [11.9, 6.67], [0.38])
  // The four EA peaks line up with the four finials across Parker's Piece.
  // Register the skirts to the masonry below, allowing for the offset of the survey.
  turret(k, -17.12, 28.92, 2.02, 0.149)
  turret(k, 12, 24.4, 2.04, 0.149)
  turret(k, 9.72, 4.92, 2.01, 0.1)
  turret(k, 0.3, 4.25, 1.86, 0)
}

/** Older grey range beside it: slate roof, dormers and a pediment over a bowed bay. */
function oldRange(k: Kit, r: Vec2[]) {
  const eaves = 12.6,
    [a, b] = [r[11], r[12]],
    right: Vec2 = [-19.4, r[16][1] - 0.35],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const arches: Omit<Floor, 'at'> = {
    w: 1.15,
    sill: 1,
    head: 4.3,
    look: [3, 5],
    over: 'round',
    stone: lime,
    thin: true,
  }
  const upper = (at: number[]): Floor[] => [
    { at, w: 1.05, sill: 6.1, head: 8.4, look: 2, thin: true },
    { at, w: 1.05, sill: 9.6, head: 11.4, look: 2, thin: true },
  ]
  front(k, a, b, [low, eaves], grey, {
    floors: [{ ...arches, at: [1.7, 3.6, 6.2, 8] }, ...upper([1.9, 3.7, 6.6]), ...upper([9.9])],
    trim: () => {
      band(k, w, 5.1, 0.25, 0.08, lime)
      band(k, w, eaves, 0.36, 0.45, paint)
      for (let x = 0.2; x < w; x += 0.85) k.box(x, eaves - 0.24, 0.2, 0.18, 0.16, 0.36, paint)
      for (const x of [0.25, 5]) downpipe(k, x, 0, eaves - 0.3)
    },
  })
  front(k, b, r[16], [9.6, eaves], grey, {
    floors: [{ at: [2.15], w: 1.7, sill: 9.9, head: 11.7, look: [3, 3], thin: true }],
  })
  bow(k, r.slice(12, 17), 9.6, grey, [arches, { sill: 6.1, head: 8.4, look: 2, thin: true }])
  front(k, r[16], right, [low, eaves], grey, { floors: upper([1.05]) })
  // Pediment over the bow
  const mid: Vec2 = [(b[0] + right[0]) / 2 - 0.3, (b[1] + right[1]) / 2]
  k.at(mid[0], 0, mid[1], Math.atan2(b[1] - right[1], right[0] - b[0]), () => {
    gablet(k, 0, eaves, 0.05, 7.6, 2.9, 8, grey, paint)
    const light = arch(0, eaves + 0.55, 1.5, 0.75, ellipse, 9)
    for (let i = 1; i < light.length; i++)
      k.tri([0, eaves + 0.55, 0.08], [...light[i], 0.08], [...light[i - 1], 0.08], glass)
    ribbon(k, light, 0.12, 0.08, 0.08, paint)
    k.box(0, eaves, 0.18, 7.6, 0.24, 0.36, paint)
  })
  body(k, {
    plan: [a, right, [-19.4, 23.6], [-36.8, 23.6]],
    foot: low,
    roof: [
      [-0.03, eaves + 0.1],
      [0.55, 15.6],
      [1, 15.6],
    ],
    side: grey,
    rear: false,
  })
  k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    dormer(k, [3, 13.3, -1.4], [1.5, 1.5, 2.2], { look: [2, 3] })
    dormer(k, [7.3, 13.3, -1.4], [2.3, 1.5, 2.2], { look: [4, 3] })
    stacks(k, grey, [[10.6, 2.6, 12.6, 17.4, 2]])
  })
  // Pale block behind, with blind lunettes above its top windows
  front(k, [-36.8, 23.6], [-19.4, 23.6], [13.5, 18], pale, {
    floors: [{ at: spread(5, 0.5, 17), w: 1.1, sill: 15.7, head: 16.6, look: 2, thin: true }],
    trim: (l) => {
      for (const x of [3.6, 8.7, 13.8]) {
        const curve = arch(x, 16.9, 2.6, 0.75, segment, 9)
        for (let i = 1; i < curve.length; i++)
          k.tri([x, 16.9, 0.02], [...curve[i], 0.02], [...curve[i - 1], 0.02], paint)
      }
      band(k, l, 18, 0.2, 0.25, lime)
    },
  })
}

/** Sashes with pale gathered curtains showing through the fine bars. */
function hotelSash(k: Kit, x: number, sill: number, head: number) {
  const y = (sill + head) / 2,
    h = head - sill
  const height = h * (0.65 + 0.04 * (Math.round(x + sill) % 3))
  panel(k, x, y + height / 2, -0.145, 1.2, h - height, 'glass:#96b1b2', 1, 0.65)
  for (const [i, dx] of spread(9, -0.6, 0.6).entries()) {
    panel(k, x + dx, sill + height / 2, -0.145, 1.2 / 9, height, i % 2 ? 'glass:#c0d8ce' : 'glass:#a1c1bf')
  }
  for (const u of [-0.565, 0.565]) panel(k, x + u, y, -0.09, 0.07, h, paint)
  for (const u of [-0.35, -0.115, 0.115, 0.35]) panel(k, x + u, y, -0.107, 0.018, h, '#dfe8de')
  k.box(x, y, -0.078, 1.15, 0.069, 0.067, paint)
  k.box(x, sill - 0.04, -0.017, 1.35, 0.08, 0.302, ashlar)
}

/** The arched dormer by the south return stays below the existing 18.2 m ridge. */
function regentDormer(k: Kit) {
  k.at(2.16, 0, -0.84, 0, () => {
    const lead = 'metal:#687381'
    const head = 17.72,
      depth = 1.96
    const curve = arch(0, head, 1.18, 0.302, segment, 8)
    k.box(0, (head + 16.3) / 2, -depth / 2, 1.18, head - 16.3, depth, lead)
    panel(k, 0, head - 0.49, 0.012, 1.18, 0.98, glass)
    for (let i = 1; i < curve.length; i++) {
      const [p, q] = [curve[i - 1], curve[i]]
      sheet(
        k,
        [
          [...p, 0],
          [...q, 0],
          [...q, -depth],
          [...p, -depth],
        ],
        lead
      )
      k.tri([0, head, 0.012], [...q, 0.012], [...p, 0.012], glass)
      k.tri([0, head, -depth], [...p, -depth], [...q, -depth], lead)
    }
    ribbon(k, curve, 0.078, 0.03, 0.11, paint)
    for (const x of [-0.55, 0.55]) panel(k, x, head - 0.49, 0.052, 0.08, 0.98, paint)
    for (const x of [-0.26, 0, 0.26]) panel(k, x, head - 0.37, 0.04, x ? 0.03 : 0.07, 1.22, paint)
    panel(k, 0, head - 0.4, 0.057, 1.1, 0.065, paint)
  })
}

/** The same pale brick, sash lights and mouldings continue either side of the drive. */
function regentFace(k: Kit, a: Vec2, b: Vec2, top: number, side: 'north' | 'drive' | 'south') {
  const brick = 'stock:#fff1df:#ceb9a5:0.44'
  const entries = side === 'drive' ? [3.95, 8.32, 12.69] : []
  const windows =
    side === 'drive' ? [3.54, 8.08, 12.62, 17.16] : side === 'north' ? spread(3, 0, 9.9) : [2.025, 5.25]
  const rows: Vec2[] = [[11.96, 13.5]]
  if (side !== 'drive') {
    front(k, a, b, [low, 4.4], brick, {
      floors: [
        {
          at: windows,
          w: 1.44,
          sill: 1.45,
          head: 3.96,
          look: [3, 3],
          over: 'arch',
          stone: ashlar,
          thin: side === 'north',
          clear: side === 'south',
        },
      ],
    })
    rows.push([4.95, 7.53], [8.86, 10.78])
  }
  const sashes = rows.flatMap(([sill, head]) => windows.map((x) => ({ x, w: 1.2, sill, head, depth: 0.145 })))
  wall(k, a, b, [side === 'drive' ? low : 4.4, top], brick, {
    holes: [
      ...entries.flatMap((x) => [
        { x, w: 2.04, sill: low, head: 4.48, depth: 0.246 },
        { x, w: 2.9, sill: spring, head: spring + 1.46, depth: 0.246 },
      ]),
      ...sashes,
    ],
    lining: '#b6a284',
    trim: (l) => {
      for (const [i, x] of entries.entries()) {
        hotelDoor(k, x, i ? '#e1ae36' : '#52998c', i === 2)
        if (i === 2) k.at(0, 0.18, 0, 0, () => parkersTavern(k))
        if (i) doric(k, (entries[i - 1] + x) / 2, true)
      }
      for (const { x, sill, head } of sashes) hotelSash(k, x, sill, head)
      const roundels = side === 'drive' ? [0.85, 5.81, 10.35, 14.89] : side === 'north' ? [3.3, 6.6] : []
      for (const x of roundels) {
        k.cyl(x, 12.73, 0.025, 0.27, 0.27, 0.074, ashlar, 16, Math.PI / 2)
        k.cyl(x, 12.73, 0.068, 0.168, 0.168, 0.023, bed, 16, Math.PI / 2)
        k.cyl(x, 12.73, 0.087, 0.089, 0.089, 0.028, ashlar, 12, Math.PI / 2)
      }
      if (side === 'drive') {
        for (const x of [6.86, 15.32]) downpipe(k, x, 8.65, top - 0.48)
      } else {
        band(k, l, 4.4, 0.26, 0.1, ashlar)
        downpipe(k, side === 'north' ? 7.14 : 0.3, 0.3, top - 0.48)
      }
      if (side === 'south') {
        band(k, l, top - 0.39, 0.48, 0.18, ashlar)
        regentDormer(k)
      } else {
        for (const x of spread(Math.round(l / 0.43), 0, l))
          k.box(x, top - 0.27, 0.13, 0.208, 0.235, 0.26, ashlar)
      }
      band(k, l, top - 0.089, 0.122, 0.35, bed)
      band(k, l, top + 0.044, 0.144, 0.43, ashlar)
      band(k, l, top + 0.163, 0.094, 0.5, ashlar)
    },
  })
}

/** Pale brick wings of 2018 along the Piece, Regent Street and Park Terrace. */
function newWings(k: Kit, r: Vec2[]) {
  const thin = true,
    street = 15.2,
    high = 15.9
  // Recessed front with stone columns and an iron veranda
  const [a, b] = [r[10], r[11]],
    w = b[0] - a[0],
    xs = spread(4, 0.2, w - 0.2),
    tall = 17.4
  front(k, a, b, [low, tall], pale, {
    floors: [
      { at: xs, w: 1.7, sill: 0.35, head: 3.7, look: [4, 4], ledge: lime, thin, deep: 0.35 },
      { at: xs, w: 1.25, sill: 5.2, head: 7.5, look: 3, thin },
      { at: xs, w: 1.25, sill: 8.9, head: 10.8, look: 2, thin },
      { at: xs, w: 1.25, sill: 11.9, head: 13.7, look: 2, thin },
      { at: xs, w: 1.25, sill: 14.9, head: 16.2, look: 2, thin },
    ],
    trim: () => {
      k.box(w / 2, 4.35, 0.3, w, 0.85, 0.6, lime)
      k.box(w / 2, 4.82, 0.7, w, 0.14, 1.4, lime)
      for (let i = 0; i <= 4; i++)
        for (const s of i % 4 ? [-0.28, 0.28] : [i ? -0.35 : 0.35])
          k.cyl((i * w) / 4 + s, 2.05, 0.38, 0.19, 0.23, 3.75, lime, 8)
      rail(
        k,
        [
          [0.1, 1.3],
          [w - 0.1, 1.3],
        ],
        4.9
      )
      for (let i = 0; i <= 4; i++) {
        const x = 0.15 + (i * (w - 0.3)) / 4
        for (const s of [-0.12, 0.12]) k.rod(x + s, 4.9, 1.3, x + s, 8.1, 1.3, 0.035, leafy, 5)
        if (i < 4) {
          const curve = arch(x + (w - 0.3) / 8, 7.4, (w - 0.3) / 4 - 0.2, 0.55, segment, 7)
          for (let j = 1; j < curve.length; j++) k.rod(...curve[j - 1], 1.3, ...curve[j], 1.3, 0.03, leafy, 4)
        }
      }
      sheet(
        k,
        [
          [0, 8.1, 1.55],
          [w, 8.1, 1.55],
          [w, 8.65, 0.02],
          [0, 8.65, 0.02],
        ],
        copper
      )
      sheet(
        k,
        [
          [0, 8.08, 0.02],
          [w, 8.08, 0.02],
          [w, 8.08, 1.55],
          [0, 8.08, 1.55],
        ],
        leafy
      )
      band(k, w, tall, 0.4, 0.45, lime)
      downpipe(k, w - 0.2, 8.8, tall - 0.3)
    },
  })
  // Pavilion on the corner of Regent Street: a bowed bay below a great arched window
  const [p5, p9] = [r[5], r[9]],
    line = r.slice(5, 10),
    base = 0.35
  const levels: Omit<Floor, 'at' | 'w'>[] = [
    { sill: base + 0.9, head: base + 3.4, look: [3, 4], over: 'round', stone: lime, clear: true },
    { sill: base + 4.6, head: base + 6.9, look: 2, thin },
    { sill: base + 8.1, head: base + 9.9, look: 2, thin },
  ]
  line.slice(1).forEach((q, i) => {
    const p = line[i],
      l = Math.hypot(q[0] - p[0], q[1] - p[1])
    front(k, p, q, [low, 11.4], pale, {
      floors: l > 1.5 ? levels.map((f) => ({ ...f, at: [l / 2], w: 1.35 })) : [],
      trim: () => {
        band(k, l + 0.05, 4.4, 0.26, 0.1, lime)
        k.box(l / 2, 11.45, 0.12, l + 0.15, 0.24, 0.34, lime)
        k.box(l / 2, 12.3, 0.05, l + 0.1, 0.14, 0.26, lime)
        for (let x = 0.15; x < l; x += 0.5) k.cyl(x, 11.9, 0.05, 0.07, 0.1, 0.7, lime, 5)
      },
    })
  })
  deck(k, line, 11.5, lime)
  const great = arch(4.3, 14.4, 3.7, 1.5, ellipse, 13)
  front(k, p5, p9, [11.4, high + 0.3], pale, {
    trim: (l) => {
      for (let i = 1; i < great.length; i++) {
        const [[x, y], [u, v]] = [great[i - 1], great[i]]
        k.tri([x, 11.9, 0.02], [u, 11.9, 0.02], [u, v, 0.02], glass)
        k.tri([x, 11.9, 0.02], [u, v, 0.02], [x, y, 0.02], glass)
      }
      ribbon(k, great, 0.24, 0.05, 0.12, lime)
      for (const x of [2.45, 3.55, 5.05, 6.15]) k.box(x, 13.3, 0.05, 0.14, 2.9, 0.08, paint)
      for (const y of [13, 14.3]) k.box(4.3, y, 0.05, 3.7, 0.16, 0.08, paint)
      band(k, l, high + 0.3, 0.4, 0.5, lime)
      gablet(k, 4.3, high + 0.4, 0.3, 6, 1.9, 6, pale, lime)
    },
  })
  const stack4 = (at: number[]): Floor[] => [
    { at, w: 1.35, sill: base + 0.8, head: base + 3.2, look: [3, 4], over: 'arch', stone: lime, thin },
    { at, w: 1.25, sill: base + 4.5, head: base + 6.8, look: 2, thin },
    { at, w: 1.25, sill: base + 8, head: base + 9.8, look: 2, thin },
    { at, w: 1.25, sill: base + 11.6, head: base + 13.2, look: 2, flat: true },
  ]
  const plain = (p: Vec2, q: Vec2, at: number[], eaves: number, from = low) =>
    front(k, p, q, [from, eaves], pale, {
      floors: stack4(at).filter((f) => f.sill > from && f.head < eaves),
      trim: (l) => {
        if (from < 0) band(k, l, 4.4, 0.26, 0.1, lime)
        band(k, l, eaves, 0.42, 0.5, lime)
        if (l > 5) downpipe(k, 0.3, 0.3, eaves - 0.3)
      },
    })
  plain(r[4], p5, [], high + 0.3)
  plain(p9, r[10], [1.5], high + 0.3)
  // Regent Street, over and beside the porch
  const corner = r[39]
  regentFace(k, corner, r[0], street, 'north')
  regentFace(k, r[0], r[3], street, 'drive')
  regentFace(k, r[3], r[4], high + 0.3, 'south')
  // Park Terrace
  const end: Vec2 = [-2, 0]
  plain(end, corner, spread(14, 0.5, 55.5), street)
  body(k, {
    plan: [end, corner, [-58.4, 13], [-2, 13]],
    foot: low,
    roof: [
      [-0.02, street],
      [0.45, 17.5],
      [1, 17.3],
    ],
    side: pale,
    right: street - 0.2,
    rear: false,
  })
  k.at(0, 0, 0, Math.PI, () => {
    for (const x of spread(7, 4, 56)) dormer(k, [x, 15.6, -1.1], [1.2, 1.35, 1.9], { look: [2, 2] })
  })
  // Regent Street wing and pavilion roofs behind the cornices
  body(k, {
    plan: [r[0], r[3], [-50.4, 27.6], [-50.4, 9.9]],
    foot: low,
    roof: [
      [-0.04, street],
      [0.45, 17.3],
      [1, 17.3],
    ],
    side: pale,
    left: street,
    rear: false,
  })
  roofOf(k, [r[3], r[4], p5, p9, [-51.4, 27.6]], high + 0.4, 18.2)
  deck(
    k,
    [
      [-51.4, 27.6],
      [-51.4, a[1]],
      [-36.8, b[1]],
      [-36.8, 13],
      [-50.4, 13],
    ],
    tall,
    felt
  )
  deck(
    k,
    [
      [-36.8, 23.6],
      [-19.4, 23.6],
      [-19.4, 6],
      [-2, 6],
      [-2, 13],
      [-36.8, 13],
    ],
    17.9,
    felt
  )
  wall(k, [-36.8, b[1]], [-36.8, 23.6], [low, tall], pale)
  wall(k, [-51.4, 27.6], a, [15, tall], pale)
  for (const [x, z] of [
    [-50.4, 30.5],
    [-37.6, 29.5],
  ])
    k.at(x, 0, z, 0, () => stacks(k, pale, [[0, 0, 15, 20.6, 2]]))
}

/** Slate slopes from any convex ring up to a small level top. */
function roofOf(k: Kit, ring: Vec2[], low: number, top: number) {
  const n = ring.length,
    c = ring.reduce<Vec2>((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0])
  const crown = ring.map(([x, z]): Vec2 => [x + (c[0] - x) * 0.7, z + (c[1] - z) * 0.7])
  ring.forEach((p, i) => {
    const j = (i + 1) % n
    sheet(
      k,
      [
        [p[0], low, p[1]],
        [ring[j][0], low, ring[j][1]],
        [crown[j][0], top, crown[j][1]],
        [crown[i][0], top, crown[i][1]],
      ],
      slate
    )
  })
  deck(k, crown, top)
}

export default block
