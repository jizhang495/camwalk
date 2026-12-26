import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { arcade, archAt, archChain, behind, chapterHouse as house, cloister, walks } from './jesusPlan'
import {
  archLine,
  both,
  collegeShift,
  courtIron,
  courtLead,
  courtPlinth,
  courtStone,
  courtWorn,
  haunches,
  lift,
  moulding,
  overhead,
  sheet,
} from './jesusWork'
import { creeper } from './selwynIvy'

// The four walks round Cloister Court, Jesus College. The arches were cut
// down to the ground in 1762–5. Creeper covers the piers in summer, and a low
// chain hangs across each arch.
// https://www.geograph.org.uk/photo/4261737 (28 August 2009, piers, chains and gutter)
// https://commons.wikimedia.org/wiki/File:Jesus_College_Cloister.jpg (2003)
// https://commons.wikimedia.org/wiki/File:Cloister,_Jesus_College_(8576262336).jpg (inside a walk)
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
// Roof levels come from the laser survey. The depth of the piers, the beams
// and the mouldings are estimates.
const brick = 'stock:#cba392',
  plaster = 'plaster:#ded7c8',
  fascia = '#5f6f78',
  timber = 'matte:#4a4036',
  beam = 'matte:#3b332b',
  flags = 'flags:#bdb5a6'
const { thick, half, spring, rise, top } = arcade,
  arch = { half, spring, rise },
  eave = top + 0.16
/** Where each lean-to meets its back wall. The west walk is the steep one. */
const lean = { west: 4.86, north: 3.92, east: 3.92, south: 3.92 }

/** One face of an arcade: brick between square holes, then the moulded arches in them. */
function face(k: Kit, w: number, centres: number[], base: number, tint: string, grow: number[], z: number[]) {
  const g = grow[0],
    head = spring + rise + g
  let x = 0
  for (const m of [...centres, w + half + g]) {
    const r = Math.min(w, m - half - g)
    sheet(k, [x, base, 0], [r, base, 0], [r, top, 0], [x, top, 0], tint)
    if (m > w) break
    x = m + half + g
    sheet(k, [r, head, 0], [x, head, 0], [x, top, 0], [r, top, 0], tint)
    k.at(m, 0, 0, 0, () =>
      moulding(
        k,
        grow.map((v) => archLine(arch, base, v, 6)),
        z,
        courtStone
      )
    )
    haunches(k, m, archLine(arch, base, g, 6), head, tint)
  }
}

function chain(k: Kit, x: number, foot: number) {
  // Links alternate, so the line reads as a chain from the lawn.
  const n = 15,
    z = -archChain.in,
    at = (i: number): Vec2 => {
      const u = (2 * i) / n - 1
      return [x + u * half, foot + archChain.low + archChain.sag * u * u]
    }
  for (let i = 0; i < n; i++) {
    const [a, b] = [at(i), at(i + 1)],
      s = i % 2 ? 0.02 : 0.004,
      d = i % 2 ? 0.002 : 0.018
    for (const e of both)
      k.rod(a[0], a[1] + e * s, z + e * d, b[0], b[1] + e * s, z + e * d, 0.006, courtIron, 4)
  }
}

function side(k: Kit, site: Feature, name: keyof typeof walks, seed: number) {
  const { a, b, arches } = walks[name],
    w = length(a, b),
    shift = collegeShift(site),
    centres = Array.from({ length: arches }, (_, i) => archAt(w, arches, i))
  const middle: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const foot = k.scope === 'building' ? -shift : walkHeight(...middle) - foundationLevel(site) - shift,
    base = foot - 0.2
  k.at(a[0], shift, a[1], yawOf(a, b), () => {
    face(k, w, centres, base, brick, [0.2, 0.13, 0.09, 0], [0.02, 0.02, -0.05, -0.14])
    k.at(w + thick, 0, -thick, Math.PI, () =>
      face(
        k,
        w + 2 * thick,
        centres.map((x) => w - x + thick).reverse(),
        base,
        plaster,
        [0.12, 0.03, 0],
        [0.012, 0.012, -0.08]
      )
    )
    for (const x of centres) {
      const line = archLine(arch, base, 0, 6)
      k.at(x, 0, 0, 0, () => moulding(k, [line, line], [-0.14, -thick + 0.08], courtStone))
      // The worn threshold, then the chain.
      k.box(x, foot - 0.05, -thick / 2, 2 * half + 0.3, 0.13, thick + 0.1, courtPlinth)
      chain(k, x, foot)
    }
    // Stone foot of every pier.
    for (let i = 0; i <= arches; i++) {
      const l = i ? centres[i - 1] + half + 0.02 : 0,
        r = i < arches ? centres[i] - half - 0.02 : w
      k.box((l + r) / 2, (base + foot + 0.34) / 2, -0.03, r - l, foot + 0.34 - base, 0.16, courtPlinth)
      k.box((l + r) / 2, foot + 0.37, -0.05, r - l, 0.09, 0.15, courtWorn, 0.3)
    }
    // Lead gutter on a painted board.
    k.box(w / 2, top + 0.02, 0.02, w, 0.18, 0.14, fascia)
    k.box(w / 2, top + 0.135, 0.06, w - 0.1, 0.07, 0.24, courtLead)
    for (const x of [centres[0] - half - 0.42, centres[arches - 1] + half + 0.42])
      k.cyl(x, (foot + top) / 2, 0.11, 0.045, 0.045, top - foot, fascia, 8)
    k.at(w / 2, 0, 0.01, 0, () =>
      creeper(
        k,
        w - 0.3,
        (x) => 3.12 + 0.14 * Math.sin(x * 1.9 + seed) - (Math.sin(x * 0.8 + seed * 2) > 0.86 ? 1.1 : 0),
        centres.map((x, i) => ({
          x: x - w / 2 + 0.06 * Math.sin(i * 4 + seed),
          w: 2 * half + 0.34,
          sill: -1,
          head: spring + rise + 0.12 + 0.1 * Math.sin(i * 3 + seed),
        })),
        seed,
        foot + 0.16
      )
    )
  })
}

/** Lead roofs, plastered ceilings on dark beams and flags. The four walks meet on the diagonals. */
function covers(k: Kit, site: Feature) {
  const names = ['south', 'east', 'north', 'west'] as const
  overhead(k, site, () => {
    names.forEach((name, i) => {
      const [a, b] = [cloister[i], cloister[(i + 1) % 4]],
        [c, d] = [behind[(i + 1) % 4], behind[i]],
        high = lean[name],
        w = length(d, c)
      // From the lawn the back wall is on the far side, so the winding turns here.
      sheet(k, lift(b, eave), lift(a, eave), lift(d, high), lift(c, high), courtLead)
      sheet(k, lift(a, 3.12), lift(b, 3.12), lift(c, 3.12), lift(d, 3.12), timber)
      // Rolls of the lead run up the slope.
      const n = Math.round(w / 0.8)
      for (let j = 1; j < n; j++) {
        const t = j / n,
          s = Math.min(1, Math.max(0, (t - 0.14) / 0.72))
        if (t < 0.14 || t > 0.86) continue
        const p = [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s],
          q = [d[0] + (c[0] - d[0]) * t, d[1] + (c[1] - d[1]) * t]
        k.rod(p[0], eave + 0.02, p[1], q[0], high + 0.02, q[1], 0.03, courtLead, 5)
      }
      const beams = Math.round(length(a, b) / 1.3)
      for (let j = 0; j <= beams; j++) {
        const t = j / beams,
          p: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
        // Square across the walk, from the arcade to the back wall.
        const l = length(a, b),
          out: Vec2 = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l],
          s = Math.sign((d[0] - a[0]) * out[0] + (d[1] - a[1]) * out[1]),
          e = 3.3
        k.at(p[0] + s * out[0] * (e / 2 + 0.2), 3.06, p[1] + s * out[1] * (e / 2 + 0.2), yawOf(a, b), () =>
          k.box(0, 0, 0, 0.17, 0.2, e, beam)
        )
      }
    })
    // The high roof of the west walk ends in upright triangles at both corners.
    for (const [i, low] of [
      [0, lean.south],
      [3, lean.north],
    ]) {
      const [p, q, r] = [lift(cloister[i], eave), lift(behind[i], low), lift(behind[i], lean.west)]
      k.tri(p, q, r, courtLead)
      k.tri(p, r, q, courtLead)
    }
  })
  if (k.scope === 'building') return
  names.forEach((_, i) => {
    const ring: Vec2[] = [cloister[i], cloister[(i + 1) % 4], behind[(i + 1) % 4], behind[i]]
    let area = 0
    ring.forEach(([x, z], j) => {
      const [u, v] = ring[(j + 1) % 4]
      area += x * v - u * z
    })
    terrain(k, () => k.convexGround(area > 0 ? ring.reverse() : ring, -0.024, flags))
  })
}

/** Remains of the 13th-century entrance to the chapter house in the wall of
 * the east walk: three round arches, each with two lancets and dark boards. */
function chapterHouse(k: Kit, site: Feature) {
  const { a, b } = house,
    w = length(a, b),
    old = 'portland:#d9c7a0',
    board = '#1f4a3c'
  k.at(a[0], collegeShift(site), a[1], yawOf(a, b), () => {
    // The wall of the walk faces west, towards the lawn.
    k.box(w / 2, 1.4, 0.08, w + 0.3, 3.4, 0.17, plaster)
    for (let i = 0; i < 3; i++) {
      const x = (w * (i + 0.5)) / 3,
        outer = { half: 0.78, spring: 1.5, rise: 0.86 },
        ring = (g: number) => archLine(outer, -0.3, g, 5)
      k.at(x, 0, 0.2, 0, () => {
        moulding(k, [0.2, 0.17, 0.09, 0.06, 0].map(ring), [-0.13, 0.05, 0.05, 0, 0], old)
        const fan = ring(0)
        for (let j = 1; j < fan.length - 1; j++)
          k.tri([...fan[0], -0.02], [...fan[j + 1], -0.02], [...fan[j], -0.02], old)
        for (const s of both) {
          const light = { half: 0.27, spring: 1.42, rise: 0.46 },
            line = archLine(light, 0.5, 0, 4)
          k.at(s * 0.37, 0, 0, 0, () => {
            for (let j = 1; j < line.length - 1; j++)
              k.tri([...line[0], 0], [...line[j + 1], 0], [...line[j], 0], board)
            moulding(k, [archLine(light, 0.5, 0.07, 4), line], [0.05, 0], old)
          })
          k.cyl(s * 0.72, 0.95, 0.03, 0.05, 0.05, 0.95, old, 8)
          k.box(s * 0.72, 1.46, 0.03, 0.17, 0.09, 0.14, old)
        }
        k.cyl(0, 0.95, 0.03, 0.05, 0.05, 0.95, old, 8)
        k.box(0, 1.46, 0.03, 0.17, 0.09, 0.14, old)
        k.box(0, 2.02, 0.004, 0.19, 0.19, 0.02, board, 0, 0, Math.PI / 4)
        k.box(0, 0.42, 0.01, 1.5, 0.14, 0.2, old)
      })
    }
    // Black railings keep people off the stone.
    const z = house.out
    for (const y of [0.02, 0.86]) k.box(w / 2, y, z, w, 0.035, 0.035, courtIron)
    const n = Math.round(w / 0.14)
    for (let i = 0; i <= n; i++)
      k.box((w * i) / n, 0.4, z, i % 9 ? 0.018 : 0.04, i % 9 ? 0.95 : 1.12, i % 9 ? 0.018 : 0.04, courtIron)
  })
}

export function cloisterWalks(k: Kit, site: Feature) {
  side(k, site, 'west', 2.3)
  side(k, site, 'north', 4.1)
  side(k, site, 'east', 5.7)
  side(k, site, 'south', 7.9)
  covers(k, site)
  chapterHouse(k, site)
}
