import type { Vec2 } from '../../geo'
import { wallProfile } from '../foundations'
import { later, type Kit } from '../kit'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans, type Opening } from '../regional/homeBlockPlan'
import { coat, face, panel, sheet, soldiers, type Coat, type Point } from '../regional/homeFinish'
import { room } from '../regional/homeFronts'
import { pantileUV } from '../regional/placeParts'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Causewayside 31–42 across the leat. Mr Ignavy, 1 August 2023.
// https://www.geograph.org.uk/photo/7559601
const white = '#f8f7ef'
const sill = 0.53
const head = 2.21

// Pale, lightly folded curtains visible through the ground-floor bows.
// Sit just ahead of the opaque glass, behind the slim white bars.
function curtain(k: Kit, l: number, r: number, low: number, top: number, z: number) {
  const edge = (i: number, y: number): Point => [l + ((r - l) * i) / 4, y, z + (i % 2) * 0.013]
  for (let i = 0; i < 4; i++) {
    const a = edge(i, low)
    const b = edge(i + 1, low)
    const c = edge(i + 1, top)
    const d = edge(i, top)
    const colour = i % 2 ? '#bac8cd' : '#dae1e2'
    k.tri(a, b, c, colour)
    k.tri(a, c, d, colour)
  }
}

// Five lights round the bow, with short returns at each end. The arc
// follows the same width and projection as the splayed walking solid.
function bow(
  k: Kit,
  x: number,
  [width, out]: Vec2,
  floors: number[],
  base: number,
  brick: Coat,
  inner: boolean
) {
  const arc: Vec2[] = [
    [-1, 0],
    [-0.92, 0.5],
    [-0.57, 0.87],
    [-0.19, 1],
    [0.19, 1],
    [0.57, 0.87],
    [0.92, 0.5],
    [1, 0],
  ]
  const points = arc.map(([a, b]): Vec2 => [x + (a * width) / 2, b * out])
  const cap = floors.at(-2)! + head + 0.18
  const render = coat('render:#f4f5f5')
  for (let j = 1; j < points.length; j++) {
    const [l, z] = points[j - 1]
    const [r, d] = points[j]
    const w = Math.hypot(r - l, d - z)
    k.tri([x, cap, 0], [l, cap, z], [r, cap, d], 'metal:#777978')
    k.at(l, 0, z, Math.atan2(z - d, r - l), () => {
      panel(k, 0, w, base, sill, 0, brick, l)
      for (const [floor, y] of floors.slice(0, -1).entries()) {
        const bottom = y + sill
        const top = y + head
        const seed = Math.round(x * 5) + 3 * floor
        const next = floor + 2 < floors.length ? floors[floor + 1] + sill : cap
        panel(k, 0, w, top, next, 0, render, l, 0.88, 1)
        sheet(k, 0, w, bottom, top, 0, white)
        const glass = j === 1 || j === 7 ? room(seed + 1) : room(seed)
        windowGlass(k, w / 2, (bottom + top) / 2, 0.011, w - 0.075, top - bottom - 0.1, seed, false, glass)
        if (inner && !floor && j > 1 && j < 7)
          curtain(k, 0.05, w - (j === 4 ? 0.22 : 0.05), bottom + 0.05, top - 0.05, 0.025)
        else if ((j === 2 || j === 6) && (seed + j) % 3)
          curtain(k, j === 2 ? 0.05 : w * 0.5, j === 2 ? w * 0.5 : w - 0.05, bottom + 0.07, top - 0.05, 0.025)
        // Opening lights alternate with fixed ones. A slender safety
        // rail crosses the upper storeys above a dark metal sill.
        if (j % 2 === 0) sheet(k, 0, w, top - 0.35, top - 0.3, 0.045, white)
        if (floor) sheet(k, 0, w, bottom + 0.31, bottom + 0.35, 0.052, white)
        sheet(k, 0, w, bottom - 0.045, bottom, 0.015, '#4e5150')
      }
      sheet(k, 0, w, cap - 0.075, cap, 0.014, '#757674')
    })
  }
}

function casementDetails(k: Kit, { x, w, low, top, floor, lights }: Opening, brick: Coat) {
  const l = x - w / 2
  const r = x + w / 2
  soldiers(
    k,
    [
      [l, top, 0.034],
      [r, top, 0.034],
      [r, top + 0.2, 0.034],
      [l, top + 0.2, 0.034],
    ],
    brick,
    0.2,
    l,
    r
  )
  if (floor) k.box(x, low + 0.33, 0.052, w + 0.04, 0.036, 0.035, white)
  if (lights === 3 && floor !== 2) {
    curtain(k, l + 0.06, l + 0.39, low + 0.07, top - 0.06, -0.072)
    curtain(k, r - 0.49, r - 0.06, low + 0.07, top - 0.06, -0.072)
  }
  // The wide opening has a fanlight over its fixed centre. On the
  // two-light opening only the left-hand casement has a fanlight.
  const span = floor === 2 ? w / 3 : (w - 0.11) * (1.35 / 3.35)
  const [from, to] = lights === 3 ? [x - span / 2, x + span / 2] : [l + 0.04, x]
  sheet(k, from, to, top - 0.35, top - 0.29, -0.012, white)
}

// The brown strip at the top is a steep skirt of clay tiles over a
// flat roof. Run the rolls down the fall, ending at the lower lip.
function coping(k: Kit, w: number, top: number) {
  const bottom = top - 0.64
  const n = Math.round(w / 0.26)
  face(
    k,
    [
      [0, bottom, 0.19],
      [w, bottom, 0.19],
      [w, top, 0.04],
      [0, top, 0.04],
    ],
    coat('rolledClay:#896052'),
    [pantileUV(0, 0), pantileUV(n, 0), pantileUV(n, 0.66), pantileUV(0, 0.66)]
  )
  k.box(w / 2, bottom - 0.027, 0.096, w, 0.055, 0.19, '#573c31')
  k.box(w / 2, top + 0.024, 0.058, w, 0.065, 0.051, '#c5b6a6')
  for (const x of [0, w]) {
    k.tri([x, bottom, 0], [x, bottom, 0.19], [x, top, 0.04], '#754736')
    k.tri([x, top, 0.04], [x, top, 0], [x, bottom, 0], '#754736')
  }
}

// Three groups of tall red flues interrupt the coping. The stacks
// are mostly hidden from across the water, so their setback is inferred.
function flues(k: Kit, width: number, top: number) {
  for (const x of [1.75, width / 2, width - 1.75]) {
    const z = -1.72
    k.box(x, top - 0.15, z, 0.49, 0.6, 0.94, 'brick:#c59383')
    k.box(x, top + 0.18, z, 0.57, 0.07, 1.01, '#937368')
    for (const side of [-1, 1]) {
      const at = z + side * 0.2
      const height = side === 1 && x === 1.75 ? 0.48 : 1.05
      const lip = top + 0.21 + height
      k.cyl(x, lip - height / 2, at, 0.103, 0.121, height, '#b55d46', 8)
      k.cyl(x, lip, at, 0.12, 0.12, 0.05, '#974c3c', 8)
    }
  }
}

export default {
  id: 'w119612809',
  name: 'Causewayside 31–42, Darwin College',
  view: [-211, 578, -224.8, 603.9, 3.9],
  eaves: 8.6,
  roofRise: 0,
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [main, ...rest] = plan.volumes
    const front = main.walls.find((w) => w.source.includes(1))!
    const [a, b] = [site.points[1], site.points[2]]
    const base = k.scope === 'district' ? wallProfile(a, b, plan.datum, -0.12).base : 0
    const brick = coat(front.patches[0].finish)
    // Keep the surveyed shell, roof, rear entrance and actual window
    // reveals. Suppress only the kit's metal-hipped bays on this face.
    const openings = front.openings
      .filter((o) => o.letter !== 'C')
      .map((o) => ({
        ...o,
        w: o.letter === 'W' ? 2.06 : 1.02,
        lights: o.letter === 'W' ? 3 : 2,
        low: o.level + sill,
        top: o.level + head,
      }))
    const patches = front.patches.map((p) => ({ ...p, y0: base }))
    const walls = main.walls.map((w) => (w === front ? { ...w, openings, patches } : w))
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const bows = front.openings.filter((o) => o.letter === 'C')
      bows.forEach(({ x }, i) =>
        later(k, () => bow(k, x, main.options.bay!, main.floors, base, brick, i === 1 || i === 2))
      )
      for (const o of openings) casementDetails(k, o, brick)
      const { x1, y0 } = front.stretches[0]
      coping(k, x1, y0)
      flues(k, x1, y0)
    })
    return true
  },
} satisfies BuildingDetail
