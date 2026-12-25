import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cornerDepth, cornerPiers, middleDepth, middlePiers, onMap, type Group } from './brackynPorches'
import { casement, type Hole } from './homeFronts'
import { heightAt, type Plane } from './homePlan'
import { pave, shrub } from './placeParts'
import { rake, soldiers } from './planBlocks'
import {
  alongEdge,
  box,
  coat,
  deck,
  eavesBoard,
  groundAt,
  hole,
  inPlan,
  joinRoofs,
  paintRoofs,
  panel,
  pitched,
  placeOn,
  shaded,
  sheet,
  sheetOf,
  wall,
  type Place,
  type Roof,
} from './vineryWork'

type Coat = ReturnType<typeof coat>

// Two groups of flats at the end of Brackyn Road and on Corrie Road, about
// 1980 by the maps. The survey of 1973 shows an empty field here, that of 1991
// all the blocks. Both groups follow one design: a bar of three storeys with a
// wing at right angles, and lower bars of two storeys whose corner meets it.
// Each inner corner holds the porch of the tall block. Each lower bar has a
// small porch in the middle of its front for four studio flats.
//
// The east gable at the end of Brackyn Road is on a photograph by John Sutton:
// https://www.geograph.org.uk/photo/6399007 (25 February 2020)
// Pictures in property listings show the fronts. They were only looked at:
// https://www.onthemarket.com/details/18321517/ (front of a lower bar)
// https://www.rightmove.co.uk/properties/152575739 (the same bar and the corner porch)
// https://www.rightmove.co.uk/properties/87907959 (Corrie Road, end wall and corner porch)
// https://www.openrent.co.uk/property-to-rent/cambridge/studio-flat-corrie-road-cb1/2911232
// (west court with the timber gablets, an older picture)
// The Environment Agency survey flown on 11 December 2019 gives the ridges, the
// hips beside the porches and the short ridges which run into the tall walls.
// The backs, the free ends of the lower bars and the north and south walls of
// the wings are on none of these pictures. Their windows repeat the family.

export const colours = {
  brick: 'gault:#a66d57',
  tile: 'concrete:#594f49',
  crest: '#4b413c',
  /** Boards at the eaves and the frames of the windows. */
  board: '#3d2d2a',
  frame: '#46302c',
  door: '#4f2a25',
  gutter: '#211f20',
  lead: '#a4a8ad',
  timber: '#8c8278',
}
export const brick = coat(colours.brick)
const within = shaded(brick, 0.7)
export const storey = 2.62
const sill = 1.1,
  tall = 1.14
/** Height of the tiles over the walls and at the ridge. */
export const low = { eaves: 5.22, ridge: 7.3 },
  high = { eaves: 7.85, ridge: 10.3 }
export const over = 0.28

export type Column = {
  /** Centre of the windows, from the left end of the wall as seen from outside. */
  x: number
  lights: 1 | 2 | 3
  /** First floor with a window. */
  from?: number
  /** Narrow window beside a porch. */
  slim?: true
  /** The top window stands in a timber box under a small gable. */
  gablet?: true
}
export type Side = {
  p: Vec2
  q: Vec2
  columns?: Column[]
  /** Slopes over a gable. Other walls end under their eaves. */
  gable?: Plane[]
  /** Gutter with its length beyond each end of the wall. */
  eave?: Vec2
  pipes?: number[]
  detail?: (k: Kit, w: number, foot: number) => void
}

const wide = { 1: 0.74, 2: 1.22, 3: 1.88 }
const gablet = { half: 1.06, out: 0.34, foot: 7.56, slope: 1.22, eave: 0.13 }

/** Window in a dark frame with curtains or a blind in some rooms. */
export function flatWindow(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  lights: number,
  seed: number,
  z = -0.09
) {
  casement(k, x, y, w, h, z, lights, 'plain', colours.frame, seed)
  const pick = Math.abs(Math.floor(seed * 7.3 + x * 3.1 + y * 5)) % 7
  const pale = ['glass:#b3a993', 'glass:#a7a59f', 'glass:#9c9482'][pick % 3]
  const [l, r, b, t] = [x - w / 2 + 0.05, x + w / 2 - 0.05, y + 0.05, y + h - 0.05]
  if (pick < 3) {
    const part = w * (0.12 + 0.04 * pick)
    sheet(k, l, l + part, b, t, z + 0.006, pale)
    sheet(k, r - part, r, b, t, z + 0.006, pale)
  } else if (pick === 3) sheet(k, l, r, b, t, z + 0.006, pale)
  else if (pick === 4) sheet(k, l, r, t - h * 0.35, t, z + 0.006, pale)
  k.box(x, y - 0.022, 0.0, w + 0.05, 0.045, 0.2, colours.frame)
}

/** Weathered timber box with a window, a boarded gable and its underside. */
function timberGablet(k: Kit, x: number, floor: number, seed: number) {
  const { half, out, foot, slope } = gablet
  const y0 = sill + floor * storey
  const under = y0 - 0.2
  const t = colours.timber
  k.at(x, 0, out, 0, () => {
    // Frame round the window.
    const w = 1.76,
      side = half - w / 2
    for (const s of [-1, 1])
      k.box(s * (half - side / 2), (under + foot) / 2, -0.03, side, foot - under, 0.06, t)
    k.box(0, y0 - 0.1, -0.03, w, 0.2, 0.06, '#50443d')
    k.box(0, foot - 0.02, -0.02, 2 * half, 0.12, 0.1, t)
    flatWindow(k, 0, y0, w, foot - 0.08 - y0, 3, seed, -0.07)
    // Boards of the gable, one above the other.
    const board = 0.155
    const apex = foot + half * slope
    for (let y = foot, i = 0; y < apex - 0.05; y += board, i++) {
      const top = Math.min(apex, y + board)
      const [a, b] = [half - (y - foot) / slope, half - (top - foot) / slope]
      const tint = ['#857b71', '#7b7168', '#8d8379'][(i * 2 + (seed | 0)) % 3]
      k.tri([-a, y, 0.012], [a, y, 0.012], [b, top, -0.006], tint)
      if (b > 0.01) k.tri([-a, y, 0.012], [b, top, -0.006], [-b, top, -0.006], tint)
      k.tri([-a, y, -0.006], [a, y, -0.006], [a, y, 0.012], '#4a433d')
      k.tri([-a, y, -0.006], [a, y, 0.012], [-a, y, 0.012], '#4a433d')
    }
    const deep = gablet.eave
    const edge: Vec2 = [half + deep, foot - deep * slope]
    rake(k, [-edge[0], edge[1]], [0, apex + 0.02], 0.16, 0.02, 0.075, '#978d82')
    rake(k, [0, apex + 0.02], edge, 0.16, 0.02, 0.075, '#978d82')
  })
  for (const s of [-1, 1])
    k.at(x + s * half, 0, out / 2, (s * Math.PI) / 2, () =>
      sheet(k, -out / 2, out / 2, under, foot + 0.12, 0, '#7f756b')
    )
  deck(k, [x - half, x + half], [-out, 0], under, coat('board:#4b413b'), true)
}
/** Roof of the gablet at X along the wall from P to Q. It runs back into the slope behind. */
function gabletRoof({ p, q }: Side, x: number): Roof {
  const { half, out, foot, slope, eave } = gablet
  const d = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [a, b] = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
  const c: Vec2 = [p[0] + a * x, p[1] + b * x]
  const top = foot + half * slope + 0.04,
    mid = a * c[0] + b * c[1]
  const at = (u: number, v: number): Vec2 => [c[0] + a * u + b * v, c[1] + b * u - a * v]
  const w = half + eave
  return {
    ring: [at(-w, out + 0.1), at(w, out + 0.1), at(w, -2), at(-w, -2)],
    planes: [
      [slope * a, slope * b, top - slope * mid],
      [-slope * a, -slope * b, top + slope * mid],
    ],
    cover: colours.tile,
    crest: colours.crest,
  }
}

/** Raised rolls of the interlocking tiles, up every slope. */
export function tileRolls(k: Kit, roofs: Roof[], step = 0.3) {
  joinRoofs(roofs).forEach((parts, i) => {
    const paint = shaded(coat(roofs[i].cover), 1.02)
    for (const { ring, plane } of parts) {
      const [a, b] = plane,
        steep = Math.hypot(a, b)
      const [gu, gv] = [a / steep, b / steep]
      // Along the eaves with the slope rising to the left.
      const across = ([u, v]: Vec2) => gv * u - gu * v
      const s = ring.map(across)
      for (let n = Math.ceil(Math.min(...s) / step); n * step < Math.max(...s); n++) {
        const cuts: number[] = []
        ring.forEach((p, j) => {
          const q = ring[(j + 1) % ring.length]
          const [e, f] = [s[j] - n * step, s[(j + 1) % ring.length] - n * step]
          if (e * f > 0 || e === f) return
          const t = e / (e - f)
          cuts.push(gu * (p[0] + t * (q[0] - p[0])) + gv * (p[1] + t * (q[1] - p[1])))
        })
        const [from, to] = [Math.min(...cuts), Math.max(...cuts)]
        if (cuts.length < 2 || to - from < 0.12) continue
        const point = (off: number, t: number, lift: number): [number, number, number] => {
          const p: Vec2 = [gv * (n * step + off) + gu * t, -gu * (n * step + off) + gv * t]
          return [p[0], heightAt(plane, p) + lift, -p[1]]
        }
        const foot = 0.002,
          crest = 0.042
        const long = (to - from) * Math.hypot(1, steep)
        for (const side of [-1, 1]) {
          const quad = [
            point(side * 0.062, from, foot),
            point(0, from, crest),
            point(0, to, crest),
            point(side * 0.062, to, foot),
          ]
          const uv: Vec2[] = [
            [0, 0],
            [0.07, 0],
            [0.07, long],
            [0, long],
          ]
          const order = side < 0 ? [0, 1, 2, 3] : [1, 0, 3, 2]
          const [w, x, y, z] = order.map((o) => quad[o])
          const [m, o, q, r] = order.map((t) => uv[t].map((c) => c * paint.scale) as Vec2)
          const shade: [number, number, number] = [paint.gain, paint.gain, paint.gain]
          k.tri(w, x, y, paint.tint, [m, o, q], shade)
          k.tri(w, y, z, paint.tint, [m, q, r], shade)
        }
        // The open end of the roll shows over the gutter.
        k.tri(point(0.062, from, foot), point(0, from, crest), point(-0.062, from, foot), paint.tint)
      }
    }
  })
}

export const pipe = (k: Kit, x: number, top: number, foot: number, tint = colours.gutter, r = 0.038) => {
  k.cyl(x, (top + foot) / 2 - 0.12, 0.065, r, r, top - foot - 0.24, tint, 7)
  k.rod(x, top - 0.25, 0.065, x, top - 0.02, over + 0.03, r, tint, 6)
}
/** Bricks which step out under the end of the eaves at both feet of a gable. */
function kneelers(k: Kit, w: number, eaves: number) {
  for (const s of [-1, 1])
    for (const [i, out] of [0.09, 0.18, over].entries())
      k.box(s < 0 ? -out / 2 : w + out / 2, eaves - 0.71 + i * 0.15, -0.11, out, 0.15, 0.22, brick.tint)
}

/** One wall with its windows, eaves and gablets. */
export function paintSide(
  k: Kit,
  place: Place,
  side: Side,
  { eaves, ridge }: typeof low,
  seed: number,
  slope: number
) {
  const { p, q, columns = [], gable, eave, pipes = [] } = side
  const floors = eaves > 6 ? 3 : 2
  const holes: Hole[] = []
  const windows: { x: number; y: number; w: number; lights: number; floor: number }[] = []
  for (const c of columns)
    for (let f = c.from ?? 0; f < (c.gablet ? floors - 1 : floors); f++) {
      const w = c.slim ? 0.56 : wide[c.lights]
      const y = sill + f * storey
      holes.push(hole(c.x, w, y, y + tall, 0.1))
      windows.push({ x: c.x, y, w, lights: c.lights, floor: f })
    }
  wall(k, place, p, q, { paint: () => brick, holes, top: eaves, under: gable }, (w, foot) => {
    windows.forEach((o, i) => {
      flatWindow(k, o.x, o.y, o.w, tall, o.lights, seed + i, -0.1)
      // Bricks on end over the windows below the top floor.
      if (o.floor < floors - 1)
        soldiers(k, o.x - o.w / 2 - 0.06, o.x + o.w / 2 + 0.06, o.y + tall, o.y + tall + 0.215, brick)
    })
    columns.forEach((c, i) => c.gablet && timberGablet(k, c.x, floors - 1, seed + i))
    if (gable) {
      const fall = Math.hypot(gable[0][0], gable[0][1])
      const mid: Vec2 = [w / 2, ridge]
      const end = (s: number): Vec2 => [s < 0 ? -over : w + over, eaves - over * fall]
      rake(k, end(-1), mid, 0.07, 0, 0.088, '#8d8177')
      rake(k, mid, end(1), 0.07, 0, 0.088, '#8d8177')
      kneelers(k, w, eaves)
    }
    for (const x of pipes) pipe(k, x, eaves - 0.24, foot)
    side.detail?.(k, w, foot)
  })
  if (!eave) return
  const d = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [a, b] = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
  const at = (x: number): Vec2 => [p[0] + a * x + b * over, p[1] + b * x - a * over]
  const gaps = columns.filter((c) => c.gablet).map((c) => c.x)
  let from = -eave[0]
  const run = (to: number) => {
    if (to - from > 0.05)
      eavesBoard(k, at(from), at(to), eaves - over * slope, {
        board: colours.board,
        gutter: colours.gutter,
        high: 0.16,
        soffit: over,
      })
  }
  for (const x of gaps.sort((s, t) => s - t)) {
    run(x - gablet.half)
    from = x + gablet.half
  }
  run(d + eave[1])
}

/** Brick pier or low wall as four faces, in wall space. */
export function pier(k: Kit, [x0, x1]: Vec2, [z0, z1]: Vec2, [y0, y1]: Vec2, paint: Coat = brick) {
  panel(k, x0, x1, y0, y1, z1, paint)
  for (const [x, s] of [
    [x0, -1],
    [x1, 1],
  ])
    k.at(x, 0, (z0 + z1) / 2, (s * Math.PI) / 2, () =>
      panel(k, -(z1 - z0) / 2, (z1 - z0) / 2, y0, y1, 0, shaded(paint, 0.96), z0)
    )
}
const plate = (k: Kit, x: number, y: number, z: number) => {
  k.box(x, y, z + 0.012, 0.34, 0.24, 0.02, '#5d8b93')
  k.box(x, y, z + 0.018, 0.3, 0.2, 0.016, '#74a3ab')
}
/** Leaf with two panes and a middle rail. */
function glazedLeaf(k: Kit, x: number, step: number, w: number, z: number, pull: number) {
  const h = 2.02,
    edge = 0.095,
    rail = 0.86
  sheet(k, x - w / 2, x + w / 2, step, step + h, z, 'glass:#333c42')
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - edge / 2), step + h / 2, z + 0.022, edge, h, 0.05, colours.door)
  for (const [y, high] of [
    [step + 0.11, 0.22],
    [step + rail, 0.13],
    [step + h - 0.055, 0.11],
  ])
    k.box(x, y, z + 0.022, w - 2 * edge, high, 0.05, colours.door)
  k.box(x + pull * (w / 2 - 0.05), step + 1.05, z + 0.065, 0.035, 0.26, 0.035, 'metal:#c1c0ba')
}
const slab = 'flags:#b9b2a6'

/** Entrance of a tall block in the inner corner. X runs from the end wall of the lower bar on the left. */
export function cornerPorch(k: Kit, x0: number, step: number, foot: number) {
  k.at(x0, 0, 0, 0, () => {
    const front = cornerDepth,
      right = cornerPiers[1],
      head = 2.3,
      back = 0.55
    pier(k, [1.65, 2.15], [1.3, front], [foot, head])
    pier(k, [2.4, 2.67], [1.3, front], [foot, head])
    pier(k, [2.93, right], [1.3, front], [foot, head])
    k.at(right, 0, 0.65, Math.PI / 2, () => panel(k, -0.65, 0.65, foot, head, 0, brick, 0.4))
    // Brown boards behind the slots with a pale letter slot, and the wall beside the door.
    for (const x of [2.275, 2.8]) {
      k.box(x, (foot + head) / 2, 1.36, 0.28, head - foot, 0.04, colours.door)
      sheet(k, x - 0.07, x + 0.07, step + 0.9, 2.1, 1.384, 'glass:#39424a')
      k.box(x, step + 0.06, 1.42, 0.24, 0.12, 0.14, 'stone:#a49c90')
    }
    k.at(1.65, 0, (back + 1.3) / 2, -Math.PI / 2, () =>
      panel(k, -(1.3 - back) / 2, (1.3 - back) / 2, step - 0.1, head, 0, within)
    )
    // Double door with a narrow light on its left.
    k.box(0.075, step + 1.15, back - 0.02, 0.15, 2.35, 0.1, colours.door)
    for (const s of [-1, 1]) glazedLeaf(k, 0.9 + s * 0.365, step, 0.72, back, -s)
    k.box(0.9, step + 2.16, back + 0.02, 1.5, 0.28, 0.08, colours.door)
    k.box(0.825, step - 0.06, (back + front) / 2 - 0.03, 1.65, 0.12, front - back + 0.06, slab)
    k.box(0.9, step + 0.008, back + 0.42, 1.1, 0.016, 0.6, '#3a3634')
    deck(k, [0, right], [-front, -0.02], head, coat('board:#5a4a42'), true)
    plate(k, 1.9, 1.62, front)
    k.rod(2.02, 2.3, front + 0.03, 2.02, 2.14, front + 0.1, 0.012, colours.gutter, 5)
    k.ball(2.02, 2.1, front + 0.1, 0.06, 0.06, 0.06, '#d9d6cd')

    const pitch = 0.6,
      eaves = 2.42,
      [z, x] = [front + 0.22, right + 0.22]
    const roof: Roof = {
      ring: box([0, x], [-z, 0]),
      planes: [
        [0, pitch, eaves + pitch * z],
        [-pitch, 0, eaves + pitch * x],
      ],
      cover: 'concrete:#4a403c',
      crest: '#40362f',
    }
    const here = { frame: { x: 0, z: 0, dx: 1, dz: 0 }, level: 0, inStreet: false }
    paintRoofs(k, here, [roof], 0.09)
    tileRolls(k, [roof], 0.3)
    // Fascia, the pale bed under the first tiles and the lead against both walls.
    k.box(x / 2, eaves - 0.1, z - 0.05, x, 0.15, 0.04, colours.board)
    k.box(x / 2, eaves - 0.018, z - 0.02, x, 0.022, 0.05, '#b3aa9e')
    k.box(x - 0.05, eaves - 0.1, z / 2, 0.04, 0.15, z, colours.board)
    k.box(x + 0.03, eaves - 0.05, z / 2, 0.09, 0.075, z + 0.05, colours.gutter)
    deck(k, [0, x], [-z, 0], eaves - 0.17, coat('board:#4a3b35'), true)
    const top = eaves + pitch * z
    k.box((x - z) / 2 + 0.05, top + 0.05, 0.02, x - z + 0.1, 0.17, 0.04, colours.lead)
    k.box(
      0.02,
      (eaves + top) / 2 + 0.08,
      z / 2,
      0.035,
      0.2,
      Math.hypot(z, top - eaves),
      colours.lead,
      Math.atan(pitch)
    )
    pipe(k, right + 0.14, eaves - 0.02, foot)
    k.cyl(0.55, top - 0.1, 0.42, 0.045, 0.045, 0.5, '#6f6560', 8)
  })
}

/** Small porch in the middle of a lower bar, about its centre in wall space. */
export function middlePorch(k: Kit, x0: number, step: number, foot: number) {
  k.at(x0, 0, 0, 0, () => {
    const [open, half] = middlePiers,
      front = middleDepth,
      back = 0.8,
      head = 2.24
    for (const s of [-1, 1]) {
      pier(k, s < 0 ? [-half, -open] : [open, half], [back, front], [foot, head])
      // The side walls rise under the slope of the roof.
      k.at(s * half, 0, 0, (s * Math.PI) / 2, () =>
        sheetOf(
          k,
          s > 0
            ? [
                [-front, foot],
                [0, foot],
                [0, 3.1],
                [-front, 2.42],
              ]
            : [
                [0, foot],
                [front, foot],
                [front, 2.42],
                [0, 3.1],
              ],
          0.001,
          brick
        )
      )
    }
    k.box(-0.42, step + 1.1, back - 0.03, 0.14, 2.3, 0.08, colours.door)
    k.box(0.42, step + 1.1, back - 0.03, 0.14, 2.3, 0.08, colours.door)
    glazedLeaf(k, 0, step, 0.76, back - 0.05, -1)
    k.box(0, step + 2.13, back - 0.03, 0.98, 0.22, 0.08, colours.door)
    k.box(0, step - 0.06, (back + front) / 2 + 0.05, 2 * open, 0.12, front - back + 0.1, slab)
    k.box(0, step + 0.008, front - 0.2, 0.66, 0.016, 0.36, '#35322f')
    deck(k, [-open, open], [-front, -back + 0.1], head, coat('board:#4a3b35'), true)
    plate(k, -0.8, 1.6, front)
    k.rod(0.8, 2.24, front + 0.02, 0.8, 2.12, front + 0.08, 0.01, colours.gutter, 5)
    k.ball(0.8, 2.08, front + 0.08, 0.05, 0.05, 0.05, '#cfcdc6')
    const pitch = 0.56,
      eaves = 2.42,
      z = front + 0.22,
      w = half + 0.1
    const roof: Roof = {
      ring: box([-w, w], [-z, 0]),
      planes: [[0, pitch, eaves + pitch * z]],
      cover: 'plain:#54493f',
    }
    paintRoofs(k, { frame: { x: 0, z: 0, dx: 1, dz: 0 }, level: 0, inStreet: false }, [roof])
    deck(k, [-w, w], [-z, -front + 0.02], eaves - 0.2, coat('board:#4a3b35'), true)
    k.box(0, eaves - 0.11, z - 0.05, 2 * w - 0.1, 0.18, 0.04, colours.board)
    k.box(0, eaves - 0.035, z + 0.03, 2 * w + 0.16, 0.08, 0.1, colours.gutter)
    const top = eaves + pitch * z
    k.box(0, top + 0.05, 0.02, 2 * w - 0.1, 0.17, 0.04, colours.lead)
    // Dark boards close the ends of the roof beyond the side walls.
    for (const s of [-1, 1])
      k.box(
        s * (w - 0.015),
        (eaves + top) / 2 - 0.075,
        z / 2,
        0.03,
        0.13,
        Math.hypot(z, top - eaves),
        colours.board,
        Math.atan(pitch)
      )
    k.at(0, 0, front - 0.03, 0, () => pipe(k, half - 0.14, eaves - 0.02, foot))
  })
}

/** Aerial on a pole beside the ridge. */
export function aerial(k: Kit, u: number, v: number, y: number, yaw: number) {
  const steel = 'metal:#a9acad'
  k.at(u, y, -v, yaw, () => {
    k.cyl(0, 0.65, 0, 0.018, 0.018, 1.7, steel, 5)
    k.rod(-0.55, 1.4, 0, 0.55, 1.4, 0, 0.011, steel, 4)
    for (let i = 0; i < 7; i++) k.rod(-0.5 + i * 0.16, 1.4, -0.22, -0.5 + i * 0.16, 1.4, 0.22, 0.006, steel, 3)
  })
}
/** Pair of short pipes through the tiles. */
export function vents(k: Kit, roofs: Roof[], points: Vec2[]) {
  for (const p of points) {
    const y = Math.max(
      ...roofs.map(({ ring, planes }) => {
        const inside = ring.every(([a, b], i) => {
          const [c, d] = ring[(i + 1) % ring.length]
          return (c - a) * (p[1] - b) - (d - b) * (p[0] - a) >= 0
        })
        return inside ? Math.min(...planes.map((plane) => heightAt(plane, p))) : -Infinity
      })
    )
    k.cyl(p[0], y + 0.16, -p[1], 0.055, 0.06, 0.5, '#8b8683', 8)
    k.cyl(p[0], y + 0.42, -p[1], 0.075, 0.075, 0.05, '#7c7774', 8)
  }
}

export type LowBar = {
  /** Ends of the front, from left to right as seen from the street. */
  front: [Vec2, Vec2]
  group: Group
  deep: number
  /** From here to the right end the back stands against the tall block. */
  joined: number
  paths?: Vec2[][]
  shrubs?: [u: number, v: number, size: number, tint?: string][]
}
/** Bar of two storeys with a hip beside the tall block and a gable at its free end. */
export function lowBar(k: Kit, site: Feature, { front, group, deep, joined, paths = [], shrubs = [] }: LowBar) {
  const [a, b] = front.map((p) => onMap(group, p))
  const place = placeOn(k, site, a, b)
  const long = Math.hypot(b[0] - a[0], b[1] - a[1])
  const mid = deep / 2,
    slope = (low.ridge - low.eaves) / mid
  const common = { cover: colours.tile, crest: colours.crest }
  const bar = pitched({
    ...common,
    u: [0, long],
    v: [0, deep],
    along: 'u',
    ...low,
    hips: [undefined, slope],
    out: over,
  })
  const start = Math.max(joined, long - deep)
  const inner = (low.ridge - low.eaves) / (long - mid - start)
  const roofs: Roof[] = [
    { ...bar, ring: box([-0.08, long + over], [-over, deep]) },
    { ...bar, ring: box([-0.08, joined], [mid, deep + over]), crest: undefined },
    // A short ridge runs into the tall wall and keeps the water off it.
    {
      ...common,
      ring: box([start, long + over], [mid - 0.02, deep]),
      planes: [
        [inner, 0, low.eaves - inner * start],
        [-slope, 0, low.eaves + slope * long],
      ],
    },
  ]
  const seed = Math.floor(a[0])
  inPlan(k, place, () => {
    paintRoofs(k, place, roofs, 0.095)
    tileRolls(k, roofs)
    vents(k, roofs, [
      [2.2, mid + 1.2],
      [long - 5.2, mid - 1.1],
    ])
    aerial(k, 1.4, mid + 0.25, low.ridge - 0.2, 0.7)
    const porch = long - 6.45
    const step = groundAt(place, porch, -1.7) + 0.06
    const sides: Side[] = [
      {
        p: [0, 0],
        q: [long, 0],
        columns: [
          { x: long - 10, lights: 3 },
          { x: long - 6.9, lights: 2, from: 1 },
          { x: long - 2.65, lights: 3 },
        ],
        eave: [0.08, over],
        pipes: [0.28, long - 0.3],
        detail(k, w, foot) {
          middlePorch(k, porch, step, foot)
          for (const x of [0.62, w - 0.7]) pipe(k, x, low.eaves - 0.24, foot, '#5b443d', 0.024)
        },
      },
      { p: [long, 0], q: [long, deep], columns: [{ x: 3.78, lights: 1, slim: true }], eave: [over, 0] },
      { p: [joined, deep], q: [0, deep], eave: [0, 0.08], pipes: [joined - 0.35] },
      { p: [0, deep], q: [0, 0], columns: [{ x: 1.75, lights: 2 }], gable: bar.planes.slice(0, 2) },
    ]
    sides.forEach((side, i) => paintSide(k, place, side, low, seed + i * 11, slope))
    if (place.inStreet) ground(k, paths, shrubs)
  })
}
/** Paths and shrubs in the plan of a building. */
export function ground(k: Kit, paths: Vec2[][], shrubs: NonNullable<LowBar['shrubs']>) {
  for (const path of paths)
    pave(
      k,
      path.map(([u, v]): Vec2 => [u, -v]),
      0.012,
      slab
    )
  for (const [u, v, size, tint] of shrubs) shrub(k, u, -v, size, tint)
}

export type TallBar = {
  group: Group
  roofs: Roof[]
  sides: Side[]
  /** Wall which holds the porch and the place of the inner corner along it. */
  porch: { side: number; x: number }
  vents: Vec2[]
  aerial: Vec2
  paths?: Vec2[][]
  shrubs?: LowBar['shrubs']
}
export const tallRoof = (
  u: Vec2,
  v: Vec2,
  along: 'u' | 'v',
  more: { hips?: [number?, number?]; verge: number | Vec2 }
) => pitched({ u, v, along, ...high, out: over, cover: colours.tile, crest: colours.crest, ...more })
/** Bar of three storeys with its wing. */
export function tallBar(
  k: Kit,
  site: Feature,
  { group, roofs, sides, porch, paths = [], shrubs = [], ...top }: TallBar
) {
  const place: Place = placeOn(k, site, onMap(group, [0, 0]), onMap(group, [1, 0]))
  const all = [
    ...roofs,
    ...sides.flatMap((side) => (side.columns ?? []).filter((c) => c.gablet).map((c) => gabletRoof(side, c.x))),
  ]
  inPlan(k, place, () => {
    paintRoofs(k, place, all, 0.1)
    tileRolls(k, all)
    vents(k, roofs, top.vents)
    aerial(k, ...top.aerial, high.ridge - 0.15, 1.1)
    sides.forEach((side, i) => {
      const { p, q } = side
      const d = Math.hypot(q[0] - p[0], q[1] - p[1])
      const at = (x: number, out: number): Vec2 => [
        p[0] + ((q[0] - p[0]) * x + (q[1] - p[1]) * out) / d,
        p[1] + ((q[1] - p[1]) * x - (q[0] - p[0]) * out) / d,
      ]
      // The roof over the wall gives the drop to its gutter.
      const [e, f] = [at(d / 2, 0), at(d / 2, over)]
      const roof = roofs.find(
        (r) => Math.abs(Math.min(...r.planes.map((o) => heightAt(o, e))) - high.eaves) < 0.02
      )
      const drop = roof ? (high.eaves - Math.min(...roof.planes.map((o) => heightAt(o, f)))) / over : 0.75
      const entrance = porch.side === i
      const detail = entrance
        ? (k: Kit, _w: number, foot: number) =>
            cornerPorch(k, porch.x, groundAt(place, ...at(porch.x + 0.9, 2)) + 0.06, foot)
        : undefined
      paintSide(k, place, { ...side, detail }, high, Math.floor(p[0] * 3 + p[1] * 5 + group.x), drop)
    })
    if (place.inStreet) ground(k, paths, shrubs)
  })
}
