import { rng } from '../../../art/pixel'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import { streetPlate } from '../avalonWay'
import { signal } from '../coleridgeRoadParts'
import { raisedFootway } from '../footways'
import { bollard, cycle } from '../madingleyFurniture'
import { beside, stripe } from '../madingleyRoad'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { gardenWall, hedge, lampColumn, pave, type P3 } from '../placeParts'
import { footWidth } from '../roadSection'
import { strip, thicket } from '../ruralParts'
import { stand } from '../yardParts'
import plan, {
  cabinet,
  east,
  islands,
  lamps,
  markers,
  plate,
  road,
  roundel,
  signals,
  stumps,
  vergePosts,
} from './plans/magRoadside'

// Queen’s Road looking up Madingley Road, Mr Addlepated, 14 April 2008.
// Keep the college piers, wall and roundel already in Westminster.
// Use the slimmer modern yellow signs visible from Queen’s Road in 2023.
// https://www.geograph.org.uk/photo/784836
// https://www.geograph.org.uk/photo/7513258
// The Cambourne to Cambridge engineering assessment (July 2025),
// §§2.11.12–13, still records the staggered crossing, the eastbound
// cycle box and the Westminster access. Estimate the paint and islands
// within the mapped carriageway, without moving either traffic track.
const { at, yaw } = road
const white = 'marking:#cbc8b9'
const tarmac = 'asphalt:#aaa6a0'
const grass = 'grass:#809655'

function markings(k: Kit) {
  terrain(k, () => {
    for (const [a, b] of [
      [18, 44],
      [66, 92],
      [126, 146.25],
      [146.25, 188.5],
    ])
      stripe(k, [at(a, 0), at(b, 0)], 0, 0.108, white, 2, 3)
    // Approaches to the staggered pedestrian crossing. Break the paint
    // at the Westminster entrance and stop each lane on its own side.
    for (const side of [-1, 1]) {
      const stop = side < 0 ? 49.1 : 60.8
      stripe(k, [at(stop, side * 0.65), at(stop, side * 3.88)], 0, 0.19, white)
      const points = Array.from({ length: 9 }, (_, i) =>
        at(stop + side * (1 + 2 * i), side * (i % 2 ? 3.23 : 3.66))
      )
      stripe(k, points, 0, 0.09, white)
      for (const s of [54.1, 56.2]) stripe(k, [at(s, 0.1 * side), at(s, 3.9 * side)], 0, 0.1, white, 0.12, 0.5)
    }
    // Front and rear stop lines of the advanced cycle box.
    for (const s of [119.8, 124.1]) stripe(k, [at(s, 0.62), at(s, 3.9)], 0, 0.2, white)
    cycle(k, ...at(122, 2.2), east(122) + Math.PI)
    stripe(k, [at(124.3, 2.88), at(146.25, 2.88), at(166.4, 2.88)], 0, 0.1, white, 1.2, 2.2)
    stripe(k, [at(95, -3.9), at(95, -0.1)], 0, 0.2, white)
    // The two yellow lines continue towards the fork of the cycle track.
    // David Dixon, 1 August 2013, https://www.geograph.org.uk/photo/3681349
    for (const r of [3.55, 3.72]) stripe(k, [at(167, r), at(187.1, r)], 0, 0.076, 'marking:#c6b365')
  })
}

function refuge(k: Kit, a: number, b: number) {
  // Low stone rim, like the island in Northampton Street. Inset the
  // aggregate without changing the ground beneath the crossing.
  const ring = (inset: number) =>
    [a + 0.5, b - 0.5].flatMap((s, i) =>
      Array.from({ length: 7 }, (_, j) => {
        const theta = (j * Math.PI) / 6
        const r = (i ? 1 : -1) * (0.5 - inset)
        return at(s + r * Math.sin(theta), r * Math.cos(theta))
      })
    )
  pave(k, ring(0), 0.01, 'stone:#b3aea1')
  pave(k, ring(0.12), 0.019, 'aggregate:#9b988b')
}

// The high crowns in the summer view are joined by a lower spreading
// limb from the east corner. Its two forks reach out over the footway.
function overhang(k: Kit) {
  const random = rng(6535782)
  const leaves = foliage('#6d8949')
  rigid(k, k.ground(-467.1, -730.2), () => {
    function bough(a: P3, b: P3, r: number, spread: number) {
      k.rod(...a, ...b, r, '#4d463a', 6)
      leafSprays(k, b, spread, leaves, random, Math.round(95 * spread))
    }
    const fork: P3 = [-470.9, 5.75, -728.4]
    const high: P3 = [-473.8, 6.8, -725.7]
    const west: P3 = [-475.5, 7.35, -729]
    bough([-467.1, 4.24, -730.2], fork, 0.16, 1.6)
    bough(fork, high, 0.098, 2.06)
    bough(high, [-474.8, 7.75, -724.1], 0.048, 2.3)
    bough(high, [-476.6, 7.63, -725.5], 0.05, 2.36)
    bough(fork, west, 0.098, 2.44)
    bough(west, [-478.2, 7.46, -728.5], 0.069, 2.35)
    bough(west, [-476.4, 6.8, -731.4], 0.051, 2.04)
  })
}

function* boundaries(k: Kit) {
  for (const [name, line, depth, height] of plan.walls) {
    if (depth > 2) {
      thicket(k, name === 'lucy' ? [...line].reverse() : line, depth, height, {
        rough: 0.13,
        sprays: 3.5,
        size: 1.05,
        core: ['#55783e', '#618345', '#6a9049'],
      })
    } else if (name === 'south') {
      thicket(k, line, depth, height, {
        rough: 0.08,
        sprays: 1.6,
        size: 0.65,
        core: ['#577749', '#628154', '#536e42'],
      })
    } else if (name === 'north') hedge(k, line, height, depth, '#729258')
    else {
      const corner = name === 'corner'
      gardenWall(k, line, height, corner ? 'stock:#c8a483' : 'brick:#895948', 'stone:#c6b8a1', depth)
      // Bring the dark ivy over the buff corner at the junction, keeping
      // the brick visible below and the stems behind the wall.
      const step = beside(line)
      const ivy = line.map((_, i) => step(i, 0.82)).reverse()
      thicket(k, ivy, 1.45, corner ? 3.35 : 2.7, {
        rough: 0.13,
        sprays: 2.5,
        size: 0.8,
        core: ['#526e3f', '#426338', '#517448'],
      })
    }
    yield
  }
}

function furniture(k: Kit) {
  for (const [s, r] of lamps) lampColumn(k, ...at(s, r), yaw(s) + (r > 0 ? Math.PI : 0), 8.4, 'metal:#a1a69f')
  for (const [s, r] of vergePosts)
    stand(k, at(s, r), east(s), () => {
      k.cyl(0, 0.43, 0, 0.062, 0.074, 1.08, 'matte:#292b2c', 8)
      k.cyl(0, 0.58, 0, 0.068, 0.071, 0.45, 'enamel:#e5e3d9', 8)
      k.box(0, 0.884, 0.063, 0.08, 0.105, 0.012, 'enamel:#ae4731')
      k.box(0, 0.884, -0.063, 0.08, 0.105, 0.012, 'enamel:#efeadf')
    })
  for (const [s, r] of stumps) stand(k, at(s, r), yaw(s), () => k.box(0, 0.27, 0, 0.13, 0.8, 0.13, '#736c5c'))
  stand(k, cabinet, yaw(108), () => {
    k.box(0, 0.48, 0, 1.18, 1.12, 0.46, 'metal:#4f5f49')
    k.box(0, 1.04, 0, 1.21, 0.05, 0.49, 'metal:#455342')
    k.box(0, 0.54, 0.232, 0.013, 0.92, 0.007, '#333e33')
    for (const x of [-0.05, 0.05]) k.box(x, 0.58, 0.24, 0.03, 0.11, 0.03, 'metal:#8b8b7e')
  })
  streetPlate(k, plate, east(19), 'MADINGLEY ROAD')
  // Back of the blue mini-roundabout sign beside Westminster's gate.
  stand(k, roundel, east(10.6) + Math.PI, () => {
    k.cyl(0, 1.32, 0, 0.038, 0.04, 2.82, 'metal:#898b87', 8)
    k.cyl(0, 2.56, 0.055, 0.29, 0.29, 0.047, 'metal:#b2b3ab', 18, Math.PI / 2)
    k.cyl(0, 2.56, 0.081, 0.272, 0.272, 0.012, 'enamel:#285d95', 18, Math.PI / 2)
    for (let j = 0; j < 3; j++) {
      const a = (2 * j * Math.PI) / 3
      const p = (t: number, r: number): P3 => [Math.cos(a - t) * r, 2.56 + Math.sin(a - t) * r, 0.09]
      for (let i = 0; i < 5; i++) k.rod(...p(i * 0.23, 0.175), ...p((i + 1) * 0.23, 0.175), 0.013, white, 4)
      k.tri(p(1.1, 0.123), p(1.7, 0.17), p(1.1, 0.216), white)
    }
  })
}

export default {
  ribbon(k, f, i, section) {
    streetParking(k, f.id, i)
    const { half } = section
    strip(k, section, -half, half, 'asphalt:#c6c1b7', -0.009)
    // Keep both walking levels and all dropped kerbs. South of the road
    // w1539078378 already draws the separate asphalt path behind the verge.
    const back = -half - footWidth(f)
    const start = section.point(0, back, 0)[0]
    const end = section.point(1, back, 0)[0]
    const verges = [
      [-408, -436],
      [-444, -478],
      [-492, -570],
    ]
    const fraction = (x: number) => (x - start) / (end - start)
    const edges = [...verges.flat(), -499, -556].map(fraction).filter((t) => t > 0 && t < 1)
    const turf = (x: number) => verges.some(([a, b]) => x < a && x > b)
    // On the wide verge the bank falls back down from the raised strip
    // towards the path. Narrow it at each end to meet the dropped paving.
    const toe = ([x, y]: P3) =>
      section.point(
        fraction(x),
        back - Math.max(0, Math.min(1.28, (y + 0.015) * 16, (-x - 492) * 0.3, (x + 562) * 0.3)),
        -0.105
      )
    for (const side of [-1, 1]) {
      raisedFootway(f, i, side, side < 0 ? { ...section, bends: edges } : section, {
        tri(a, b, c, finish, uv) {
          if (!finish.startsWith('pavement:') && finish !== tarmac) return k.tri(a, b, c, finish, uv)
          const x = (a[0] + b[0] + c[0]) / 3
          k.tri(a, b, c, side < 0 && turf(x) ? grass : tarmac)
        },
        groundWall(a, b, c, d, finish, along) {
          const x = (a[0] + d[0]) / 2
          if (side < 0 && x < -492 && a[1] > b[1] && d[1] > c[1] && Math.max(a[1], d[1]) > 0) {
            const left = toe(a),
              right = toe(d)
            k.tri(left, a, d, grass)
            k.tri(left, d, right, grass)
          } else k.groundWall(a, b, c, d, side < 0 && a[1] > 0 && d[1] > 0 && turf(x) ? grass : finish, along)
        },
      })
    }
  },
  *paint(k) {
    yield* boundaries(k)
    overhang(k)
    yield
    markings(k)
    yield
    // Infill behind the paving at the Westminster gate and the crossing.
    pave(k, [at(59, 5.74), at(65.4, 5.74), at(65.4, 8.6), at(59, 8.6)], -0.018, tarmac)
    pave(k, [at(53, -5.7), at(57.3, -5.7), at(57.3, -8), at(53, -8)], -0.018, tarmac)
    // The dark collar of bare soil under the verge tree.
    pave(
      k,
      Array.from({ length: 13 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 13,
          r = 0.86 + 0.16 * Math.sin(i * 2.6)
        return [-522.4 + 1.25 * r * Math.cos(a), -731.7 + r * Math.sin(a)]
      }),
      -0.051,
      'aggregate:#89775b'
    )
    for (const [a, b] of islands) refuge(k, a, b)
    terrain(k, () => {
      for (const s of markers) bollard(k, ...at(s, 0), east(s))
    })
    yield
    for (const [s, r, front] of signals) {
      const angle = east(s) + (front ? 0 : Math.PI)
      signal(k, at(s, r), [angle], true)
      stand(k, at(s, r), angle, () => k.box(0, 3.05, 0.081, 0.49, 1.15, 0.02, '#27282a'))
    }
    furniture(k)
  },
} satisfies Place
