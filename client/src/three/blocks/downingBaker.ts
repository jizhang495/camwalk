import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  ashlar,
  circle,
  course,
  doubleDoor,
  downpipe,
  fill,
  iron,
  joinery,
  pale,
  panes,
  pierced,
  plinth,
  prism,
  warm,
  weathered,
  type Hole,
} from '../regional/downingNorth'

// I and J staircases, the two sides of Herbert Baker's north-west corner.
// Match the storeys on the chapel and Scott's east wing. The earlier work
// has unframed sashes, a great stair light and a pierced parapet.
const shade = 'portland:#9b8e7a'
const glass = ['glass:#354153', 'glass:#4a5360', 'glass:#3d4958', 'glass:#293444']

/** The thin painted rails lie in a single plane inside each deep reveal. */
function sash(k: Kit, { x, y, w, h }: Hole, across: number, rows: number, casement = false) {
  const bar = (a: number, b: number, dx: number, dy: number, z: number, colour: string) => {
    k.tri([a, b, z], [a + dx, b, z], [a, b + dy, z], colour)
    k.tri([a, b + dy, z], [a + dx, b, z], [a + dx, b + dy, z], colour)
  }
  const left = x - w / 2
  bar(left, y, w, h, -0.15, glass[Math.floor(Math.abs(11 * x + y * 7)) % glass.length])
  for (let i = 0; i <= across; i++) {
    const edge = !i || i === across
    const size = edge ? 0.055 : casement && 2 * i === across ? 0.072 : 0.028
    bar(left + ((w - size) * i) / across, y, size, h, -0.12, joinery)
  }
  for (let i = 0; i <= rows; i++) {
    const size = !i || i === rows || (!casement && 2 * i === rows) ? 0.055 : 0.028
    bar(left, y + ((h - size) * i) / rows, w, size, -0.119, joinery)
  }
}

export function lantern(k: Kit, y: number, z: number) {
  k.cyl(0, y, z, 0.14, 0.09, 0.33, 'glass:#d5bd87', 4, 0, Math.PI / 4)
  k.cyl(0, y + 0.21, z, 0.04, 0.19, 0.11, iron, 4, 0, Math.PI / 4)
  k.cyl(0, y - 0.21, z, 0.115, 0.024, 0.1, iron, 4, 0, Math.PI / 4)
  for (const s of [-1, 1]) k.rod(s * 0.095, y + 0.16, z + 0.095, s * 0.062, y - 0.17, z + 0.062, 0.012, iron, 4)
}

function stairLight(k: Kit, opening: Hole) {
  const { w, y, h } = opening
  const r = w / 2,
    spring = y + h - r
  const fan = (radius: number) => circle(0, spring, radius, 20).slice(0, 11)
  panes(k, { ...opening, x: 0, h: h - r }, 4, 6)
  fill(k, fan(r), -0.11, glass[0])
  fill(k, [...fan(r), ...fan(r - 0.05).reverse()], -0.07, joinery)
  fill(k, [...fan(0.4), ...fan(0.365).reverse()], -0.075, joinery)
  for (const angle of [Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4])
    k.box(
      0.36 * Math.cos(angle),
      spring + 0.36 * Math.sin(angle),
      -0.074,
      0.72,
      0.03,
      0.02,
      joinery,
      0,
      0,
      angle
    )
  prism(k, [...fan(r + 0.16), ...fan(r).reverse()], -0.01, 0.09, ashlar)
  for (const s of [-1, 1]) {
    k.box(s * (r + 0.08), (spring + y) / 2, 0.035, 0.16, spring - y, 0.11, ashlar)
    k.box(s * (r + 0.08), spring, 0.07, 0.27, 0.09, 0.2, warm)
  }

  // The little oval window centred on the stair, between the attic sashes.
  const oval = (radius: number) => circle(0, 0, radius, 16).map(([a, b]): Vec2 => [a * 1.15, 8.17 + b])
  fill(k, oval(0.44), 0.016, glass[2])
  fill(k, oval(0.44), 0.04, joinery, [oval(0.39)])
  for (let i = 0; i < 4; i++)
    k.box(0, 8.17, 0.04, i === 0 ? 0.94 : 0.82, 0.032, 0.018, joinery, 0, 0, (i * Math.PI) / 4)
  fill(k, oval(0.54), 0.09, pale, [oval(0.44)])
  fill(k, oval(0.58), 0.1, shade, [oval(0.54)])
}

function entrance(k: Kit, hole: Hole, stair?: Hole) {
  const { x, w, y, h } = hole
  doubleDoor(k, hole, 'matte:#503527', [1, 1.6, 1.6, 1], -0.2)
  // The ground plans in kennyCourt and downingQuad already supply the two steps.
  k.box(x, y - 0.06, -0.07, w, 0.16, 0.33, weathered)
  k.at(x, 0, 0, 0, () => {
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 + 0.12), (h + y - 0.28) / 2, 0.035, 0.24, h + y + 0.28, 0.13, ashlar)
      k.box(s * (w / 2 + 0.04), y + h / 2, 0.11, 0.065, h, 0.065, warm)
    }
    k.box(0, y + h + 0.11, 0.05, w + 0.48, 0.22, 0.16, ashlar)
    if (!stair) {
      k.box(0, y + h + 0.25, 0.11, w + 0.74, 0.09, 0.26, weathered)
      return
    }
    // Twin scroll brackets and a deep hood doubling as the stair window sill.
    for (const s of [-1, 1]) {
      k.box(s * 0.94, 3.26, 0.14, 0.28, 0.62, 0.32, ashlar)
      k.rod(s * 0.94, 3.07, 0.16, s * 0.94, 3.56, 0.69, 0.13, ashlar, 8)
      k.cyl(s * 0.94, 3.52, 0.59, 0.145, 0.145, 0.35, pale, 10, 0, 0, Math.PI / 2)
    }
    k.box(0, 3.66, 0.32, 2.64, 0.17, 0.93, ashlar)
    k.box(0, 3.79, 0.34, 2.85, 0.09, 1, weathered)
    k.rod(0, 3.36, 0.5, 0, 3.63, 0.5, 0.021, iron)
    lantern(k, 3.11, 0.5)
    stairLight(k, stair)
  })
}

/** Small runs of turned stone balusters between solid panels. */
export function parapet(k: Kit, w: number, ends: Vec2, centres: number[]) {
  course(k, w, [8.9, 9.02], 0.14, ashlar, ends)
  course(k, w, [9.02, 9.2], 0.36, ashlar, ends)
  course(k, w, [9.2, 9.235], 0.39, shade, ends)
  course(k, w, [9.235, 9.39], 0.02, pale, ends, 0.32)
  let left = -w / 2
  for (const x of [...centres, w / 2 + 0.69]) {
    const width = x - 0.69 - left
    if (width > 0.01) k.box(left + width / 2, 9.665, -0.16, width, 0.55, 0.32, pale)
    if (x > w / 2) break
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.27
      const side = (s: number): Vec2[] => [
        [u + s * 0.095, 9.38],
        [u + s * 0.055, 9.48],
        [u + s * 0.085, 9.58],
        [u + s * 0.04, 9.81],
        [u + s * 0.095, 9.95],
      ]
      fill(k, [...side(1), ...side(-1).reverse()], -0.08, ashlar)
    }
    left = x + 0.69
  }
  course(k, w, [9.94, 10.04], 0.05, weathered, ends, 0.37)
}

// The turn in private footway w134800846 is inside the collision ring.
// Closed leaves at the two thresholds leave the approach unobstructed.
export function gate(k: Kit, { x, y, w, h }: Hole) {
  const r = w / 2,
    spring = y + h - r
  const arch = (radius: number) => circle(x, spring, radius, 20).slice(0, 11)
  fill(k, [[x - r, y], [x + r, y], ...arch(r)], -0.19, '#171617')
  prism(k, [...arch(r + 0.13), ...arch(r).reverse()], -0.01, 0.08, ashlar)
  for (let i = -4; i <= 4; i++) {
    const u = (i * r) / 5,
      top = spring + Math.sqrt(r * r - u * u)
    k.box(x + u, (y + top) / 2, -0.09, i ? 0.027 : 0.06, top - y, 0.035, 'metal:#565451')
  }
  for (const level of [0.15, 1, spring]) k.box(x, level, -0.067, w, 0.06, 0.04, iron)
  k.box(x - 0.08, 1, -0.038, 0.21, 0.055, 0.04, 'metal:#a68a52')
}

type Face = {
  w: number
  base: number
  ends: Vec2
  bays: number[]
  pipes?: number[]
  /** Centre from the left corner and threshold above the common datum. */
  door?: Vec2
  rear?: boolean
  chapel?: boolean
  endGate?: boolean
  seed: number
}

export function frontage(k: Kit, { w, base, ends, bays, pipes, door, rear, chapel, endGate, seed }: Face) {
  const at = (u: number) => u - w / 2
  const entry: Hole | undefined = door && {
    x: at(door[0]),
    y: door[1],
    w: rear ? 1.05 : 1.36,
    h: 2.66 - door[1],
  }
  const stair: Hole | undefined =
    entry && !rear && !chapel ? { x: entry.x, y: 3.95, w: 1.45, h: 3.17, arch: true } : undefined
  const low = bays
    .filter((u) => u !== door?.[0])
    .map((u) => ({ x: at(u), y: 1.3, w: chapel ? 1.27 : 1.12, h: 1.95 }))
  const high = bays.map((u) => ({ x: at(u), y: 4.4, w: 1.1, h: 2.2 }))
  const attic = bays.flatMap((u) =>
    (chapel ? [-0.92, 0.92] : [0]).map((d) => ({ x: at(u + d), y: 7.7, w: 1, h: 1.1 }))
  )
  const holes: Hole[] = [...low, ...high, ...attic]
  const arch = endGate && { x: w / 2 - 0.95, y: base + 0.01, w: 1.5, h: 2.76 - base, arch: true }
  if (arch) holes.push(arch)
  if (entry) holes.push(entry)
  if (stair) holes.push(stair)
  pierced(k, [-w / 2, w / 2], [base, 9.02], ashlar, holes, {
    depth: 0.21,
    seed,
    blocks: Math.round(w * (rear ? 1 : 2.2)),
  })
  // Lift each sill 15 mm into the rebate, clear of the stone reveal.
  for (const hole of low) {
    sash(k, hole, chapel ? 5 : 4, chapel ? 5 : 6)
    k.box(hole.x, hole.y - 0.03, -0.03, hole.w + 0.12, 0.09, 0.28, weathered)
  }
  for (const hole of high) {
    sash(k, hole, 4, 6)
    const { x } = hole
    k.box(x, hole.y - 0.045, -0.015, chapel ? 1.68 : 1.26, 0.12, 0.32, weathered)
    if (!chapel || rear) continue
    for (const s of [-1, 1]) {
      k.box(x + s * 0.65, 5.47, 0.02, 0.2, 2.26, 0.07, ashlar)
      k.box(x + s * 0.79, 6.6, 0.02, 0.09, 0.34, 0.07, ashlar)
    }
    k.box(x, 6.69, 0.02, 1.5, 0.18, 0.07, ashlar)
    k.box(x, 6.8, 0.04, 1.74, 0.05, 0.14, weathered)
    for (const y of [4.08, 7.24]) k.box(x, y, 0.003, 0.42, 0.12, 0.012, '#624f3f')
  }
  for (const hole of attic) sash(k, hole, 4, chapel ? 3 : 4, chapel)
  const cut = arch ? 1.7 : 0
  const gap: Vec2 = entry
    ? [entry.x - entry.w / 2 - 0.22 + cut / 2, entry.x + entry.w / 2 + 0.22 + cut / 2]
    : [w / 2, w / 2]
  k.at(-cut / 2, 0, 0, 0, () => {
    plinth(k, w - cut, [base, 0.28], 0.1, pale, gap, ends)
    plinth(k, w - cut, [0.28, 0.8], 0.06, ashlar, gap, ends)
    plinth(k, w - cut, [0.8, 0.88], 0.09, weathered, gap, ends)
  })
  if (arch) gate(k, arch)
  course(k, w, [3.66, 3.86], 0.08, ashlar, ends)
  course(k, w, [3.86, 3.9], 0.1, weathered, ends)
  course(k, w, [7.42, 7.53], 0.06, ashlar, ends)
  parapet(k, w, ends, chapel ? [] : bays.map(at))
  if (entry) entrance(k, entry, stair)
  for (const u of pipes ?? []) downpipe(k, at(u))
}
