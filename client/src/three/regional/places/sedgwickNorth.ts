import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { climber } from '../defrevilleParts'
import { coat, type Point } from '../homeFinish'
import { homePlans, toWorld } from '../homePlan'
import { kerbside, walk, type Kerbside } from '../kerbside'
import { parkedCar } from '../parking'
import { gardenWall, hedge, lampColumn, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import {
  bays,
  bins,
  bushes,
  cars,
  east,
  fronts,
  golden,
  hump,
  kerbAt,
  lamps,
  long,
  on,
  passages,
  pipe,
  plate,
  poles,
  sign,
  west,
  yards,
  type Edge,
} from './plans/sedgwickNorth'

// The surface of Sedgwick Street north of Wetenhall Road and what stands on it, after
// https://www.geograph.org.uk/photo/6247704 (26 August 2019): tarmac pavements with
// low kerbs, cars on the road inside white marks, a hump with two white triangles,
// lamps and poles at the back of the pavement, blue plates before 136, wheeled bins,
// the name plate at the corner and the green pipe beside 133.
// Estimated: places along the street within about 3 m and further south within 8 m,
// the marks and cars south of 128, and what closes the gaps between the homes.
const way = 'w132619141'
const pale = 'marking:#d3d1c8',
  steel = 'metal:#8d9292',
  ink = '#f3f4f4',
  blue = '#1f5fae'
const side = (edge: Edge, open?: Vec2[]): Kerbside => ({
  line: edge.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open,
  drives: [],
})
// Wetenhall Road leaves no kerb.
const right = side(west, [[108.9, long + 1]]),
  left = side(east)

/** Strip along the road between two offsets from the mapped line. */
function mark(k: Kit, from: number, to: number, a: number, b: number, finish = pale, y = -0.003) {
  const f = region.roads.find((road) => road.id === way)!,
    section = roadSection(f, 0)
  strip(k, section, [a, a], [b, b], finish, y, from / section.d, to / section.d)
}

function marks(k: Kit) {
  for (const [which, from, to] of bays) {
    const edge = which > 0 ? west : east
    const r = (s: number) => which * (kerbAt(edge, s) - 2.05)
    for (let s = from; s < to - 0.5; s += 2) mark(k, s, s + 0.95, r(s) - 0.035, r(s) + 0.035)
    // A line across each end.
    for (const s of [from, to]) {
      const [a, b] = [r(s), which * (kerbAt(edge, s) - 0.15)].sort((p, q) => p - q)
      mark(k, s - 0.035, s + 0.035, a, b)
    }
  }
  const [s0, s1] = hump.s
  mark(k, s0, s1, -2.6, 2.75, 'asphalt:#b3a49a', 0.002)
  // Each triangle points the way the traffic goes, which keeps to the left.
  for (const r of hump.arrows) {
    const [tip, foot] = r < 0 ? [s1 - 0.35, s0 + 0.35] : [s0 + 0.35, s1 - 0.35]
    const ring = [on(tip, r), on(foot, r - 0.42), on(foot, r + 0.42)]
    k.convexGround(r < 0 ? ring : ring.reverse(), 0.008, pale)
  }
}

/** Telegraph pole with a wire to the eaves of the homes nearest to it. */
function telegraph(k: Kit, index: number) {
  const [x, z] = on(...poles[index]),
    tall = 8.9,
    ring = 8.4,
    iron = '#33363a'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.4 + index, () => {
      k.cyl(0, tall / 2 - 0.1, 0, 0.1, 0.145, tall + 0.2, '#6d5f4f', 10)
      k.cyl(0, tall + 0.02, 0, 0.105, 0.11, 0.05, iron, 10)
      k.cyl(0, ring, 0, 0.18, 0.18, 0.04, iron, 12)
      k.box(0.02, 1.7, -0.14, 0.12, 0.09, 0.02, '#d9d7cf')
      for (let j = 0; j < 10; j++)
        k.rod(0, 3.1 + j * 0.44, 0, j % 2 ? 0.27 : -0.27, 3.1 + j * 0.44, 0, 0.011, iron, 5)
    })
  )
  const reach = 27,
    high = terrainHeight(x, z) + ring
  absolute(k, () => {
    for (const p of homePlans.near({ west: x - reach, east: x + reach, north: z - reach, south: z + reach })) {
      if (p.way.id !== way || p.wide > 7) continue
      const home = toWorld(p.frame, [p.side > 0 ? p.wide - 0.3 : 0.3, -0.06])
      const [far, ...others] = [index, 1 - index].map((i) => {
        const [u, v] = on(...poles[i])
        return Math.hypot(home[0] - u, home[1] - v)
      })
      if (far > reach || far < 2.5 || far > others[0]) continue
      const low = p.datum + p.eaves - 0.15,
        n = Math.max(2, Math.round(far / 8))
      const at = (i: number): Point => {
        const t = i / n
        return [
          x + (home[0] - x) * t,
          high + (low - high) * t - 4 * t * (1 - t) * far * 0.014,
          z + (home[1] - z) * t,
        ]
      }
      for (let i = 0; i < n; i++) k.rod(...at(i), ...at(i + 1), 0.006, '#34373a', 3)
    }
  })
}

/** Work facing Cromwell Road: X towards the west side, Z to the north. */
const facing = (k: Kit, [s, r]: Vec2, paint: () => void) => {
  const [x, z] = on(s, r)
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yawOf(on(s, 0), on(s, 1)), paint))
}

/** Two arrows beside a cycle on a blue plate, and the letter plate on the lamp behind it. */
function plates(k: Kit) {
  facing(k, sign, () => {
    k.cyl(0, 1.45, 0, 0.038, 0.038, 3.1, steel, 8)
    k.box(0, 2.72, 0.045, 0.62, 0.42, 0.01, ink)
    k.box(0, 2.72, 0.052, 0.59, 0.39, 0.008, blue)
    k.box(-0.2, 2.68, 0.058, 0.032, 0.24, 0.004, ink)
    for (const s of [-1, 1]) k.box(-0.2 + s * 0.03, 2.8, 0.058, 0.095, 0.028, 0.004, ink, 0, 0, -s * 0.85)
    for (const u of [0.04, 0.19]) {
      k.cyl(u, 2.67, 0.057, 0.058, 0.058, 0.005, ink, 12, Math.PI / 2)
      k.cyl(u, 2.67, 0.059, 0.041, 0.041, 0.005, blue, 12, Math.PI / 2)
    }
    k.box(0.115, 2.71, 0.06, 0.13, 0.014, 0.004, ink, 0, 0, 0.5)
    k.box(0.115, 2.745, 0.06, 0.1, 0.014, 0.004, ink)
  })
  facing(k, lamps[3], () => {
    k.box(0, 2.42, 0.075, 0.4, 0.42, 0.01, ink)
    k.box(0, 2.42, 0.082, 0.37, 0.39, 0.008, blue)
    k.sign(0, 2.42, 0.088, 0.3, 0.32, 'P', blue, ink, 0, {
      border: false,
      height: 0.95,
      weight: 700,
      font: 'Arial,sans-serif',
    })
    k.box(0, 2.1, 0.075, 0.36, 0.16, 0.01, ink)
  })
  // Its lettering is left out.
  const [s0, s1] = plate.s
  const [x, z] = on((s0 + s1) / 2, plate.r)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(on(s1, 0), on(s0, 0)), () => {
      const w = s1 - s0
      for (const u of [-0.3, 0.3]) k.box(u * w, 0.42, 0, 0.09, 1, 0.09, '#1d1f20')
      k.box(0, 0.8, 0.055, w, 0.24, 0.025, '#1d1f20')
      k.box(0, 0.8, 0.07, w - 0.05, 0.19, 0.012, '#eeeee8')
    })
  )
}

const shells = ['#2c3033', '#24406b', '#2f5a3b']
/** The back of a bin stands against the wall and its front looks at the street. */
function bin(k: Kit, [s, r, kind]: (typeof bins)[number], i: number) {
  const [x, z] = on(s, r),
    body = shells[kind]
  const turn = r > 0 ? yawOf(on(s + 1, 0), on(s, 0)) : yawOf(on(s, 0), on(s + 1, 0))
  rigid(k, k.ground(x, z) + 0.05, () =>
    k.at(x, 0, z, turn + (i % 2 ? 0.07 : -0.05), () => {
      k.box(0, 0.33, 0, 0.47, 0.5, 0.5, body)
      k.box(0, 0.75, 0.01, 0.54, 0.42, 0.58, body)
      k.box(0, 1, 0, 0.57, 0.08, 0.66, body, 0.06)
      k.rod(-0.24, 0.99, -0.35, 0.24, 0.99, -0.35, 0.016, body, 6)
      for (const e of [-1, 1]) k.cyl(e * 0.24, 0.1, -0.24, 0.1, 0.1, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
    })
  )
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, 1, right)
    kerbside(k, f, index, section, -1, left)
  },
  *paint(k) {
    terrain(k, () => {
      marks(k)
      for (const [areas, y, finish] of [
        [passages, 0.016, walk],
        [yards, 0.03, 'asphalt:#cdc7b8'],
      ] as const)
        for (const [[a, b], [p, q]] of areas) {
          const ring = [on(a, p), on(b, p), on(b, q), on(a, q)]
          k.convexGround(q > p ? ring : ring.reverse(), y, finish)
        }
    })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
    for (const i of poles.keys()) {
      telegraph(k, i)
      yield
    }
    for (const [s, r] of lamps) {
      const [x, z] = on(s, r)
      lampColumn(k, x, z, r > 0 ? yawOf(on(s + 1, 0), on(s, 0)) : yawOf(on(s, 0), on(s + 1, 0)), 6.3)
    }
    plates(k)
    bins.forEach((one, i) => bin(k, one, i))
    for (const [, kind, line] of fronts)
      if (kind === 'hedge') hedge(k, line, 1.05, 0.42, '#5f7d3c')
      else {
        const { tint } = coat(kind === 'red' ? 'brick:#80594a' : 'gault:#a2926f')
        gardenWall(k, line, 0.68, tint, '#b3ab9c', 0.2)
      }
    hedge(k, golden, 1.5, 0.75, '#e2dc62')
    bushes.forEach(([s, r, size], i) => shrub(k, ...on(s, r), size, i % 2 ? '#a3b558' : '#7f9c50'))
    // A climber grows between the upper windows of 119 up to the gutter.
    const { frame, datum, wide } = homePlans.get('w430813361')![0]
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
        const x = wide / 2
        const stem: Vec2[] = [
          [x + 0.12, 2.9],
          [x - 0.04, 3.7],
          [x + 0.06, 4.5],
          [x - 0.05, 5.15],
        ]
        climber(k, stem, 0.62, 46, ['#6f8f43', '#7f9c4c', '#5f7f3b'], 0.26)
      })
    )
    const [x, z] = on(...pipe)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.9, z, 0.055, 0.06, 1.9, '#4c6a4f', 10)
      k.cyl(x, 1.86, z, 0.075, 0.075, 0.1, '#2c3a30', 10)
    })
  },
}
export default place
