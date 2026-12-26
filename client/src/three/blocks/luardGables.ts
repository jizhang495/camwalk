import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { pierced, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { plainSash, sashWindow } from './sashWindow'

// The first pair north of Luard Road. The 2014 drawn roof plan shows two
// cross gables on each slope and a lower ridge along the rear party wall.
// https://www.j-architecture.com/_files/ugd/c3d746_354687f41cf44bfa97c18ea29f664774.pdf#page=6
// The window groups, bay projections and dressings are reconstructions.
export const slate = 'slate:#727581'
const red = 'brick:#ac644b'
const cap = '#a66247'
const iron = 'metal:#3c4041'
const sill = 'stone:#dfd4bf'
const ivory = '#eee9d8'

function sash(x: number, y: number, w: number, h: number, panes = 1): Opening {
  return {
    x,
    y,
    w,
    h,
    deep: 0.155,
    plain: true,
    fill(k, w, h, depth) {
      if (panes === 1) plainSash(k, 0, h / 2, 0, w, h)
      else
        for (let i = 0; i < panes; i++) {
          const span = w / panes
          sashWindow(k, span * (i - (panes - 1) / 2), h / 2, 0, span, h, 1)
        }
      // Lap the reveal by 14 mm so its horizontal faces stay behind the dressings.
      k.box(0, -0.042, depth / 2 + 0.031, w + 0.19, 0.112, depth + 0.09, sill)
      k.box(0, h + 0.071, depth - 0.035, w + 0.21, 0.17, 0.13, red)
    },
  }
}

function door(x: number, ground: number, paint: string, rear = false): Opening {
  return {
    x,
    y: ground + 0.12,
    w: rear ? 0.96 : 1.22,
    h: rear ? 2.12 : 2.67,
    deep: rear ? 0.15 : 0.225,
    plain: true,
    fill(k, w, h, d) {
      const leaf = w - 0.16
      panel(k, 0, h / 2, 0, w, h, ivory)
      k.box(0, 1.015, 0.031, leaf, 2.03, 0.06, paint)
      for (const side of [-1, 1]) {
        const u = (side * leaf) / 4
        k.box(u, 0.53, 0.079, leaf / 2 - 0.11, 0.71, 0.036, paint)
        k.box(u, 1.54, 0.073, leaf / 2 - 0.11, 0.74, 0.031, 'glass:#485664')
        if (!rear) k.box(u, 1.69, 0.103, leaf / 2 - 0.1, 0.035, 0.032, paint)
      }
      k.box(leaf * 0.37, 1, 0.101, 0.062, 0.18, 0.079, 'metal:#ba9659')
      k.box(0, -0.076, d / 2 + 0.084, w + 0.2, 0.18, d + 0.22, sill)
      if (rear) return
      k.box(0, 0.972, 0.094, 0.327, 0.079, 0.034, 'metal:#cdad74')
      panel(k, 0, 2.338, 0.023, leaf, 0.44, 'glass:#526371')
      for (const side of [-1, 1]) {
        k.box(side * 0.229, 2.338, 0.053, 0.039, 0.46, 0.055, ivory)
        k.box(side * 0.715, 1.31, d + 0.027, 0.208, 2.82, 0.156, red)
        k.box(side * 0.715, 2.585, d + 0.09, 0.273, 0.176, 0.239, sill)
        k.box(side * 0.715, 2.505, d + 0.22, 0.119, 0.477, 0.127, ivory, -0.798)
      }
      k.box(0, h + 0.073, d + 0.283, 1.968, 0.155, 0.741, ivory)
      k.box(0, h + 0.175, d + 0.286, 2.012, 0.069, 0.77, iron)
    },
  }
}

// Keep the canted sides shallow at walking height. The projecting eaves
// read separately from the glazing and climb back to the string course.
function bay(k: Kit, x: number, base: number, wall: string) {
  const width = 1.8,
    corner = 1.596,
    depth = 0.17,
    head = 2.904
  k.at(x, 0, 0, 0, () => {
    const piece = (w: number, lights: 1 | 2) => {
      panel(k, 0, (base + 0.814) / 2, 0, w, 0.814 - base, wall)
      sashWindow(k, 0, 1.859, 0, w, 2.09, lights)
      k.box(0, 0.757, 0.023, w + 0.05, 0.126, 0.106, sill)
    }
    k.at(0, 0, depth, 0, () => piece(width, 2))
    for (const s of [-1, 1]) {
      const run = corner - width / 2
      k.at(s * (corner - run / 2), 0, depth / 2, s * Math.atan2(depth, run), () =>
        piece(Math.hypot(run, depth), 1)
      )
    }
    k.box(0, head + 0.053, 0.188, 3.35, 0.157, 0.452, ivory)
    k.box(0, head + 0.166, 0.214, 3.42, 0.085, 0.48, iron)
    const low = (s: number): P3 => [1.713 * s, head + 0.2, 0.45]
    const high = (s: number): P3 => [1.23 * s, 3.51, -0.012]
    sheet(k, [low(-1), low(1), high(1), high(-1)], slate)
    for (const s of [-1, 1]) {
      const end: P3 = [s * 1.713, head + 0.2, -0.012]
      sheet(k, s > 0 ? [low(s), end, high(s)] : [end, low(s), high(s)], slate)
      k.rod(...low(s), ...high(s), 0.039, cap, 6)
    }
  })
}

function mix(a: Vec2, b: Vec2, t = 0.5): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
const at = ([x, z]: Vec2, h: number): P3 => [x, h, z]
const offset = (w: number, hand: number) => hand * (w / 2 - 3.13)

function gable(k: Kit, x: number, h: number, half: number, rise: number, wall: string) {
  k.tri([x - half, h, 0], [x + half, h, 0], [x, h + rise, 0], wall)
  for (const s of [-1, 1]) {
    const slope = -s * Math.atan2(rise, half)
    k.box(
      x + (s * half) / 2,
      h + rise / 2 - 0.061,
      0.048,
      Math.hypot(half, rise) + 0.135,
      0.157,
      0.256,
      ivory,
      0,
      0,
      slope
    )
    k.box(
      x + (s * half) / 2,
      h + rise / 2 - 0.294,
      0.019,
      Math.hypot(half, rise) - 0.34,
      0.116,
      0.083,
      red,
      0,
      0,
      slope
    )
  }
  const w = half > 3 ? 1.47 : 1.035
  k.box(x, h + 0.793, 0.026, w + 0.128, 1.144, 0.074, '#695847')
  plainSash(k, x, h + 0.793, 0.065, w, 1.048)
  k.box(x, h + 0.793, 0.123, 0.067, 1.05, 0.078, ivory)
  k.box(x, h + 0.205, 0.084, w + 0.35, 0.103, 0.24, sill)
}

// Build each slope from the exact ends of the street ridge. Both halves
// use the same point along the party line despite the offset foundations.
function roof(k: Kit, [a, b, c, d]: Vec2[], h: number, hand: number, wall: string) {
  const l = mix(a, d),
    r = mix(b, c),
    ridge = h + 2.5
  k.rod(...at(l, ridge), ...at(r, ridge), 0.087, cap, 7)
  function slope(p: Vec2, q: Vec2, left: Vec2, right: Vec2, side: number) {
    sheet(k, [at(p, h), at(q, h), at(right, ridge), at(left, ridge)], slate)
    const w = length(p, q),
      x = offset(w, side),
      half = 2.42,
      rise = 2.28
    const centre = mix(p, q)
    k.at(centre[0], 0, centre[1], yawOf(p, q), () => {
      gable(k, x, h, half, rise, wall)
      const peak: P3 = [x, h + rise, 0],
        tip: P3 = [x, h + rise, -4.28]
      k.rod(...peak, ...tip, 0.076, cap, 7)
      for (const s of [-1, 1]) {
        const foot: P3 = [x + s * half, h, 0]
        sheet(k, s > 0 ? [tip, peak, foot] : [peak, tip, foot], slate)
        const span = w / 2 - half - s * x
        const u = x + s * (half + span / 2)
        k.box(u, h - 0.109, 0.077, span, 0.185, 0.226, ivory)
        k.box(u, h - 0.04, 0.199, span, 0.121, 0.117, iron)
      }
    })
  }
  slope(a, b, l, r, hand)
  slope(c, d, r, l, -hand)
  if (hand < 0) return
  const joint = at(l, ridge)
  k.at(...joint, yawOf(a, b), () => {
    k.box(0, 0.073, 0, 0.854, 1.76, 1.273, wall)
    k.box(0, 0.826, 0, 0.993, 0.14, 1.397, red)
    k.box(0, 1.008, 0, 1.073, 0.114, 1.491, wall)
    for (const x of [-0.196, 0.196])
      for (const z of [-0.402, 0, 0.402]) {
        k.cyl(x, 1.339, z, 0.113, 0.148, 0.56, cap, 8)
        k.cyl(x, 1.601, z, 0.137, 0.137, 0.074, '#854634', 8)
      }
  })
}

export function luardVilla(k: Kit, site: Feature, hand: 1 | -1, wall: string, h: number) {
  const north = hand > 0
  const p = site.points
  const f = north ? 1 : 3
  const joint = north ? p[1] : p[4],
    yard = north ? p[0] : p[5]
  const elbow = north ? p[3] : p[2],
    step = north ? p[4] : p[1],
    end = north ? p[5] : p[0]
  const mid = mix(joint, yard, 0.56)
  const lower = h - 1.37,
    high = h - 0.08
  roof(k, north ? [joint, p[2], elbow, mid] : [p[3], joint, mid, elbow], h, hand, wall)
  // The lower western return narrows by a different amount on each side.
  // Close the small skew between its shoulders and the upper eaves.
  sheet(k, [at(elbow, h), at(step, h), at(mid, h)], wall)
  const shoulder = [at(step, lower), at(mid, high), at(mid, h), at(step, h)]
  sheet(k, north ? shoulder : shoulder.reverse(), wall)
  const lean = [at(step, lower), at(end, lower), at(yard, high), at(mid, high)]
  sheet(k, north ? lean : [lean[1], lean[0], lean[3], lean[2]], slate)
  if (north) k.rod(...at(mid, high), ...at(yard, high), 0.074, cap, 7)
  walls(k, site, h, (face, base, i) => {
    if (i === (north ? 0 : 4)) return
    const half = face.w / 2
    const holes: Opening[] = []
    const wing = i === (north ? 4 : 0)
    const top = wing || i === 5 ? lower : h
    const entry = (x: number, paint: string, rear = false) => door(x, threshold(k, site, face, x), paint, rear)
    if (i === f) {
      const x = offset(face.w, hand),
        u = north ? -half + 1.63 : half - 1.073
      bay(k, x, base, wall)
      holes.push(entry(u, north ? 'enamel:#2c4845' : 'enamel:#793b2f'), sash(u, h - 2.45, 1.13, 1.805))
      holes.push(sash(x, h - 2.45, 2.597, 1.805, 3))
      if (north) holes.push(sash(-1.09, 1.109, 1.04, 1.815), sash(-1.09, h - 2.45, 1.04, 1.805))
      const pipe = hand * (half - 0.294)
      k.cyl(pipe, (base + h) / 2 - 0.061, 0.114, 0.058, 0.058, h - base - 0.122, iron, 7)
      k.box(0, h - 0.4, 0.016, face.w, 0.115, 0.059, red)
    } else if (i === 2) {
      gable(k, 0, h, half, 2.5, wall)
      const front = -hand * 2.66
      holes.push(
        sash(front, 0.947, north ? 1.28 : 1.938, 1.977, north ? 1 : 2),
        sash(front, h - 2.45, 1.263, 1.805)
      )
      holes.push(sash(hand * 2.05, 1.205, 1.084, 1.719), sash(hand * 2.05, h - 2.45, 1.084, 1.805))
      if (!north) holes.push(sash(-0.289, 2.19, 0.823, 1.924))
      k.box(0, h - 0.4, 0.02, face.w, 0.115, 0.066, red)
    } else if (wing) {
      const drain = hand * (half - 0.297)
      holes.push(sash(-hand * 2.05, 1.08, 1.19, 1.272), sash(hand * 1.185, 1.08, 1.54, 1.272))
      holes.push(
        sash(-hand * 2.05, 3.424, 1.127, 1.415),
        sash(hand * 1.185, 3.424, north ? 0.823 : 1.275, 1.415)
      )
      k.box(0, top - 0.078, 0.066, face.w, 0.147, 0.168, ivory)
      k.box(0, top - 0.04, 0.163, face.w, 0.118, 0.092, iron)
      k.cyl(drain, (base + top) / 2 - 0.044, 0.11, 0.048, 0.048, top - base - 0.088, iron, 7)
    } else if (i === 5) {
      const tip: P3 = [hand * half, high, 0]
      k.tri([-half, lower, 0], [half, lower, 0], tip, wall)
      k.box(
        0,
        (lower + high) / 2 - 0.052,
        0.049,
        Math.hypot(face.w, high - lower),
        0.14,
        0.175,
        ivory,
        0,
        0,
        hand * Math.atan2(high - lower, face.w)
      )
      holes.push(
        entry(hand * 1.566, 'enamel:#4c5c55', true),
        sash(-hand * 0.96, 0.771, north ? 2.05 : 1.8, 1.58, 2)
      )
      holes.push(sash(-hand * 0.96, 3.424, 1.452, 1.415), sash(hand * 1.566, 3.561, 0.88, 1.278))
    } else {
      holes.push(sash(0, 1.057, north ? 1.674 : 0.865, 1.817), sash(0, h - 2.45, north ? 1.356 : 0.865, 1.805))
    }
    pierced(k, [-half, half], [base, top], wall, holes)
    if (top === h) {
      const course = (a: number, b: number) => k.box((a + b) / 2, 3.562, 0.012, b - a, 0.102, 0.052, red)
      const stair = holes.find((o) => o.y < 3.562 && o.y + o.h > 3.562)
      if (stair) {
        // Stop at the reveals of the half-landing sash.
        course(-half, stair.x - stair.w / 2)
        course(stair.x + stair.w / 2, half)
      } else course(-half, half)
    }
  })
  return true
}
