import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { foundationLevel, wallProfile } from '../foundations'
import { walkHeight } from '../walkHeight'
import {
  coat,
  colourOf,
  dim,
  face,
  flat,
  panel,
  shaded,
  sheet,
  soldiers,
  type Coat,
  type Point,
} from './homeFinish'
import {
  casement,
  paintBay,
  paintDoor,
  flaredHead,
  paintHead,
  paintImposts,
  paintPorch,
  paintReveals,
  paintWall,
  paintWindow,
  plinthHigh,
  lightRoom,
  type Hole,
} from './homeFronts'
import { paintGarden } from './homeGarden'
import { hillsDining } from './hillsDining'
import { paintModern, raised } from './homeModern'
import {
  beside,
  carportPosts,
  courseHigh,
  covered,
  doorWidth,
  endBays,
  frontBays,
  homePlans,
  lengthOf,
  longest,
  jamb,
  passageOf,
  quoin,
  roofHeight,
  stackAt,
  stackEnds,
  toLocal,
  toWorld,
  type Block,
  type Cover,
  type Edge,
  type HomePlan,
  type PlacedBay,
} from './homePlan'
import {
  alongEdge,
  bayRoof,
  convexParts,
  joinedEdge,
  paintCheeks,
  paintLoft,
  paintRoof,
  paintStack,
  ridgeLine,
  splayTop,
} from './homeRoof'
import { paintCellar, paintShop, paintSplayTop, paintSteps, shopOpening, splayOpenings } from './homeShop'
import { cogs, terraceBay, terraceEaves, terraceOpening, terraceTrifles } from './homeTerrace'
import type { Bay, WallPlan, Window } from './homeTypes'
import { paintDormers, paintGables } from './homeVilla'

const storey = 2.65
const reveal = 0.09

/** Threshold of the front door over the datum of the home. */
export function threshold(plan: HomePlan, inStreet = true) {
  const { porch, raise = 0 } = plan.options
  if (!inStreet) return 0.06 + raise
  const [x, z] = toWorld(plan.frame, [plan.door, porch === 'glazed' ? -1.45 : -0.3])
  return walkHeight(x, z) - plan.datum + 0.07 + raise
}
/** Highest ground along the foot of an opening, over the datum of the home. */
export function groundAt(plan: HomePlan, { p, q }: Edge, x: number, w: number, inStreet = true) {
  if (!inStreet) return 0
  const long = lengthOf({ p, q })
  const [du, dv] = [(q[0] - p[0]) / long, (q[1] - p[1]) / long]
  const heights = [-w / 2, 0, w / 2].map((s) => {
    const [px, pz] = toWorld(plan.frame, [p[0] + (x + s) * du + 0.3 * dv, p[1] + (x + s) * dv - 0.3 * du])
    return walkHeight(px, pz)
  })
  return Math.max(...heights) - plan.datum
}

/** Tops of the windows on each floor. The upper ones keep off the lintels and bricks under the eaves. */
export function windowHead({ options, eaves }: HomePlan, floor: number) {
  const { floors = 2, glazing, heads, lintel, dentil } = options
  if (!floor) return heads?.[0] ?? (glazing === 'sash' ? 2.42 : 2.16)
  const under = 0.2 + (lintel ? 0.21 : 0) + (dentil ? 0.17 : 0)
  const first = heads?.[1] ?? Math.min(eaves - under - Math.max(0, floors - 2) * storey, 5.75)
  return first + (floor - 1) * storey
}
/** Height of the roof over a point of a wall. */
export function roofOver(tops: Vec2[], x: number) {
  for (let i = 1; i < tops.length; i++) {
    const [[a, y], [b, h]] = [tops[i - 1], tops[i]]
    if (x <= b + 1e-6) return y + (Math.max(0, x - a) / (b - a || 1)) * (h - y)
  }
  return tops.at(-1)![1]
}
/** Openings of one wall, clear of its neighbours, wings and corners. */
export function openings(plan: HomePlan, block: Block, edge: Edge, inStreet = true): Hole[] {
  const { options, seed, wide, side, eaves, far } = plan
  const w = lengthOf(edge)
  if (joinedEdge(edge) || w < 0.8) return []
  const tops = raised(plan, block, edge)
  const roofAt = Math.min(...tops.map((t) => t[1]))
  const { floors = 2, tall: [low, high] = [1.35, 1.2], glazing } = options
  const result: Hole[] = []
  const ground = Math.min(windowHead(plan, 0), roofAt - 0.2)
  function add(o: Partial<Hole> & Pick<Hole, 'x' | 'w' | 'low' | 'top'>, least = 0.1, room?: number) {
    const hole: Hole = { kind: 'window', deep: reveal, lights: 1, ...o }
    if (hole.kind === 'door' && block.wing?.paint) hole.colour = block.wing.paint
    hole.w = Math.min(hole.w, w - 0.3)
    if (hole.w < 0.35) return
    // Nudge an opening off the corner where the survey is a little short.
    if (hole.x - hole.w / 2 < least) hole.x = Math.min(least + hole.w / 2, hole.x + 0.5)
    if (hole.x + hole.w / 2 > w - least) hole.x = Math.max(w - least - hole.w / 2, hole.x - 0.5)
    if (hole.x - hole.w / 2 < least - 0.01 || hole.x + hole.w / 2 > w - least + 0.01) return
    // Garden doors stand on the ground like the others.
    if (hole.kind === 'window' && hole.low < 0.3) {
      hole.low = groundAt(plan, edge, hole.x, hole.w, inStreet) + 0.1
      hole.top = Math.max(hole.top, hole.low + 1.95)
    }
    // Under a low roof a window moves down before it gets shorter.
    const drop = Math.max(0, hole.top - (roofAt - 0.1))
    hole.top -= drop
    if (hole.kind === 'window' && hole.low > 2.2) hole.low = Math.max(2.4, hole.low - drop)
    if (hole.top - hole.low < 0.3 || covered(edge, hole, room)) return
    if (
      result.some(
        (r) => Math.abs(r.x - hole.x) < (r.w + hole.w) / 2 + 0.08 && r.low < hole.top && hole.low < r.top
      )
    )
      return
    if (roofAt - hole.top < 0.23) hole.room = roofAt - hole.top - 0.02
    result.push(hole)
  }
  // A window in the gable stops below the slope over its two sides.
  const inGable = (x: number, wd: number, n: number, head?: number, h = 1.3) => {
    const roof = Math.min(...[x - wd / 2, x + wd / 2].map((at) => roofOver(tops, at)))
    const top = Math.min(head ?? Infinity, roof - 0.3)
    const hole: Hole = { kind: 'window', x, w: wd, low: Math.max(top - h, 2.4), top, deep: reveal, lights: n }
    const taken = result.some((r) => Math.abs(r.x - x) < (r.w + wd) / 2 + 0.08 && r.top > hole.low - 0.05)
    if (top - hole.low > 0.35 && x - wd / 2 > 0.1 && x + wd / 2 < w - 0.1 && !taken && !covered(edge, hole))
      result.push(hole)
  }
  const heads = (i: number) => (i ? windowHead(plan, i) : ground)
  const u = (x: number) => x - edge.p[0]
  // Every door but the one at the front stands on the ground before it. A garage has no step.
  const store = (x: number, wd: number, head?: number, high?: number) => {
    const garage = wd >= 1.8
    const low = head && high ? head - high : groundAt(plan, edge, x, wd, inStreet) + (garage ? 0.01 : 0.07)
    add({
      kind: 'door',
      style: garage ? 'garage' : 'plank',
      colour: garage ? undefined : (options.storePaint ?? '#66706c'),
      x,
      w: wd,
      low,
      top: Math.min(roofAt - 0.15, head ?? low + (garage ? 2.1 : 2)),
      deep: garage ? 0.07 : reveal,
    })
  }
  // Openings named in the street file take the place of the usual ones.
  const planned = (about: WallPlan, upper: number) => {
    const bay = about.bay && endBays(plan).find((e) => e.edge === edge)?.bay
    const behind = (x: number, wd: number, floor: number) =>
      bay && bay.storeys >= floor && Math.abs(x - bay.centre) < (wd + bay.wide - 0.1) / 2
    if (about.door !== undefined) {
      const step = groundAt(plan, edge, about.door * w, 0.96, inStreet) + 0.07
      add({ kind: 'door', x: about.door * w, w: 0.96, low: step, top: step + 2.08, deep: reveal })
    }
    for (const [at, wd, n = 1, head, h] of about.lower ?? []) {
      const top = head ?? ground
      if (behind(at * w, wd, 1)) continue
      else if (n) add({ x: at * w, w: wd, low: top - (h ?? low), top, lights: n })
      else store(at * w, wd, head, h)
    }
    for (let i = 1; i < floors; i++)
      for (const [at, wd, n = 1, head = upper, h = high] of about.upper ?? []) {
        const top = head + (i - 1) * storey
        if (top < roofAt + 0.3 && !behind(at * w, wd, i + 1))
          add({ x: at * w, w: wd, low: top - h, top, lights: n })
      }
    for (const [at, wd, n = 1, head, h] of about.gable ?? []) inGable(at * w, wd, n, head, h)
    return result
  }
  if (edge.splay) {
    const step = groundAt(plan, edge, w / 2, 1, inStreet) + 0.07
    for (const o of splayOpenings(plan, w, step, ground, heads)) add(o)
    return result
  }
  // A shopfront takes its place before the other windows of its floor.
  const shopfront = block === plan.main && shopOpening(plan, edge, w, heads(1) - high)
  if (shopfront) {
    const low = groundAt(plan, edge, shopfront.x, shopfront.w, inStreet) + 0.06
    add({ ...shopfront, low }, 0.05)
  }
  if (block === plan.main && edge.face === 'front') {
    // Positions run from the door end to the far end.
    const place = (at: number) => u(side > 0 ? wide * (1 - at) : wide * at)
    const step = threshold(plan, inStreet)
    const { porch, doorStyle } = options
    // The bricks at an open corner keep clear of every opening.
    const edges = quoinRoom(plan)
    const between = (o: Partial<Hole> & Pick<Hole, 'x' | 'w' | 'low' | 'top'>) => {
      const x = o.x + edge.p[0]
      const inner = Math.min(Math.max(x, edges[0] + o.w / 2), wide - edges[1] - o.w / 2)
      add({ ...o, x: u(Math.abs(inner - x) < 0.5 ? inner : x) })
    }
    if (doorStyle === 'garage') {
      const broad = Math.min(wide - 0.5, 4.8)
      const low = groundAt(plan, edge, u(wide / 2), broad, inStreet) + 0.01
      add({
        kind: 'door',
        x: u(wide / 2),
        w: broad,
        low,
        top: Math.min(roofAt - 0.15, low + 2.1),
        deep: 0.07,
      })
    } else if (doorStyle !== 'none') {
      const kind = porch === 'arch' || porch === 'recess' || porch === 'round' ? porch : 'door'
      const tall = { arch: 2.28, recess: 2.14, round: 2.54, door: 2.08 + (glazing === 'sash' ? 0.38 : 0) }
      const deep = { arch: 0.75, recess: 0.7, round: 0.13, door: reveal }
      const top =
        options.thrift && (kind === 'door' || kind === 'recess') && Math.abs(heads(0) - step - 2.4) < 0.3
          ? heads(0)
          : step + tall[kind]
      const door = { x: u(plan.door), w: doorWidth(plan), low: step, top }
      // The home keeps its front door beside a store and below a low roof.
      const fit = covered(edge, door) ? beside(edge, door) : door
      const inset = kind === 'door' ? undefined : options.porchSize?.[1]
      add({ kind, ...fit, deep: inset ?? deep[kind] }, 0.06, fit === door ? undefined : 0)
    }
    const way = passageOf(plan)
    if (way)
      add(
        { ...way, kind: 'passage', x: u(way.u), low: groundAt(plan, edge, u(way.u), way.w, inStreet) + 0.02 },
        jamb
      )
    const bays = frontBays(plan)
    const behind = (x: number, wd: number, floor: number) =>
      bays.some((b) => b.storeys >= floor && Math.abs(x - u(b.centre)) < (wd + b.wide - 0.1) / 2)
    // Close the wall only as high as the bay. A third storey can have
    // paired sashes directly above a two-storey projection.
    for (const [at, wd, n = 1, head, h] of options.lower ?? []) {
      const x = place(at)
      const top = head ?? heads(0)
      if (behind(x, wd, 1)) continue
      if (n) between({ x, w: wd, low: top - (h ?? low), top, lights: n })
      else store(x, wd, head, h)
    }
    for (let i = 1; i < floors; i++)
      for (const [at, wd, n = 1, head, named] of options.upperWindows ?? []) {
        const x = place(at)
        if (behind(x, wd, i + 1)) continue
        const topSash =
          plan.type === 'tallTownRow' && glazing === 'sash' && i > 1 && i === floors - 1
            ? options.topSashHeight
            : undefined
        // A small window over the stair is shorter.
        const h = named ?? topSash ?? (wd < 0.7 && n === 1 && glazing !== 'sash' ? Math.min(high, 0.95) : high)
        const top = head === undefined ? heads(i) : head + (i - 1) * storey
        between({ x, w: wd, low: top - h, top, lights: n })
      }
    for (const [at, wd, n = 1, head, h] of options.gableWindows ?? []) inGable(place(at), wd, n, head, h)
    return result
  }
  const own = longest(block, edge.face) === edge ? edge.face : undefined
  if (block.place && block !== plan.main) {
    const { wing } = block
    if (wing?.garage && (edge.face === 'front' || block.place === 'front')) {
      if (edge.face === 'front') {
        const low = groundAt(plan, edge, w / 2, Math.min(w - 0.4, 2.5), inStreet) + 0.01
        add({
          kind: 'door',
          style: 'garage',
          colour: wing.paint,
          x: w / 2,
          w: Math.min(w - 0.4, 2.5),
          low,
          top: Math.min(low + 2.1, roofAt - 0.16),
          deep: 0.07,
        })
      }
      return result
    }
    const front = edge.face === 'front'
    const upper = Math.min(wing!.eaves - 0.22, heads(1))
    const two = wing!.eaves > 4.4
    const named = own && wing!.walls?.[own]
    if (named) return planned(named, upper)
    const outward = edge.face === block.place
    if (far && !outward && !front) return result
    // A long wall gets a row of rooms on both floors.
    if (w > 5 && !wing!.open) {
      const rooms = Math.round(w / 3.4)
      for (let i = 0; i < rooms; i++) {
        const [wd, n] = (i + seed) % 2 ? [1.2, 2] : [1.7, 3]
        const x = ((i + 0.5) * w) / rooms
        add({ x, w: wd, low: ground - low, top: ground, lights: n, plain: !front })
        if (two) add({ x, w: wd, low: upper - high, top: upper, lights: n, plain: !front })
      }
      return result
    }
    if (!outward) {
      if (w > 2.6 && two) add({ x: w / 2, w: 0.8, low: upper - 1, top: upper, lights: 1, plain: true })
      return result
    }
    if (!wing!.open) {
      const span = Math.min(w - 0.9, block.place === 'front' ? 1.7 : 1.9)
      if (front) add({ x: w / 2, w: span, low: ground - low, top: ground, lights: 3 })
      // Wide garden doors on a low extension.
      else
        add({
          x: w / 2,
          w: span,
          low: roofAt > 2.35 ? 0.12 : 0.95,
          top: Math.min(2.16, roofAt - 0.18),
          lights: 2,
          plain: true,
        })
    }
    if (two)
      add({
        x: w / 2,
        w: Math.min(w - 0.9, options.thrift ? 0.95 : 1.4),
        low: upper - (options.thrift ? 1.2 : high),
        top: upper,
        lights: options.thrift ? 1 : 2,
        plain: !front,
      })
    return result
  }
  if (options.doorStyle === 'garage' || (floors === 1 && eaves < 2.2)) return result
  const list = (windows: Window[], i: number, h: number, head: number) => {
    for (const [at, wd, n = 1] of windows)
      add({ x: at * w, w: wd, low: head - h, top: head, lights: n, plain: true }, i ? 0.2 : 0.1)
  }
  // The far end of an open passage.
  const way = edge.face === 'rear' && passageOf(plan)
  if (way && way.through) {
    const x = edge.p[0] - way.u
    if (x > 0 && x < w)
      add(
        {
          ...way,
          kind: 'passage',
          x,
          low: groundAt(plan, edge, x, way.w, inStreet) + 0.02,
          top: way.end,
          deep: 0,
        },
        jamb
      )
  }
  const named = own && own !== 'front' ? options.walls?.[own] : undefined
  if (named) return planned(named, windowHead(plan, 1))
  if (edge.face === 'rear') {
    // The kitchen backs on to the hall and the garden doors on to the bay.
    const flip = side < 0
    // Several flats behind one long wall each get the same set.
    const homes = Math.max(1, Math.round(w / 6.5))
    for (let n = 0; n < homes; n++) {
      const at = (f: number) => (n + (flip !== n % 2 > 0 ? 1 - f : f)) / homes
      if (w > 3) {
        const patio = Math.min(1.6, (w / homes) * 0.3)
        add({ x: at(0.3) * w, w: patio, low: 0.1, top: 2.12, lights: 2, plain: true })
        add({ x: at(0.74) * w, w: 1.15, low: 1.02, top: 2.12, lights: 2, plain: true })
      } else list([[0.5, Math.min(1.2, w - 0.6), 2]], 0, 1.1, 2.1)
      for (let i = 1; i < floors; i++)
        list(
          w > 3
            ? [
                [at(0.3), 1.25, 2],
                [at(0.75), 0.8, 1],
              ]
            : [[0.5, 0.9, 1]],
          i,
          1.1,
          heads(i)
        )
    }
    return result
  }
  if (w < 3.5) return result
  // A stair window and a small one below on an open side.
  const door = (edge.face === 'left') === side < 0
  if (door && floors > 1) list([[edge.face === 'left' ? 0.52 : 0.48, 0.6, 1]], 1, 0.9, heads(1) - 0.35)
  if (seed % 3) list([[edge.face === 'left' ? 0.3 : 0.7, 0.62, 1]], 0, 0.75, 2.1)
  return result
}

/** Width of the bricks at the left and right end of a front, with their teeth. */
function quoinRoom(plan: HomePlan): Vec2 {
  const room = plan.options.quoins ? quoin.wide + quoin.tooth + 0.05 : 0.1
  return [cornered(plan, 0) ? room : 0.1, cornered(plan, 1) ? room : 0.1]
}
/** The front has bricks down its free ends and where the street file asks for them. */
const cornered = ({ options, joined }: HomePlan, end: 0 | 1) =>
  !joined[end] || options.quoinsAt === (end ? 'right' : 'left')
/** Tops of the windows of a bay. */
export function bayHeads(plan: HomePlan, bay: Bay | PlacedBay) {
  const { eaves, options } = plan
  const { top } = bay
  const lower = Math.min(windowHead(plan, 0), eaves - 0.35)
  const room =
    top === 'roof' && 'centre' in bay ? eaves - bayRoof(plan, bay).level + 0.21 : bay.walls ? 0.45 : 0.24
  const upper = Math.min(eaves - (top === 'hip' ? 0.42 : room), options.heads?.[1] ?? 5.75)
  return { lower, upper }
}

function finishOf(plan: HomePlan, block: Block, edge: Edge): (y: number) => Coat {
  const { options } = plan
  const { wall = 'brick', upper = wall, sides, split = 2.72 } = options
  if (block.wing?.wall) {
    const own = coat(block.wing.wall)
    return () => own
  }
  const street = edge.face === 'front' || block.place === 'front'
  if (!street && sides) {
    const own = coat(sides)
    return () => own
  }
  const [a, b] = [coat(wall), coat(upper)]
  return (y) => (y > split ? b : a)
}

// Fit the same recess with a single plane. The frame meets the panes
// edge to edge, without a second surface just behind the glass.
function distantWindow(k: Kit, plan: HomePlan, o: Hole) {
  const { options } = plan
  const { x, w, low, top, deep, lights } = o
  const left = x - w / 2
  const frame = options.frame ?? '#eeece4'
  const bar = Math.min(0.065, w / (3 * lights), (top - low) / 3)
  const pitch = (w - bar) / lights
  // paintWall allows a centimetre below the sill.
  sheet(k, left, left + w, low - 0.01, low + bar, -deep, frame)
  sheet(k, left, left + w, top - bar, top, -deep, frame)
  for (let i = 0; i <= lights; i++) {
    const l = left + i * pitch
    sheet(k, l, l + bar, low + bar, top - bar, -deep, frame)
    if (i < lights) sheet(k, l + bar, l + pitch, low + bar, top - bar, -deep, lightRoom(plan, o, i))
  }
}

/** A place can replace one main wall while keeping the planned roof, wings and party walls. */
export type HomeWallPainter = (
  k: Kit,
  plan: HomePlan,
  edge: Edge,
  wall: Parameters<typeof paintWall>[1] & { holes: Hole[] }
) => boolean

const fullPartyWall = (edge: Edge) => edge.covers.some((c) => c.joined && c.to - c.from > lengthOf(edge) - 0.12)

function paintBlock(k: Kit, plan: HomePlan, block: Block, distant: boolean, customWall?: HomeWallPainter) {
  const { options, far, datum } = plan
  const inStreet = k.scope === 'district'
  const { wing } = block
  const { split = 2.72, quoins, band, dentil, panels, panelFrom = 1.5, plinth } = options
  for (const edge of block.edges) {
    const w = lengthOf(edge)
    if (w < 0.03) continue
    // A wing needs no wall against a part of the home which is as high.
    const shut =
      block === plan.main
        ? []
        : edge.covers
            .filter((c) => !c.joined && !c.low && !c.behind && c.top > wing!.eaves - 0.3)
            .sort((s, t) => s.from - t.from)
    if (shut.some((c) => c.to - c.from > w * 0.8)) {
      // A gable or the high side of a lean-to shows over a lower roof against it.
      const tops = raised(plan, block, edge)
      const high = ({ from, to }: Cover) =>
        Math.max(...[from, (from + to) / 2, to].map((x) => roofOver(tops, x)))
      const runs = block.over && edge.face !== block.place && /front|rear/.test(edge.face)
      const hidden = shut.filter((c) => runs || (c.least ?? c.top) > high(c) - 0.03)
      if (!wing!.glazed) paintRest(k, plan, block, edge, hidden)
      continue
    }
    const other = edge.face === 'left' ? plan.joined[0] : edge.face === 'right' ? plan.joined[1] : false
    // Nothing shows between two homes under one roof in the street. A home
    // drawn on its own needs the wall.
    if (
      inStreet &&
      block === plan.main &&
      typeof other !== 'boolean' &&
      joinedEdge(edge) &&
      other.roof === plan.roof &&
      fullPartyWall(edge)
    )
      continue
    const [a, b] = [toWorld(plan.frame, edge.p), toWorld(plan.frame, edge.q)]
    const foot = inStreet ? wallProfile(a, b, datum, -0.12).base : 0
    const holes = openings(plan, block, edge, inStreet)
    const paint = finishOf(plan, block, edge)
    // Keep the bond running on from one house to the next.
    const phase = (a[0] * (b[0] - a[0]) + a[1] * (b[1] - a[1])) / w
    const tops = raised(plan, block, edge)
    alongEdge(k, edge.p, edge.q, () => {
      if (wing?.glazed) {
        const top = Math.min(...tops.map((t) => t[1]))
        panel(k, 0, w, foot, 0.55, 0, coat(options.sides ?? options.wall ?? 'brick'), phase)
        if (top > 1)
          casement(
            k,
            w / 2,
            0.55,
            w,
            top - 0.6,
            -0.06,
            Math.max(2, Math.round(w / 0.8)),
            'plain',
            options.frame
          )
        // Glass on up to a sloping roof.
        const ring: Point[] = [
          [0, top - 0.05, -0.04],
          [w, top - 0.05, -0.04],
          ...tops
            .slice()
            .reverse()
            .map(([x, y]): Point => [x, y, -0.04]),
        ]
        if (Math.max(...tops.map((t) => t[1])) > top + 0.03)
          face(
            k,
            ring,
            flat('glass:#4a545b'),
            ring.map(([x, y]) => [x, y])
          )
        return
      }
      const street = block === plan.main && edge.face === 'front'
      // The shop additions at 36–42 Hills Road extend the ground floors
      // of the original houses. Keep the storey above their old fronts.
      const dining = !far && edge.face === 'front' && hillsDining[plan.id]
      const glazed = !!dining && block.place === 'front'
      if (glazed) {
        const step = holes.find((o) => o.kind === 'door')?.low ?? 0.07
        k.at(0, step, 0, 0, () => dining(k, w))
      }
      const base = dining && street ? 3.32 : (wing?.open ?? foot)
      const reveals = street && !far && !edge.splay ? options.reveals : undefined
      const reveal = reveals ? flat(reveals) : undefined
      const sills = distant || far ? undefined : street ? 'street' : 'plain'
      if (
        block === plan.main &&
        customWall?.(k, plan, edge, { w, base, tops, holes, paint, phase, reveal, sills })
      )
        return
      paintWall(k, { w, base, tops, holes: far ? [] : holes, paint, phase, reveal, sills })
      if (options.ribs && !far && !block.place && !joinedEdge(edge))
        paintRibs(k, w, options.ribs, holes, paint, phase)
      if (reveals) for (const o of holes) if (!/shop|passage/.test(o.kind)) paintReveals(k, o, w, reveals)
      if (options.imposts && street && !far)
        for (const o of holes) if (/round|arch/.test(o.kind)) paintImposts(k, o, w, options.imposts)
      for (const o of holes) {
        if (distant && !glazed && o.kind === 'window' && o.lights > 0) {
          distantWindow(k, plan, o)
          continue
        }
        if (
          options.thrift &&
          !far &&
          terraceOpening(
            k,
            plan,
            o,
            paint,
            block === plan.main && (edge.face === 'front' || !!options.allHeads),
            glazed
          )
        )
          continue
        if (o.kind === 'shop') paintShop(k, plan, o, edge)
        else if (o.kind === 'window') paintWindow(k, plan, o, w)
        else paintDoor(k, plan, far && o.kind !== 'passage' ? { ...o, kind: 'door', deep: 0 } : o, paint)
      }
      const blocked = holes.slice()
      if (block === plan.main && edge.face === 'front' && options.doorHead && !far)
        for (const { x, top } of holes.filter((o) => o.kind === 'door' && o.style !== 'garage')) {
          const [from, to] = doorHead(plan, edge, x)
          panel(k, from, to, top, top + 0.24, 0.014, coat(options.doorHead), phase)
          blocked.push({ ...holes[0], x: (from + to) / 2, w: to - from, low: top, top: top + 0.24 })
        }
      const courses = options.bandOn === 'front' ? edge.face === 'front' : edge.face !== 'rear'
      if (block === plan.main && band && courses && !joinedEdge(edge))
        // The courses stop at the openings.
        for (const [i, y] of (options.bandAt ?? [split - 0.1, split + 0.85]).slice(0, far ? 1 : 6).entries()) {
          const up = y + courseHigh(options, i)
          const [l, r] = under(tops, up)
          for (const [a, b] of gaps(w, y, up, blocked, 0.1)) {
            const from = Math.max(a, l),
              to = Math.min(b, r)
            if (to - from <= 0.05) continue
            if (options.thrift && !far && edge.face === 'front' && /band|both/.test(options.cogged ?? ''))
              cogs(k, from, to, y, up - y, coat(band), phase)
            else if (options.soldierBand && !far && !distant)
              soldiers(
                k,
                [
                  [from, y, 0.012],
                  [to, y, 0.012],
                  [to, up, 0.012],
                  [from, up, 0.012],
                ],
                coat(band),
                up - y,
                from,
                to
              )
            else panel(k, from, to, y, up, 0.012, coat(band), phase)
          }
        }
      if (block === plan.main && plinth && !joinedEdge(edge))
        for (const [a, b] of gaps(w, foot, foot + plinthHigh, blocked, 0))
          panel(k, a, b, foot, plinthHigh + (options.raise ?? 0), 0.014, coat(plinth), phase)
      if (edge.splay && splayTop(plan))
        paintSplayTop(k, w, plan.eaves, splayTop(plan), paint(plan.eaves), options.trim, far)
      if (!far) paintJoints(k, plan, block, edge, w, base, tops, holes)
      if (block === plan.main && edge.face === 'front' && !far) {
        if (options.cellar && !edge.splay) paintCellar(k, plan, edge.p[0], w, threshold(plan, inStreet))
        if (!options.arch || options.arch === 'flat' || (!options.thrift && splayed(options.arch)))
          paintDoorLintel(k, plan, edge, holes)
        if (options.thrift && !edge.splay)
          terraceTrifles(k, plan, edge.p[0], holes, threshold(plan, inStreet) - 0.07)
        const eaves = Math.min(...tops.map((t) => t[1]))
        if (dentil && options.thrift) terraceEaves(k, plan, w, eaves, coat(dentil), phase)
        else if (dentil) paintDentils(k, w, eaves, coat(dentil), phase)
        if (panels)
          for (const o of holes)
            if (o.low > 2.4 && o.w > panelFrom)
              panel(k, o.x - o.w / 2, o.x + o.w / 2, split, o.low - 0.05, 0.03, coat(panels))
      }
      const board = block === plan.main && edge.face !== 'front' && options.walls?.[edge.face]?.board
      if (board && !far && longest(block, edge.face) === edge) {
        const [text, at, y, wide, ink] = board
        k.box(at * w, y, 0.015, wide, wide * 0.17, 0.03, '#dfe0dc')
        k.sign(at * w, y, 0.033, wide, wide * 0.17, text, '#dfe0dc', ink, 0, {
          font: 'Arial,sans-serif',
          height: 0.62,
          tracking: 0.12,
          border: false,
        })
      }
      if (wing?.timber && edge.face === 'front') paintTimber(k, w, tops, holes, wing.eaves, wing.timber)
      if (quoins && w > 0.4 && (block === plan.main || block.place === 'front') && !joinedEdge(edge)) {
        // Where the roof falls from the corner the bricks stop under its lower side.
        const [left, right] = [0, w].map((x) =>
          Math.min(roofOver(tops, x), roofOver(tops, Math.abs(x - quoin.wide)))
        )
        paintQuoins(k, plan, block, edge, w, foot, left, right, phase, holes)
      }
    })
    if (wing?.open) {
      const y = wing.open
      if (edge === block.edges[0]) {
        if (wing.posts)
          for (const [u, v] of carportPosts(block.ring))
            k.box(u, y / 2 - 0.15, -v, 0.14, y + 0.3, 0.14, dim(colourOf(wing.wall ?? 'plank'), 0.85))
        for (const ring of convexParts(block.ring))
          for (let i = 2; i < ring.length; i++)
            k.tri(
              [ring[0][0], y, -ring[0][1]],
              [ring[i][0], y, -ring[i][1]],
              [ring[i - 1][0], y, -ring[i - 1][1]],
              '#b9b3a6'
            )
      }
    }
  }
  paintCheeks(k, plan, block, (edge) => finishOf(plan, block, edge)(4))
}
/** The ends of a wall which stand out past the part of the home against the rest of it. */
function paintRest(k: Kit, plan: HomePlan, block: Block, edge: Edge, shut: Cover[]) {
  const w = lengthOf(edge)
  const at = (x: number): Vec2 => [
    edge.p[0] + ((edge.q[0] - edge.p[0]) * x) / w,
    edge.p[1] + ((edge.q[1] - edge.p[1]) * x) / w,
  ]
  let from = 0
  for (const to of [...shut.map((c) => c.from), w]) {
    if (to - from > 0.01) {
      const part = { ...edge, p: at(from), q: at(to), covers: [] }
      const [a, b] = [part.p, part.q].map((c) => toWorld(plan.frame, c))
      const foot = k.scope === 'district' ? wallProfile(a, b, plan.datum, -0.12).base : 0
      alongEdge(k, part.p, part.q, () =>
        paintWall(k, {
          w: to - from,
          base: block.wing?.open ?? foot,
          tops: raised(plan, block, part),
          // What stands out behind the house has its side finish.
          paint: finishOf(plan, block, block.place === 'rear' ? { ...edge, face: 'rear' } : edge),
          phase: (a[0] * (b[0] - a[0]) + a[1] * (b[1] - a[1])) / (to - from),
        })
      )
    }
    from = Math.max(from, ...shut.filter((c) => c.from <= to).map((c) => c.to))
  }
}
/** Heads which are drawn without `thrift` as well. */
const splayed = (arch = '') => arch === 'flared' || arch === 'scalloped'
/** Head over the front door. Two doors beside the same party wall share one, and each home draws its half. */
function paintDoorLintel(k: Kit, plan: HomePlan, { p: [u] }: Edge, holes: Hole[]) {
  const { options, side, wide, door, joined } = plan
  const { doorLintel, lintel, camber } = options
  const hole = holes.find(
    (o) => (o.kind === 'door' || (options.thrift && o.kind === 'recess')) && Math.abs(o.x + u - door) < 0.01
  )
  if (!doorLintel || !lintel || !hole) return
  // Without the curves, which belong to the sashes.
  if (splayed(options.arch)) return flaredHead(k, hole, coat(lintel), false, options.keys)
  const next = side && joined[side > 0 ? 1 : 0]
  const shared =
    !camber &&
    typeof next === 'object' &&
    next.side === -side &&
    next.options.doorLintel &&
    next.options.lintel === lintel
  const [l, r] = [hole.x - hole.w / 2 - 0.1, hole.x + hole.w / 2 + 0.1]
  const [from, to] = [shared && side < 0 ? -u : l, shared && side > 0 ? wide - u : r]
  paintHead(k, from, to, hole.top, coat(lintel), camber)
}
/** Ends of the lintel over a front door along its wall: the bay and the party wall if they are near. */
export function doorHead(plan: HomePlan, edge: Edge, x: number): Vec2 {
  const long = lengthOf(edge)
  let [from, to] = [Math.max(0, x - 0.6), Math.min(long, x + 0.6)]
  if (plan.joined[0] && from < 0.8) from = 0
  if (plan.joined[1] && to > long - 0.8) to = long
  for (const { centre, wide } of frontBays(plan)) {
    const [l, r] = [centre - wide / 2 - edge.p[0], centre + wide / 2 - edge.p[0]]
    if (r < x && r > from - 0.8) from = r
    if (l > x && l < to + 0.8) to = l
  }
  return [from, to]
}
/** Ends of the part of a wall which reaches up to a height, in a gable between its two slopes. */
export function under(tops: Vec2[], y: number): Vec2 {
  let [l, r] = [Infinity, -Infinity]
  tops.forEach(([x, h], i) => {
    if (h >= y - 0.01) [l, r] = [Math.min(l, x), Math.max(r, x)]
    const [u, t] = tops[i + 1] ?? [x, h]
    if (h < y !== t < y) {
      const at = x + ((y - h) / (t - h)) * (u - x)
      ;[l, r] = [Math.min(l, at), Math.max(r, at)]
    }
  })
  return [l, r]
}
/** Every other course of the bricks in shadow, between two heights. */
function paintRibs(
  k: Kit,
  w: number,
  [low, high]: Vec2,
  holes: Hole[],
  paint: (y: number) => Coat,
  phase: number
) {
  const course = 0.075
  for (let y = low; y + course < high; y += 2 * course)
    for (const [a, b] of gaps(w, y, y + course, holes, 0))
      panel(k, a, b, y, y + course, 0.004, shaded(paint(y), 0.72), phase)
}
/** Joints between the upright boards of a shed or a store. */
function paintJoints(
  k: Kit,
  plan: HomePlan,
  block: Block,
  edge: Edge,
  w: number,
  base: number,
  tops: Vec2[],
  holes: Hole[]
) {
  const { wall = 'brick', sides = wall } = plan.options
  const finish = block.wing?.wall ?? (edge.face === 'front' ? wall : sides)
  if (!finish.startsWith('plank')) return
  const count = Math.max(2, Math.round(w / 0.16))
  for (let i = 1; i < count; i++) {
    const x = (i * w) / count
    let low = base
    const shut = holes.filter((o) => Math.abs(o.x - x) < o.w / 2 + 0.02).sort((a, b) => a.low - b.low)
    const topAt = tops.reduce((best, [u, h], j) => {
      const [v, t] = tops[j + 1] ?? [u, h]
      return x >= u && x <= v ? h + ((x - u) / (v - u || 1)) * (t - h) : best
    }, tops[0][1])
    for (const [from, to] of [...shut.map((o): Vec2 => [o.low, o.top]), [topAt, topAt] as Vec2]) {
      if (from - low > 0.05) sheet(k, x - 0.007, x + 0.007, low, from, 0.006, dim(colourOf(finish), 0.55))
      low = to
    }
  }
}
/** Parts of a course from Y0 to Y1 which are free of openings. */
function gaps(w: number, y0: number, y1: number, holes: Hole[], beside: number): Vec2[] {
  let runs: Vec2[] = [[0, w]]
  for (const o of holes) {
    if (o.low > y1 || o.top < y0) continue
    const [l, r] = [o.x - o.w / 2 - beside, o.x + o.w / 2 + beside]
    runs = runs.flatMap(([a, b]): Vec2[] => [
      [a, Math.min(b, l)],
      [Math.max(a, r), b],
    ])
    runs = runs.filter(([a, b]) => b - a > 0.05)
  }
  return runs
}
/** Projecting course on small blocks right under the gutter board. */
function paintDentils(k: Kit, w: number, top: number, brick: Coat, phase: number) {
  const y = top - 0.3
  panel(k, 0, w, y, y + 0.16, 0.05, brick, phase)
  k.box(w / 2, y + 0.005, 0.025, w, 0.01, 0.05, brick.tint)
  const count = Math.max(2, Math.round(w / 0.3))
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) * w) / count
    panel(k, x - 0.07, x + 0.07, y - 0.07, y, 0.042, brick, phase)
    k.tri([x - 0.07, y - 0.07, 0], [x + 0.07, y - 0.07, 0], [x + 0.07, y - 0.07, 0.042], brick.tint)
    k.tri([x - 0.07, y - 0.07, 0], [x + 0.07, y - 0.07, 0.042], [x - 0.07, y - 0.07, 0.042], brick.tint)
  }
}
// The survey can leave a hand's breadth between two halves of a pair. Close it
// at the front and the rear. The left home does this for both.
function paintSeam(k: Kit, plan: HomePlan) {
  const next = plan.joined[1]
  if (typeof next === 'boolean' || next.roof !== plan.roof) return
  const mine = plan.main.edges.find((e) => e.face === 'right' && joinedEdge(e)),
    other = next.main.edges.find((e) => e.face === 'left' && joinedEdge(e))
  if (!mine || !other) return
  const here = (p: Vec2) => toLocal(plan.frame, toWorld(next.frame, p))
  const rear = here(other.p),
    front = here(other.q)
  // Trim to the side wall at a step (Stanley Avenue). Where paintBlock
  // omits that wall, the strip must close the whole step (Lilywhite Drive).
  const end = (edge: Edge, p: Vec2, q: Vec2, v: number): Vec2 => {
    if (fullPartyWall(edge) || (p[1] - v) * (q[1] - v) >= 0) return p
    return [p[0] + ((v - p[1]) / (q[1] - p[1])) * (q[0] - p[0]), v]
  }
  const strips: [face: 'front' | 'rear', a: Vec2, b: Vec2][] = [
    ['front', end(mine, mine.p, mine.q, front[1]), end(other, front, rear, mine.p[1])],
    ['rear', end(other, rear, front, mine.q[1]), end(mine, mine.q, mine.p, rear[1])],
  ]
  for (const [face, a, b] of strips) {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (w < 0.004 || w > 0.6) continue
    const edge = plan.main.edges.find((e) => e.face === face)
    if (!edge) continue
    const top = Math.max(roofHeight(plan.main.planes, a), roofHeight(plan.main.planes, b))
    const paint = finishOf(plan, plan.main, edge)
    alongEdge(k, a, b, () =>
      paintWall(k, {
        w,
        base: -0.12,
        tops: [
          [0, top],
          [w, top],
        ],
        paint,
      })
    )
  }
}
// Dark timbers over the upper wall, broken at the windows.
function paintTimber(k: Kit, w: number, tops: Vec2[], holes: Hole[], split: number, tint: string) {
  const topAt = (x: number) => {
    for (let i = 1; i < tops.length; i++) {
      const [[a, y], [b, h]] = [tops[i - 1], tops[i]]
      if (x <= b + 1e-6) return y + ((x - a) / (b - a || 1)) * (h - y)
    }
    return tops.at(-1)![1]
  }
  const count = Math.max(4, Math.round(w / 0.62))
  for (let i = 0; i <= count; i++) {
    const x = Math.max(0.08, Math.min(w - 0.08, (i * w) / count))
    let from = split
    const post = (to: number) => {
      if (to - from > 0.12) sheet(k, x - 0.065, x + 0.065, from, to, 0.014, tint)
    }
    for (const h of holes.filter((h) => h.top > split && Math.abs(h.x - x) < h.w / 2 + 0.1)) {
      post(h.low - 0.06)
      from = h.top + 0.05
    }
    post(topAt(x) - 0.12)
  }
  sheet(k, 0, w, split - 0.09, split + 0.09, 0.016, tint)
  const eaves = Math.min(topAt(0), topAt(w))
  if (Math.max(...tops.map((t) => t[1])) > eaves + 0.5) sheet(k, 0, w, eaves - 0.12, eaves + 0.04, 0.016, tint)
}
// Red bricks toothed into the wall at the open corners, on both faces.
function paintQuoins(
  k: Kit,
  plan: HomePlan,
  block: Block,
  edge: Edge,
  w: number,
  foot: number,
  left: number,
  right: number,
  phase: number,
  holes: Hole[]
) {
  const { options, far } = plan
  const paint = coat(options.quoins!)
  // Stones are narrower than the brick strips, show their joints and run through the bands.
  const stone = options.quoins!.startsWith('render')
  const corner = (at: 0 | 1) => {
    // A front wing has its corners at the street.
    if (block !== plan.main)
      return edge.face === 'front' || (edge.face !== 'rear' && at === (edge.face === 'left' ? 1 : 0))
    if (edge.face === 'front') return cornered(plan, at)
    if (edge.face === 'rear') return !plan.joined[1 - at]
    return true
  }
  // The lower wall may already be the same brick.
  const same =
    (options.wall ?? 'brick') === options.quoins && (edge.face === 'front' || block.place === 'front')
  const from = same ? (options.split ?? 2.72) : foot
  for (const at of [0, 1] as const) {
    if (!corner(at)) continue
    const top = at ? right : left
    const width = edge.face === 'front' && !stone ? quoin.wide : 0.23
    // Never paint over a door or a window near the corner.
    const strip = (
      x0: number,
      x1: number,
      y0: number,
      y1: number,
      out = stone ? 0.018 : 0.009,
      face = paint
    ) => {
      const near = holes.filter((o) => o.low < y1 && o.top > y0)
      const free = Math.min(...near.map((o) => (at ? w - o.x - o.w / 2 : o.x - o.w / 2)), Infinity) - 0.03
      const end = Math.min(x1, free)
      if (end - x0 > 0.03)
        if (at) panel(k, w - end, w - x0, y0, y1, out, face, phase)
        else panel(k, x0, end, y0, y1, out, face, phase)
    }
    const levels = [from, top, ...holes.flatMap((o) => [o.low, o.top])].filter((y) => y >= from && y <= top)
    levels.sort((a, b) => a - b)
    for (let i = 1; i < levels.length; i++)
      if (levels[i] - levels[i - 1] > 1e-3) strip(0, width, levels[i - 1], levels[i])
    if (far) continue
    for (let y = from + 0.225; y < top - 0.2; y += 0.45) strip(width, width + quoin.tooth, y, y + 0.225)
    if (stone)
      for (let y = from + 0.225; y < top - 0.1; y += 0.225)
        strip(0, width + quoin.tooth, y - 0.007, y + 0.007, 0.021, flat('#6f604f'))
  }
}

function paintStacks(k: Kit, plan: HomePlan) {
  const { options, wide, joined, ridge, frame } = plan
  const { stack = 'none', pots = 4 } = options
  if (stack === 'none') return
  const v = ridgeLine(plan)
  const top = ridge + (options.stackHigh ?? (options.floors === 1 ? 0.75 : 1.15))
  if (stack === 'middle') return paintStack(k, plan, wide / 2, v, top, pots)
  for (const end of stackEnds(plan)) {
    const next = joined[end]
    // A stack on a party wall belongs to both homes. Stepped and tapered
    // terraces can meet at the front but have separate stacks at the ridge.
    if (k.scope === 'district' && typeof next !== 'boolean' && end === 0) {
      const [across, there] = toLocal(frame, toWorld(next.frame, [next.wide, ridgeLine(next)]))
      const near =
        Math.abs(across) < 0.35 && Math.abs(there - v) < 1 && next.datum + next.ridge > plan.datum + ridge - 0.5
      if (near && stackEnds(next).includes(1)) continue
    }
    paintStack(k, plan, stackAt(plan, end), v, top, pots)
  }
}

// The pipe's position along the front can miss a slanted or stepped rear
// wall. Keep it on the nearest stretch with eaves above it.
function rearPipe(roof: ReturnType<typeof paintRoof>, u: number, shared: boolean) {
  if (!roof) return
  let best: { x: number; v: number; nx: number; nv: number; out: number } | undefined
  for (const { edge, p, q, out } of roof) {
    if (edge.face !== 'rear') continue
    const { p: a, q: b } = edge
    const w = lengthOf(edge)
    if (w < 0.15) continue
    const du = (b[0] - a[0]) / w,
      dv = (b[1] - a[1]) / w
    // Mitres can shorten either end of the roof edge. Measure the common
    // span along the wall. Only an actual party line needs no corner inset.
    const from = Math.max(0, (p[0] - a[0]) * du + (p[1] - a[1]) * dv)
    const to = Math.min(w, (q[0] - a[0]) * du + (q[1] - a[1]) * dv)
    if (to - from < 0.1) continue
    const margin = shared && Math.abs(a[0] - u) < 1e-6 ? 0 : Math.min(0.1, (to - from) / 2)
    const s = Math.max(from + margin, Math.min(to - margin, (u - a[0]) / du))
    const x = a[0] + s * du,
      v = a[1] + s * dv
    if (!best || Math.abs(x - u) < Math.abs(best.x - u)) best = { x, v, nx: dv, nv: -du, out }
  }
  return best
}

function paintPipes(k: Kit, plan: HomePlan, roof: ReturnType<typeof paintRoof>) {
  const { options, joined, wide, eaves, side } = plan
  const { overhang = 0.24 } = options
  const gutter = options.pipe ?? options.gutter ?? '#dedcd5'
  if (eaves < 2.2) return
  // A chimney stands on the party wall at the bays. The doors have no pipe between them.
  const next = joined[1]
  if (
    options.pipes === 'stack' &&
    !(stackEnds(plan).includes(1) && next) &&
    !(typeof next === 'object' && stackEnds(next).includes(0))
  )
    return
  // One pipe serves each pair, on the party line or at a free corner.
  const free = side > 0 ? 0.1 : wide - 0.1
  const party = joined[1] ? wide : joined[0] ? undefined : free
  const corner = joined[0] ? (joined[1] ? undefined : wide - 0.1) : joined[1] ? 0.1 : free
  const u = options.pipes === 'corner' ? corner : party
  const run = (x: number, v: number, nx: number, nv: number, out: number) => {
    // The pipe and its swan neck stand off the wall along its outward normal.
    const front = nv < 0
    const inner = front ? Math.max(0.05, Math.min(wide - 0.05, x)) : x + nx * out
    const top = roofHeight(plan.main.planes, [inner, v + nv * out]) - 0.09
    // It comes down in front of the wall between two bays.
    if (front && x === wide && plan.bay?.top === 'roof') {
      const { shared, level } = bayRoof(plan, plan.bay)
      const foot = plan.bay.out + 0.055
      if (shared[1]) return k.cyl(x, (level - 0.14) / 2, foot, 0.034, 0.034, level - 0.14, gutter, 6)
    }
    // Between two small gables there is no gutter above the pipe.
    if (front && plan.bay?.top === 'gable' && plan.bay.storeys === 2) {
      k.cyl(x, (top - 0.1) / 2, 0.055, 0.034, 0.034, top - 0.1, gutter, 6)
      return
    }
    // Down to the pavement, also where the street falls away from the floor of the row.
    const foot = Math.max(-1.5, Math.min(0, terrainHeight(...toWorld(plan.frame, [x, v])) - plan.datum))
    const px = x + nx * 0.055,
      pz = -v - nv * 0.055
    k.cyl(px, (top - 0.25 + foot) / 2, pz, 0.034, 0.034, top - 0.25 - foot, gutter, 6)
    k.rod(px, top - 0.26, pz, x + nx * (out + 0.02), top, -v - nv * (out + 0.02), 0.034, gutter, 6)
  }
  if (u === undefined) return
  run(u, 0, 0, -1, overhang)
  // Omit the rear pipe beside a tall wing or where the whole back
  // falls short of the planned roof depth.
  if (plan.wings.some((w) => w.place === 'rear' && w.wing!.eaves > eaves - 1)) return
  if (!plan.main.ring.some(([, v]) => Math.abs(v - plan.depth) < 0.7)) return
  const back = rearPipe(roof, u, u === wide)
  if (back) run(back.x, back.v, back.nx, back.nv, back.out)
}

export function paintHome(k: Kit, plan: HomePlan, distant = false, customWall?: HomeWallPainter) {
  const { frame, options, far } = plan
  const inStreet = k.scope === 'district'
  const simple = inStreet && distant && !far && !options.passage && !options.shop && !options.splay
  const lift = plan.datum - foundationLevel(plan.site)
  const yaw = Math.atan2(-frame.dz, frame.dx)
  k.at(frame.x, lift, frame.z, yaw, () => {
    let eaves: ReturnType<typeof paintRoof> = undefined
    for (const block of [plan.main, ...plan.wings]) {
      if (block.ring.length < 3) continue
      paintBlock(k, plan, block, simple, customWall)
      const roof = paintRoof(k, plan, block)
      if (block === plan.main) eaves = roof
    }
    if (inStreet) paintSeam(k, plan)
    const step = threshold(plan, inStreet)
    if (options.doorStyle !== 'garage') paintPorch(k, plan, step, plan.bay && bayHeads(plan, plan.bay).lower)
    paintSteps(k, plan, step)
    const ground = inStreet ? Math.min(0, step - 0.1) : 0
    for (const bay of frontBays(plan))
      if (!terraceBay(k, plan, bay, ground, bayHeads(plan, bay)))
        paintBay(k, plan, bay, ground, bayHeads(plan, bay))
    for (const { edge, bay, eaves: wingEaves } of endBays(plan))
      alongEdge(k, edge.p, edge.q, () => {
        const home = wingEaves === undefined ? plan : { ...plan, eaves: wingEaves }
        const heads = bayHeads(home, bay)
        if (edge.face !== 'rear' || !terraceBay(k, home, bay, ground, heads))
          paintBay(k, home, bay, ground, heads)
      })
    paintStacks(k, plan)
    if (!far) paintPipes(k, plan, eaves)
    paintLoft(k, plan)
    if (options.dormers || options.rearDormers || options.upstand || options.juliet || options.patches)
      paintModern(
        k,
        plan,
        plan.main.edges
          .filter((edge) => edge.face === 'front')
          .map((edge) => ({ edge, holes: openings(plan, plan.main, edge, inStreet) }))
      )
    if (options.gables) paintGables(k, plan)
    if (options.dormers) paintDormers(k, plan)
  })
  if (inStreet && plan.garden && !far)
    terrain(k, () => k.at(frame.x, 0, frame.z, yaw, () => paintGarden(k, plan)))
}

/** Every home on this outline. Buildings outside the street files keep their own painter. */
export function suburbanHomes(k: Kit, site: Feature) {
  const plans = homePlans.get(site.id)
  if (!plans) return false
  for (const plan of plans) paintHome(k, plan)
  return true
}
