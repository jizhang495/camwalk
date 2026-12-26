import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { length } from '../../streetPlan'
import {
  all,
  besideWay,
  causeway,
  doorSteps,
  fenceLine,
  frameOfFront,
  gardenGates,
  gardenWalls,
  gateHalf,
  hedges,
  ironRails,
  lattice,
  latticeHigh,
  railHigh,
  railLine,
  screens,
  shrubAt,
  shrubs,
} from '../dollsVillasPlan'
import { along, gardenWall, hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'

// Front gardens of Doll's Close. The dark lattice fences with square posts are in the photographs
// of 1959 and July 2000 cited in dollsVillas.ts, and the cast-iron railings beside the road in both
// older photographs at https://capturingcambridge.org/barnwell/maids-causeway/maids-causeway/
// Both are listed with the houses. Planting, paths and the places of the gaps are estimates.
const timber = 'enamel:#23262b',
  iron = 'enamel:#1f2326'

/** One bay of fence: two rails and crossed laths between square posts with a low point. */
function fence(k: Kit, line: Vec2[]) {
  const high = latticeHigh
  along(k, line, 2.1, (size, _, last) => {
    for (const x of last ? [-size / 2 + 0.05, size / 2 - 0.05] : [-size / 2 + 0.05]) {
      k.box(x, high / 2, 0, 0.1, high + 0.14, 0.1, timber)
      k.cyl(x, high + 0.12, 0, 0.01, 0.07, 0.1, timber, 4, 0, Math.PI / 4)
    }
    for (const y of [0.17, high - 0.05]) k.box(0, y, 0, size, 0.075, 0.055, timber)
    // Laths run both ways and end at the rails.
    const [low, top] = [0.2, high - 0.08],
      h = top - low,
      n = Math.max(2, Math.round((size + h) / 0.27)),
      l = -size / 2
    for (const s of [-1, 1])
      for (let i = 1; i < n; i++) {
        const c = l - h / 2 + (i * (size + h)) / n
        // The lath crosses the middle of the fence at c, at 45 degrees.
        const from = Math.max(-h / 2, l - c),
          to = Math.min(h / 2, -l - c)
        if (to - from < 0.06) continue
        const m = (from + to) / 2
        k.box(c + m, (low + top) / 2 + s * m, s * 0.012, (to - from) * Math.SQRT2, 0.03, 0.018, timber, 0, 0, (s * Math.PI) / 4)
      }
  })
}
/** Cast posts with a ball and a ring, and two round rails. */
function railing(k: Kit, line: Vec2[]) {
  const high = railHigh
  along(k, line, 2.3, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.cyl(x, high / 2 - 0.05, 0, 0.035, 0.05, high, iron, 8)
      k.cyl(x, 0.12, 0, 0.055, 0.075, 0.26, iron, 8)
      for (const y of [0.52, high - 0.12]) k.cyl(x, y, 0, 0.055, 0.055, 0.09, iron, 8)
      k.ball(x, high + 0.03, 0, 0.062, 0.07, 0.062, iron)
    }
    for (const y of [0.52, high - 0.12]) k.rod(-size / 2, y, 0, size / 2, y, 0, 0.02, iron, 6)
  })
}
/** A strip of paving between two points. */
function strip(k: Kit, a: Vec2, b: Vec2, wide: number, y: number, finish: string) {
  const d = length(a, b),
    [u, v] = [((b[1] - a[1]) / d) * (wide / 2), (-(b[0] - a[0]) / d) * (wide / 2)]
  pave(
    k,
    [
      [a[0] + u, a[1] + v],
      [b[0] + u, b[1] + v],
      [b[0] - u, b[1] - v],
      [a[0] - u, a[1] - v],
    ],
    y,
    finish
  )
}

/** Metres along the footway and between two distances beside it, in pieces short enough to follow the ground. */
function* beside(k: Kit, from: number, to: number, near: number, far: number, finish: string) {
  const n = Math.ceil((to - from) / 6),
    at = (i: number) => from + ((to - from) * i) / n
  for (let i = 0; i < n; i++) {
    pave(k, [besideWay(at(i), near), besideWay(at(i + 1), near), besideWay(at(i + 1), far), besideWay(at(i), far)], 0.006, finish)
    if (i % 4 === 3) yield
  }
}

const place: Place = {
  *paint(k) {
    // The raised footway is paved from the fences to the railings, with a cobbled slope beyond.
    yield* beside(k, 681.6, 789.6, railLine - 0.12, fenceLine + 0.05, 'asphalt:#c0bcb4')
    for (const [[a], [b]] of ironRails) yield* beside(k, a, b, railLine - 1.2, railLine - 0.12, 'setts:#8d959b')
    for (const line of lattice) {
      fence(k, line)
      yield
    }
    for (const line of ironRails) {
      railing(k, line)
      yield
    }
    for (const line of hedges) {
      hedge(k, line, 1.25, 0.6, '#4f7038')
      yield
    }
    for (const { line, high } of screens) gardenWall(k, line, high, 'stock:#b0b0a4', 'stone:#9d978b', 0.24)
    for (const { line, high } of gardenWalls) {
      gardenWall(k, line, high, 'stock:#b6bcb0', 'stock:#939a90', 0.22)
      yield
    }
    // A flagged path from each gate to the steps, and the gate leaf folded back beside it.
    for (const [i, v] of all.entries()) {
      const gate = gardenGates[i],
        foot = frameOfFront(v)(v.w / 2, doorSteps.out - 0.1)
      strip(k, besideWay(gate[0] - 0.05, fenceLine + 0.02), foot, 1.25, 0.012, 'flags:#cbbfa9')
      yield
      const b: Vec2 = [gate[0] + gateHalf - 0.02, gate[1] + 0.05]
      along(k, [b, [b[0] + 0.12, b[1] + 0.95]], 2, (size) => {
        for (const x of [-size / 2, size / 2]) k.box(x, latticeHigh / 2, 0, 0.06, latticeHigh - 0.1, 0.05, timber)
        for (const y of [0.17, latticeHigh - 0.08]) k.box(0, y, 0, size, 0.07, 0.04, timber)
        for (const s of [-1, 1])
          for (const c of [-0.24, 0.24])
            k.box(c, latticeHigh / 2, s * 0.01, 0.62, 0.03, 0.016, timber, 0, 0, (s * Math.PI) / 4)
      })
    }
    for (const s of shrubs) {
      const [x, z] = shrubAt(s)
      shrub(k, x, z, s[2], s[3])
    }
    yield
    // Black timber rails before Causeway House.
    const house = frameOfFront(causeway)
    for (const line of causeway.rails) {
      const run = line.map(([u, v]) => house(u, v))
      run.slice(1).forEach((b, i) =>
        along(k, [run[i], b], 1.25, (size, _, last) => {
          for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
            k.box(x, 0.5, 0, 0.09, 1.1, 0.09, timber)
            k.cyl(x, 1.12, 0, 0.005, 0.065, 0.13, timber, 4, 0, Math.PI / 4)
          }
          for (const y of [0.3, 0.6, 0.9]) k.box(0, y, 0.02, size, 0.12, 0.03, timber)
        })
      )
    }
    // The corner between the crossings of Short Street, inside the mapped line of w1558096032.
    pave(k, [[664.6, -408.6], [674, -409.3], [676.6, -413.5], [674.5, -417.2], [669.9, -416.6], [665.5, -412.9]], 0.004, 'asphalt:#c0bcb4')
    // Slabs from the wall of the house to the footway.
    const front = house(-1, 0)[0]
    for (let i = 0; i < 4; i++) {
      const [x, u] = [front - i * 2.2, front - (i + 1) * 2.2]
      const wall = (x: number): Vec2 => [x, house(680.6 - x, 0.02)[1]]
      pave(k, [wall(u), wall(x), besideWay(x, 0.4), besideWay(u, 0.4)], 0.005, 'flags:#b9b1a1')
    }
    yield
  },
}
export default place
