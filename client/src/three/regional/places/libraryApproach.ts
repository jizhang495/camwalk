import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafSprays, leafyShrub } from '../../plants'
import { length } from '../../streetPlan'
import { lamp } from '../libraryGrounds'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, hedge, pave, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { cycleRow } from '../stEdmundsCycles'
import {
  asphalt,
  cars,
  divisions,
  hedges,
  kerbs,
  lamps,
  lodgeTree,
  mouthLines,
  postHeight,
  posts,
  service,
  stands,
  tables,
  topiary,
  turf,
  vergeLamps,
  vergeTrees,
  walkwayLine,
  yardDivisions,
  yards,
  yellow,
} from './plans/libraryApproach'

// The drive of the University Library from West Road, its bays and car park.
// https://commons.wikimedia.org/wiki/File:Towards_the_University_Library_-_geograph.org.uk_-_7850245.jpg
// (15 August 2024: tall hedges, young trees, timber posts and worn yellow lines)
// https://commons.wikimedia.org/wiki/File:University_Library_car_park_-_geograph.org.uk_-_712500.jpg
// (22 February 2008: planes, rows of bays, the lawns and their kerbs)
// https://commons.wikimedia.org/wiki/File:Between_Clare_College_and_The_Library_-_geograph.org.uk_-_3922425.jpg
// (12 January 2014: the white line, the walkway on the library side, a beech hedge far off)
// https://commons.wikimedia.org/wiki/File:Cambridge_University_Library_-_geograph.org.uk_-_712521.jpg
// (22 February 2008: the clipped yew and the car park behind it)
// Estimates: the pitch of the bays, every car, the posts, the cycle hoops, the
// exact place of each lamp and tree, and the hedges round the lodge and 22 West Road.
const tarmac = 'asphalt:#a9a69f',
  grass = 'grass:#78a556',
  white = 'marking:#d3cfc3',
  gold = 'marking:#c7a548',
  stone = 'portland:#aaa79f'

/** Flat painted line. It lies on the asphalt over every change in grade. */
function stripe(k: Kit, a: Vec2, b: Vec2, wide: number, finish: string) {
  const long = length(a, b),
    n = Math.max(1, Math.round(long / 12))
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n
    k.box(
      a[0] + (b[0] - a[0]) * t,
      -0.008,
      a[1] + (b[1] - a[1]) * t,
      long / n + 0.01,
      0.006,
      wide,
      finish,
      0,
      Math.atan2(a[1] - b[1], b[0] - a[0])
    )
  }
}
function beside(line: Vec2[], out: number): Vec2[] {
  const n = (a: Vec2, b: Vec2): Vec2 => [(a[1] - b[1]) / length(a, b), (b[0] - a[0]) / length(a, b)]
  return line.map((p, i) => {
    const [u, v] = [n(line[i && i - 1], line[i || 1]), n(line[Math.min(i, line.length - 2)], line[i + 1] ?? p)]
    const scale = out / Math.max(0.5, 1 + u[0] * v[0] + u[1] * v[1])
    return [p[0] + (u[0] + v[0]) * scale, p[1] + (u[1] + v[1]) * scale]
  })
}

// Pairs of broken yellow traces beside the eastern kerb. Stagger the chips
// and leave scarcely any paint on the pale repair at the West Road end.
function wornLine(k: Kit, a: Vec2, b: Vec2, outer: boolean) {
  const random = rng(Math.round(91 * a[1]) + Number(outer))
  const x = (z: number) => a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1])
  for (let z = a[1]; z < b[1]; ) {
    const fresh = z < 85
    const repair = z > tables[0][0] - 0.5 && z < tables[0][1]
    const run = fresh ? 0.85 + random(3.1) : 0.09 + random(outer || repair ? 0.27 : 0.92)
    const end = Math.min(z + run, b[1])
    const width = fresh ? 0.026 : 0.005 + random(0.018)
    const l: P3 = [x(z) - width, -0.0045, z]
    const r: P3 = [x(z) + width * (0.5 + random(0.52)), -0.0045, z]
    const p: P3 = [x(end) - width * (0.47 + random(0.55)), -0.0045, end]
    const q: P3 = [x(end) + width, -0.0045, end]
    const paint = random() < 0.43 ? 'marking:#b39c59' : 'marking:#ceae51'
    k.tri(l, p, q, paint)
    k.tri(l, q, r, paint)
    z = end + 0.04 + random(fresh ? 0.39 : outer || repair ? 1.48 : 0.58)
  }
}

// The narrow, crooked reinstatement meets the patch on its north edge.
function repair(k: Kit, start: number) {
  pave(
    k,
    [
      [-593.57, start],
      [-593.43, 105.5],
      [-593.53, 103.2],
      [-593.32, 101.2],
      [-593.2, 100.74],
      [-593.18, 101.7],
      [-593.27, 103.16],
      [-593.09, 105.58],
      [-593.18, start],
    ],
    -0.008,
    'asphalt:#ccc7bb'
  )
}

// Vertical grain runs through the two recessed saw cuts. Round the head
// across its width, retaining the nearly square section below.
function post(k: Kit, [x, z]: Vec2) {
  const wood = 'weatheredOak:#a59a77'
  const cut = 'weatheredOak:#514335'
  const steps: [number, number, string][] = [
    [0.388, 0.06, wood],
    [0.392, 0.052, cut],
    [0.404, 0.052, cut],
    [0.409, 0.06, cut],
    [0.545, 0.06, wood],
    [0.55, 0.052, cut],
    [0.56, 0.052, cut],
    [0.565, 0.06, cut],
    [postHeight - 0.055, 0.06, wood],
    [postHeight - 0.027, 0.053, wood],
    [postHeight - 0.008, 0.034, wood],
    [postHeight, 0.013, wood],
  ]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, -0.026, () => {
      const ring = (y: number, w: number): P3[] => {
        const d = y > postHeight - 0.06 ? 0.06 : w
        return [
          [-w, y, d],
          [w, y, d],
          [w, y, -d],
          [-w, y, -d],
        ]
      }
      let a = ring(-0.08, 0.06)
      for (const [y, w, finish] of steps) {
        const b = ring(y, w)
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4
          const uv = (p: P3): Vec2 => [z + i * 0.13 + p[i % 2 ? 2 : 0], p[1]]
          k.tri(a[i], a[j], b[j], finish, [uv(a[i]), uv(a[j]), uv(b[j])])
          k.tri(a[i], b[j], b[i], finish, [uv(a[i]), uv(b[j]), uv(b[i])])
        }
        a = b
      }
      k.tri(a[0], a[1], a[2], '#9c9275')
      k.tri(a[0], a[2], a[3], '#9c9275')
    })
  )
}

function driveLamp(k: Kit, [x, z]: Vec2) {
  const steel = 'metal:#bcbdb6'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, -0.025, () => {
      k.cyl(0, 2.26, 0, 0.033, 0.061, 4.64, steel, 7)
      k.rod(0, 4.57, 0, 0.06, 4.67, 0, 0.032, steel, 6)
      k.rod(0.06, 4.67, 0, 0.72, 4.72, 0, 0.026, steel, 6)
      k.box(0.74, 4.728, 0, 0.34, 0.054, 0.15, steel, 0, 0, 0.07)
      k.box(0.74, 4.69, 0, 0.3, 0.022, 0.132, 'glass:#d5d7cd', 0, 0, 0.07)
    })
  )
}

function* ground(k: Kit) {
  for (const ring of turf) {
    pave(k, ring, -0.03, ring === turf[2] ? 'grass:#aeb668' : grass)
    yield
  }
  for (const ring of service) pave(k, ring, -0.026, tarmac)
  yield
  for (const ring of yards) pave(k, ring, -0.0135, tarmac)
  yield
  for (const ring of asphalt) {
    pave(k, ring, -0.0135, ring === asphalt[0] ? 'asphalt:#bfb6aa' : tarmac)
    yield
  }
  for (const [from, to] of tables) {
    const x = (z: number) => (z > 0 ? -594.35 + (z - 60) * 0.0235 : -596.2)
    const w = from > 0 ? 2.04 : 3.4
    pave(
      k,
      [
        [x(from) - w, from],
        [x(from) + w, from],
        [x(to) + w, to],
        [x(to) - w, to],
      ],
      from > 0 ? -0.008 : -0.0105,
      from > 0 ? 'aggregate:#a5a59d' : 'asphalt:#c9c3b8'
    )
    if (from > 0) repair(k, from)
  }
  yield
  terrain(k, () => {
    for (const { from, to } of [...divisions, ...yardDivisions]) stripe(k, from, to, 0.09, white)
    for (const line of mouthLines) stripe(k, line[0], line[1], 0.1, white)
    walkwayLine.slice(1).forEach((b, i) => stripe(k, walkwayLine[i], b, 0.14, white))
    for (const edge of yellow)
      for (const out of [0.28, 0.43]) {
        const line = beside(edge, out)
        line.slice(1).forEach((b, i) => {
          if (edge === yellow[0]) wornLine(k, line[i], b, out > 0.3)
          else stripe(k, line[i], b, 0.055, gold)
        })
      }
  })
  yield
  for (const line of kerbs) {
    along(k, line, 0.915, (size) => k.box(0, 0.005, 0, size - 0.01, 0.17, 0.14, stone))
    yield
  }
}

// The almost parallel cut faces run for 80 m. Tilt the shared 1.2 m leaf
// tile across the cut so that the same scan row cannot stripe the whole drive.
function driveHedge(k: Kit, line: Vec2[], height: number, depth: number, west: boolean) {
  const rand = rng(west ? 7850245 : 712500)
  const green = west ? '#aec780' : '#bbd27a'
  const { tints, light = 1 } = foliage(west ? '#758b46' : '#8ea14e')
  const finish = 'foliage:' + green
  const cut: P3[] = [
    [-0.44, 0, 0.64],
    [-0.49, 0.24, 0.96],
    [-0.5, 0.81, 1.07],
    [-0.48, 0.95, 1.04],
    [-0.41, 1, 1],
  ]
  const profile = cut.concat(cut.map(([u, v, shade]): P3 => [-u, v, shade]).reverse())
  const uv = (run: number, rise: number): Vec2 => [1.12 * run - 0.47 * rise, 0.47 * run + 1.12 * rise]
  const rings = profile.map(([u]) => beside(line, u * depth))
  const section = (i: number, t: number, run: number) => {
    const top = height - rand(0.108)
    const light = 0.87 + rand(0.22)
    let rise = 0
    const points: P3[] = []
    return profile.map(([, v, shade], j) => {
      const [a, b] = [rings[j][i], rings[j][i + 1]]
      const x = a[0] + t * (b[0] - a[0]) + rand(0.048) - 0.024
      const z = a[1] + t * (b[1] - a[1])
      const p: P3 = [x, k.ground(x, z) + (v ? v * top : -0.16), z]
      if (j) {
        const q = points[j - 1]
        rise += Math.hypot(x - q[0], p[1] - q[1], z - q[2])
      }
      points.push(p)
      return { p, tex: uv(run, rise), shade: shade * light }
    })
  }
  type Corner = ReturnType<typeof section>[number]
  const tri = (a: Corner, b: Corner, c: Corner) =>
    k.tri(a.p, b.p, c.p, finish, [a.tex, b.tex, c.tex], [a.shade, b.shade, c.shade])
  const end = (ring: Corner[], reverse: boolean) => {
    const cap = ring.map((p, i) => ({ ...p, tex: uv(profile[i][0] * depth, profile[i][1] * height) }))
    for (let j = 2; j < cap.length; j++) {
      if (reverse) tri(cap[0], cap[j], cap[j - 1])
      else tri(cap[0], cap[j - 1], cap[j])
    }
  }

  absolute(k, () => {
    let run = 0
    let a = section(0, 0, 0)
    end(a, true)
    for (let i = 0; i + 1 < line.length; i++) {
      const distance = length(line[i], line[i + 1])
      const count = Math.ceil(distance / 1.75)
      const step = distance / count
      for (let n = 1; n <= count; n++) {
        run += step
        const b = section(i, n / count, run)
        for (let j = 1; j < a.length; j++) {
          tri(a[j - 1], b[j], b[j - 1])
          tri(a[j - 1], a[j], b[j])
        }
        // Small tips on the shoulder and the inward face, where a few
        // shoots are left after clipping. Keep clear of the west lamps.
        for (let m = 0; m < Math.round(step * 9); m++) {
          const high = m % 3 === 0
          const j = high ? 3 : Math.floor(rand(3))
          const near = west ? j : a.length - 1 - j
          const far = near + (west ? 1 : -1)
          const t = rand(),
            s = rand()
          const at = (d: number) => {
            const p = a[near].p[d] + t * (b[near].p[d] - a[near].p[d])
            const q = a[far].p[d] + t * (b[far].p[d] - a[far].p[d])
            return p + s * (q - p)
          }
          const x = at(0),
            y = at(1),
            z = at(2)
          const up = high ? 0.07 + rand(0.11) : 0.2 - rand(0.29)
          const out = (west ? 1 : -1) * (0.035 + rand(0.06))
          const lean = rand(0.34) - 0.17
          leafCard(
            k,
            (u, v) => [x + out * v, y + up * v - lean * u * 0.24, z + lean * v + up * u * 0.24],
            tints[m % 4],
            [0.79 * light, 1.15 * light]
          )
        }
        a = b
      }
    }
    end(a, false)
  })
}

// First returns peak just north of the stem, with a long high shoulder
// west and a much lower limb over the drive. Heights above ground in metres.
// The parting of the boughs is estimated from the August view.
function lowerCrown(k: Kit) {
  const [x, z, height] = lodgeTree
  const rand = rng(7850245)
  const heads = [
    // dx, dz, top, radius
    [-0.4, -2, height, 4.3],
    [-3.9, -3.7, 14.7, 3.35],
    [-6.4, -1, 12.2, 2.9],
    [-2.9, 2.3, 14.7, 3.15],
    [1.8, 2, 15.1, 3.5],
    [3.9, -3, 14, 2.7],
    [4.2, 3.1, 12.6, 2.53],
    [6, 0.5, 9.25, 2.22],
    [-0.5, 5.5, 12.6, 3.3],
    [-4.3, 3.4, 10.6, 2.9],
  ]
  rigid(k, k.ground(x, z), () => {
    for (const [dx, dz, top, radius] of heads) {
      const leaves = foliage(top > 13 ? '#788854' : '#637546')
      const mid = top - radius
      k.rod(x, mid * 0.75, z, x + dx, mid, z + dz, 0.084, '#4d483b', 5)
      if (radius >= 3.15) k.ball(x + dx, mid, z + dz, 0.64 * radius, 0.71 * radius, 0.58 * radius, leaves.core)
      leafSprays(k, [x + dx, mid, z + dz], radius, leaves, rand)
    }
  })
}

// A few basal shoots beside the young standards. The nearest stem is
// a metre from the western edge of the separate 1.64 m footway.
function shoots(k: Kit, [x, z]: Vec2) {
  const rand = rng(Math.round(33 * z))
  const { tints, light = 1 } = foliage('#58793a')
  rigid(k, k.ground(x, z), () => {
    for (let j = 0; j < 4; j++) {
      const height = 0.64 + rand(1.42)
      const dx = 0.1 - rand(0.32)
      const dz = (j % 2 ? -1 : 1) * (0.06 + rand(0.24))
      k.rod(x, -0.06, z, x + dx, height, z + dz, 0.013, '#574934', 4)
      for (let i = 0; i < 32; i++) {
        const t = (i + rand()) / 32
        const a = i * 2.4 + rand(0.92)
        const c = Math.cos(a),
          s = Math.sin(a)
        const reach = 0.15 + rand(0.19)
        const rise = rand(0.45) - 0.09
        leafCard(
          k,
          (u, v) => [
            x + dx * t + reach * (c * v - s * u * 0.21),
            0.07 + height * t + rise * v + 0.05 * u,
            z + dz * t + reach * (s * v + c * u * 0.21),
          ],
          tints[i % 4],
          [0.74 * light, 1.05 * light]
        )
      }
    }
  })
}

function* planting(k: Kit) {
  for (const { name, line, height, depth, kind } of hedges) {
    if (kind === 'garden') hedge(k, line, height, depth, '#4d6b39')
    else if (kind === 'hornbeam') {
      driveHedge(k, line, height, depth, name === 'west')
    } else {
      const open = name === 'lawn-west' ? [...line].reverse() : line
      thicket(k, open, depth * 0.9, height * 0.97, {
        core: ['#7f8f4b', '#8b8a50'],
        tints: ['#d2da98', '#c0ca88', '#dccb90', '#b2c280'],
        rough: 0.045,
        sprays: 11,
        size: 0.34,
      })
    }
    yield
  }
  lowerCrown(k)
  yield
  for (const [x, z] of vergeTrees) {
    if (z >= 78) shoots(k, [x, z])
    yield
  }
  // Disperse the little tufts over the worn margins rather than bunching
  // them in dark rings around every post.
  const rand = rng(131)
  const tuft = (x: number, z: number) =>
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, -0.03, z], 0.054 + rand(0.054), 0.16, rand() < 0.55 ? '#bea967' : '#92a957', {
        seed: rand(6),
        cards: 3,
        light: 1.3,
      })
    )
  for (const [x, z] of posts) for (let i = 0; i < 5; i++) tuft(x + 0.08 + rand(0.58), z - 1.2 + rand(2.4))
  for (let z = 60; z < 126; z += 0.3 + rand(0.87)) {
    const edge = z < 100 ? -596.75 + (z - 60) * 0.025 : -595.75 + ((z - 100) * 1.05) / 31.6
    tuft(edge - 0.12 - rand(0.49), z)
  }
  yield
  const { at, height, width } = topiary
  rigid(k, k.ground(at[0], at[1]), () =>
    leafyShrub(k, [at[0], -0.05, at[1]], width, height, foliage('#3c4d26'), {
      seed: 2,
      sides: 14,
      size: 0.36,
      cards: 1100,
    })
  )
  yield
}

function* paint(k: Kit) {
  yield* ground(k)
  yield* planting(k)
  for (const car of cars) {
    terrain(k, () => parkedCar(k, car))
    yield
  }
  terrain(k, () => {
    for (const at of lamps) lamp(k, at)
  })
  for (const at of vergeLamps) driveLamp(k, at)
  for (const at of posts) post(k, at)
  yield
  for (const { from, to, n } of stands) {
    const x = (from[0] + to[0]) / 2
    cycleRow(k, x, from[1], to[1], (to[1] - from[1]) / n, (i) => [1, 0, 2, 1, 0, 0, 1, 2, 0][i % 9])
    yield
  }
}
export default { paint } satisfies Place
