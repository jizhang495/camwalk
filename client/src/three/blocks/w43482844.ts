import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { clump, foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../roadPlan'
import { masonry, opening, panel, sheet, stroke, trim, type Opening, type Point } from './botolphMasonry'
import { hip } from './pembrokeCourts'
import { stack } from './westRoadVillas'
import type { BuildingDetail } from './types'

// The Gothic cottage above Hobson's Brook. The raised west door faces
// Trumpington Road. N Chadwick's 2021 view shows the whole west elevation.
const brick = 'stock:#fffdf8:#c7bba6:0.54',
  blue = 'slate:#c3cede',
  iron = 'metal:#313235'
const shutter = '#35343b',
  stone = 'portland:#d9d0c3'
const eaves = 4.46,
  rise = 2.15

// Fill the spandrels of each rectangular cut and turn the inner soffit
// down to the inset fanlight. The two open shutters follow the pointed head.
function arch(k: Kit, o: Opening, spring: number, door = false, shutters = false) {
  const { x, w, sill, head, depth } = o
  const r = w / 2,
    y = (sill + spring) / 2,
    h = spring - sill,
    jamb = door ? 0.072 : 0.058
  const z = -depth
  panel(k, x, (sill + head) / 2, z, w, head - sill, 'glass:#73747a', 1, 0.49)
  k.box(x, spring, z + 0.059, w, 0.069, 0.068, trim)
  // The fanlight over the door has a single Y. Each casement repeats
  // the fork in miniature inside the two halves of the pointed head.
  function fork(centre: number, half: number, height: number, width: number, face: number) {
    for (const side of [-1, 1]) {
      const bend = centre + side * half * 0.29
      stroke(k, centre, spring, bend, spring + height / 2, face, width, trim)
      stroke(k, bend, spring + height / 2, centre + side * half, spring + height, face, width, trim)
    }
  }
  fork(x, r * 0.5, (head - spring) * 0.66, door ? 0.032 : 0.048, z + 0.053)
  for (const s of [-1, 1]) {
    const end = x + s * r,
      hinge = end + s * 0.015,
      tip = hinge + s * r * 0.95
    k.box(end - (s * jamb) / 2, y, z + 0.037, jamb, h, 0.08, trim)
    const curve = (i: number): Point => [
      x + s * r * (1 - (i / 4) ** 1.7),
      spring + ((head - spring) * i) / 4,
      0,
    ]
    const leaf = ([u, v]: Point): Point => [hinge + (end - u) * 0.95, spring + (v - spring) * 0.93, 0.098]
    for (let i = 0; i < 4; i++) {
      const a = curve(i),
        b = curve(i + 1),
        p = s < 0 ? a : b,
        q = s < 0 ? b : a
      k.tri(p, q, [end, head, 0], brick)
      sheet(k, q, p, [p[0], p[1], z], [q[0], q[1], z], '#8d816a', 1, 0.47)
      stroke(k, a[0], a[1], b[0], b[1], z + 0.065, 0.078, trim)
      if (shutters) k.tri(leaf(p), leaf(q), [tip, spring, 0.098], shutter)
    }
    if (door) continue
    const bar = x + s * r * 0.5
    panel(k, bar, y, z + 0.032, 0.025, h, trim)
    if (shutters) {
      fork(bar, r * 0.26, (head - spring) * 0.43, 0.025, z + 0.039)
      k.box((tip + hinge) / 2, y, 0.057, r * 0.95, h, 0.082, shutter)
      for (const f of [-1, 1]) panel(k, hinge + s * 0.14, y + f * h * 0.39, 0.105, 0.24, 0.045, iron)
    }
  }
  if (door) return
  k.box(x, y, z + 0.039, 0.071, h, 0.078, trim)
  for (const f of h > 0.8 ? [1 / 3, 2 / 3] : [0.5]) panel(k, x, sill + h * f, z + 0.043, w - 0.095, 0.029, trim)
  k.box(x, sill + 0.032, z + 0.044, w, 0.069, 0.081, trim)
  k.box(x, sill - 0.039, 0.008, w + 0.15, 0.086, 0.325, stone)
}

function entrance(k: Kit, ground: number) {
  const door = opening(0, 1.12, 1.32, 4.08, 0.18)
  arch(k, door, 3.63, true)
  k.box(0, 2.46, -0.14, 0.99, 2.28, 0.064, '#edece5')
  for (const s of [-1, 1]) {
    for (const [y, h] of [
      [1.81, 0.64],
      [3, 0.96],
    ]) {
      panel(k, s * 0.212, y, -0.099, 0.353, h, '#e1dcd0')
      panel(k, s * 0.212, y, -0.091, 0.294, h - 0.064, '#ebe9df', 1, 0.89)
    }
  }
  k.box(0, 2.23, -0.072, 0.285, 0.11, 0.059, 'metal:#8c8274')
  k.box(-0.394, 2.76, -0.064, 0.048, 0.052, 0.087, iron)
  // Small dark wall lantern to the right of the fanlight.
  k.box(0.81, 3.29, 0.084, 0.15, 0.328, 0.176, iron)
  panel(k, 0.81, 3.31, 0.182, 0.12, 0.211, 'glass:#696555')
  k.box(0.81, 3.45, 0.121, 0.2, 0.041, 0.17, iron)
  // The flight is compressed against the mapped solid above the bottom treads.
  // Leave a 20 mm lip between the upper tread and the inset threshold.
  const step = (door.sill - 0.02 - ground) / 7
  for (let i = 0; i < 7; i++) {
    const front = i < 2 ? 0.59 - i * 0.2 : 0.246 - (i - 2) * 0.056
    const top = ground + (i + 1) * step,
      low = i === 0 ? ground - 0.26 : top - step
    k.box(
      0,
      (top + low) / 2,
      (front - 0.18) / 2,
      1.27,
      top - low,
      front + 0.18,
      i % 2 ? stone : 'portland:#c8bdac'
    )
  }
  for (const s of [-1, 1]) {
    const x = s * 0.626
    k.rod(x, ground, 0.21, x, ground + 1.65, 0.21, 0.024, iron, 6)
    k.rod(x, ground + 1.65, 0.21, x, 2.14, 0, 0.028, iron, 6)
  }
  return door
}

// Lodge bank in the 2021 view. The fine rails across the basement lights
// meet the stair posts. The heavier public rail is across the brook.
function frontGarden(k: Kit, level: number) {
  const soil = (x: number, z: number) => k.ground(x, z) - level - 0.035
  for (const s of [-1, 1]) {
    for (const y of [0.82, 1.43]) k.rod(s * 0.626, y, 0.21, s * 5.12, y, 0.21, 0.018, iron, 6)
    for (const x of [s * 2.12, s * 3.62, s * 5.12]) k.rod(x, soil(x, 0.21), 0.21, x, 1.45, 0.21, 0.021, iron, 6)
  }

  // Broken cover towards the north, deeper green on the south side.
  // Leave a clear strip the width of the flight down to the water.
  const shrubs = [
    [-4.39, 1.73, 1.43, 1.16],
    [-3.32, 2.42, 1.17, 0.67],
    [-1.43, 1.86, 1.11, 0.54],
    [1.44, 1.64, 1.31, 1.01],
    [2.45, 2.15, 1.53, 1.23],
    [3.68, 1.61, 1.78, 1.4],
    [4.27, 2.62, 1.34, 0.94],
  ]
  const greens = ['#61743f', '#556439', '#47643a'].map(foliage)
  shrubs.forEach(([x, z, width, height], seed) =>
    leafyShrub(k, [x, soil(x, z), z], width, height, greens[seed % 3], { seed, cards: 42 })
  )
  const grasses = ['#a6965a', '#859044', '#987948']
  for (let i = 0; i < 10; i++) {
    const x = -4.74 + i * 0.39,
      z = 3.2 + 0.44 * Math.sin(i * 1.7)
    clump(k, [x, soil(x, z), z], 0.72 + 0.29 * Math.sin(i * 2.3), 0.78, grasses[i % 3], { seed: i })
  }
}

export default {
  id: 'w43482844',
  name: 'Gothic lodge across Hobson’s Brook',
  tenantUnverified: true,
  view: [454.324, 1307.085, 465.257, 1303.331, 2.31],
  wall: brick,
  roof: blue,
  eaves,
  roofRise: rise,
  mass(k, site) {
    const [a, b, , d] = site.points,
      w = length(d, a),
      depth = length(a, b)
    k.at((a[0] + d[0]) / 2, 0, (a[1] + d[1]) / 2, yawOf(d, a), () => {
      function wall(span: number, axes: number[], front = false) {
        const holes: Opening[] = []
        if (front)
          holes.push(entrance(k, k.scope === 'district' ? k.ground(0, 0.4) - foundationLevel(site) : 0))
        for (const x of axes) {
          const upper = opening(x, 1.1, 2.2, 3.69)
          const lower = opening(x, 1.19, 0.035, 1.06)
          holes.push(upper, lower)
          arch(k, upper, 3.23, false, front)
          arch(k, lower, 0.62)
        }
        masonry(k, span, -0.64, eaves, brick, holes)
        k.box(0, eaves - 0.18, 0.035, span, 0.141, 0.19, '#726d61')
      }
      wall(w, [-2.98, 2.98], true)
      if (k.scope === 'district') frontGarden(k, foundationLevel(site))
      for (const s of [-1, 1]) {
        k.at((s * w) / 2, 0, -depth / 2, (s * Math.PI) / 2, () => wall(depth, [0]))
        k.cyl(s * (w / 2 - 0.18), 2, -depth - 0.097, 0.055, 0.055, 4.65, iron, 7)
      }
      k.at(0, 0, -depth, Math.PI, () => wall(w, [-2.38, 2.58]))
      // The ridge runs between the two pairs of pots. Its ends are
      // steeper than the street slope, with the courses level on each hip.
      k.at(0, 0, -depth / 2, 0, () => {
        k.box(0, eaves - 0.061, 0, w + 0.58, 0.124, depth + 0.58, iron)
        hip(k, w + 0.58, depth + 0.58, eaves, rise, blue, 2.79)
        for (const s of [-1, 1]) stack(k, s * 2.84, -0.23, eaves, eaves + rise + 0.095, 2, brick)
      })
    })
    return true
  },
} satisfies BuildingDetail
