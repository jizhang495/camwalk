import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../../geo'
import { wallProfile } from '../../foundations'
import { later, type Kit } from '../../kit'
import { walkHeight } from '../../walkHeight'
import { windowGlass } from '../../wallPanel'
import { ranges } from '../fitzwilliamRanges'
import { paintBlockPlan } from '../homeBlockPaint'
import { bayRing, type BlockPlan, type Wall } from '../homeBlockPlan'
import { flashing, tube } from '../homeBlockProfiles'
import { coat, face, flat, shaded, sheet, type Coat, type Point } from '../homeFinish'
import { toWorld } from '../homePlan'
import type { Place } from '../placePainters'

// Looking east along Fitzwilliam Road, Mr Ignavy, 17 April 2022.
// https://www.geograph.org.uk/photo/7162011
// The Brooklands Avenue appraisal and the December 2019 EA roof survey
// are described in streets/w4040829.ts. Keep that plan's other elevations,
// roof slopes, paths and bay solids. Opening heights, basement sills,
// flue count, colours and depth behind the arches are estimates.
const white = '#efece2'
const iron = 'metal:#353738'
const shade = '#4c4940'
const soot = 'gault:#756e55:#655f4e:0.84'
type Light = {
  x: number
  sill: number
  width: number
  head: number
  glass: string
  lower?: string
  drapes?: boolean
  bay?: boolean
  painted?: boolean
  door?: boolean
  cellar?: boolean
}

// From left to right. The same points form the hole, its curved soffit
// and the junction between the wall and the arch above it.
function crown({ x, width, head, cellar, painted }: Light, extra = 0) {
  const r = width / 2
  if (cellar)
    return [
      [x - r, head],
      [x + r, head],
    ] as Vec2[]
  const steps = painted ? 12 : 8
  return Array.from({ length: steps + 1 }, (_, i): Vec2 => {
    const angle = (Math.PI * i) / steps
    return [x - (r + extra) * Math.cos(angle), head - r + (r + extra) * Math.sin(angle)]
  })
}

function light(k: Kit, o: Light, arc: Vec2[], stock: Coat) {
  const { x, sill, width, glass, door, painted, cellar } = o
  const l = x - width / 2
  const r = x + width / 2
  const spring = arc[0][1]
  const back = door ? -0.445 : -0.147
  const jamb = painted ? flat(door ? '#b3a88f' : '#c5bead') : shaded(stock, 0.68)
  const rim = painted ? flat(white) : shaded(stock, 0.83)
  const reveal = door ? [0.23, 0.23, 0.83, 0.83] : [0.53, 0.53, 1, 1]
  const at = (p: Vec2, z: number): Point => [p[0], p[1], z]
  const full: Vec2[] = [[l, sill], ...arc, [r, sill]]
  for (let i = 1; i < full.length; i++) {
    const a = full[i - 1],
      b = full[i]
    const uv: Vec2[] = [
      [0, a[1]],
      [0, b[1]],
      [-back, b[1]],
      [-back, a[1]],
    ]
    if (i > 1 && i < full.length - 1) {
      const length = Math.hypot(a[0] - b[0], a[1] - b[1])
      uv[0][1] = uv[3][1] = 0
      uv[1][1] = uv[2][1] = length
    }
    face(k, [at(a, back), at(b, back), at(b, 0), at(a, 0)], jamb, uv, reveal)
  }

  const front = painted ? 0.049 : 0.012
  const ring = door ? 0.158 : painted ? 0.096 : 0.113
  if (!cellar) {
    const outer = crown(o, ring)
    const inner = crown(o, -0.064)
    const edge = (Math.PI * width) / (2 * (arc.length - 1))
    for (let i = 1; i < arc.length; i++) {
      const a = arc[i - 1],
        b = arc[i]
      const c = outer[i],
        d = outer[i - 1]
      face(k, [at(a, front), at(b, front), at(c, front), at(d, front)], rim, [
        [0, edge * (i - 1)],
        [0, edge * i],
        [ring, edge * i],
        [ring, edge * (i - 1)],
      ])
      if (painted) {
        k.tri(at(a, 0), at(b, 0), at(b, front), '#b2ada1')
        k.tri(at(a, 0), at(b, front), at(a, front), '#b2ada1')
        k.tri(at(c, 0), at(d, 0), at(d, front), '#aaa18c')
        k.tri(at(c, 0), at(d, front), at(c, front), '#aaa18c')
      }
      // The rounded top light shares the white frame of the sliding sash.
      k.tri([x, spring, back], at(b, back), at(a, back), white)
      k.tri(
        [x, spring, back + 0.009],
        at(inner[i], back + 0.009),
        at(inner[i - 1], back + 0.009),
        glass,
        undefined,
        [1.22, 0.8, 0.8]
      )
    }
    if (painted) {
      for (const side of [l - ring / 2, r + ring / 2]) {
        k.box(side, (sill + spring) / 2, 0.019, ring, spring - sill, 0.06, white)
        if (!door) flashing(k, side - 0.054, side + 0.054, spring - 0.041, spring + 0.018, 0, 0.091, white)
      }
    }
  }
  sheet(k, l, r, sill, spring, back, white)
  if (door) {
    // Return the threshold all the way to the leaf. Leave the route clear
    // instead of closing the gate across the public approach.
    const z = back + 0.024
    sheet(k, l + 0.05, r - 0.05, sill, spring - 0.055, z, '#242321')
    for (const u of [x - 0.206, x + 0.206]) {
      sheet(k, u - 0.172, u + 0.172, sill + 0.18, sill + 0.82, z + 0.012, '#37362f')
      sheet(k, u - 0.172, u + 0.172, sill + 1.02, sill + 1.95, z + 0.012, glass)
    }
    k.box(x, sill + 0.92, z + 0.044, 0.255, 0.052, 0.054, 'metal:#a49570')
    // Dark stone riser and a lighter projecting nosing. Retain the 415 mm
    // projection and keep the approaching walk open on either side.
    k.box(x, sill - 0.153, -0.025, width + 0.29, 0.198, 0.85, '#5d594e')
    k.box(x, sill - 0.027, -0.017, width + 0.36, 0.054, 0.864, '#a49980')
    sheet(k, l, r, sill + 0.006, sill + 0.053, z + 0.047, iron)
    return
  }
  const mid = sill + (o.head - sill) * (o.lower ? 0.568 : 0.508)
  const seed = Math.round(17 * x + 24 * sill)
  const pane = (a: number, b: number, lower: boolean) =>
    windowGlass(
      k,
      x,
      (a + b) / 2,
      back + (lower ? 0.026 : 0.009),
      width - 0.128,
      b - a,
      seed,
      lower,
      lower ? (o.lower ?? glass) : glass
    )
  pane(sill + 0.064, mid - 0.035, true)
  pane(mid + 0.036, spring - (cellar ? 0.04 : 0), false)
  if (cellar) sheet(k, x - 0.018, x + 0.018, sill, spring, back + 0.036, iron)
  else {
    if (o.drapes) {
      // Gathered curtains show through the lower lights of the second bay.
      for (const side of [-1, 1]) {
        const u = x + side * (width / 2 - 0.063)
        const top = mid - 0.036,
          foot = sill + 0.064,
          z = back + 0.035
        const fold = side < 0 ? 0.155 : 0.11
        const p: Point[] = [
          [u, foot, z],
          [u - side * fold, foot, z],
          [u - side * 0.032, top, z],
          [u, top, z],
        ]
        face(
          k,
          side > 0 ? p.reverse() : p,
          flat('#c7c7bc'),
          [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1],
          ],
          [0.54, 1, 0.82, 0.55]
        )
      }
    }
    flashing(k, l + 0.045, r - 0.045, mid - 0.031, mid + 0.014, back + 0.022, back + 0.062, white)
    sheet(k, l + 0.045, r - 0.045, mid - 0.062, mid - 0.031, back + 0.044, shade)
  }
  flashing(k, l - 0.072, r + 0.072, sill - 0.085, sill, back, 0.111, painted ? white : '#cfc4ad', true)
  if (!o.bay) flashing(k, l - 0.072, r + 0.072, sill - 0.122, sill - 0.085, 0, 0.102, shade)
}

// Openings cut through the actual front, including its sloping gable.
// Carry the street's target finish and metre courses onto every splay.
function masonry(k: Kit, border: Vec2[], holes: Light[], brick: Coat, phase = 0) {
  const arcs = holes.map((h) => crown(h))
  const cuts = holes.map(({ x, width, sill }, i): Vec2[] => [
    [x - width / 2, sill],
    [x + width / 2, sill],
    ...arcs[i].slice().reverse(),
  ])
  const points = [...border, ...cuts.flat()]
  const vectors = (list: Vec2[]) => list.map(([x, y]) => new Vector2(x, y))
  for (const indices of ShapeUtils.triangulateShape(vectors(border), cuts.map(vectors))) {
    const triangle = indices.map((i) => points[i])
    face(
      k,
      triangle.map(([x, y]): Point => [x, y, 0]),
      brick,
      triangle.map(([x, y]): Vec2 => [x + phase, y])
    )
  }
  holes.forEach((h, i) => light(k, h, arcs[i], brick))
}

// Window sills and crowns, measured from the same datum as the roofs.
// The central light in each western triplet has a taller round head.
const levels: Vec2[] = [
  [1.66, 3.72],
  [4.75, 6.86],
  [7.89, 9.42],
]
const curtains = ['glass:#a5afa0', 'glass:#a3b3ad', 'glass:#799084']
const blinds = ['glass:#9eae8b', 'glass:#849e8d', 'glass:#899997']
const clear = ['glass:#36464e', 'glass:#282e34', 'glass:#526069']
function triplets(x: number): Light[] {
  const openings: Light[] = []
  for (const [i, [sill, head]] of levels.entries())
    for (const side of [-1, 0, 1])
      openings.push({
        x: x + side * 1.108,
        sill: sill + 0.12,
        width: side ? 0.683 : 1.108,
        head: head + (side ? 0.12 : 0.345),
        glass: side ? curtains[(i + 1) % 3] : curtains[i],
        lower: side ? blinds[(i + 2) % 3] : blinds[i],
        painted: true,
      })
  for (const dx of [-0.62, 0.62])
    openings.push({ x: x + dx, sill: 0.14, width: 1.06, head: 0.805, glass: clear[1], cellar: true })
  return openings
}

function entrance(plan: BlockPlan, x: number, inStreet: boolean, pale: boolean): Light[] {
  const [u, v] = toWorld(plan.frame, [x, -0.32])
  const sill = inStreet ? walkHeight(u, v) - plan.datum + 0.092 : 0.092
  return [
    { x, sill, width: 1.242, head: sill + 3.23, glass: 'glass:#31373b', painted: true, door: true },
    {
      x,
      sill: 4.68,
      width: 0.95,
      head: 6.78,
      glass: pale ? curtains[0] : clear[1],
      lower: pale ? blinds[1] : undefined,
    },
    {
      x,
      sill: 7.94,
      width: 0.94,
      head: 9.43,
      glass: pale ? curtains[1] : clear[2],
      lower: pale ? blinds[2] : undefined,
    },
  ]
}

// The two outer returns and single broader central light follow exactly
// the polygon guarded by the walking plan. Fold a slim lead cap over it.
function canted(k: Kit, ring: Vec2[], bottom: number, top: number, brick: Coat, pale: boolean, near: boolean) {
  const mid = (ring[0][0] + ring[3][0]) / 2
  let phase = ring[0][0]
  for (let i = 1; i < ring.length; i++) {
    const [u, v] = ring[i - 1],
      [x, z] = ring[i]
    const w = Math.hypot(x - u, z - v)
    const centre = i === 2
    const holes = levels.map(
      ([sill, head], j): Light => ({
        x: w / 2,
        sill: sill + (near ? 0 : -0.24),
        width: centre ? 1.17 : 0.7,
        head: head + (centre ? 0.08 : -0.082),
        glass: pale ? (centre ? curtains[j] : curtains[2]) : clear[(j + i) % 3],
        lower: pale ? (centre ? blinds[j] : blinds[1]) : undefined,
        drapes: near && !pale && j < 2,
        bay: true,
      })
    )
    if (near && centre)
      holes.push({ x: w / 2, sill: 0.14, width: 0.92, head: 0.72, glass: clear[1], cellar: true })
    k.at(u, 0, -v, Math.atan2(z - v, x - u), () => {
      masonry(
        k,
        [
          [0, bottom],
          [w, bottom],
          [w, top],
          [0, top],
        ],
        holes,
        // The narrow returns are sheltered by both the projection and the
        // house wall. The front keeps the unshaded stock and mortar.
        centre ? brick : shaded(brick, 0.69),
        phase
      )
      for (const [sill] of levels) {
        const y = sill - (near ? 0 : 0.24)
        // A dark projecting course runs continuously round both corners.
        flashing(k, -0.041, w + 0.041, y - 0.143, y - 0.085, 0, 0.092, '#4a4434')
      }
      flashing(k, -0.025, w + 0.025, top - 0.156, top, -0.014, 0.082, iron)
    })
    k.tri([mid, top + 0.22, 0], [u, top, -v], [x, top, -z], 'metal:#55565b')
    phase += w
  }
}

function frontage(k: Kit, plan: BlockPlan, wall: Wall, near: boolean) {
  const [a, b] = plan.site.points
  const [volume] = plan.volumes
  const inStreet = k.scope === 'district'
  const base = inStreet ? wallProfile(a, b, plan.datum, -0.18).base : -0.12
  const brick = coat(volume.options.wall!)
  const top = volume.options.eaves! - 0.36
  const width = Math.hypot(b[0] - a[0], b[1] - a[1])
  const border: Vec2[] = [[0, base]]
  const holes: Light[] = []
  for (const o of wall.openings) {
    if (o.floor) continue
    if (o.letter === 'W') holes.push(...triplets(o.x - 0.14))
    if (o.letter === 'd') holes.push(...entrance(plan, o.x, inStreet, near && o.x < 10))
    if (o.letter !== 'C') continue
    const ring = bayRing(wall, o, volume.options)
    const x0 = ring[0][0],
      x1 = ring[3][0]
    border.push([x0, base], [x0, top], [x1, top], [x1, base])
    later(k, () => canted(k, ring, base, top, brick, near && o.x < 14, near))
  }
  border.push([width, base])
  for (let i = wall.stretches.length - 1; i >= 0; i--) {
    const { x0, x1, y0, y1 } = wall.stretches[i]
    if (Math.abs(border.at(-1)![1] - y1) > 1e-5) border.push([x1, y1])
    border.push([x0, y0])
  }
  masonry(k, border, holes, brick)
  const pipe = (x: number, high: number) => tube(k, x, 0.055, base, high, 0.046, 0.046, 6, iron)
  if (near) {
    pipe(3.18, 9.89)
    pipe(14.72, 10.16)
    // A small dark plate beside the first entrance. The digits are indistinct.
    sheet(k, 8.052, 8.363, 1.984, 2.185, 0.037, iron)
  } else for (const x of [7.1, 14.26, 21.4]) pipe(x, 10.49)
}

function stacks(k: Kit, plan: BlockPlan, near: boolean) {
  const tone = coat(soot).tint
  for (const [x, v, n = 7] of plan.options.stacks ?? []) {
    const top = near ? 14.53 : 14.69
    const length = n * 0.35 + 0.22
    const base = near ? 11.06 : 10.92
    k.box(x, (base + top) / 2, -v, 0.82, top - base, length, tone)
    k.box(x, top - 0.232, -v, 0.904, 0.077, length + 0.084, '#665f4f')
    k.box(x, top - 0.142, -v, 0.936, 0.099, length + 0.123, tone)
    k.box(x, top - 0.012, -v, 0.969, 0.125, length + 0.149, '#615842')
    for (let i = 0; i < n; i++) {
      const z = -v + (i - (n - 1) / 2) * 0.35
      const colour = near ? '#a79876' : i < 4 ? '#8b4233' : '#b59c70'
      const neck = top + (i % 3 === 2 ? 0.344 : 0.381)
      tube(k, x, z, top + 0.046, neck, 0.143, 0.119, 7, colour)
      tube(k, x, z, neck, neck + 0.082, 0.143, 0.143, 7, '#372f29')
    }
  }
}

function villa(k: Kit, site: Feature) {
  const plan = ranges.get(site.id)!
  const near = site.id === 'w171046410'
  const [main] = plan.volumes
  const front = main.walls.find((w) => w.source.includes(0))!
  // Retain every roof edge for the overhang calculation. The new apertures
  // replace the street face right up to the shared roof profile.
  const foot = Math.max(...front.stretches.flatMap((s) => [s.y0, s.y1]))
  const walls = main.walls.map((w) => (w === front ? { ...w, openings: [], foot } : w))
  paintBlockPlan(k, {
    ...plan,
    volumes: [{ ...main, walls, options: { ...main.options, stacks: [] } }],
    // The west pair opens onto one continuous apron in fitzwilliamVillas.
    // Keep the four separate walks to the eastern group.
    paths: near ? [] : plan.paths,
  })
  const { x, z, dx, dz } = plan.frame
  k.at(x, 0, z, Math.atan2(-dz, dx), () => {
    later(k, () => frontage(k, plan, front, near))
    later(k, () => stacks(k, plan, near))
  })
}

export default {
  homes: { w171046410: villa, w171045220: villa },
} satisfies Place
