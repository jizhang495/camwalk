import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import {
  beeches,
  bushes,
  espaliers,
  flight,
  garden,
  gardenYaw,
  kindAt,
  levels,
  oakBenches,
  oval,
  plots,
  pool,
  redBenches,
  rill,
  rise,
  surface,
  tables,
  terraces,
  walk,
  type Kind,
  type Leaf,
  type Plot,
} from '../riverCourtPlan'

// The garden of River Court, designed by Arne Maynard and opened on 31 May 2026.
// Photographs by Geoff Robinson and Ben Minnaar in the opening booklet:
// https://johnian.joh.cam.ac.uk/wp-content/uploads/2026/05/River-Court-A5-web.pdf
// Pages 6 and 7 show it from straight above, pages 1, 3, 4, 8, 10 and 11 from the ground.
// The heights of plants and furniture are estimates from the people beside them. The
// booklet names the plants without a plan, so the kind at each place is an estimate too.
type P3 = [number, number, number]
const finish: Record<Kind, string> = {
  soil: 'asphalt:#80603f',
  gravel: 'aggregate:#f0e3cb',
  path: 'flags:#f4e6c8',
  lawn: 'grass:#84b45c',
  setts: 'setts:#a3a49c',
}
const riven = 'flags:#eedfbe',
  stone = 'stone:#eee2c8',
  joint = 'stone:#b5aa92',
  water = 'water:#4b5a35',
  red = 'enamel:#c8412c',
  oak = 'matte:#c39a66',
  oakShade = 'matte:#a98252'

const noise = (i: number) => {
  const f = Math.sin(i * 91.7 + 47.3) * 43758.5453
  return f - Math.floor(f)
}
const box = ([u0, u1, v0, v1]: Plot): Vec2[] =>
  [
    [u0, v0],
    [u1, v0],
    [u1, v1],
    [u0, v1],
  ].map((p) => garden(p as Vec2))
/** Lengths of at most the given size. */
function* pieces([u0, u1, v0, v1]: Plot, size = 6): Iterable<Plot> {
  const n = Math.ceil((u1 - u0) / size)
  for (let i = 0; i < n; i++) yield [u0 + ((u1 - u0) * i) / n, u0 + ((u1 - u0) * (i + 1)) / n, v0, v1]
}
/** Work in garden metres with absolute heights. */
const level = (k: Kit, paint: () => void) => {
  const [x, z] = garden([0, 0])
  absolute(k, () => k.at(x, 0, z, gardenYaw, paint))
}

/** Beds, gravel, paths and lawns without overlaps, so that nothing flickers. */
function* ground(k: Kit) {
  const cuts = (pick: (p: (typeof plots)[0]) => number[]) =>
    [...new Set(plots.flatMap(pick))].sort((a, b) => a - b)
  const us = cuts(([, a, b]) => [a, b]),
    vs = cuts(([, , , c, d]) => [c, d])
  const inside = (u: number, v: number) => ((u - oval.u) / oval.a) ** 2 + ((v - oval.v) / oval.b) ** 2 < 1
  for (let j = 1; j < vs.length; j++) {
    const [v0, v1] = [vs[j - 1], vs[j]],
      v = (v0 + v1) / 2
    let from = 0
    const kinds = us.slice(1).map((u, i) => {
      const kind = kindAt((us[i] + u) / 2, v)
      return kind === 'gravel' ? 'soil' : kind
    })
    for (let i = 1; i <= kinds.length; i++) {
      if (i < kinds.length && kinds[i] === kinds[from]) continue
      const kind = kinds[from],
        run: Plot = [us[from], us[i], v0, v1]
      from = i
      if (kind === 'out') continue
      if (kind !== 'soil') {
        pave(k, box(run), kind === 'lawn' ? 0.012 : 0.006, finish[kind])
        continue
      }
      // The edge of the oval crosses the beds. Cut each into short lengths in both ways.
      const across = Math.max(1, Math.ceil((run[1] - run[0]) / 1.4)),
        down = Math.max(1, Math.ceil((v1 - v0) / 1.4))
      const corner = (a: number, b: number): Vec2 => [
        run[0] + ((run[1] - run[0]) * a) / across,
        v0 + ((v1 - v0) * b) / down,
      ]
      for (let b = 0; b < down; b++)
        for (let a = 0; a < across; a++) {
          const ring = [corner(a, b), corner(a + 1, b), corner(a + 1, b + 1), corner(a, b + 1)]
          const within = ring.map(([p, q]) => inside(p, q))
          if (within.every(Boolean)) pave(k, ring.map(garden), 0, finish.gravel)
          else if (!within.some(Boolean)) pave(k, ring.map(garden), -0.006, finish.soil)
          else {
            const parts: Record<'gravel' | 'soil', Vec2[]> = { gravel: [], soil: [] }
            ring.forEach((p, i) => {
              const q = ring[(i + 1) % 4],
                here = within[i] ? 'gravel' : 'soil'
              parts[here].push(p)
              if (within[i] === within[(i + 1) % 4]) return
              let [near, far] = [0, 1]
              for (let n = 0; n < 12; n++) {
                const t = (near + far) / 2
                if (inside(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t) === within[i]) near = t
                else far = t
              }
              const cut: Vec2 = [p[0] + (q[0] - p[0]) * near, p[1] + (q[1] - p[1]) * near]
              parts.gravel.push(cut)
              parts.soil.push(cut)
            })
            for (const kind of ['gravel', 'soil'] as const)
              if (parts[kind].length > 2)
                pave(k, parts[kind].map(garden), kind === 'soil' ? -0.006 : 0, finish[kind])
          }
        }
    }
    yield
  }
}

/** The raised pieces, with stone along the edge of every terrace. */
function raised(k: Kit) {
  const flat = ([x, , z]: P3): Vec2 => [x, -z]
  absolute(k, () => {
    for (const { kind, corners } of levels) {
      if (kind === 'steps') continue
      const [a, b, c, d] = corners
      const tint = kind === 'path' ? riven : finish[kind]
      k.tri(a, b, c, tint, [flat(a), flat(b), flat(c)])
      k.tri(a, c, d, tint, [flat(a), flat(c), flat(d)])
    }
    // Stone closes both sides of the rise to the cloister.
    for (const [i, u] of rise.u.entries()) {
      const [n, s] = rise.v.map((v) => garden([u, v]))
      const [p, q, r, t]: P3[] = [
        [n[0], rise.level, n[1]],
        [s[0], levels[0].corners[i][1], s[1]],
        [s[0], levels[0].corners[i][1] - 0.3, s[1]],
        [n[0], rise.level - 0.45, n[1]],
      ]
      for (const [a, b, c] of i
        ? [
            [p, t, r],
            [p, r, q],
          ]
        : [
            [p, r, t],
            [p, q, r],
          ])
        k.tri(a, b, c, stone)
    }
  })
  level(k, () => {
    const { steps, v, water: channel, end, from } = terraces
    const wall = (u: number, y: number, foot: number, v0: number, v1: number) => {
      const w = v1 - v0
      k.box(u - 0.15, (y + foot) / 2 + 0.003, (v0 + v1) / 2, 0.3, y - foot + 0.012, w, stone)
      k.box(u + 0.002, y - 0.055, (v0 + v1) / 2, 0.006, 0.008, w, joint)
    }
    k.box(from, terraces.steps[0][1] - 0.1, (v[0] + end) / 2, 0.24, 0.22, end - v[0], stone)
    steps.forEach(([u, y], i) => {
      const foot = i < 3 ? steps[i + 1][1] - 0.1 : 0.9
      wall(u, y, foot, v[0], v[1])
      wall(u, y, foot, channel[1] + 0.15, end)
      // The rill falls from step to step between two kerbs.
      const start = i ? steps[i - 1][0] : from,
        mid = (start + u) / 2,
        c = (channel[0] + channel[1]) / 2,
        wide = channel[1] - channel[0]
      k.box(mid, y + 0.008, c, u - start, 0.02, wide, water)
      k.box(u - 0.07, y - 0.02, c, 0.14, 0.05, wide, joint)
      k.box(u + 0.012, (y + foot) / 2, c, 0.02, y - foot, wide, 'glass:#8b9a86')
      for (const e of channel) k.box(mid, y - 0.04, e + (e < c ? -0.08 : 0.08), u - start, 0.13, 0.16, stone)
    })
    // The north side closes against the landing below the Cripps Building.
    for (const [i, [u, y]] of steps.entries()) {
      const start = i ? steps[i - 1][0] : from
      for (const [edge, s] of [
        [v[0], -1],
        [end, 1],
      ])
        k.box((start + u) / 2, y - 0.25, edge + s * 0.06, u - start, 0.52, 0.16, stone)
    }
  })
}

/** Wide stone steps with black handrails. */
function descent(k: Kit) {
  const { u, v, risers } = flight,
    mid = (v[0] + v[1]) / 2,
    wide = v[1] - v[0],
    run = (u[1] - u[0]) / risers
  const head = terraces.steps[0][1],
    foot = surface(u[1] - 0.01, mid)
  level(k, () => {
    for (let i = 0; i < risers; i++) {
      const y = head - ((head - foot) * i) / risers,
        x = u[0] + run * (i + 0.5)
      k.box(x, y - 0.24, mid, run, 0.49, wide, riven)
      k.box(x + run / 2 - 0.07, y + 0.004, mid, 0.14, 0.012, wide, stone)
    }
    for (const e of v) {
      const at = (x: number) => head - ((head - foot) * (x - u[0])) / (u[1] - u[0])
      const [a, b] = [u[0] + 0.35, u[1] - 0.1]
      for (const h of [0.55, 0.95]) k.rod(a, at(a) + h, e, b, at(b) + h, e, 0.022, 'enamel:#22262a', 6)
      for (let i = 0; i <= 6; i++) {
        const x = a + ((b - a) * i) / 6
        k.rod(x, at(x) - 0.1, e, x, at(x) + 0.95, e, 0.02, 'enamel:#22262a', 6)
      }
    }
  })
}

function channel(k: Kit) {
  for (const plot of rill) {
    const [u0, u1, v0, v1] = plot
    for (const piece of pieces([u0 + 0.3, u1 - 0.3, v0 + 0.36, v1 - 0.26], 3)) pave(k, box(piece), 0.035, water)
    const edge = (a: Vec2, b: Vec2, d: number) =>
      along(k, [garden(a), garden(b)], 2, (size) => {
        k.box(0, -0.02, 0, size - 0.006, 0.17, d, stone)
      })
    edge([u0, v0 + 0.18], [u1, v0 + 0.18], 0.36)
    edge([u0, v1 - 0.13], [u1, v1 - 0.13], 0.26)
    for (const u of [u0 + 0.15, u1 - 0.15]) edge([u, v0 + 0.36], [u, v1 - 0.26], 0.3)
  }
}

function mirror(k: Kit) {
  const { plot, level: y, edge } = pool,
    [u0, u1, v0, v1] = plot
  // Lawn hides the smaller outline of the map.
  pave(k, box([62.2, 70.4, v1, v1 + 1.7]), 0.004, 'grass:#78a556')
  level(k, () => {
    k.box((u0 + u1) / 2, y - 0.06, (v0 + v1) / 2, u1 - u0 - 2 * edge, 0.02, v1 - v0 - 2 * edge, 'water:#2f4450')
    for (const u of [u0 + edge / 2, u1 - edge / 2])
      k.box(u, y - 0.35, (v0 + v1) / 2, edge, 0.74, v1 - v0, stone)
    for (const v of [v0 + edge / 2, v1 - edge / 2])
      k.box((u0 + u1) / 2, y - 0.35, v, u1 - u0 - 2 * edge, 0.739, edge, stone)
    // Waterlilies.
    for (let i = 0; i < 26; i++) {
      const u = u0 + 1.2 + noise(i) * 2.6 + (i % 3) * 2.1,
        v = v0 + 1.2 + noise(i + 40) * 2.2 + (i % 2) * 3.2
      k.cyl(u, y - 0.044, v, 0.16 + 0.06 * noise(i + 9), 0.16, 0.008, i % 3 ? '#5d7a44' : '#6f8a4c', 7)
      if (i % 5 === 0) k.ball(u, y - 0.02, v, 0.05, 0.035, 0.05, '#efe9e2')
    }
  })
}

const copper = { ...foliage('#8a5b59'), core: foliage('#a56f69').core }
/** Clipped block with its shoots standing out a little. */
function beech(k: Kit, u: number, v: number, w: number, h: number, seed: number) {
  const base = surface(u, v),
    [x, z] = garden([u, v])
  rigid(k, base, () =>
    k.at(x, 0, z, gardenYaw + 0.06 * (noise(seed) - 0.5), () => {
      const d = w * (0.86 + 0.16 * noise(seed + 3))
      k.box(0, h / 2 - 0.03, 0, w * 0.76, h - 0.16, d * 0.76, copper.core)
      for (let i = 0; i < 90; i++) {
        // Four sides and the top, about as many shoots for each square metre.
        const side = i % 5,
          a = noise(seed * 7 + i) - 0.5,
          b = noise(seed * 5 + i * 3.1),
          lean = noise(seed + i * 1.7) - 0.5
        const s = side < 4 ? (side * Math.PI) / 2 : i
        const [c, n] = [Math.cos(s), Math.sin(s)]
        const reach = 0.3 + 0.12 * b
        if (side === 4) {
          const [px, pz] = [a * w * 0.85, (b - 0.5) * d * 0.85]
          leafCard(
            k,
            (across, up) => [
              px + (c * across * 0.42 + lean * (up - 0.2)) * reach,
              h - 0.16 + (up - 0.1) * 0.62 * reach,
              pz + n * across * 0.42 * reach,
            ],
            copper.tints[i % 4],
            [0.8, 1.25]
          )
          continue
        }
        const half = side % 2 ? d : w,
          face = (side % 2 ? w : d) * 0.4
        const y = b * (h - 0.36)
        leafCard(
          k,
          (across, up) => {
            // Turned so that the leaves face out from each side.
            const t = a * half * 0.86 + (across * (side % 3 ? -0.4 : 0.4) + lean * (up - 0.2)) * reach,
              out = face + 0.1 * up + 0.02
            return side % 2
              ? [(side === 1 ? 1 : -1) * out, y + up * reach, t]
              : [t, y + up * reach, (side ? -1 : 1) * out]
          },
          copper.tints[i % 4],
          [0.65 + 0.2 * b, 1 + 0.25 * b]
        )
      }
    })
  )
}

const leaves: Record<Leaf, ReturnType<typeof foliage>> = {
  tamarisk: foliage('#b9a89a'),
  fresh: foliage('#93ab45'),
  green: foliage('#55753d'),
  dark: foliage('#3f5633'),
  olive: foliage('#8a8f58'),
}
function bush(k: Kit, [u, v, w, h, leaf]: (typeof bushes)[0], seed: number) {
  const [x, z] = garden([u, v])
  rigid(k, surface(u, v), () => {
    if (h < 1.5) return leafyShrub(k, [x, -0.02, z], w, h, leaves[leaf], { seed })
    // A few bent stems carry the crown clear of the ground.
    const stems = leaf === 'tamarisk' ? 4 : 3
    for (let i = 0; i < stems; i++) {
      const a = seed + (i * 2 * Math.PI) / stems,
        r = w * 0.2
      k.rod(
        x + 0.06 * Math.cos(a),
        -0.05,
        z + 0.06 * Math.sin(a),
        x + r * Math.cos(a),
        h * 0.6,
        z + r * Math.sin(a),
        0.03,
        '#5b4a3c',
        5
      )
    }
    leafyShrub(k, [x, h * 0.24, z], w, h * 0.76, leaves[leaf], { seed, size: 0.4 })
  })
}

/** Salvias, grasses, irises and herbs, sparse on the gravel and closer in the beds. */
function* perennials(k: Kit) {
  const sage = foliage('#8f9f7c'),
    herb = foliage('#66803f'),
    lime = foliage('#8aa04a')
  let n = 0
  for (let i = 0; i < 900 && n < 430; i++) {
    const u = noise(i * 1.13) * 42.6,
      v = 0.6 + noise(i * 2.31 + 5) * 31.8,
      kind =
        v < 6
          ? kindAt(u, 6.4) === 'soil' &&
            !(u > 8.2 && u < 12.5) &&
            !(u > 24.2 && u < 28.6) &&
            !(u > 12 && u < 19.3 && v > 4)
            ? 'soil'
            : 'out'
          : kindAt(u, v)
    // The booklet shows about one plant for every two square metres of gravel.
    if (kind !== 'soil' && (kind !== 'gravel' || i % 5 > 1)) continue
    if (beeches.some(([a, b, w]) => Math.hypot(a - u, b - v) < w * 0.8)) continue
    n++
    const [x, z] = garden([u, v]),
      y = surface(u, v),
      look = Math.floor(noise(i * 3.7) * 7),
      size = 0.75 + 0.5 * noise(i * 4.9)
    rigid(k, y, () => {
      if (look === 0) clump(k, [x, 0, z], 0.55 * size, 0.6, '#c2b27c', { seed: i, cards: 6, light: 1.1 })
      else if (look === 1)
        clump(k, [x, 0, z], 0.62 * size, 0.42, '#8d86b8', { seed: i, cards: 6, spikes: true, light: 1.1 })
      else if (look === 2) clump(k, [x, 0, z], 0.5 * size, 0.4, '#7f9a62', { seed: i, cards: 6 })
      else
        leafyShrub(k, [x, -0.01, z], 0.55 * size, 0.34 * size, [sage, herb, lime, herb][look - 3], {
          seed: i,
          sides: 4,
          size: 0.24,
          cards: 11,
        })
    })
    if (n % 60 === 0) yield
  }
}

/** Sweet box and witch hazel below the redwoods. */
function* understorey(k: Kit) {
  const box = foliage('#547a38'),
    hazel = foliage('#7d8f42')
  let i = 0
  for (let v = 39.6; v < 47.4; v += 1.1) {
    for (let u = 3.6; u < 41.8; u += 1.2) {
      i++
      const a = u + 0.5 * (noise(i) - 0.5),
        b = v + 0.4 * (noise(i + 300) - 0.5)
      // Leave the paved way from the tower and the stems of the trees clear.
      if (Math.abs(a - 34.4) < 1.9) continue
      const [x, z] = garden([a, b])
      rigid(k, k.ground(x, z), () => {
        if (i % 17 === 0) leafyShrub(k, [x, 0, z], 1.7, 1.8, hazel, { seed: i, cards: 80, size: 0.42 })
        else if (i % 3)
          clump(k, [x, -0.02, z], 0.42 + 0.2 * noise(i + 70), 1.15, noise(i) < 0.5 ? '#668a48' : '#557540', {
            seed: i,
            cards: 13,
            light: 1.15,
          })
        else
          leafyShrub(k, [x, -0.05, z], 0.95, 0.42 + 0.2 * noise(i + 70), box, {
            seed: i,
            sides: 5,
            cards: 34,
            size: 0.32,
          })
      })
    }
    yield
  }
}

/** Stand something on the garden with X along U, or along V. */
function stand(k: Kit, u: number, v: number, turn: boolean, paint: () => void) {
  const [x, z] = garden([u, v])
  rigid(k, surface(u, v), () => k.at(x, 0, z, gardenYaw + (turn ? Math.PI / 2 : 0), paint))
}
/** Metal armchair with a slatted seat, facing +Z. */
function chair(k: Kit, x: number, z: number, yaw: number) {
  k.at(x, 0, z, yaw, () => {
    for (const s of [-1, 1]) {
      k.box(s * 0.25, 0.32, 0.2, 0.026, 0.64, 0.026, red)
      k.box(s * 0.25, 0.42, -0.24, 0.026, 0.84, 0.026, red, -0.12)
      k.box(s * 0.25, 0.64, -0.02, 0.05, 0.025, 0.48, red)
    }
    for (let i = 0; i < 5; i++) k.box(0, 0.41, -0.18 + i * 0.09, 0.5, 0.018, 0.066, red)
    for (let i = 0; i < 4; i++) k.box(0, 0.52 + i * 0.09, -0.25 - i * 0.011, 0.5, 0.066, 0.018, red)
  })
}
function table(k: Kit, u: number, v: number, turn: boolean, seed: number) {
  stand(k, u, v, turn, () => {
    for (let i = 0; i < 9; i++) k.box(0, 0.735, -0.44 + i * 0.11, 2.05, 0.024, 0.092, red)
    k.box(0, 0.7, 0, 1.9, 0.05, 0.84, red)
    for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(s * 0.9, 0.35, t * 0.4, 0.045, 0.7, 0.045, red)
    if (seed % 2)
      for (const [x, z, yaw] of [
        [-0.55, 0.85, Math.PI],
        [0.5, 0.88, Math.PI - 0.12],
        [-0.5, -0.86, 0.1],
        [0.55, -0.85, 0],
        [1.45, 0.1, -Math.PI / 2],
      ])
        chair(k, x, z, yaw)
    else {
      for (const [x, z, yaw] of [
        [-0.6, -0.86, 0],
        [0.1, -0.95, 0.14],
        [0.75, -0.84, -0.06],
        [1.5, 0.05, -Math.PI / 2],
      ])
        chair(k, x, z, yaw)
      slatted(k, 0, 0.82, 1.5)
    }
  })
}
function slatted(k: Kit, x: number, z: number, w: number) {
  for (let i = 0; i < 4; i++) k.box(x, 0.45, z - 0.15 + i * 0.1, w, 0.022, 0.082, red)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) k.box(x + s * (w / 2 - 0.08), 0.22, z + t * 0.14, 0.04, 0.44, 0.04, red)
    k.box(x + s * (w / 2 - 0.08), 0.42, z, 0.04, 0.03, 0.34, red)
  }
}
/** Backless oak bench of two bays with curved brackets. */
function bench(k: Kit, w: number) {
  for (let i = 0; i < 4; i++) k.box(0, 0.45, -0.165 + i * 0.11, w, 0.034, 0.1, i % 2 ? oak : 'matte:#cba471')
  for (const s of [-1, 0, 1]) {
    for (const t of [-1, 1]) k.box(s * (w / 2 - 0.09), 0.215, t * 0.16, 0.075, 0.43, 0.06, oak)
    k.box(s * (w / 2 - 0.09), 0.13, 0, 0.05, 0.06, 0.3, oakShade)
  }
  for (const t of [-1, 1]) k.box(0, 0.4, t * 0.16, w - 0.16, 0.07, 0.035, oakShade)
  k.box(0, 0.13, 0, w - 0.2, 0.055, 0.045, oakShade)
  for (const s of [-1, 1])
    for (const e of [0, 1])
      for (const t of [-1, 1])
        k.box(
          s * (e * (w / 2 - 0.32) + 0.11),
          0.34,
          t * 0.16,
          0.16,
          0.05,
          0.03,
          oakShade,
          0,
          0,
          (e ? 1 : -1) * s * 0.7
        )
}

/** Apples trained flat on wires between posts. */
function espalier(k: Kit, from: Vec2, to: Vec2, seed: number) {
  const n = Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / 1.9),
    apple = foliage('#6f8c42')
  for (let i = 0; i <= n; i++) {
    const v = from[1] + ((to[1] - from[1]) * i) / n
    stand(k, from[0], v, true, () => {
      k.box(0, 0.85, 0, 0.07, 1.8, 0.07, 'matte:#6f5a45')
      if (i === n) return
      const w = (to[1] - from[1]) / n
      // Turned a quarter, so +X runs north. The next post is behind.
      for (const h of [0.55, 1, 1.45]) {
        k.rod(0, h, 0, -w, h, 0, 0.006, 'metal:#8b8b88', 4)
        k.rod(-0.15, h, 0, -w + 0.15, h, 0, 0.016, '#5a4a3d', 5)
        for (let j = 0; j < 9; j++) {
          const x = -0.2 - (w - 0.4) * ((j + noise(seed + i * 9 + j + h)) / 9),
            side = j % 2 ? 1 : -1
          leafCard(
            k,
            (across, up) => [
              x + across * 0.13 + (noise(j + h) - 0.5) * up * 0.2,
              h - 0.12 + up * 0.36,
              side * (0.02 + 0.09 * up),
            ],
            apple.tints[j % 4],
            [0.8, 1.2]
          )
        }
      }
      k.rod(-w / 2, -0.05, 0, -w / 2, 1.55, 0, 0.022, '#5a4a3d', 5)
    })
  }
}

const place: Place = {
  // The mapped ways are painted with the walk that they follow.
  ribbon() {},
  *paint(k) {
    yield* ground(k)
    for (const piece of pieces(walk)) pave(k, box(piece), 0, riven)
    // On past the Fisher Building to its link, and from New Court to the walk.
    pave(k, box([-19, -7, 34.4, 36.8]), -0.004, riven)
    for (const [a, b] of [
      [-7, -1],
      [-1, 2.9],
    ])
      pave(k, box([a, b, 34.3, 38.4]), 0, riven)
    const door: [Vec2, Vec2] = [garden([44.4, 38.7]), [-155.9, -544.9]]
    pave(
      k,
      [
        garden([43.2, 38.7]),
        garden([45.6, 38.7]),
        [door[1][0] + 1.15, door[1][1] + 0.3],
        [door[1][0] - 1.15, door[1][1] - 0.3],
      ],
      0,
      riven
    )
    yield
    raised(k)
    descent(k)
    yield
    channel(k)
    mirror(k)
    yield
    for (const [i, [u, v, w, h]] of beeches.entries()) {
      beech(k, u, v, w, h, i + 1)
      if (i % 6 === 5) yield
    }
    for (const [i, b] of bushes.entries()) bush(k, b, i + 0.5)
    yield
    yield* perennials(k)
    // Turned earth of the wide bed, seen between the plants.
    for (const piece of pieces([2.4, 42, 38.72, 48.3], 5)) {
      const cut = piece[0] < 34.4 && piece[1] > 34.4
      for (const part of cut
        ? ([
            [piece[0], 33.3, piece[2], piece[3]],
            [35.5, piece[1], piece[2], piece[3]],
          ] as Plot[])
        : [piece])
        if (part[1] - part[0] > 0.05) pave(k, box(part), -0.006, finish.soil)
    }
    yield
    yield* understorey(k)
    for (const [i, [u, v, line]] of tables.entries()) table(k, u, v, line === 'v', i)
    for (const [u, v] of redBenches) stand(k, u, v, true, () => slatted(k, 0, 0, 1.5))
    for (const [u, v, w] of oakBenches) stand(k, u, v, false, () => bench(k, w))
    yield
    espaliers.forEach(([a, b], i) => espalier(k, a, b, i * 50))
  },
}
export default place
