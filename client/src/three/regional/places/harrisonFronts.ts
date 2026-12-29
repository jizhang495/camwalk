import type { Feature } from '../../../geo'
import { wallFooting } from '../../foundations'
import type { Kit } from '../../kit'
import { walkHeight } from '../../walkHeight'
import { paintBlockPlan } from '../homeBlockPaint'
import { blockPlans, type BlockPlan, type Wall } from '../homeBlockPlan'
import { coat, panel, shaded, type Coat } from '../homeFinish'
import { bar, casement, paintDoor, paintWall, type Hole } from '../homeFronts'
import { balustrade } from '../homeModern'
import { homePlans, toWorld } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { paintHome, type HomeWallPainter } from '../suburbanHome'

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7172071.
// Retain the street study's backs, roofs, approaches and door positions.
// The pale bronze infills and depths are estimated from the south-west.
const bronze = 'enamel:#f0d4b4'
const trim = 'enamel:#bca285'
const dark = 'metal:#51473d'
const screen = 'enamel:#c4a789'

function light(x: number, w: number, low: number, top: number, deep = 0.155, lights = 1): Hole {
  return { kind: 'window', x, w, low, top, deep, lights }
}

function glazed(k: Kit, o: Hole, tint: string, transom = false) {
  const { x, w, low, top, deep, lights } = o
  casement(k, x, low, w, top - low, -deep, lights, 'plain', trim, 0, undefined, tint)
  if (transom) bar(k, x, low + 0.71, 0.043 - deep, w - 0.106, 0.049, 0.067, trim)
  k.box(x, low - 0.009, 0.015 - deep / 2, w + 0.036, 0.039, deep + 0.07, dark)
}

// The photo resolves the folded frame, but no individual perforations.
// Use its mean finish so the panels read smoothly on the approach.
function guard(k: Kit, half: number, out: number, bottom: number) {
  const run = (w: number, n: number) => {
    k.box(0, bottom + 0.539, 0, w, 1.094, 0.046, screen)
    for (const y of [bottom + 0.03, bottom + 1.053]) bar(k, 0, y, 0.035, w, 0.069, 0.048, bronze)
    for (let i = 0; i <= n; i++)
      bar(k, (i / n - 0.5) * (w - 0.059), bottom + 0.54, 0.035, 0.062, 0.955, 0.048, bronze)
    k.box(0, bottom + 1.103, 0, w + 0.035, 0.034, 0.088, dark)
  }
  k.at(0, 0, out, 0, () => run(half * 2, 4))
  for (const s of [-1, 1])
    k.at(s * (half - 0.023), 0, out / 2 - 0.012, (s * Math.PI) / 2, () => run(out - 0.022, 1))
}

function stack(k: Kit, slot: Hole, brick: Coat, out: number) {
  const { x, w, low, top, deep } = slot
  const pitch = (top - low) / 3
  const recess = shaded(brick, 0.46)
  const slab = 0.12
  k.at(x, 0, 0, 0, () => {
    for (let i = 0; i < 3; i++) {
      const y = low + i * pitch
      const door = light(0, w - 0.38, y + slab, y + pitch - 0.37, deep, 2)
      const side = door.w / 2
      panel(k, -w / 2, -side, door.low, y + pitch, -deep, recess)
      panel(k, side, w / 2, door.low, y + pitch, -deep, recess)
      panel(k, -side, side, door.top, y + pitch, -deep, recess)
      casement(
        k,
        0,
        door.low,
        door.w,
        door.top - door.low,
        -deep,
        2,
        'plain',
        dark,
        i,
        undefined,
        'glass:#435962'
      )
      k.box(0, y + slab / 2, (out - deep) / 2, w, slab, out + deep + 0.044, screen)
      guard(k, w / 2 - 0.015, out, y + slab)
    }
  })
}

function courtWall(k: Kit, plan: BlockPlan, wall: Wall, top: number) {
  const { frame, datum } = plan
  const a = toWorld(frame, wall.p),
    b = toWorld(frame, wall.q)
  const brick = coat(plan.options.wall!)
  const ground = k.scope === 'district'
  const base = ground ? wallFooting(a, b, datum, -0.12) : 0
  const last = wall.source.includes(5)
  alongEdge(k, wall.p, wall.q, (w) => {
    const slot = last ? light(2.08, 2.19, 2.43, 11.52, 1.29) : light(6.72, 2.77, 2.43, 11.52, 1.42)
    const panes: Hole[] = []
    if (!last) {
      for (const y of [2.86, 5.89, 8.92]) {
        for (const x of [1.51, 3.82, 9.31, 10.77]) panes.push(light(x, 0.88, y, y + 1.98))
      }
      panes.push(light(1.51, 1.33, 0.54, 2.19), light(9.95, 1.26, 0.44, 2.18, 0.155, 2))
    }
    const at = last ? 1.67 : wall.openings.find((o) => o.letter === 'd')!.x
    const t = at / w
    const sill = ground ? walkHeight(a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])) - datum + 0.055 : 0.06
    // Keep the door axes. A third pane brings the right-hand recess and
    // its short canopy round to the west edge of the last bay.
    const entry = last ? light(at - 0.43, 2.1, sill, 2.24, 0.46, 3) : light(at, 1.24, sill, 2.24, 0.46, 2)
    const alcove = last ? slot : { ...slot, low: sill }
    paintWall(k, {
      w,
      base,
      tops: [
        [0, top],
        [w, top],
      ],
      holes: [...panes, entry, alcove],
      paint: () => brick,
    })
    if (!last)
      panel(k, slot.x - slot.w / 2, slot.x + slot.w / 2, sill, slot.low, -slot.deep, shaded(brick, 0.55))
    stack(k, slot, brick, last ? 0.81 : 0.73)
    for (const o of panes) {
      const tint = o.low > 5 ? 'glass:#8aadb3' : o.low < 1 ? 'glass:#71a2a2' : 'glass:#3b5557'
      glazed(k, o, tint, o.low > 1)
    }
    casement(
      k,
      entry.x,
      sill,
      entry.w,
      entry.top - sill,
      -entry.deep,
      entry.lights,
      'plain',
      trim,
      0,
      undefined,
      'glass:#334146'
    )
    k.box(entry.x, sill - 0.04, -0.16, entry.w + 0.04, 0.079, 0.64, 'stone:#beb3a4')
    if (last) k.box(0.62, 2.33, 0.29, 1.76, 0.15, 0.66, trim)
    else k.box(at, 2.33, 0.39, 1.62, 0.15, 0.82, trim)
  })
}

function scholars(k: Kit, site: Feature) {
  const plan = blockPlans.get(site.id)!
  const { frame, volumes } = plan
  // Edges 3 and 4 form one run in the block plan. Keep its uppermost
  // course in the roof painter so every coping still meets its neighbour.
  const walls = volumes[0].walls.map((wall) => {
    const near =
      wall.source.includes(3) && wall.source.includes(4) && wall.openings.some((o) => o.letter === 'd')
    if (!near && !wall.source.includes(5)) return wall
    const foot = Math.min(...wall.stretches.map((s) => Math.min(s.y0, s.y1))) - 0.225
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => courtWall(k, plan, wall, foot))
    return { ...wall, foot, openings: [] }
  })
  paintBlockPlan(k, { ...plan, volumes: [{ ...volumes[0], walls }, ...volumes.slice(1)] })
}

// Keep the outer aperture square across both storeys. The upper pane
// looks onto the terrace, above the recessed first-floor doors.
function terrace(k: Kit, bay: Hole, brick: Coat, end = false) {
  const { x, w, low, top, deep } = bay
  // On the west return the shorter paired lights sit below a visible
  // band of sheltered brickwork at the top of the recess.
  const height = end ? 1.65 : 2.35
  const sill = low + (end ? 2.64 : 2.91)
  const head = end ? top - 1.06 : top
  const glass = w - (end ? 0.2 : 0.33)
  const finish = shaded(brick, 0.58)
  panel(k, x - w / 2, x - glass / 2, low, top, -deep, finish)
  panel(k, x + glass / 2, x + w / 2, low, top, -deep, finish)
  panel(k, x - glass / 2, x + glass / 2, low + height, sill, -deep, finish)
  if (end) panel(k, x - glass / 2, x + glass / 2, head, top, -deep, finish)
  casement(
    k,
    x,
    low,
    glass,
    height,
    -deep,
    end ? 2 : 3,
    'plain',
    trim,
    0,
    undefined,
    end ? 'glass:#95aaa6' : 'glass:#597077'
  )
  casement(k, x, sill, glass, head - sill, -deep, 2, 'plain', trim, 0, undefined, 'glass:#a2b2b3')
  balustrade(k, x - w / 2, x + w / 2, low, -0.087, '#877460', 1.03)
}

const gardens: HomeWallPainter = (k, plan, edge, wall) => {
  const { w, paint, holes } = wall
  const front = edge.face === 'front'
  const end = edge.face === 'left' && !plan.joined[0] && plan.site.id === 'w598831851'
  if (end) {
    // A shallow return leaves the brick corner intact beside the deep
    // front terrace, which starts 0.43 m from this end.
    const side = light(w - 1.19, 1.35, 2.94, 8.08, 0.35)
    paintWall(k, { ...wall, holes: [side], sills: undefined })
    terrace(k, side, paint(4), true)
    return true
  }
  if (!front) return false
  const right = plan.side > 0
  const x = w * (right ? 0.72 : 0.28)
  const wide = w * 0.246
  const lower = light(x, wide, 2.92, 5.25, 0.185, 2)
  const upper = light(x, wide, 6.23, 7.98, 0.185, 2)
  const door = holes.find((o) => o.kind === 'recess')
  const garage = holes.find((o) => o.style === 'garage')
  if (!door || !garage) return false
  const width = w - 2.06
  const drive: Hole = {
    ...light(right ? 0.21 + width / 2 : w - 0.21 - width / 2, width, garage.low, 2.48, 1.34),
    kind: 'passage',
    through: true,
  }
  const bay = light(w * (right ? 0.285 : 0.715), w * 0.442, 2.94, 8.08, 1.43)
  paintWall(k, { ...wall, holes: [door, drive, bay, lower, upper], sills: undefined })
  paintDoor(k, plan, door, paint)
  // Reuse the passage lining and paved floor, closing the far opening
  // ourselves with the existing garage door. No change to circulation.
  paintDoor(k, plan, drive, paint)
  const l = drive.x - width / 2,
    r = drive.x + width / 2
  const half = Math.min(width - 0.31, garage.w) / 2
  const centre = Math.max(l + half + 0.08, Math.min(r - half - 0.08, garage.x))
  const head = Math.min(drive.top - 0.1, garage.top)
  const back = shaded(paint(1), 0.35)
  panel(k, l, centre - half, drive.low, head, -drive.deep, back)
  panel(k, centre + half, r, drive.low, head, -drive.deep, back)
  panel(k, l, r, head, drive.top, -drive.deep, back)
  paintDoor(k, plan, { ...garage, x: centre, w: 2 * half, top: head, deep: drive.deep }, paint)
  const start = drive.low,
    stop = drive.top - 0.09
  for (const at of [l + 0.1, r - 0.1])
    k.cyl(at, (start + stop) / 2, -0.09, 0.063, 0.063, stop - start, 'enamel:#d5cbbd', 8)
  k.box(drive.x, drive.top - 0.045, -0.09, width, 0.09, 0.16, trim)
  terrace(k, bay, paint(4))
  glazed(k, lower, 'glass:#627775')
  glazed(k, upper, 'glass:#91a4a6')
  balustrade(k, x - wide / 2, x + wide / 2, lower.low, -0.035, '#857463', 1.02)
  return true
}

function terraceHomes(k: Kit, site: Feature) {
  for (const plan of homePlans.get(site.id)!) {
    // The rails are inside the brick frames, replacing the generic glass Juliets.
    paintHome(k, { ...plan, options: { ...plan.options, juliet: undefined } }, false, gardens)
  }
}

export default {
  homes: { w486148001: scholars, w598831851: terraceHomes, w598831852: terraceHomes },
} satisfies Place
