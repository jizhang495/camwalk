import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { clipTerrainPolygon, type GroundPoint } from '../../terrainDrape'
import type { Place } from '../placePainters'
import { alongParts, type P3 } from '../placeParts'
import {
  at,
  bridge,
  centre,
  edge,
  end,
  fence,
  hobsonFloors,
  northRail,
  pier,
  pierYaw,
  sections,
  southRail,
  stations,
  wall,
  west,
  yaw,
} from './plans/hobsonMainWalk'

// Main Walk over Hobson’s Brook. N Chadwick, 16 July 2023,
// https://www.geograph.org.uk/photo/7780696. Estimate the iron profiles,
// brick pier and boundary returns from the upstream face. The hidden
// west spandrels and downstream girder repeat the visible east end.
const iron = 'enamel:#444e52',
  rim = 'enamel:#656d72',
  web = 'enamel:#404749'
// Pale pointing over muted rose and grey stock. The garden wall lies
// in deeper shade and has less contrast than the exposed pier.
const pierBrick = 'mixedStock:#d0bfd5:#aca9a1:0.83',
  wallBrick = 'mixedStock:#d6c9d2:#a5a499:0.78'
const laneBars = [0.2, 0.75]

function upright(k: Kit, x: number, y: number, z: number, lane: boolean) {
  const r = lane ? 0.046 : 0.031
  k.cyl(x, y + 0.446, z, r, r, 0.972, iron, 8)
  k.cyl(x, y + 0.16, z, r + 0.009, r + 0.009, 0.35, iron, 8)
  if (lane) {
    for (const h of laneBars) k.box(x, y + 0.055 + h, z, 0.105, 0.107, 0.115, iron)
  }
  for (const h of lane ? [0.34, 0.735, 0.895] : [0.34, 0.47, 0.895])
    k.cyl(x, y + h, z, r + 0.011, r + 0.011, h > 0.8 ? 0.063 : 0.019, rim, 8)
  // Rounded bead, neck and tip. The standards in the foreground have a
  // particularly clear waist between the collar and the pointed finial.
  k.cyl(x, y + 0.938, z, r * 0.63, r * 1.21, 0.031, iron, 8)
  k.cyl(x, y + 0.968, z, r * 1.22, r * 0.63, 0.032, iron, 8)
  k.cyl(x, y + 1.027, z, r * 0.09, r * 1.22, 0.088, iron, 8)
}

// One flat bar in the castings on the face of a girder.
function strap(k: Kit, x: number, y: number, u: number, v: number, z: number, width: number) {
  const length = Math.hypot(u - x, v - y)
  k.box((x + u) / 2, (y + v) / 2, z, length + 0.006, width, 0.028, rim, 0, 0, Math.atan2(v - y, u - x))
}

function rosette(k: Kit, x: number, y: number, z: number) {
  // A six-lobed flower on one wheel and four plain arms on its neighbour.
  const lobes = Math.abs(x) < 2.6 ? 6 : 4
  const onRing = (a: number): Vec2 => [x + 0.087 * Math.cos(a), y + 0.087 * Math.sin(a)]
  for (let i = 0; i < 12; i++) {
    const t = (i * Math.PI) / 6,
      u = t + Math.PI / 6
    strap(k, ...onRing(t), ...onRing(u), z, 0.021)
  }
  for (let i = 0; i < lobes; i++) {
    const t = (2 * Math.PI * i) / lobes
    strap(k, x, y, x + 0.082 * Math.cos(t), y + 0.082 * Math.sin(t), z, 0.019)
    if (lobes === 6)
      k.box(x + 0.052 * Math.cos(t), y + 0.052 * Math.sin(t), z, 0.021, 0.033, 0.034, iron, 0, 0, t)
  }
  k.cyl(x, y, z, 0.02, 0.02, 0.045, rim, 8, Math.PI / 2)
}

function girder(k: Kit, side: number) {
  const z = side * edge,
    face = z + side * 0.012
  const level = (i: number) => sections[i].north[1]
  const last = stations.length - 2
  for (let i = 1; i <= last; i++) {
    const x = stations[i],
      y = level(i)
    if (x === 0 || Math.abs(x) === end) {
      upright(k, x, y, z, false)
      k.box(x, y - 0.088, z, 0.161, 0.202, 0.101, iron)
    }
    if (i === last) break
    const u = stations[i + 1],
      v = level(i + 1)
    for (const h of [0.45, 0.58, 0.91]) k.rod(x, y + h, z, u, v + h, z, h > 0.8 ? 0.017 : 0.012, iron, 6)
    for (const h of [-0.013, -0.106]) strap(k, x, y + h, u, v + h, face, 0.017)
    for (const t of [0.25, 0.75])
      k.cyl(x + (u - x) * t, y + (v - y) * t - 0.06, face, 0.014, 0.014, 0.041, rim, 6, Math.PI / 2)
  }

  // The lower flange follows the shallow arch. Diamond openings grow
  // into diagonal braces and two roundels as it meets each bank.
  for (const sign of [-1, 1]) {
    let y = level((last + 1) / 2) - 0.183
    for (let i = 0; i < 5; i++) {
      const x = sign * 0.3 * i,
        u = x + sign * 0.3,
        v = y - (0.002 + i * 0.002)
      strap(k, x, y, u, v, face, 0.018)
      for (const h of [y + 0.006, y + 0.073])
        for (const d of [-1, 1]) strap(k, (x + u) / 2, h, (x + u) / 2 + d * 0.071, y + 0.037, face, 0.013)
      y = v
    }
    const low = (r: number) => y - (r - 1.5) * 0.128
    const high = (r: number) => {
      const x = r * sign
      const i = stations.findIndex((u) => u >= x)
      const t = (x - stations[i - 1]) / (stations[i] - stations[i - 1])
      return level(i - 1) + t * (level(i) - level(i - 1)) - 0.102
    }
    strap(k, sign * 1.5, y, sign * 2.91, low(2.91), face, 0.027)
    for (const r of [1.5, 1.88, 2.17, 2.39, 2.85]) strap(k, sign * r, low(r), sign * r, high(r), face, 0.025)
    strap(k, sign * 2.17, low(2.17), sign * 2.39, high(2.39), face, 0.02)
    for (const r of [2.5, 2.735]) rosette(k, sign * r, low(r) + 0.093, face)
  }
}

// Keep the stream's ripple shader and match the draped surface. Carry
// occlusion out to the shoulders with a soft 30 cm falloff at each lip.
function shade(k: Kit) {
  const wet = ([x, , z]: GroundPoint): P3 => [x, k.ground(x, z) - 0.021, z]
  const row = (s: number, light: number) =>
    [-2.7, 2.7].map((u): GroundPoint => {
      const [x, z] = at(u, s)
      return [x, light, z]
    })
  let [a, b] = row(-1.08, 1)
  for (const [c, d] of [row(-0.78, 0.12), row(0.78, 0.12), row(1.08, 1)]) {
    clipTerrainPolygon([a, c, d, b], (p, q, r) =>
      k.tri(wet(p), wet(q), wet(r), 'water:#3f4b38', undefined, [p[1], q[1], r[1]])
    )
    a = c
    b = d
  }
}

function deck(k: Kit) {
  shade(k)
  // Use the exact triangles and diagonal from the walking surface.
  for (const [
    i,
    {
      corners: [a, b, c, d],
    },
  ] of hobsonFloors.entries()) {
    const approach = i === 0 || i === hobsonFloors.length - 1
    const lower = ([x, y, z]: P3): P3 => [x, y - (approach ? 0.35 : 0.105), z]
    const l = lower(a),
      r = lower(b),
      t = lower(c),
      u = lower(d)
    const skin = approach ? 'stone:#ada798' : web
    k.tri(a, b, c, 'asphalt:#a6a39c')
    k.tri(a, c, d, 'asphalt:#a6a39c')
    k.tri(b, r, t, skin)
    k.tri(b, t, c, skin)
    k.tri(a, d, u, skin)
    k.tri(a, u, l, skin)
    k.tri(l, u, t, web)
    k.tri(l, t, r, web)
    if (approach) {
      const [p, q, m, n] = i ? [d, c, t, u] : [b, a, l, r]
      k.tri(p, q, m, skin)
      k.tri(p, m, n, skin)
    }
  }
  k.at(centre[0], 0, centre[1], yaw, () => {
    for (const sign of [-1, 1]) {
      // The bridge seats stop at the edges of the 5.4 m wet channel.
      const i = sign === 1 ? sections.length - 2 : 1
      const y = sections[i].north[1] - 0.105
      const slope = (y + 0.105 - sections[i - sign].north[1]) / (end - 2.65)
      k.box(sign * 3, y - 0.19, 0, 0.6, 0.36, 2.12, 'stone:#81796a')
      k.box(
        sign * 3,
        y - 0.3 * slope - 0.05,
        0,
        0.6,
        0.106,
        2.16,
        'honedStone:#958f84',
        0,
        0,
        sign * Math.atan(slope)
      )
      girder(k, sign)
    }
  })
}

// The lane railing has two slender bars and pointed standards.
function* lanes(k: Kit, line: Vec2[]) {
  let first = true
  yield* alongParts(k, line, 1.68, (size, _i, last) => {
    const x = size / 2
    absolute(k, () => {
      const left = k.ground(-x, 0),
        right = k.ground(x, 0)
      for (const h of laneBars) k.rod(-x, left + h, 0, x, right + h, 0, 0.017, rim, 8)
      if (!first && line === southRail) {
        // The stays fall into the verge, away from the public footway.
        k.rod(-x, left + 0.2, 0, -x, left + 0.14, -0.14, 0.022, iron, 6)
        k.rod(-x, left + 0.14, -0.14, -x, left - 0.065, -0.29, 0.022, iron, 6)
      }
    })
    if (!first) upright(k, -x, -0.055, 0, true)
    if (last) upright(k, x, -0.055, 0, true)
    first = false
  })
}

function* garden(k: Kit, line: Vec2[], brick: boolean) {
  let first = true
  yield* alongParts(k, line, 2.25, (size, _i, last) => {
    const n = Math.round(size / 0.091)
    if (brick) {
      k.box(0, 0.26, 0, size, 0.768, 0.241, wallBrick)
      k.box(0, 0.659, 0, size, 0.05, 0.265, 'mixedStock:#abab93:#7e7d70:0.8')
    }
    for (const h of [0.72, 1.56]) k.box(0, h, 0, size, 0.022, 0.028, rim)
    if (!brick) k.box(0, 0.125, 0, size, 0.025, 0.032, iron)
    for (let j = 0; j < n; j++) {
      const x = size * (j / n - 0.5)
      if (first && x + size / 2 < 0.31) continue
      const foot = brick ? 0.655 : j === 0 ? -0.09 : 0.047
      const w = j === 0 ? 0.04 : 0.016
      k.box(x, (foot + 1.695) / 2, 0, w, 1.695 - foot, w, iron)
    }
    if (last) k.box(size / 2, 0.81, 0, 0.056, 1.82, 0.056, iron)
    first = false
  })
}

export default {
  ribbon(k, way, index, { point, half }) {
    if (way.id === bridge) return absolute(k, () => deck(k))
    // Both private approaches run under the ironwork in the map. Leave
    // the shorter east segment entirely to the deck, and end the two
    // remaining ribbons exactly at the outside edges of the landings.
    if (index) return
    const lane = way.id === west
    const { south, north } = lane ? sections[0] : sections.at(-1)!
    const tie = ([x, , z]: P3): P3 => [x, 0.005, z]
    const a = lane ? tie(south) : point(0, -half, -0.021)
    const b = lane ? tie(north) : point(0, half, -0.021)
    const c = lane ? point(1, half, -0.026) : tie(north)
    const d = lane ? point(1, -half, -0.026) : tie(south)
    const finish = lane ? 'asphalt:#a6a39c' : 'pavement:#dbd6cb'
    k.tri(a, b, c, finish)
    k.tri(a, c, d, finish)
  },
  *paint(k) {
    yield* lanes(k, southRail)
    yield* lanes(k, northRail)
    rigid(k, k.ground(...pier), () =>
      k.at(pier[0], 0, pier[1], pierYaw, () => {
        k.box(0, 0.108, 0, 0.572, 0.42, 0.572, 'mixedStock:#b6b3bb:#848379:0.81')
        k.box(0, 1.025, 0, 0.555, 1.418, 0.555, pierBrick)
        k.box(0, 1.762, 0, 0.618, 0.057, 0.618, 'honedStone:#aaa598')
        k.box(0, 1.884, 0, 0.579, 0.187, 0.579, 'mixedStock:#adb1bb:#86877b:0.82')
        k.box(0, 1.984, 0, 0.585, 0.019, 0.585, 'stone:#bdb59c')
      })
    )
    yield
    yield* garden(k, wall, true)
    yield* garden(k, fence, false)
  },
} satisfies Place
