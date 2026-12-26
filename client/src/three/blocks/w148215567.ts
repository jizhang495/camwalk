import type { Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { elevation, foliage, panel, saddle } from './queensEast'
import type { BuildingDetail } from './types'

// Southern cloister, c.1494–95. The 1959 view from the west shows the
// back wall, brick orders and oculus of the porch to Hall above the walk.
// https://history.queens.cam.ac.uk/college/buildings/cloister-court
type Point = [number, number, number]
const brick = 'brick:#c2a58d',
  dark = 'brick:#907361',
  archBrick = 'brick:#d6a986'
const cap = 'stone:#c5b296',
  lead = 'metal:#6c6b63',
  trim = 'metal:#4b4945'
const width = 23.95,
  slope = -1.27 / width
const datum = (x: number) => 0.657 + slope * x
const eave = 2.883

// The plinth, paving and eaves follow the fall to the river. All brick
// jambs are plumb. Each arch is open right through to the covered walk.
function arcade(k: Kit) {
  const turn = Math.atan(slope)
  const mid = width / 2
  const run = Math.hypot(width, 1.27)
  const pitch = (width - 0.628) / 11
  k.box(mid, datum(mid) + 0.096, -0.184, run, 0.881, 0.471, dark, 0, 0, turn)
  k.box(mid, datum(mid) + 0.542, -0.163, run, 0.123, 0.548, cap, 0, 0, turn)
  k.box(mid, datum(mid) + eave - 0.032, -0.172, run, 0.188, 0.463, brick, 0, 0, turn)
  k.box(mid, datum(mid) + eave + 0.075, -0.122, run, 0.091, 0.532, cap, 0, 0, turn)
  k.box(mid, datum(mid) + eave + 0.166, -0.134, run, 0.127, 0.544, lead, 0, 0, turn)

  function quad(a: Point, b: Point, c: Point, d: Point, col: string) {
    k.tri(a, b, c, col)
    k.tri(a, c, d, col)
  }
  for (let i = 0; i < 11; i++) {
    const x = mid + (i - 5) * pitch
    const middle = i === 5
    const r = middle ? 0.584 : 0.662
    const spring = 1.918
    const divisions = 10
    // Two chamfered orders, with a third step on the centre opening.
    const orders = [
      [0, -0.405],
      [0, -0.151],
      [0.089, -0.097],
      [0.089, -0.035],
      [0.182, 0.018],
    ]
    if (middle) orders.push([0.182, 0.061], [0.26, 0.099])
    const point = (j: number, offset: number, z: number): Point => {
      const a = Math.PI * Math.min(1, Math.max(0, j / divisions))
      const u = x - (r + offset) * Math.cos(a)
      const y = j < 0 || j > divisions ? 0.573 : spring + (0.503 + offset) * Math.sin(a)
      return [u, datum(u) + y, z]
    }
    const top = (p: Point): Point => [p[0], datum(p[0]) + eave, p[2]]
    // Unroll each reveal up the jamb and over the arch. U measures the
    // depth of the return, V follows its own course from the sill.
    const courses = orders.map(([offset]) => datum(x - r - offset) + 0.573)
    for (let j = -1; j <= divisions; j++) {
      let a = point(j, 0, -0.405),
        b = point(j + 1, 0, -0.405)
      if (j >= 0 && j < divisions) quad(b, a, top(a), top(b), dark)
      for (let m = 1; m < orders.length; m++) {
        const [delta, z] = orders[m]
        const c = point(j + 1, delta, z),
          d = point(j, delta, z)
        if (m % 2) {
          const v = courses[m]
          const next = v + Math.hypot(b[0] - a[0], b[1] - a[1])
          k.tri(a, b, c, dark, [
            [a[2], v],
            [b[2], next],
            [z, next],
          ])
          k.tri(a, c, d, dark, [
            [a[2], v],
            [z, next],
            [z, v],
          ])
          courses[m] = next
        } else quad(a, b, c, d, archBrick)
        a = d
        b = c
      }
      if (j >= 0 && j < divisions) quad(a, b, top(b), top(a), brick)
    }
    const pier = (a: number, b: number) => {
      k.box((a + b) / 2, datum((a + b) / 2) + 1.723, -0.191, b - a + 0.004, 2.337, 0.419, brick)
    }
    if (i === 0) pier(0, x - 0.844)
    pier(x + 0.844, i === 10 ? width : x + pitch - 0.844)
    // Timber joists and a dark fascia remain visible in the arch heads.
    k.box(x, datum(x) + 2.767, -1.473, 0.118, 0.188, 2.328, '#554539')
    if (i !== 5 && i !== 10) foliage(k, x - 0.296, datum(x) - 0.079, 1.762, 0.386 + (i % 3) * 0.071)
  }
  k.box(width - 0.166, datum(width) + 1.437, 0.117, 0.106, 3.173, 0.142, trim)
}

function porch(k: Kit) {
  const x = 1.467,
    base = 3.572,
    span = 2.78
  k.at(x, 0, -0.511, 0, () => {
    k.tri([-span / 2, base, 0], [span / 2, base, 0], [0, base + 1.361, 0], brick)
    k.tri([span / 2, base, -2.074], [-span / 2, base, -2.074], [0, base + 1.361, -2.074], brick)
    k.box(0, base - 0.094, -1.036, span, 0.524, 2.076, brick)
    k.at(span / 2, 0, -1.054, Math.PI / 2, () => saddle(k, 2.304, span, base, 1.377, 'slate:#a27162'))
    for (const s of [-1, 1])
      k.box((s * span) / 4, base + 0.677, 0.089, 2.011, 0.108, 0.165, trim, 0, 0, -s * 0.778)
    k.cyl(0, base + 0.539, 0.059, 0.354, 0.354, 0.128, cap, 16, Math.PI / 2)
    k.cyl(0, base + 0.539, 0.127, 0.267, 0.267, 0.043, '#352e29', 16, Math.PI / 2)
  })
}

const plaster = 'plaster:#e4d2a2'
const wood = '#392b25'
const archStation = 1.452,
  radius = 0.59

function pump(k: Kit, w: number, base: number, h: number, angle: number) {
  // First (western) arch into Pump Court. The 1860s view looks through
  // it, and the Old Kitchens guide gives a clear width of 118 cm.
  const x = archStation - w / 2,
    ground = -0.167
  const spring = ground + 1.893
  const point = (i: number, z: number, ring = 0): Point => {
    const t = (i * Math.PI) / 10
    return [x - (radius + ring) * Math.cos(t), spring + (0.381 + ring) * Math.sin(t), z]
  }
  const top = (u: number, z: number): Point => [u, h + u * Math.tan(angle) - 0.089, z]
  let course = spring
  for (let i = 0; i < 10; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0),
      c = point(i + 1, -0.273),
      d = point(i, -0.273)
    k.tri(a, b, top(b[0], 0), brick)
    k.tri(a, top(b[0], 0), top(a[0], 0), brick)
    k.tri(d, top(d[0], -0.273), top(c[0], -0.273), plaster)
    k.tri(d, top(c[0], -0.273), c, plaster)
    const next = course + Math.hypot(b[0] - a[0], b[1] - a[1])
    k.tri(a, d, c, cap, [
      [0, course],
      [d[2], course],
      [c[2], next],
    ])
    k.tri(a, c, b, cap, [
      [0, course],
      [c[2], next],
      [0, next],
    ])
    course = next
    const l = point(i, 0.049, 0.173),
      r = point(i + 1, 0.049, 0.173)
    k.tri(a, b, r, archBrick)
    k.tri(a, r, l, archBrick)
  }
  for (const s of [-1, 1]) k.box(x + s * 0.672, spring - 0.978, -0.116, 0.17, 1.956, 0.33, archBrick)
  // The real opening is passable. Represent the mapped solid boundary
  // with a closed grille while retaining the sightline across both courts.
  for (let j = -4; j <= 4; j++) k.box(x + j * 0.126, ground + 0.941, -0.129, 0.033, 1.919, 0.035, trim)
  for (const y of [0.138, 0.877, 1.865]) k.box(x, ground + y, -0.126, 1.213, 0.061, 0.063, trim)
  for (const u of [-w / 2 + 0.243, 0.728, w / 2 - 0.455]) {
    const top = h + u * Math.tan(angle) - 0.149
    k.box(u, (base + top) / 2, 0.089, 0.114, top - base, 0.146, trim)
    k.box(u, top - 0.063, 0.087, 0.234, 0.204, 0.211, lead)
    k.box(u, 0.91, 0.096, 0.161, 0.071, 0.177, lead)
  }
}

export default {
  id: 'w148215567',
  name: 'South walk of Cloister Court',
  view: [-144.694, 180.685, -138.168, 193.418, 1.487],
  wall: brick,
  roof: lead,
  eaves: eave,
  roofRise: 0,
  mass(k, b) {
    const p = b.points,
      level = foundationLevel(b)
    const [x0, z0] = p[4]
    const c = (p[7][0] - x0) / width,
      s = (z0 - p[7][1]) / width
    const ground = ([x, z]: Vec2) => datum((x - x0) * c - (z - z0) * s)
    const top = ([x, z]: Vec2) => ground([x, z]) + eave + 0.218 - 0.114 * ((x - x0) * s + (z - z0) * c)
    elevation(k, p[4], p[7], eave, (f) => {
      k.at(-f.w / 2, 0, 0, 0, () => {
        arcade(k)
        porch(k)
        // Green notice boards under picture lights, visible from the court.
        for (const x of [3.682, 4.945, 6.208, 13.242, 14.534, 15.826]) {
          const z = -2.347 - 0.0087 * x
          k.box(x, datum(x) + 1.627, z, 1.154, 0.916, 0.112, wood)
          panel(k, x, datum(x) + 1.627, z + 0.068, 1.047, 0.813, '#364b3b')
          k.box(x, datum(x) + 2.163, z + 0.068, 0.462, 0.051, 0.164, lead)
        }
      })
    })
    // Close the irregular return against the Essex Building, preserving
    // the small dogleg on the Pump Court side.
    for (const [i, j] of [
      [7, 9],
      [9, 0],
      [0, 1],
      [1, 3],
      [3, 4],
    ]) {
      const a = p[i],
        end = p[j]
      const base = k.scope === 'building' ? ground(a) - 0.11 : wallFooting(a, end, level, 0) - 0.09
      const h = (top(a) + top(end)) / 2
      elevation(k, a, end, h, (f) => {
        const angle = Math.atan2(top(end) - top(a), f.w)
        const run = Math.hypot(f.w, top(end) - top(a))
        k.box(0, h - 0.25, -0.229, run, 0.122, 0.39, cap, 0, 0, angle)
        k.box(0, h - 0.064, -0.107, run + 0.036, 0.145, 0.384, lead, 0, 0, angle)
        // The rear arch jambs remain vertical as the eaves climb.
        const span = (left: number, right: number) => {
          const l = left - f.w / 2,
            r = right - f.w / 2
          for (const z of [0, -0.273]) {
            const a: Point = [l, base, z],
              b: Point = [r, base, z],
              c: Point = [r, h + r * Math.tan(angle) - 0.089, z],
              d: Point = [l, h + l * Math.tan(angle) - 0.089, z]
            if (z === 0) {
              k.tri(a, b, c, brick)
              k.tri(a, c, d, brick)
            } else {
              k.tri(d, c, b, plaster)
              k.tri(d, b, a, plaster)
            }
          }
          const x = (l + r) / 2
          k.box(
            x,
            h + x * Math.tan(angle) - 3.23,
            -0.266,
            (r - l) / Math.cos(angle),
            0.211,
            0.063,
            wood,
            0,
            0,
            angle
          )
        }
        if (i === 1) {
          span(0, archStation - radius)
          span(archStation + radius, f.w)
          pump(k, f.w, base, h, angle)
        } else span(0, f.w)
        if (i === 9) {
          // Panelled timber door in the deeper part of the walk.
          k.at(0.624, -0.412, -0.283, Math.PI, () => {
            k.box(0, 1.051, 0.044, 1.108, 2.138, 0.137, wood)
            for (const x of [-0.215, 0.215])
              for (const y of [0.509, 1.502]) panel(k, x, y, 0.124, 0.361, 0.848, '#261e1a')
          })
        }
      })
    }
    const at = (i: number, y: number): Point => [p[i][0], y, p[i][1]]
    for (const [i, j, l] of [
      [4, 7, 1],
      [4, 1, 3],
      [7, 8, 1],
      [1, 8, 9],
      [1, 9, 0],
    ]) {
      k.tri(at(i, top(p[i])), at(j, top(p[j])), at(l, top(p[l])), lead)
      k.tri(at(i, top(p[i]) - 0.13), at(l, top(p[l]) - 0.13), at(j, top(p[j]) - 0.13), '#564539')
      k.tri(
        at(i, ground(p[i]) + 0.104),
        at(j, ground(p[j]) + 0.104),
        at(l, ground(p[l]) + 0.104),
        'flags:#aba192'
      )
    }
    return true
  },
} satisfies BuildingDetail
