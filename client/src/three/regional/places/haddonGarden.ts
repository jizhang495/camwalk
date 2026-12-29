import { Vector3 } from 'three'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave, sheet, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { frameAt } from '../solidSpans'
import plan, { dial, lawn, yaw } from './plans/haddonGarden'

// Downing Site, Geograph 6885212 (see plan). Estimate the hidden foot
// from the flared neck and the octagonal table. All heights are local.
function pedestal(k: Kit) {
  // Use the same fine grain as honedStone with its colour scan retained.
  // Height, radius and weathering under the overhang and around the collar.
  const turn = (profile: P3[], sides: number, finish: string) => {
    const side = (i: number) => {
      const a = ((i + 0.5) * 2 * Math.PI) / sides
      return profile.map(([y, r, light]) => {
        const p: P3 = [r * Math.sin(a), y, r * Math.cos(a)]
        const stain = 1 + 0.13 * Math.sin(7 * a + y * 12) + 0.08 * Math.sin(11 * a - y * 4)
        return { p, light: stain * light }
      })
    }
    let left = side(0)
    for (let i = 1; i <= sides; i++) {
      const right = side(i)
      for (let j = 1; j < profile.length; j++) {
        const a = left[j - 1],
          b = right[j - 1],
          c = right[j],
          d = left[j]
        // Planar UVs on the table and a complete wrap on the stem.
        const uv = ({ p: [x, y, z] }: typeof a, t: number): Vec2 =>
          a.p[1] === c.p[1] ? [x, -z] : [(t * 2) / sides, y]
        k.tri(a.p, b.p, c.p, finish, [uv(a, i - 1), uv(b, i), uv(c, i)], [a.light, b.light, c.light])
        k.tri(a.p, c.p, d.p, finish, [uv(a, i - 1), uv(c, i), uv(d, i - 1)], [a.light, c.light, d.light])
      }
      left = right
    }
  }
  turn(
    [
      [-0.09, 0.33, 0.43],
      [0.11, 0.33, 0.79],
      [0.15, 0.28, 0.88],
      [0.21, 0.28, 1],
      [0.31, 0.23, 1],
      [0.58, 0.2, 1.1],
      [0.76, 0.18, 0.89],
      [0.82, 0.183, 0.66],
      [0.86, 0.2, 0.6],
      [0.91, 0.26, 0.9],
      [0.926, 0.255, 0.4],
      [0.95, 0.3, 0.74],
      [0.98, 0.332, 0.97],
      [1.015, 0.353, 0.79],
      [1.05, 0.36, 0.41],
    ],
    24,
    'plaster:#b7b294'
  )
  turn(
    [
      [1.048, 0.35, 0.55],
      [1.048, 0.403, 0.72],
      [1.056, 0.416, 0.96],
      [1.104, 0.411, 1],
      [1.112, 0.398, 1.17],
      [1.112, 0.229, 1.02],
      [1.112, 0.146, 0.35],
    ],
    8,
    'plaster:#d7d4c8'
  )
  k.cyl(0, 1.125, 0, 0.146, 0.16, 0.028, 'plaster:#68624d', 8)
}

// Express the polar axis and east in the lawn frame. The hour planes
// turn 15 degrees about that axis. The original inscriptions are illegible.
const latitude = (52.2 * Math.PI) / 180
const pole = new Vector3(
  Math.sin(yaw) * Math.cos(latitude),
  Math.sin(latitude),
  -Math.cos(yaw) * Math.cos(latitude)
)
const east = new Vector3(Math.cos(yaw), 0, Math.sin(yaw))
const radius = 0.264
const half = radius / (1 + Math.SQRT2)
const patina = 'enamel:#9de4cd'
const vertex = ({ x, y, z }: Vector3): P3 => [x, y, z]

function gnomon(k: Kit, [a, b, c]: P3[]) {
  const centre = new Vector3(...a).lerp(new Vector3(...c), 0.5)
  const u = new Vector3(...b).sub(new Vector3(...a)).normalize()
  const v = new Vector3(...c).sub(new Vector3(...b)).normalize()
  const normal = u.clone().cross(v)
  const axis = pole.clone().multiplyScalar(normal.dot(pole) < 0 ? -1 : 1)
  const along = axis.clone().projectOnPlane(normal).normalize()
  const foot = centre.clone().addScaledVector(along, -0.074)
  const ink = foot.clone().addScaledVector(normal, 0.001)
  for (let i = 0; i < 12; i++) {
    const line = normal
      .clone()
      .cross(east.clone().applyAxisAngle(pole, (i * Math.PI) / 12))
      .normalize()
    if (line.dot(along) < 0) line.negate()
    const edge = (side: Vector3) => {
      const d = line.dot(side)
      return d ? ((half - 0.008) * Math.sign(d) + 0.074 * along.dot(side)) / d : Infinity
    }
    const end = Math.min(edge(u), edge(v))
    const width = normal.clone().cross(line)
    const at = (t: number, w: number) => vertex(ink.clone().addScaledVector(line, t).addScaledVector(width, w))
    k.tri(at(0.011, 0), at(end, -0.002), at(end, 0.002), '#292821')
  }

  // The triangular vanes have a small opening below their sloping edge.
  // The long edge points along the pole whichever side faces out.
  const tip = foot.clone().addScaledVector(axis, 0.212)
  const base = foot.clone().addScaledVector(along, 0.151)
  const outer = [foot, base, tip]
  const inside = foot
    .clone()
    .add(base)
    .add(tip)
    .multiplyScalar(1 / 3)
  const inner = outer.map((p) => inside.clone().lerp(p, 0.23))
  // Give the verdigris a visible edge on the blades seen nearly end-on.
  const side = along.clone().cross(normal)
  const front = (p: Vector3) => vertex(p.clone().addScaledVector(side, 0.006))
  const back = (p: Vector3) => vertex(p.clone().addScaledVector(side, -0.006))
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3
    const strip = [outer[i], outer[j], inner[j], inner[i]]
    sheet(k, strip.map(front), patina)
    sheet(k, strip.map(back).reverse(), patina)
    sheet(k, [front(outer[j]), front(outer[i]), back(outer[i]), back(outer[j])], 'enamel:#cdf1d9')
    sheet(k, [front(inner[i]), front(inner[j]), back(inner[j]), back(inner[i])], patina)
  }
  k.rod(...vertex(foot), ...vertex(tip), 0.007, 'enamel:#c7efdb', 6)
  k.rod(...vertex(foot), ...vertex(base), 0.007, patina, 6)
}

// Approximate the cut stone by a belt of eight squares, with alternating
// square and triangular shoulders. Repeat the visible cut on the far side.
function sundial(k: Kit) {
  // Each worn edge meets the next facet on the same reduced solid. Keep
  // the face itself on the original plane for the engraved lines and vanes.
  const facet = (points: P3[]) => {
    const corners = points.map((p) => new Vector3(...p))
    const centre = corners.reduce((sum, p) => sum.add(p), new Vector3()).divideScalar(corners.length)
    const u = corners[1].clone().sub(corners[0]).normalize()
    const v = corners[2].clone().sub(corners[0]).projectOnPlane(u).normalize()
    const rim = corners.map((p) => vertex(p.clone().multiplyScalar(0.988)))
    const inset = corners.map((p) => p.clone().lerp(centre, 0.06))
    const uv = (p: Vector3): Vec2 => [p.dot(u) + centre.z, p.dot(v) + centre.x]
    const wear = (p: Vector3) => 0.92 + 0.21 * Math.sin(39 * p.x + 54 * p.y - 23 * p.z)
    for (let i = 0; i < corners.length; i++) {
      const j = (i + 1) % corners.length
      const a = inset[i],
        b = inset[j]
      sheet(k, [rim[i], rim[j], vertex(b), vertex(a)], 'plaster:#a29d8b')
      k.tri(
        vertex(centre),
        vertex(a),
        vertex(b),
        'plaster:#888478',
        [uv(centre), uv(a), uv(b)],
        [wear(centre), wear(a), wear(b)]
      )
    }
  }
  const a = half,
    r = radius
  const belt: Vec2[] = [
    [-a, r],
    [a, r],
    [r, a],
    [r, -a],
    [a, -r],
    [-a, -r],
    [-r, -a],
    [-r, a],
  ]
  const ring = (level: number) => belt.map(([x, z]): P3 => [x, level, z])
  const crown = (level: number) => belt.map(([x, z]): P3 => [Math.sign(x) * a, level, Math.sign(z) * a])
  const bottom = ring(-a),
    top = ring(a),
    cap = crown(r),
    foot = crown(-r)
  const square = (points: P3[]) => {
    facet(points)
    gnomon(k, points)
  }
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    square([bottom[i], bottom[j], top[j], top[i]])
    if (i % 2) facet([top[i], top[j], cap[i]])
    else square([top[i], top[j], cap[j], cap[i]])
    facet(i % 2 ? [bottom[i], foot[i], bottom[j]] : [bottom[i], foot[i], foot[j], bottom[j]])
  }
  square([cap[0], cap[2], cap[4], cap[6]])
  facet([foot[6], foot[4], foot[2], foot[0]])
}

// The plaza and core lawns already meet at this edge. Only the two
// courses of setts and the small pad under the bench and bin are missing.
function edging(k: Kit) {
  const edge = frameAt([277.58, 133.37], Math.atan2(-19.41, 8.73))
  const d = Math.hypot(8.73, 19.41)
  pave(k, [edge(0, 0), edge(d, 0), edge(d, -0.28), edge(0, -0.28)], -0.028, 'setts:#dec5ac', ([x, z]) => [
    ((x - 277.58) * 8.73 + (z - 133.37) * 19.41) / d,
    ((x - 277.58) * 19.41 - (z - 133.37) * 8.73) / d,
  ])
  pave(k, [lawn(12.28, 2.26), lawn(15.93, 2.26), lawn(15.93, 3.18), lawn(12.28, 3.18)], -0.019, 'flags:#cabdaa')
}

export default {
  *paint(k) {
    const [x, z] = dial
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        pedestal(k)
        k.at(0, 1.138 + radius, 0, 0, () => sundial(k))
      })
    )
    yield
    edging(k)
    const [, line, depth, high] = plan.walls[0]
    thicket(k, line, depth, high - 0.06, {
      rough: 0.027,
      sprays: 34,
      size: 0.23,
      core: ['#647b37', '#567541', '#587638'],
      tints: ['#a6c47d', '#8fbb73', '#b8ca73'],
    })
    yield
    // Leafy clumps stand above the cut behind the seat. Keep the mapped
    // broadleaf n1448453403 and the existing bench and litter bin.
    for (const [u, height, tint] of [
      [10.6, 1.77, '#5a7946'],
      [12, 2.02, '#8a7046'],
      [13.1, 1.72, '#62803b'],
    ] as const) {
      const [a, b] = lawn(u, 0.82)
      rigid(k, k.ground(a, b), () => leafyShrub(k, [a, 0, b], 1.36, height, foliage(tint), { seed: u }))
    }
  },
} satisfies Place
