import type { Feature } from '../../../geo'
import { wallFooting } from '../../foundations'
import { later, type Kit } from '../../kit'
import { walkHeight } from '../../walkHeight'
import { quad } from '../eddingtonElevations'
import { paintBlockPlan } from '../homeBlockPaint'
import { beside, blockPlans, type BlockPlan, type Wall } from '../homeBlockPlan'
import { coat, face, flat, panel, shaded, type Coat, type Point } from '../homeFinish'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { toWorld } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'

// Mecanoo Lot 3, looking north-west on Turing Way. Hugh Venables,
// 16 March 2024 (Geograph 7729275), and John Sutton, 10 May 2023
// (7479293). Distances from the west end of each run are estimates.
const porcelain = 'enamel:#eef1f4'
const reveal = flat(porcelain)
const frame = 'enamel:#394653'
const glass = ['glass:#53697e', 'glass:#68829b', 'glass:#384e64', 'glass:#899593']
type Row = [sill: number, head: number, starts: number[], widths?: number[]]

// The closely spaced first upper row carries eight lights. Higher up,
// stagger the heads and leave the broad brick piers between groups.
const point: Row[] = [
  [0.92, 3.08, [1.95, 4.75, 16.16, 18.66], [2.25, 2, 2.05, 2.6]],
  [
    3.56,
    6.23,
    [1.95, 4.75, 7.37, 10.21, 12.74, 15.96, 18.66, 22.34],
    [2.25, 2, 2.32, 1.83, 2.28, 2.06, 2.6, 2.18],
  ],
  [6.53, 9.08, [1.95, 4.75, 8.41, 13.35, 15.96, 18.66], [2.25, 2, 2.52, 1.88, 1.85, 2.6]],
  [9.26, 11.83, [4.75, 9.16, 13.35, 17.27, 21.44]],
  [12.08, 14.54, [1.95, 4.75, 8.41, 12.74, 15.96, 20.47]],
]
const lowWing: Row[] = [
  [0.68, 2.98, [1.17, 4.43, 8.94, 12.56, 15.61, 19.94, 23.23]],
  [3.54, 5.99, [1.17, 4.43, 7.4, 10.97, 15.61, 19.94, 23.23]],
  [6.53, 8.91, [1.17, 4.43, 8.94, 12.56, 15.61, 19.94, 23.23]],
]
const hall: Row[] = [
  [5.32, 7.76, [0.83, 4.5, 7.52, 11.27]],
  [8.62, 11.06, [0.83, 5.01, 8.66, 11.68]],
  [12.13, 14.52, [3.52, 7.52, 11.27]],
]

// Suppress the stock rectangular brick reveals. The four planes of
// each white lining taper all the way back to the aluminium casement.
function opening(l: number, w: number, low: number, top: number, deep: number): Hole {
  return { kind: 'passage', x: l + w / 2, w, low, top, deep, lights: 1 }
}

function lining(k: Kit, { x, w, low: b, top: t, deep }: Hole, inset: number) {
  const l = x - w / 2,
    r = x + w / 2,
    z = -deep
  const L = l + inset,
    R = r - inset,
    B = b + inset,
    T = t - inset
  // Light falls away towards the deep corner under the head. Keep the
  // outer lip white even where the street sees almost none of the glass.
  const jamb = (corners: Point[], shade: number[]) =>
    face(
      k,
      corners,
      reveal,
      corners.map(([, y, d]) => [-d, y]),
      shade
    )
  jamb(
    [
      [l, b, 0],
      [L, B, z],
      [L, T, z],
      [l, t, 0],
    ],
    [1, 0.56, 0.09, 0.58]
  )
  jamb(
    [
      [R, B, z],
      [r, b, 0],
      [r, t, 0],
      [R, T, z],
    ],
    [0.56, 1, 0.58, 0.09]
  )
  quad(k, [l, b, 0], [r, b, 0], [R, B, z], [L, B, z], 'enamel:#c1cbd4')
  quad(k, [l, t, 0], [L, T, z], [R, T, z], [r, t, 0], 'enamel:#798594')
}

function light(k: Kit, o: Hole, seed: number) {
  const { x, w, low, top, deep } = o
  // The square light on the return of 3A has a much broader white bezel.
  const inset = top - low < 1.8 ? 0.3 : 0.145
  const wide = w - 2 * inset,
    high = top - low - 2 * inset
  lining(k, o, inset)
  casement(k, x, low + inset, wide, high, -deep, 1, 'plain', frame, seed, undefined, glass[seed % glass.length])
  bar(k, x, low + inset + high * 0.29, 0.041 - deep, wide - 0.11, 0.048, 0.065, frame)
  for (const side of [-1, 1])
    bar(k, x + side * (w / 2 + 0.017), (low + top) / 2, 0.014, 0.036, top - low, 0.04, porcelain)
  k.box(x, low - 0.018, 0.019, w + 0.076, 0.038, 0.062, frame)
}

function lobby(k: Kit, o: Hole) {
  const { x, w, low, top, deep } = o
  lining(k, o, 0)
  const h = Math.min(top - low - 0.22, 2.46)
  casement(k, x, low, w, h, -deep, 4, 'plain', frame, 0, undefined, 'glass:#35444c')
  casement(k, x, low + h, w, top - low - h, -deep, 4, 'plain', frame, 1, undefined, 'glass:#506274')
  for (const s of [-1, 1]) k.box(x + s * 0.115, low + 1.07, 0.117 - deep, 0.032, 0.56, 0.091, 'metal:#a8abad')
  // Intercom on the west reveal, with a call button and a dark reader.
  const l = x - w / 2,
    r = x + w / 2
  k.box(l + 0.026, low + 1, -0.58, 0.058, 0.43, 0.18, 'metal:#49515b')
  k.box(l + 0.06, low + 1.08, -0.58, 0.014, 0.115, 0.126, 'glass:#182231')
  k.box(l + 0.061, low + 0.91, -0.58, 0.015, 0.045, 0.045, 'enamel:#ad514b')
  // A low dark panel and a narrow light trim beside the eastern jamb.
  // The photograph does not resolve any lettering or fittings.
  bar(k, r + 0.035, (low + top) / 2, 0.014, 0.07, top - low, 0.04, porcelain)
  k.box(r + 0.53, low + 0.77, 0.02, 0.68, 1.07, 0.047, 'enamel:#393e42')
  k.box(r + 0.89, low + 0.77, 0.025, 0.04, 1.07, 0.055, porcelain)
}

function frontage(k: Kit, plan: BlockPlan, wall: Wall, rows: Row[], w: number, top: number) {
  const { frame: axes, datum } = plan
  const a = toWorld(axes, wall.p),
    b = toWorld(axes, wall.q)
  const base = k.scope === 'district' ? wallFooting(a, b, datum, -0.12) : 0
  const brick = coat(plan.options.wall!)
  const phase = ((b[0] - a[0]) * a[0] + (b[1] - a[1]) * a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1])
  const depth = rows === lowWing ? 0.23 : rows === point ? 0.32 : 0.36
  const windows = rows.flatMap(([sill, head, starts, widths]) =>
    starts.map((x, i) => opening(x, widths?.[i] ?? 2.03, sill, head, depth))
  )
  const holes = [...windows]
  if (rows === point) {
    // The intercom supports a closed entrance. Keep the mapped courtyard
    // access on edge 2 and the existing solid outline on this side.
    const [x, z] = toWorld(axes, beside(wall, 10.55, 0.06))
    const step = k.scope === 'district' ? walkHeight(x, z) - datum + 0.04 : 0.04
    const entry = opening(8.4, 4.3, step, 3.17, 0.77)
    holes.push(entry)
    lobby(k, entry)
  }
  if (plan.id === 'w501347113') hallBase(k, plan, wall, w, base, brick, holes)
  paintWall(k, {
    w,
    base,
    tops: [
      [0, top],
      [w, top],
    ],
    holes,
    phase,
    paint: () => brick,
  })
  windows.forEach((o, i) => light(k, o, i + Math.round(o.x * 3)))
}

// Recess only the street end of the hall under the high projecting head.
// The side wall retains its stair and doors beyond this first bay.
function hallBase(k: Kit, plan: BlockPlan, wall: Wall, w: number, base: number, brick: Coat, holes: Hole[]) {
  const front = wall.source.includes(8)
  const l = front ? 0.48 : 0.98,
    r = w - 0.39
  const h = opening(l, r - l, base, 4.78, 0.86)
  holes.push(h)
  const shade = shaded(brick, 0.16)
  const inside = 'matte:#464143'
  quad(k, [l, base, 0], [l, base, -h.deep], [l, h.top, -h.deep], [l, h.top, 0], inside)
  quad(k, [r, base, -h.deep], [r, base, 0], [r, h.top, 0], [r, h.top, -h.deep], inside)
  quad(k, [l, h.top, 0], [l, h.top, -h.deep], [r, h.top, -h.deep], [r, h.top, 0], inside)
  const door = wall.openings.find((o) => o.letter === 'D')
  if (!front || !door) {
    panel(k, l, r, base, h.top, -h.deep, shade)
    return
  }
  const left = door.x - door.w / 2,
    right = door.x + door.w / 2
  const [x, z] = toWorld(plan.frame, beside(wall, door.x, 0.4))
  const step = k.scope === 'district' ? walkHeight(x, z) - plan.datum + 0.06 : 0.03
  panel(k, l, left, base, h.top, -h.deep, shade)
  panel(k, right, r, base, h.top, -h.deep, shade)
  panel(k, left, right, 3.62, h.top, -h.deep, shade)
  k.box(door.x, (step + base) / 2, -h.deep / 2, door.w + 0.3, step - base, h.deep, 'stone:#b9b4a8')
  casement(k, door.x, step, door.w, 3.62 - step, -h.deep, 2, 'plain', frame, 1, undefined, 'glass:#33434d')
  bar(k, door.x, step + 2.39, 0.04 - h.deep, door.w - 0.1, 0.08, 0.074, frame)
  for (const at of [left - 0.37, right + 0.37, r - 0.22])
    k.box(at, (base + h.top) / 2, -0.19, 0.31, h.top - base, 0.38, 'stone:#d5cdbd')
}

function lot(k: Kit, site: Feature) {
  const plan = blockPlans.get(site.id)!
  if (plan.far) return paintBlockPlan(k, plan)
  const { frame: axes, volumes } = plan
  const walls = volumes[0].walls.map((wall) => {
    const edge = wall.source[0]
    const turn = site.id === 'w501347113' && edge === 0
    const rows: Row[] | undefined = turn
      ? [[9.34, 11.03, [0.77], [1.7]]]
      : site.id === 'w501347113' && edge === 8
        ? hall
        : site.id === 'w501347115' && edge === 4
          ? point
          : site.id === 'w501347116' && edge === 3
            ? lowWing
            : undefined
    if (!rows) return wall
    const top = Math.min(...wall.stretches.map((s) => Math.min(s.y0, s.y1))) - 0.22
    const w = turn ? wall.bays[1] : wall.bays.at(-1)!
    later(k, () =>
      k.at(axes.x, 0, axes.z, Math.atan2(-axes.dz, axes.dx), () =>
        alongEdge(k, wall.p, wall.q, () => frontage(k, plan, wall, rows, w, top))
      )
    )
    // The block painter retains every roof and the coping above this cut.
    // O leaves an unlined opening only in this copy of the render plan.
    const cut = { ...wall.openings[0], letter: 'O', x: w / 2, w, top }
    return { ...wall, openings: [cut, ...wall.openings.filter((o) => o.x > w)], patches: [] }
  })
  paintBlockPlan(k, { ...plan, volumes: [{ ...volumes[0], walls }, ...volumes.slice(1)] })
}

export default { homes: { w501347113: lot, w501347115: lot, w501347116: lot } } satisfies Place
