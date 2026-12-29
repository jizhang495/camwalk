import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { panel, windowGlass } from '../wallPanel'
import { collegeGlazing } from './collegeGlazing'
import { spray } from './planting'
import type { BuildingDetail } from './types'

// Great Gate and the two wings of the First Court east range, 1511–16.
// https://www.greatercambridgeplanning.org/media/vfldahyb/st-john-s-street.pdf pp.1,5
// https://historicengland.org.uk/listing/the-list/list-entry/1332216
// Northern window and chimney layout: https://pbase.com/bmcmorrow/cam_stjohnscollege
// Local zero is the mapped doorway, +X goes north along the range. The
// survey gives an 11 m ridge on the wings and 14 m over the gatehouse.
const sides = [-1, 1]
// Pale pointing is visible even high on the stair turrets. The corner
// brick is browner than the orange-red fields of the north bay.
const red = 'brick:#f9eee4:#cebaa7:0.94'
const burnt = 'brick:#d4c8be:#b4a390:0.91'
const pale = 'stone:#fff6ed'
const buff = 'stone:#ecdfce'
const aged = 'stone:#a4927c'
const roof = 'slate:#bcbfc8'
const lead = 'metal:#544f48'
const shadow = '#33271f'
const gilding = '#cc973f'
const gilt = '#ffdb7d'
const door = '#483f39'
const oak = ['weatheredOak:#504843', 'weatheredOak:#574f48', 'weatheredOak:#584e45', 'weatheredOak:#514942']
const ash = 'stone:#d0bd9c'

// Carry the lattice through the same 75 mm courses on all elevations.
// Keep the mortar visible between the dark headers.
function diaper(k: Kit, start: number, end: number, base: number, top: number) {
  for (let row = Math.ceil(base / 0.075); (row + 1) * 0.075 <= top; row++) {
    for (let i = 0; i < (end - start) / 0.115 - 1; i++) {
      if ((row + i) % 12 && (row - i) % 12) continue
      const tint = (row * 7 + i) % 5 < 2 ? '#5f5958' : '#765c53'
      panel(k, start + 0.06 + i * 0.115, (row + 0.5) * 0.075, 0.016, 0.098, 0.059, tint)
    }
  }
}

// A shallow Tudor head, vertical at the jambs and pointed at the key.
// The shallow and tall heads share the same spring, archivolt and reveals.
function arch(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  rise: number,
  t: number,
  m: string,
  fill?: string
) {
  for (const s of sides) {
    let u = x + s * r,
      v = y
    for (let i = 1; i <= 8; i++) {
      const a = (i * Math.PI) / 16,
        q = x + s * r * Math.cos(a),
        p = y + rise * (Math.sin(a) * 0.72 + 0.28 * (1 - Math.cos(a)))
      if (fill) k.tri([x, y, z - 0.014], [u, v, z - 0.014], [q, p, z - 0.014], fill)
      k.rod(u, v, z, q, p, z, t, m, 6)
      u = q
      v = p
    }
  }
}

function light(
  k: Kit,
  x: number,
  sill: number,
  h: number,
  w: number,
  arched: boolean,
  count = 2,
  eastGate = false
) {
  const crown = arched ? w * 0.416 : 0,
    spring = sill + h - crown
  const pitch = w / count
  k.box(x, (sill + spring) / 2, 0.052, w + 0.19, spring - sill, 0.065, shadow)
  k.box(x, sill - 0.081, 0.157, w + 0.31, 0.144, 0.298, buff)
  k.box(x, sill + 0.015, 0.171, w + 0.19, 0.074, 0.319, pale)
  for (let i = 0; i < count; i++) {
    const dx = x - w / 2 + (i + 0.5) * pitch
    const v = spring + (arched ? 0.075 : -0.176)
    const panes = eastGate ? 'glass:#424a53' : sill > 6.8 ? 'glass:#697188' : 'leaded:#393c40'
    if (eastGate) {
      // Fine leading around the canopied figure, with heavier saddle bars.
      // https://www.geograph.org.uk/photo/6702615 (10 August 2020)
      collegeGlazing(k, dx, (sill + v) / 2, 0.121, pitch - 0.053, v - sill, {
        style: 'leaded',
        seed: i + (x < 0 ? 3 : 0) + (sill > 9 ? 7 : 0),
        cols: 3,
        rows: 6,
        skyRows: 0,
      })
    } else {
      k.box(dx, (sill + v) / 2, 0.106, pitch - 0.053, v - sill, 0.029, panes)
    }
    for (let j = 1; j <= 5; j++) {
      if (eastGate && j % 2) continue
      k.box(dx, sill + ((v - sill) * j) / 6, 0.134, pitch - 0.024, 0.027, 0.027, lead)
    }
    arch(k, dx, v, 0.148, pitch / 2 - 0.025, arched ? 0.335 : 0.17, 0.037, buff, panes)
    if (arched && sill > 6.8) {
      for (const s of sides) {
        k.rod(dx + s * 0.32, v + 0.069, 0.185, dx + s * 0.228, v + 0.012, 0.185, 0.026, buff)
        k.rod(dx + s * 0.228, v + 0.012, 0.185, dx + s * 0.217, v + 0.209, 0.185, 0.024, pale)
        k.rod(dx + s * 0.217, v + 0.209, 0.185, dx, v + 0.303, 0.185, 0.031, buff)
      }
    }
  }
  for (let j = 0; j <= count; j++) {
    const outside = j === 0 || j === count
    const dx = x - w / 2 + j * pitch,
      top = outside ? spring : sill + h - 0.044
    k.box(dx, (sill + top) / 2, 0.164, outside ? 0.119 : 0.089, top - sill, 0.196, buff)
    k.box(dx, (sill + top) / 2, 0.265, 0.062, top - sill, 0.066, pale, 0, 0.39)
  }
  if (arched) {
    arch(k, x, spring, 0.104, w / 2, crown, 0.121, aged, shadow)
    arch(k, x, spring, 0.244, w / 2, crown, 0.083, buff)
    arch(k, x, spring, 0.261, w / 2 + 0.156, crown + 0.136, 0.059, pale)
  } else {
    k.box(x, spring + 0.04, 0.159, w + 0.23, 0.159, 0.208, ash)
    k.box(x, spring + 0.15, 0.207, w + 0.389, 0.079, 0.302, pale)
    for (const s of sides) k.box(x + s * (w / 2 + 0.148), spring - 0.065, 0.22, 0.08, 0.367, 0.193, buff)
  }
}

function battlements(k: Kit, x: number, y: number, z: number, w: number, n: number) {
  const pitch = w / n
  k.box(x, y - 0.035, z, w, 0.1, 0.419, aged)
  for (let i = 0; i < n; i++) {
    const dx = x - w / 2 + (i + 0.5) * pitch
    k.box(dx, y + 0.213, z, pitch * 0.55, 0.455, 0.321, red)
    k.box(dx, y + 0.459, z, pitch * 0.605, 0.093, 0.4, buff)
    for (const s of sides) k.box(dx + s * pitch * 0.266, y + 0.241, z + 0.164, 0.067, 0.424, 0.031, ash)
  }
}

// A cylinder maps a single image all the way around. Build each flat side
// with metre UVs so mortar beds match the scale of the straight walls.
function shaft(k: Kit, y: number, h: number, r: number, clay: string) {
  for (let j = 0; j < 8; j++) {
    k.at(0, 0, 0, (j * Math.PI) / 4, () => {
      const w = r * Math.sin(Math.PI / 8),
        d = r * Math.cos(Math.PI / 8)
      const a = y - h / 2,
        b = y + h / 2,
        u = 2 * w * j
      k.tri([-w, a, d], [w, a, d], [w, b, d], clay, [
        [u, a],
        [u + 2 * w, a],
        [u + 2 * w, b],
      ])
      k.tri([-w, a, d], [w, b, d], [-w, b, d], clay, [
        [u, a],
        [u + 2 * w, b],
        [u, b],
      ])
    })
  }
}

function stacks(k: Kit, x: number, z: number, y: number) {
  k.box(x, (8.68 + y) / 2, z, 1.39, y - 8.68, 0.847, red)
  k.box(x, y, z, 1.58, 0.114, 0.981, aged)
  k.box(x, y + 0.102, z, 1.46, 0.103, 0.89, buff)
  for (const s of sides) {
    const u = x + s * 0.345
    k.at(u, 0, z, 0, () => shaft(k, y + 1.414, 2.615, 0.34, red))
    for (const v of [2.39, 2.61, 2.735]) k.cyl(u, y + v, z, 0.394, 0.394, 0.122, burnt, 8)
    k.cyl(u, y + 2.804, z, 0.326, 0.326, 0.061, shadow, 8)
  }
}

function range(k: Kit, left: number, right: number, north: boolean) {
  const span = right - left,
    mid = (left + right) / 2
  k.box(mid, 4.415, -0.118, span, 8.83, 0.238, red)
  diaper(k, left, right, 0.64, 7.97)
  k.box(mid, 0.337, 0.028, span, 0.65, 0.112, burnt)
  k.box(mid, 0.708, 0.049, span, 0.101, 0.176, aged)
  k.box(mid, 8.02, 0.06, span, 0.114, 0.298, aged)
  k.box(mid, 8.148, 0.056, span, 0.109, 0.398, ash)
  battlements(k, mid, 8.807, -0.074, span, Math.round(span / 1.28))
  if (north) {
    for (const x of [6.61, 9.43, 13.14, 15.74, 18.71]) {
      light(k, x, 1.228, 2.095, 1.35, false)
      light(k, x, 5.091, 2.167, 1.35, false)
    }
  } else {
    for (const x of [-19.32, -16.97, -12.91, -10.54, -6.524]) light(k, x, 1.198, 2.119, 1.478, false)
    for (const x of [-19.22, -15.24, -12.99, -10.89, -8.76, -6.56]) light(k, x, 4.609, 2.964, 1.491, true)
  }
  for (const x of north ? [7.919, 14.39, 19.919] : [-20.39, -14.09, -7.612]) {
    k.cyl(x, 4.087, 0.182, 0.062, 0.072, 8.135, lead, 8)
    for (let y = 0.19; y < 8; y += 1.61) k.cyl(x, y, 0.182, 0.085, 0.087, 0.086, lead, 8)
    k.cyl(x, 8.14, 0.18, 0.177, 0.112, 0.262, lead, 8)
  }
  // Short leaded dormers sit behind the crenellated parapet.
  for (const x of north ? [8.03, 14.15, 17.94] : [-18.78, -14.94, -12.59, -7.93]) {
    k.box(x, 9.25, -1.002, 1.27, 1.032, 0.707, lead)
    k.box(x, 9.375, -0.632, 1.078, 0.681, 0.093, 'leaded:#525059')
    k.box(x, 9.372, -0.577, 0.063, 0.681, 0.071, lead)
    k.box(x, 9.832, -1.006, 1.418, 0.107, 0.898, roof)
  }
  for (const x of north ? [6.61, 12.46, 17.34] : [-17.53, -9.27]) stacks(k, x, -1.079, 11.022)
}

// The north return faces the chapel. In Garlick's view the two splayed
// cheeks carry pairs of lights. A wider group spans the middle of the bay.
// https://www.geograph.org.uk/photo/7534000 (4 July 2023)
// https://www.geograph.org.uk/photo/4357830 (10 January 2015)
const returnStone = 'portland:#fff6dd',
  dressed = 'honedStone:#dfd0b7',
  coping = 'portland:#d5c9ae',
  drip = 'stone:#948971',
  northEaves = 7.76

function bayLights(k: Kit, w: number, sill: number, lights: number, streetSide: boolean) {
  const h = 1.94,
    top = sill + h,
    mid = sill + h / 2,
    pitch = (w - 0.4) / lights
  k.box(w / 2, sill - 0.095, 0.065, w + 0.09, 0.19, 0.28, coping)
  k.box(w / 2, sill - 0.018, 0.107, w + 0.14, 0.064, 0.31, returnStone)
  k.box(w / 2, sill - 0.075, 0.221, w + 0.115, 0.054, 0.074, drip)
  k.box(w / 2, top + 0.074, 0.064, w + 0.08, 0.16, 0.24, returnStone)
  k.box(w / 2, top + 0.17, 0.082, w + 0.13, 0.078, 0.34, coping)
  k.box(w / 2, top + 0.119, 0.203, w + 0.1, 0.054, 0.074, drip)
  for (let i = 0; i <= lights; i++) {
    const x = 0.2 + i * pitch,
      outer = i === 0 || i === lights
    // A pale fillet stands proud of the darker sides of each mullion.
    const post = outer ? (i ? w - 0.11 : 0.11) : x
    k.box(post, mid, 0.084, outer ? 0.32 : 0.127, h, 0.19, coping)
    k.box(post, mid, 0.182, outer ? 0.262 : 0.068, h, 0.069, dressed)
    if (i === lights) break
    const centre = x + pitch / 2,
      width = pitch - 0.108
    const curtained = streetSide && (sill < 2 || i === 0)
    // The uncurtained lights reflect the shaded chapel opposite, with
    // little change in brightness across their meeting rail.
    if (curtained) {
      collegeGlazing(k, centre, mid, 0.047, width, h, { style: 'sash', seed: 2, curtain: 'drawn' })
    } else {
      const tint = i % 2 ? 'glass:#2a2620' : 'glass:#39332d'
      windowGlass(k, centre, mid, 0.035, width, h, i, true, tint)
    }
    k.box(centre, sill + h * 0.53, 0.072, width, 0.029, 0.035, curtained ? lead : 'enamel:#928a7b')
    k.box(centre, mid, 0.066, 0.014, h, 0.021, lead)
    // The individual arched heads sit within a square stone frame.
    const rise = 0.29
    let u = centre - width / 2,
      y = top - rise
    for (let j = 1; j <= 8; j++) {
      const a = (j * Math.PI) / 8,
        v = centre - (width / 2) * Math.cos(a),
        t = top - rise + 0.242 * Math.sin(a) + 0.035 * (1 - Math.abs(Math.cos(a)))
      k.tri([u, y, 0.137], [v, t, 0.137], [v, top, 0.137], drip)
      k.tri([u, y, 0.137], [v, top, 0.137], [u, top, 0.137], drip)
      k.rod(u, y, 0.148, v, t, 0.148, 0.024, dressed, 5)
      u = v
      y = t
    }
  }
}

// The merlons continue round the corners of the bay. The pale coping
// steps down each exposed end and runs along the bottoms of the gaps.
function bayParapet(k: Kit, w: number, front: boolean, brick: string) {
  const y = northEaves,
    end = Math.min(0.6, w * 0.31)
  k.box(w / 2, y - 0.036, -0.05, w + 0.04, 0.1, 0.35, drip)
  k.box(w / 2, y + 0.02, -0.05, w + 0.085, 0.046, 0.42, returnStone)
  const merlon = (x: number, span: number, ends: number[]) => {
    k.box(x, y + 0.238, -0.052, span, 0.41, 0.327, brick)
    k.box(x, y + 0.431, -0.045, span + 0.048, 0.075, 0.376, drip)
    k.box(x, y + 0.49, -0.045, span + 0.094, 0.06, 0.444, returnStone)
    for (const s of ends) k.box(x + s * (span / 2 - 0.04), y + 0.23, -0.04, 0.105, 0.391, 0.36, returnStone)
  }
  merlon(end / 2, end + 0.056, [1])
  merlon(w - end / 2, end + 0.056, [-1])
  if (front) merlon(w / 2, 0.77, sides)
}

// The two-storey bay has a lower parapet than the continuous 8.8 m street
// wall. Tuck the generic backing under the pitch and draw the five exposed
// walls on the original outline. The surveyed collider stays untouched.
function backing([x, z]: Vec2): Vec2 {
  return [x - 1.18 * Math.cos(1.119), z + 1.18 * Math.sin(1.119)]
}

function northReturn(k: Kit, p: Vec2[]) {
  const brick = 'brick:#ffede0:#dfcdb6:0.94'
  for (let i = 36; i > 31; i--) {
    const a = p[i],
      b = p[i - 1],
      w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      const bay = i >= 33 && i <= 35
      k.box(w / 2, (northEaves - 0.21) / 2, -0.1, w + 0.02, northEaves + 0.21, 0.2, brick)
      k.box(w / 2, 0.72, 0.048, w + 0.09, 0.134, 0.2, returnStone)
      if (bay) {
        for (const sill of [1.36, 4.47]) bayLights(k, w, sill, i === 34 ? 4 : 2, i === 35)
        diaper(k, 0, w, 3.52, 4.28)
        for (const s of sides) {
          const x = w / 2 + s * (w / 2 - 0.1)
          k.box(x, 3.89, 0.056, 0.29, 0.83, 0.16, returnStone)
        }
      } else {
        diaper(k, 0, w, 0.83, 6.64)
      }
      k.box(w / 2, 6.77, 0.088, w + 0.12, 0.112, 0.33, coping)
      k.box(w / 2, 6.864, 0.1, w + 0.16, 0.083, 0.38, returnStone)
      k.rod(-0.066, 6.818, 0.275, w + 0.066, 6.818, 0.275, 0.038, drip, 6)
      diaper(k, 0, w, 6.93, 7.7)
      bayParapet(k, w, i === 34, brick)
      if (i !== 36) return
      // Alternating long and short stones bond the corner into both faces.
      for (let j = 0; j < 28; j++) {
        const width = j % 2 ? 0.22 : 0.39,
          y = (j + 0.5) * 0.273
        k.box(width / 2 - 0.017, y, 0.01, width, 0.267, 0.068, j % 3 ? dressed : returnStone)
        k.box(0.016, y, -0.11, 0.086, 0.267, j % 2 ? 0.34 : 0.23, returnStone)
      }
      // Bring the swan neck clear of the projecting string course.
      const x = w * 0.49,
        pipe = 'enamel:#565454'
      k.cyl(x, 3.24, 0.152, 0.058, 0.067, 6.48, pipe, 8)
      for (let y = 0.28; y < 6.48; y += 1.48) {
        k.box(x, y, 0.072, 0.2, 0.065, 0.15, pipe)
        k.cyl(x, y, 0.152, 0.082, 0.082, 0.083, pipe, 8)
        k.cyl(x, y + 0.041, 0.152, 0.09, 0.09, 0.022, 'metal:#ada79a', 8)
      }
      k.rod(x, 6.45, 0.152, x, 6.71, 0.375, 0.059, pipe, 8)
      k.cyl(x, 6.82, 0.375, 0.065, 0.06, 0.28, pipe, 8)
      k.cyl(x, 7.04, 0.375, 0.155, 0.079, 0.23, pipe, 8)
      k.cyl(x, 6.969, 0.375, 0.123, 0.123, 0.045, 'metal:#b5b3a6', 8)
      k.cyl(x, 7.148, 0.375, 0.174, 0.174, 0.047, 'metal:#b5b3a6', 8)
      k.cyl(x, 7.23, 0.375, 0.033, 0.17, 0.123, pipe, 8)
      k.rod(x, 7.107, 0, x, 7.107, 0.35, 0.064, pipe, 8)
    })
  }
  // Lead covering over the three projecting facets of the bay.
  const at = ([x, z]: Vec2): [number, number, number] => [x, northEaves - 0.08, z]
  k.tri(at(p[35]), at(p[34]), at(p[33]), lead)
  k.tri(at(p[35]), at(p[33]), at(p[32]), lead)
  k.tri(at(p[36]), at(p[31]), at(backing(p[31])), lead)
  k.tri(at(p[36]), at(backing(p[31])), at(backing(p[36])), lead)
  const [x, z] = p[31]
  k.at(x, 0, z, yawOf(p[31], backing(p[31])), () => {
    k.box(0.59, 3.8, -0.1, 1.2, 7.96, 0.2, red)
  })
}

// The courses on the chapel side run along the eaves. The stack stands
// just behind the ridge in both January 2015 and July 2023.
function chapelSlope(k: Kit, w: number, h: number, depth: number) {
  const slate = 'slate:#f9faf5',
    run = Math.hypot(w, h - northEaves)
  // About thirty exposed courses between parapet and ridge. The shared
  // slate has thirty rows per 3 m repeat. Keep the joints continuous as
  // the lighter, weathered patches near the ridge fade down the slope.
  const count = 14,
    gauge = run / 1.7
  const crown = (i: number) => 1.35 + 0.53 * Math.sin(2.4 * i) + 0.23 * Math.sin(1.3 * i)
  // A dark band of runoff under the bleached ridge softens into the
  // lower courses. End the variation there to avoid long vertical streaks.
  const pitch = (z: number, f: number): [number, number, number] => [
    w * (1 - f),
    northEaves + f * (h - northEaves),
    -z,
  ]
  for (let i = 0; i < count; i++) {
    const a = (i * depth) / count,
      b = ((i + 1) * depth) / count
    const u = a / 1.55,
      v = b / 1.55
    const band = (low: number, high: number, base: number, left: number, right: number) => {
      const p = pitch(a, low),
        q = pitch(b, low),
        r = pitch(b, high),
        s = pitch(a, high)
      const P: Vec2 = [u, low * gauge],
        Q: Vec2 = [v, low * gauge],
        R: Vec2 = [v, high * gauge],
        S: Vec2 = [u, high * gauge]
      k.tri(p, q, r, slate, [P, Q, R], [base, base, right])
      k.tri(p, r, s, slate, [P, R, S], [base, right, left])
    }
    band(0, 0.75, 1.21, 1.16, 1.16)
    band(0.75, 0.9, 1.16, 0.77, 0.77)
    band(0.9, 1, 0.77, crown(i), crown(i + 1))
    k.rod(0, h, -a, 0, h, -b, 0.078, i % 3 ? 'honedStone:#979a9b' : 'honedStone:#858786', 8)
  }
  const stack = 'brick:#bea694:#d2bfa5:0.87'
  k.at(-0.66, h, -2.93, 0, () => {
    k.box(0, -0.13, 0, 1.03, 2.45, 1.65, stack)
    k.box(0, 1.08, 0, 1.14, 0.115, 1.76, coping)
    k.box(0, 1.25, 0, 1.25, 0.23, 1.86, stack)
    k.box(0, 1.41, 0, 1.29, 0.09, 1.93, aged)
  })
  // A shorter return closes the space over the back wall.
  k.tri([0, h, -depth], [w, northEaves, -depth], [0, northEaves, -depth], red)
  k.tri([0, h, -depth], [0, northEaves, -depth], [-w, 8.797, -depth], red)
}

// The end light of the projecting oriel reads as two clear sashes in
// Garlick's north approach. The stepped stonework returns beneath the sill.
function oriel(k: Kit) {
  const sill = 4.49,
    h = 2.29
  k.box(0, sill - 0.22, 0.451, 4.346, 0.31, 1.05, coping)
  k.box(0, sill + h / 2, 0.488, 4.208, h + 0.19, 1.063, returnStone)
  k.at(0, 0, 1.015, 0, () => light(k, 0, sill, h, 3.922, false, 5))
  for (const s of sides) {
    k.at(s * 2.103, sill, 0.614, (s * Math.PI) / 2, () => {
      const mid = h / 2,
        frame = 'enamel:#635848'
      k.box(0, mid, 0.033, 0.83, h, 0.084, shadow)
      collegeGlazing(k, 0, mid, 0.104, 0.695, h - 0.064, {
        style: 'sash',
        curtain: 'parted',
        seed: 4,
      })
      for (const edge of sides) {
        k.box(edge * 0.361, mid, 0.129, 0.045, h, 0.087, frame)
        k.box(edge * 0.429, mid, 0.123, 0.096, h, 0.205, returnStone)
        k.box(edge * 0.435, mid, 0.228, 0.048, h, 0.04, coping)
      }
      k.box(0, mid, 0.123, 0.018, h - 0.067, 0.024, frame)
      k.box(0, mid, 0.148, 0.708, 0.061, 0.08, frame)
      k.box(0, mid + 0.024, 0.19, 0.708, 0.017, 0.035, returnStone)
      k.box(0, -0.078, 0.088, 1.035, 0.156, 0.311, returnStone)
      k.box(0, -0.172, 0.054, 1.064, 0.056, 0.34, aged)
    })
    // The little pendant brackets sit under the two projecting corners.
    k.cyl(s * 1.988, sill - 0.456, 0.843, 0.223, 0.121, 0.21, coping, 8)
    k.cyl(s * 1.988, sill - 0.577, 0.843, 0.14, 0.118, 0.066, returnStone, 8)
    k.ball(s * 1.988, sill - 0.663, 0.843, 0.104, 0.1, 0.104, aged)
  }
  k.box(0, sill + h + 0.099, 0.51, 4.474, 0.23, 1.292, returnStone)
  k.box(0, sill + h + 0.221, 0.51, 4.578, 0.054, 1.367, coping)
}

function gable(k: Kit, x: number, north: boolean) {
  const w = 3.687,
    h = north ? 12.543 : 13.093
  // The south gable is turned with the street. Align its far end with
  // the return ridge at gate-local X = -23.878 m and overlap it by about 20 cm.
  const ridge: [number, number, number] = north ? [0, h, -9.27] : [0.61, 12.88, -8.9]
  const depth = -ridge[2]
  k.at(x, 0, 0, 0, () => {
    const right = north ? northEaves : 8.79
    k.box(0, right / 2 + 0.008, -0.11, 2 * w, right + 0.02, 0.234, red)
    if (north) k.tri([-w, right, 0.009], [w, right, 0.009], [-w, 8.79, 0.009], red)
    k.tri([-w, 8.79, 0.009], [w, right, 0.009], [0, h, 0.009], red)
    diaper(k, -w, w, 0.721, north ? 7.63 : 8.387)
    k.box(0, 0.704, 0.045, 2 * w, 0.101, 0.171, aged)
    for (const s of sides) {
      if (north && s > 0) {
        k.rod(w, northEaves, 0.015, 0, h, 0.015, 0.124, ash, 8)
        chapelSlope(k, w, h, depth)
        continue
      }
      k.rod(s * w, 8.797, 0.015, 0, h, 0.015, 0.124, ash, 8)
      k.tri([s * w, 8.797, 0], [0, h, 0], ridge, roof, [
        [0, 0],
        [5.281, 0],
        [5.281, depth],
      ])
      k.tri([s * w, 8.797, 0], [ridge[0] + s * w, 8.797, -depth], ridge, roof, [
        [0, 0],
        [0, depth],
        [5.281, depth],
      ])
    }
    light(k, 0, 9.43, 1.417, 1.161, false)
    for (const s of sides) light(k, s * 1.642, 1.217, 2.098, 1.884, false, 3)
    if (north) oriel(k)
    else light(k, 0, 4.646, 2.518, 4.087, false, 5)
    k.cyl(0, h + 0.369, 0, 0.076, 0.156, 0.741, buff)
    k.ball(0, h + 0.529, 0, 0.185, 0.214, 0.185, ash)
    k.ball(0, h + 0.847, 0, 0.091, 0.131, 0.091, pale)
  })
}

// Looking up St John’s Street, four lights share one oblique face
// of the nearer turret. On the other they step round onto the return.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College_front,_Cambridge.jpg
// https://www.geograph.org.uk/photo/7534000 (looking south)
const southStair: Partial<Record<number, number[]>> = { 7: [1.42, 4.17, 7.17, 10.13] }
const northStair: Partial<Record<number, number[]>> = {
  1: [1.52],
  2: [4.59],
  6: [7.72],
  7: [4.48, 10.13],
}

// The four octagonal stair towers have staggered limestone quoins, slit
// lights at each landing and two projecting string courses.
function turret(k: Kit, x: number, z: number, front: boolean) {
  k.at(x, 0, z, 0, () => {
    const radius = 1.509
    const side = radius * Math.cos(Math.PI / 8)
    const drum = (y: number, h: number, r: number, m: string) => k.cyl(0, y, 0, r, r, h, m, 8, 0, Math.PI / 8)
    const clay = front ? 'brick:#ecdccf:#bfac97:0.97' : 'brick:#f7ecd9:#ccbeac:0.97'
    const stair = x < 0 ? southStair : northStair
    shaft(k, 8.674, 17.348, radius, clay)
    drum(17.396, 0.046, radius - 0.076, lead)
    shaft(k, 0.52, 1.04, radius + 0.01, burnt)
    // A short section of brick separates the upper drip from the merlons.
    const courses = front ? [1.02, 6.895, 11.31, 16.805] : [1.02, 5.314, 10.224, 17.338]
    for (const y of courses) {
      drum(y - 0.108, 0.115, radius + 0.036, aged)
      drum(y, 0.1, radius + 0.127, coping)
      drum(y + 0.068, 0.071, radius + 0.082, returnStone)
    }
    for (let j = 0; j < 8; j++) {
      k.at(0, 0, 0, (j * Math.PI) / 4, () => {
        // Each edge runs up between alternating larger and smaller
        // limestone quoins. A brick field remains down each face.
        for (let i = 0; i < 32; i++) {
          const y = 0.274 + i * 0.538
          const w = i % 2 ? 0.395 : 0.21
          for (const s of sides) {
            const stained = (i * 3 + j + s) % 7 === 0 || (i < 10 && i % 3 !== 1)
            const worn = front && i < 12 ? 'portland:#c7b697' : returnStone
            k.box(s * (0.584 - w / 2), y, side + 0.009, w, 0.529, 0.038, stained ? worn : dressed)
          }
        }
        k.box(0, 17.684, side - 0.131, 0.608, 0.694, 0.331, front ? dressed : clay)
        k.box(0, 18.036, side - 0.133, 0.693, 0.116, 0.419, front ? drip : coping)
        for (const s of sides) k.box(s * 0.239, 17.682, side + 0.032, 0.098, 0.618, 0.04, returnStone)
        const sills = front && stair[j]
        if (sills) {
          k.at(0, 0, side + 0.03, 0, () => {
            for (const y of sills) {
              k.box(0, y + 0.407, 0.02, 0.273, 0.825, 0.108, shadow)
              k.box(0, y + 0.389, 0.082, 0.141, 0.795, 0.04, 'leaded:#242427')
              // The projecting stone hoods darken at their lip and return
              // just below the lintel. Leave the narrow stair lights recessed.
              for (const s of sides) {
                k.box(s * 0.184, y + 0.409, 0.079, 0.104, 0.861, 0.144, aged)
                k.box(s * 0.119, y + 0.405, 0.128, 0.039, 0.81, 0.064, coping, 0, s * 0.502)
                k.box(s * 0.251, y + 0.785, 0.132, 0.055, 0.102, 0.096, drip)
              }
              k.box(0, y - 0.031, 0.087, 0.512, 0.072, 0.144, ash)
              k.box(0, y + 0.855, 0.09, 0.557, 0.083, 0.183, buff)
              k.box(0, y + 0.904, 0.099, 0.612, 0.033, 0.216, drip)
            }
          })
        }
      })
    }
  })
}

// Carved roses, a portcullis, and Margaret Beaufort's arms with the two
// spotted golden yales. The details stand proud of the pale gate surround.
function ornament(k: Kit) {
  function rose(x: number, y: number, r: number) {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4
      k.ball(
        x + r * 0.619 * Math.cos(a),
        y + r * 0.614 * Math.sin(a),
        0.327,
        r * 0.457,
        r * 0.472,
        0.079,
        '#8e352b'
      )
    }
    k.ball(x, y, 0.393, r * 0.37, r * 0.36, 0.073, gilding)
  }
  function portcullis(x: number, y: number, r: number) {
    for (let j = -2; j <= 2; j++) {
      k.box(x + j * r * 0.404, y, 0.395, 0.046, 1.931 * r, 0.074, gilding)
      k.cyl(x + j * r * 0.404, y - r, 0.395, 0.037, 0.001, r * 0.36, gilt, 5)
      k.box(x, y + j * r * 0.378, 0.414, 1.91 * r, 0.043, 0.058, gilt)
    }
  }
  function coronet(x: number, y: number, w: number) {
    k.box(x, y, 0.422, w, 0.071, 0.091, gilding)
    k.box(x, y - 0.063, 0.424, w * 1.027, 0.048, 0.096, gilt)
    for (const i of [-2, -1, 0, 1, 2]) {
      const u = x + i * w * 0.19
      k.cyl(u, y + 0.083, 0.446, 0.012, 0.075, 0.184, gilding, 6)
      k.ball(u, y + 0.166, 0.447, 0.036, 0.047, 0.046, gilt)
    }
  }
  // A worn surface of carved clover heads in the fields around the arms.
  for (const s of sides) {
    for (let n = 0; n < 6; n++) {
      const x = s * (0.313 + n * 0.392)
      for (const y of [4.452, 4.876, 5.655, 6.214]) {
        if ((y > 5.5 && n >= 3) || (y === 4.452 && n === 0)) continue
        for (let j = 0; j < 4; j++)
          k.ball(
            x + 0.086 * Math.sin((j * Math.PI) / 2),
            y + 0.082 * Math.cos((j * Math.PI) / 2),
            0.269,
            0.075,
            0.076,
            0.038,
            buff
          )
        k.ball(x, y, 0.3, 0.036, 0.038, 0.021, aged)
      }
    }
    k.cyl(s * 2.509, 4.919, 0.368, 0.041, 0.048, 2.921, gilding, 7)
    for (const y of [3.471, 4.57, 5.587, 6.347]) k.ball(s * 2.509, y, 0.365, 0.085, 0.088, 0.082, gilt)
    coronet(s * 1.889, 6.175, 0.716)
    k.at(s * 1.467, 9.745, 0.081, 0, () => {
      if (s < 0) rose(0, 0, 0.22)
      else portcullis(0, 0, 0.219)
      coronet(0, 0.274, 0.398)
    })
  }
  for (let i = -12; i <= 12; i++) {
    const x = i * 0.21
    k.box(x, 6.552, 0.409, 0.112, 0.146, 0.112, aged)
    k.ball(x, 6.665, 0.434, 0.082, 0.069, 0.069, i % 4 === 0 ? gilding : buff)
  }
  rose(-1.89, 5.575, 0.394)
  rose(0, 4.632, 0.198)
  portcullis(1.958, 5.619, 0.405)
  arch(k, 0, 3.292, 0.35, 2.461, 1.173, 0.046, gilding)
  for (const s of sides) {
    const gold = '#d5a354'
    k.ball(s * 0.855, 5.419, 0.424, 0.286, 0.454, 0.131, gold)
    k.rod(s * 0.961, 5.548, 0.416, s * 1.256, 5.895, 0.416, 0.139, gold)
    k.ball(s * 1.176, 5.943, 0.459, 0.201, 0.159, 0.156, gold)
    k.ball(s * 1.306, 5.866, 0.469, 0.107, 0.09, 0.131, gilt)
    k.ball(s * 1.205, 5.966, 0.599, 0.033, 0.025, 0.027, shadow)
    k.rod(s * 1.22, 5.823, 0.487, s * 1.233, 5.666, 0.514, 0.055, gold)
    k.rod(s * 0.883, 5.231, 0.423, s * 1.202, 5.078, 0.431, 0.044, gold)
    k.rod(s * 1.202, 5.078, 0.431, s * 1.392, 5.171, 0.41, 0.036, gold)
    k.rod(s * 1.392, 5.171, 0.41, s * 1.412, 5.417, 0.412, 0.031, gold)
    k.rod(s * 1.412, 5.417, 0.412, s * 1.305, 5.466, 0.424, 0.047, gilt)
    for (const d of sides) {
      k.rod(s * 1.107, 6.06, 0.457 + d * 0.062, s * 0.758, 6.244, 0.455 + d * 0.12, 0.031, gilt)
      k.rod(s * 0.779, 5.68 + d * 0.044, 0.437, s * 0.351, 5.71 + d * 0.215, 0.435, 0.062, gold)
      k.rod(s * 0.832, 5.223, 0.422 + d * 0.049, s * (0.941 + d * 0.201), 4.866, 0.405, 0.072, gold)
    }
    for (let i = 0; i < 8; i++)
      k.ball(s * (0.785 + 0.16 * Math.sin(5 * i)), 5.19 + i * 0.074, 0.545, 0.032, 0.032, 0.026, gilt)
  }
  k.box(0, 5.51, 0.411, 0.676, 0.702, 0.084, gilding)
  k.tri([-0.338, 5.165, 0.451], [0.338, 5.165, 0.451], [0, 4.966, 0.451], gilding)
  for (const s of sides)
    for (const v of sides) {
      const x = s * 0.162,
        y = 5.523 + v * 0.16
      k.box(x, y, 0.46, 0.285, 0.292, 0.036, s === v ? '#42557e' : '#873222')
      for (let i = -1; i <= 1; i++) k.box(x, y + i * 0.083, 0.499, 0.196, 0.03, 0.039, gilt)
    }
  coronet(0, 5.978, 0.69)
  k.cyl(0, 6.253, 0.372, 0.038, 0.048, 0.41, gilding)
  k.box(0, 6.287, 0.382, 0.38, 0.079, 0.061, gilt)
  // Canopied figure between the two storeys of lights.
  k.box(0, 8.519, 0.302, 0.782, 2.146, 0.264, shadow)
  k.box(0, 7.397, 0.424, 0.918, 0.235, 0.477, buff)
  k.cyl(0, 7.099, 0.43, 0.441, 0.211, 0.381, ash, 7)
  k.cyl(0, 7.265, 0.43, 0.438, 0.451, 0.126, pale, 7)
  k.cyl(0, 8.003, 0.457, 0.198, 0.346, 1.034, pale)
  for (let j = -2; j <= 2; j++)
    k.rod(j * 0.082, 8.297, 0.651, j * 0.112, 7.523, 0.736 - 0.017 * j * j, 0.036, j % 2 ? buff : pale)
  k.ball(0, 8.662, 0.49, 0.168, 0.198, 0.173, aged)
  k.ball(0.014, 8.617, 0.584, 0.118, 0.159, 0.132, pale)
  k.ball(0.031, 8.585, 0.709, 0.027, 0.043, 0.038, buff)
  k.rod(0.16, 8.377, 0.532, 0.074, 8.08, 0.749, 0.074, buff)
  k.rod(-0.127, 8.32, 0.501, -0.225, 7.949, 0.703, 0.082, pale)
  for (const s of sides) {
    k.cyl(0.406 * s, 8.33, 0.403, 0.067, 0.065, 1.847, ash, 6)
    k.cyl(0.399 * s, 8.321, 0.493, 0.017, 0.027, 1.819, gilding, 5)
  }
  k.cyl(0, 9.201, 0.373, 0.368, 0.514, 0.33, buff, 8)
  for (const j of [-2, -1, 0, 1, 2]) {
    k.cyl(j * 0.177, 9.211, 0.702, 0.039, 0.054, 0.493, gilt, 6)
    k.ball(j * 0.177, 9.372, 0.721, 0.059, 0.066, 0.049, gilding)
  }
  for (let i = -2; i <= 2; i++)
    k.cyl(i * 0.149, 9.573, 0.496, 0.018, 0.104, 0.764 - Math.abs(i) * 0.136, gilt, 5)
}

// The recessed door is grey-brown in both winter views. Run the grain up
// the boards and cut their heads to the arch, retaining the raised stiles.
// https://www.geograph.org.uk/photo/8206976 (5 December 2025)
// https://www.geograph.org.uk/photo/7949571 (30 December 2024)
function gateBoard(k: Kit, x: number, spring: number, tint: string) {
  const height = (u: number) => {
    const r = Math.abs(u) / 2.061
    return spring + 1.1 * (0.72 * Math.sqrt(1 - r * r) + 0.28 * (1 - r))
  }
  const left = x - 0.182,
    right = x + 0.182,
    z = 0.227
  const a = height(left),
    b = height(right)
  k.tri([left, 0, z], [right, 0, z], [right, spring, z], tint, undefined, [0.73, 0.73, 1])
  k.tri([left, 0, z], [right, spring, z], [left, spring, z], tint, undefined, [0.73, 1, 1])
  k.tri([left, spring, z], [right, spring, z], [right, b, z], tint, undefined, [1, 1, 0.51])
  k.tri([left, spring, z], [right, b, z], [left, a, z], tint, undefined, [1, 0.51, 0.51])
  const stile = x < 0 ? left : right
  const h = height(stile)
  k.box(stile, h / 2, 0.238, 0.045, h, 0.077, '#392f29')
}

function gate(k: Kit) {
  k.box(0, 7.034, -3.806, 8.052, 14.068, 7.631, red)
  diaper(k, -3.284, 3.284, 6.731, 13.071)
  k.box(0, 14.066, -3.75, 8.014, 0.155, 7.521, lead)
  for (const s of sides) {
    k.at(0, 0, s === 1 ? 0.018 : -7.625, s > 0 ? 0 : Math.PI, () => {
      battlements(k, 0, 14.136, -0.075, 7.549, 5)
      k.box(0, 13.142, 0.068, 6.271, 0.142, 0.325, buff)
      k.box(0, 6.67, 0.039, 6.187, 0.211, 0.294, ash)
      for (const v of sides) {
        light(k, v * 1.486, 6.93, 2.659, 1.622, true, 2, s === 1)
        light(k, v * 1.486, 10.015, 2.337, 1.606, true, 2, s === 1)
      }
    })
    k.at(s * 4.035, 0, -3.76, (s * Math.PI) / 2, () => {
      battlements(k, 0, 14.136, -0.075, 7.691, 6)
      k.box(0, 13.123, 0.02, 6.469, 0.141, 0.259, aged)
    })
    turret(k, s * 4.095, 0.796, true)
    turret(k, 0.233 + s * 4.01, -9.005, false)
  }
  k.box(0, 3.255, 0.087, 5.479, 6.516, 0.103, ash)
  k.box(0, 5.346, 0.202, 5.147, 2.196, 0.142, pale)
  k.box(0, 6.613, 0.222, 5.587, 0.169, 0.431, buff)
  k.box(0, 6.748, 0.256, 5.836, 0.085, 0.516, pale)
  // The arch remains closed to respect the footprint collision in play.
  k.box(0, 1.569, 0.161, 4.161, 3.138, 0.042, door)
  const spring = 3.105
  arch(k, 0, spring, 0.209, 2.061, 1.1, 0.099, shadow, door)
  for (const s of sides) {
    for (let i = 0; i < 5; i++) {
      const x = s * (0.209 + i * 0.406)
      gateBoard(k, x, spring, oak[(i + (s > 0 ? 1 : 0)) % oak.length])
    }
    for (const y of [0.37, 1.984, 3.054]) {
      k.box(s * 1.036, y, 0.268, 2.061, 0.131, 0.092, door)
      for (let i = 0; i < 9; i++) k.ball(s * (0.137 + i * 0.219), y, 0.335, 0.027, 0.027, 0.025, lead)
    }
    k.box(s * 2.411, 1.554, 0.201, 0.523, 3.119, 0.316, buff)
    k.box(s * 2.35, 0.256, 0.302, 0.581, 0.525, 0.406, aged)
    k.box(s * 2.361, 3.06, 0.276, 0.585, 0.109, 0.444, pale)
    for (const [x, z, r, m] of [
      [2.055, 0.339, 0.071, aged],
      [2.183, 0.432, 0.094, pale],
      [2.346, 0.367, 0.117, ash],
    ] as const)
      k.cyl(s * x, spring / 2, z, r, r, spring, m, 8)
  }
  k.box(0.701, 0.955, 0.321, 0.961, 1.919, 0.062, '#322d29')
  for (let i = 0; i < 5; i++) {
    const x = 0.351 + i * 0.176
    k.box(x, 0.949, 0.366, 0.158, 1.795, 0.032, door)
    panel(k, x, 0.949, 0.386, 0.158, 1.795, oak[i % oak.length])
  }
  k.box(4.095, 1.519, 2.259, 0.892, 0.688, 0.05, '#184637')
  k.sign(4.095, 1.702, 2.292, 0.822, 0.108, 'ST JOHN’S COLLEGE', '#184637', '#ead8ac', 0, {
    border: false,
    tracking: 0.012,
    height: 0.73,
  })
  for (let i = 0; i < 6; i++)
    k.box(4.095, 1.58 - 0.063 * i, 2.288, i % 3 === 0 ? 0.572 : 0.689, 0.015, 0.009, '#e8d9bc')
  k.box(0.328, 1.056, 0.434, 0.117, 0.281, 0.074, lead)
  k.ball(0.39, 1.077, 0.469, 0.082, 0.039, 0.052, gilding)
  arch(k, 0, spring, 0.348, 2.055, 1.104, 0.078, aged)
  arch(k, 0, spring, 0.428, 2.182, 1.164, 0.095, pale)
  arch(k, 0, spring, 0.369, 2.347, 1.171, 0.106, ash)
  for (let i = -6; i <= 6; i++) {
    const a = i * 0.216
    k.ball(
      2.18 * Math.sin(a),
      spring + 1.16 * (0.72 * Math.cos(a) + 0.28 * (1 - Math.abs(Math.sin(a)))),
      0.531,
      0.047,
      0.046,
      0.031,
      gilding
    )
  }
  ornament(k)
}

function garden(k: Kit) {
  // Posts with sagging chains along the bed between the south range and
  // the footway. The trees use the street's separate batched tree system.
  k.box(-16.651, 0.01, 1.109, 22.14, 0.059, 2.289, 'grass:#87aa57')
  k.box(-16.651, 0.043, 2.246, 22.17, 0.04, 0.089, aged)
  const d = 2.411
  for (let i = 0; i <= 9; i++) {
    const x = -27.527 + i * d
    k.box(x, 0.439, 2.241, 0.136, 0.889, 0.152, 'stock:#ac9982', 0, 0.13)
    if (i === 9) continue
    for (let j = 0; j < 7; j++) {
      const y = (t: number) => 0.746 - 0.884 * t * (1 - t)
      k.rod(x + (d * j) / 7, y(j / 7), 2.241, x + (d * (j + 1)) / 7, y((j + 1) / 7), 2.241, 0.016, lead, 5)
    }
    for (let j = 0; j < 6; j++) {
      const u = x + j * 0.388,
        h = 0.344 + 0.142 * Math.sin(u * 7)
      k.ball(u, h * 0.58, 1.38, 0.427, h * 0.79, 0.476, 'grass:#627148')
      spray(k, u, h + 0.064, 1.662, 0.294, j % 3 ? '#ae818c' : '#debfb0')
      spray(k, u, h + 0.182, 1.316, 0.312)
    }
  }
}

export default {
  id: 'w158913878',
  name: 'St John’s College Great Gate',
  view: [36.63, -413.74, 24.69, -419.54, 7.807],
  eaves: 8.8,
  wall: red,
  roof,
  // The four towers and north bay use their own masonry on the original
  // outline. Only the backing shell retreats beneath the chapel-side slope.
  shell: (b) => ({
    ...b,
    tags: { ...b.tags, 'roof:shape': 'flat' },
    points: b.points
      .map((p, i) => (i === 31 || i === 36 ? backing(p) : p))
      .filter(
        (_, i) =>
          !(
            (i >= 8 && i <= 11) ||
            (i >= 17 && i <= 21) ||
            (i >= 32 && i <= 35) ||
            (i >= 40 && i <= 43) ||
            (i >= 49 && i <= 52)
          )
      ),
  }),
  facade(k, { w, yaw, z }) {
    if (z < -444 && w > 9) return true // backing inside the north return
    // Street elevations are built as one continuous sequence in map space.
    // Give the return into First Court its own row of paired stone lights.
    if (w > 7 && Math.cos(yaw - 1.119) < 0.46) {
      const n = Math.floor(w / 3.05)
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * w
        light(k, x, 1.18, 2.018, 1.465, false)
        light(k, x, 4.85, 2.219, 1.465, false)
      }
      battlements(k, 0, 8.798, -0.129, w, Math.round(w / 1.245))
      k.box(0, 0.681, 0.033, w, 0.127, 0.186, aged)
      k.box(0, 8.1, 0.043, w, 0.139, 0.201, ash)
    }
    return true
  },
  extra(k, b) {
    northReturn(k, b.points)
    k.at(24.69, 0, -419.54, 1.119, () => {
      k.at(0, 0, 0.015, 0.0175, () => {
        range(k, -20.661, -5.435, false)
        gable(k, -24.336, false)
        garden(k)
      })
      k.at(0, 0, 0.103, 0, () => range(k, 5.416, 20.637, true))
      k.at(0, 0, -0.667, 0, () => gable(k, 24.211, true))
      // Pitched roof behind the two wings and the long south return.
      for (const s of sides) {
        k.box(0, 9.792, -3.976 + s * 1.89, 45.782, 0.139, 4.394, roof, s * 0.526)
        k.box(-23.878 + s * 1.795, 10.789, -29.869, 5.448, 0.161, 43.211, roof, 0, 0, -s * 0.846)
      }
      gate(k)
    })
  },
} satisfies BuildingDetail
