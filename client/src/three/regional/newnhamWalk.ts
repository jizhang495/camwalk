import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import { rigid, terrain, type Kit } from '../kit'
import { leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { broadTree } from './castleEndTrees'
import type { Hole } from './franklinRange'
import { coat, face, type Coat } from './homeFinish'
import { level } from './newnhamFawcett'
import { plane, sides, type Point } from './newnhamLibrary'
import { climber, evergreen, hedge as clipped, laurel } from './newnhamPlanting'
import {
  cars,
  garage,
  garageWalls,
  gardenLines,
  gardenWalls,
  hedge,
  hedges,
  kneeRail,
  plaquePier,
  plate,
  screen,
  screenSize,
  sideHedge,
  shrub,
  sideHedgeSize,
  surgery,
  surgeryLine,
  surgeryWall,
  tall,
  tallLines,
  tallPier,
  tallPiers,
  trees,
} from './newnhamWalkPlan'
import { parkedCar } from './parking'
import { wheeledBin } from './yardParts'

// Pieces shared by the buildings on the south side of Newnham Walk, the
// garage beside The Pightle, and the walls, hedges, yards and trees. Sources
// and estimates stand in blocks/w121517487.ts, w119609784.ts, w161911275.ts
// and w160958920.ts. Every building is drawn in its own straight frame, X
// along its front to the east and Z to the south.
export const black = 'enamel:#23282a',
  white = '#f1efe8',
  dark = '#1f1d1a',
  glass = 'glass:#36424c'
const gravel = 'aggregate:#c4a987',
  tarmac = 'asphalt:#a9a49b',
  soil = 'aggregate:#6d5441'

/** One face from a to b, from left to right as seen from outside. X starts at its left end. */
export function run(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b)))
}
/** Lowest footing of the walls of a building, a little under the ground. */
export function footing(k: Kit, site: Feature, ring: Vec2[]) {
  if (k.scope === 'building') return -0.12
  const base = foundationLevel(site)
  return Math.min(...ring.map((a, i) => wallFooting(a, ring[(i + 1) % ring.length], base, -0.12))) - 0.05
}
/** Height of the ground at a door above the level of its building. */
export const threshold = (k: Kit, site: Feature, [x, z]: Vec2) =>
  k.scope === 'building' ? 0 : walkHeight(x, z) - foundationLevel(site)

/** Roof slopes in plan, each with the height that belongs to a place on it. */
export type Slope = [rise: (u: number, v: number) => number, ...rings: Vec2[][]]
export function slopes(k: Kit, list: Slope[], tile: string) {
  for (const [rise, ...rings] of list)
    for (const ring of rings)
      plane(
        k,
        ring.map(([u, v]): Point => [u, rise(u, v), v]),
        tile
      )
}
/** Ridge or hip tiles between two points of a roof. */
export function capping(k: Kit, a: Point, b: Point, tint: string, r = 0.085) {
  k.rod(...a, ...b, r, tint, 7)
}
/** A level sheet between a wall and the edge of its roof, with a fascia and a gutter, along the edge of the roof. */
export function eaves(
  k: Kit,
  a: Vec2,
  b: Vec2,
  y: number,
  over: number,
  { fascia = white, soffit = white, high = 0.24 } = {}
) {
  run(k, a, b, (w) => {
    k.box(w / 2, y + 0.02, -over / 2 - 0.02, w, 0.04, over + 0.02, soffit)
    k.box(w / 2, y + high / 2 - 0.01, -0.03, w, high + 0.02, 0.05, fascia)
    k.box(w / 2, y + high + 0.02, 0.05, w + 0.1, 0.1, 0.12, black)
    k.box(w / 2, y + high + 0.075, 0.05, w + 0.08, 0.016, 0.07, dark)
  })
}
/** Rain pipe on a wall, with its shoe and brackets. */
export function rainPipe(k: Kit, x: number, base: number, top: number, out = 0.09) {
  k.rod(x, base, out, x, top, out, 0.042, black, 7)
  k.box(x, top - 0.12, out, 0.17, 0.2, 0.15, black)
  for (let y = 0.5; y < top - 0.5; y += 1.8) k.box(x, y, out - 0.02, 0.15, 0.05, 0.12, black)
}
/** Upright triangle or gable in the plane of a wall. The points run round it from the lower left. */
export function gable(k: Kit, points: Vec2[], z: number, finish: string | Coat) {
  // Two points in one place would leave the face without a direction.
  const ring = points.filter((p, i) => length(p, points[(i + 1) % points.length]) > 0.005)
  if (ring.length < 3) return
  const corners = ring.map(([x, y]): Point => [x, y, z])
  if (typeof finish === 'string') plane(k, corners, finish)
  else face(k, corners, finish, ring)
}
/**
 * A wall with square openings, laid as level courses. Pale brick is brighter than its scan
 * allows on a box, so a face with the true colour stands just before the body of the wall.
 */
export function walled(k: Kit, [x0, x1]: Vec2, [y0, y1]: Vec2, holes: Hole[], skin: Coat, depth = 0.3) {
  const levels = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])]
    .filter((y) => y >= y0 && y <= y1)
    .sort((a, b) => a - b)
  for (let i = 1; i < levels.length; i++) {
    const [low, high] = [levels[i - 1], levels[i]],
      m = (low + high) / 2
    let x = x0
    const put = (to: number) => {
      if (to - x < 0.01) return
      // The body stops short of a corner, where its end would lie in the face of the next wall.
      const a = x === x0 ? x + 0.012 : x,
        b = to === x1 ? to - 0.012 : to
      k.box((a + b) / 2, m, -depth / 2 - 0.012, b - a, high - low, depth - 0.024, skin.tint)
      gable(k, [[x, low], [to, low], [to, high], [x, high]], 0, skin) // prettier-ignore
    }
    for (const [l, r] of holes.filter((h) => h[2] < m && h[3] > m).sort((a, b) => a[0] - b[0])) {
      put(l)
      x = Math.max(x, r)
    }
    put(x1)
  }
}
/** Panelled door in a frame, with a letter plate and a knob. */
export function door(k: Kit, x: number, low: number, w: number, h: number, tint: string, z = 0) {
  k.box(x, low + h / 2, z - 0.03, w + 0.16, h + 0.06, 0.06, white)
  k.box(x, low + h / 2, z + 0.01, w, h - 0.02, 0.05, tint)
  for (const s of sides)
    for (const [y, t] of [
      [0.42, 0.52],
      [1.36, 0.9],
    ]) {
      k.box(x + s * w * 0.23, low + y, z + 0.032, w * 0.34, t, 0.02, dark)
      k.box(x + s * w * 0.23, low + y, z + 0.037, w * 0.34 - 0.05, t - 0.05, 0.026, tint)
    }
  k.box(x, low + 0.8, z + 0.045, 0.25, 0.05, 0.02, '#b59a5c')
  k.ball(x + w * 0.4, low + 1, z + 0.07, 0.03, 0.03, 0.03, '#b59a5c')
}

/** Boarded leaves with ledges, from x0 to x1. */
export function boarded(k: Kit, x0: number, x1: number, low: number, high: number, tint: string, z = 0) {
  const w = x1 - x0
  k.box((x0 + x1) / 2, (low + high) / 2, z, w, high - low, 0.05, tint)
  const n = Math.max(2, Math.round(w / 0.13))
  for (let i = 1; i < n; i++)
    k.box(x0 + (i * w) / n, (low + high) / 2, z + 0.026, 0.012, high - low - 0.04, 0.006, dark)
}

const garageCoat = coat('gault:#ada078'),
  garageBrick = garageCoat.tint,
  garageTile = 'slate:#a08a7e'
/** Garage beside The Pightle, with a lower store under one side of its roof. */
export function pightleGarage(k: Kit, site: Feature, base: number) {
  const { wide, deep, store } = garageWalls,
    ridge = 3.65,
    u0 = wide / 2,
    e = wide + 0.27,
    w = store.west - 0.2,
    fall = 0.5
  const right = (u: number) => ridge - (u - u0) * fall,
    left = (u: number) => ridge - (u0 - u) * 0.43
  k.at(garage.at[0], 0, garage.at[1], garage.yaw, () => {
    slopes(
      k,
      [
        [right, [[u0, -0.22], [e, -0.22], [e, deep + 0.22], [u0, deep + 0.22]]], // prettier-ignore
        [left, [[u0, -0.22], [-0.27, -0.22], [-0.27, deep + 0.22], [u0, deep + 0.22]]], // prettier-ignore
        [left, [[-0.27, store.north - 0.2], [w, store.north - 0.2], [w, store.south + 0.2], [-0.27, store.south + 0.2]]], // prettier-ignore
      ],
      garageTile
    )
    capping(k, [u0, ridge + 0.02, -0.22], [u0, ridge + 0.02, deep + 0.22], 'slate:#8d7467')
    const under = 0.05,
      low = Math.min(right(wide), left(0)) - under
    const end = (flip: boolean): Vec2[] => {
      const line: Vec2[] = [
        [0, left(0) - under],
        [u0, ridge - under],
        [wide, right(wide) - under],
      ]
      return flip ? line.map(([x, y]): Vec2 => [wide - x, y]).reverse() : line
    }
    const doors: Vec2 = [1.27, 3.87]
    run(k, [wide, 0], [0, 0], (l) => {
      const grade = threshold(k, site, garage.map(wide / 2, -0.4))
      walled(k, [0, l], [base, low], [[...doors, base, 2.08]], garageCoat)
      gable(k, [[0, low], [l, low], ...end(true).reverse()], 0, garageCoat)
      const m = (doors[0] + doors[1]) / 2
      k.box(m, 2.17, 0.02, doors[1] - doors[0] + 0.3, 0.2, 0.1, '#6b5a47')
      for (const [a, b] of [
        [doors[0], m - 0.006],
        [m + 0.006, doors[1]],
      ])
        boarded(k, a, b, grade + 0.04, 2.07, 'matte:#4d5b4c', -0.09)
      for (const s of sides) k.box(m + s * 0.12, 1.05, -0.05, 0.04, 0.18, 0.05, black)
      for (const s of sides)
        k.box(l / 2 + (s * (l + 0.5)) / 4, ridge - (l + 0.5) * 0.12, 0.2, (l / 2 + 0.3) * 1.11, 0.16, 0.04, white, 0, 0, -s * Math.atan(s > 0 ? 0.43 : 0.5)) // prettier-ignore
    })
    run(k, [0, deep], [wide, deep], (l) => {
      walled(k, [0, l], [base, low], [], garageCoat)
      gable(k, [[0, low], [l, low], ...end(false).reverse()], 0, garageCoat)
    })
    run(k, [wide, deep], [wide, 0], (l) => walled(k, [0, l], [base, right(wide) - 0.03], [], garageCoat))
    run(k, [0, 0], [0, deep], (l) => walled(k, [0, l], [base, left(0) - 0.03], [], garageCoat))
    const wall = left(store.west) - under
    run(k, [store.west, store.north], [store.west, store.south], (l) =>
      walled(k, [0, l], [base, wall], [], garageCoat, 0.2)
    )
    for (const [
      a,
      b,
    ] of [
      [[0, store.north], [store.west, store.north]],
      [[store.west, store.south], [0, store.south]],
    ] as [Vec2, Vec2][]) // prettier-ignore
      run(k, a, b, (l) => {
        walled(k, [0, l], [base, wall], [], garageCoat, 0.2)
        const north = a[0] === 0
        const top: Vec2[] = north
          ? [[0, wall], [l, wall], [0, left(0) - under]] // prettier-ignore
          : [[0, wall], [l, wall], [l, left(0) - under]] // prettier-ignore
        gable(k, top, 0, garageCoat)
        if (!north) return
        boarded(k, 0.55, 1.35, 0.05, 1.62, 'matte:#4d5b4c', 0.03)
        k.box(0.95, 1.68, 0.03, 1, 0.1, 0.08, '#6b5a47')
      })
    for (const [u, y, a, b] of [
      [e, right(e), -0.22, deep + 0.22],
      [w, left(w), store.north - 0.2, store.south + 0.2],
    ])
      k.box(u + Math.sign(u) * 0.05, y - 0.02, (a + b) / 2, 0.1, 0.09, b - a, black)
  })
}

/** Brick wall with a round coping, in bays that follow the ground. */
function brickWall(
  k: Kit,
  [a, b]: [Vec2, Vec2],
  h: number,
  depth: number,
  skin: Coat,
  coping: string,
  plinth = false
) {
  const brick = skin.tint
  const w = length(a, b),
    n = Math.max(1, Math.round(w / 3)),
    step = w / n
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * step
      k.box(x, (h - 0.1) / 2 - 0.15, 0, step + 0.01, h + 0.2, depth - 0.024, brick)
      rigid(k, k.ground(x, 0), () => {
        for (const s of sides)
          k.at(
            x,
            0,
            0,
            s > 0 ? 0 : Math.PI,
            () =>
            gable(k, [[-step / 2, -0.2], [step / 2, -0.2], [step / 2, h - 0.1], [-step / 2, h - 0.1]], depth / 2, skin) // prettier-ignore
          )
      })
      if (plinth) {
        k.box(x, 0.16, 0, step + 0.01, 0.62, depth + 0.09, brick)
        k.box(x, 0.5, 0, step + 0.01, 0.07, depth + 0.07, 'brick:#c48e77')
      }
      k.box(x, h - 0.1, 0, step, 0.07, depth + 0.07, coping)
      k.box(x, h - 0.02, 0, step, 0.12, depth + 0.1, coping)
      k.box(x, h + 0.05, 0, step, 0.07, depth * 0.62, coping)
    }
  })
}

const oldCoat = coat('gault:#aa9a7a'),
  oldBrick = oldCoat.tint
/** The wall at the corner of the surgery, with the plaque on its thick end. */
function surgeryCorner(k: Kit) {
  brickWall(k, surgeryLine, surgeryWall.height, surgeryWall.depth, oldCoat, 'stock:#bdb29c')
  const { at, wide, long, height: h, yaw } = plaquePier
  rigid(k, k.ground(...at), () =>
    k.at(at[0], 0, at[1], yaw + Math.PI / 2, () => {
      k.box(0, h / 2 - 0.17, 0, long - 0.024, h + 0.14, wide - 0.024, oldBrick)
      for (let i = 0; i < 4; i++) {
        const [w, d] = i % 2 ? [wide, long] : [long, wide]
        k.at(
          0,
          0,
          0,
          (i * Math.PI) / 2,
          () =>
          gable(k, [[-w / 2, 0.3], [w / 2, 0.3], [w / 2, h - 0.1], [-w / 2, h - 0.1]], d / 2, oldCoat) // prettier-ignore
        )
      }
      k.box(0, 0.08, 0, long + 0.08, 0.5, wide + 0.08, oldBrick)
      k.box(0, h - 0.06, 0, long + 0.07, 0.12, wide + 0.07, 'stock:#bdb29c')
      k.box(0, h + 0.03, 0, long - 0.1, 0.09, wide - 0.1, 'stock:#aaa08a')
      // Slate plaque in a dark frame. The three lines are those of the view of 28 May 2014.
      const z = wide / 2,
        y = 1.14
      k.box(0, y, z + 0.015, 0.92, 0.68, 0.05, '#3a3a38')
      k.box(0, y, z + 0.034, 0.84, 0.6, 0.03, '#2a2e33')
      for (const [i, line] of ['NEWNHAM', 'WALK', 'SURGERY'].entries())
        k.sign(0, y + 0.18 - i * 0.18, z + 0.052, i === 1 ? 0.42 : 0.7, 0.13, line, 'transparent', '#d9d6cb', 0, { border: false, weight: 500, height: 0.86, tracking: 0.12, pixelsPerMetre: 420 }) // prettier-ignore
    })
  )
  // Ivy over the end of the wall and its street side.
  const [a, b] = surgeryLine
  rigid(k, k.ground(...b), () =>
    k.at(b[0], 0, b[1], yawOf(b, a), () => {
      climber(k, 611, [0.3, 5.4], (x) => surgeryWall.height + 0.12 - 0.02 * x, [[0.3, 1.2, 0, 1.1], [1.2, 2.6, 0, 0.75], [2.6, 3.7, 0, 1.05], [3.7, 5.4, 0, 1.3]], ['#d3dc97', '#bfcb84', '#e0e3a8'], { z: surgeryWall.depth / 2 + 0.03, size: 0.34, density: 80 }) // prettier-ignore
    })
  )
}

/** Boards on posts around the bins, with open slats at both ends. */
function binScreen(k: Kit) {
  const [a, b] = screen,
    { height: h, depth: d } = screenSize,
    w = length(a, b),
    wood = ['matte:#a8916a', 'matte:#9c8660', 'matte:#b29b74']
  rigid(k, k.ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (const s of sides) {
        const n = Math.round(w / 0.125)
        for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, (h + 0.42) / 2, s * (d / 2 - 0.02), w / n - 0.008, h - 0.42 - (i % 2) * 0.012, 0.025, wood[i % 3]) // prettier-ignore
        for (const y of [0.62, h - 0.2]) k.box(w / 2, y, s * (d / 2 - 0.055), w, 0.08, 0.05, wood[1])
        for (let i = 0; i <= 3; i++)
          k.box((i * w) / 3, h / 2, s * (d / 2 - 0.08), 0.095, h + 0.08, 0.095, wood[1])
        const x = s > 0 ? w : 0
        for (let i = 0; i < 4; i++) k.box(x, (h + 0.42) / 2, (i - 1.5) * 0.115, 0.03, h - 0.42, 0.055, wood[0])
      }
    })
  )
}

/** Rail on short posts, and the street name that stood beside it in 2014. */
function parkRail(k: Kit) {
  const [a, b] = kneeRail,
    w = length(a, b),
    n = Math.round(w / 1.9)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i <= n; i++)
      rigid(k, k.ground((i * w) / n, 0), () => {
        k.box((i * w) / n, 0.24, 0, 0.11, 0.66, 0.11, 'matte:#8c7f62')
        if (i < n) k.box(((i + 0.5) * w) / n, 0.5, 0.075, w / n, 0.11, 0.045, 'matte:#978a6b')
      })
  })
  const [x, z] = plate.at
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, plate.yaw, () => {
      for (const s of sides) k.box(s * 0.5, 0.4, 0, 0.07, 0.9, 0.05, black)
      k.box(0, 0.72, 0.03, 1.24, 0.21, 0.03, '#eceae4')
      k.sign(0, 0.72, 0.047, 1.2, 0.18, 'WORDSWORTH GROVE', '#eceae4', '#1d1e20', 0, {
        font: 'Arial,sans-serif',
        weight: 700,
        height: 0.62,
        pixelsPerMetre: 420,
      })
    })
  )
}

const gardenCoat = coat('brick:#bb7257'),
  garden = 'brick:#ffd3c0'
/** Tall wall of number 3 with the piers of its gateway. */
function gardenOfThree(k: Kit) {
  for (const line of tallLines) brickWall(k, line, tall.height, tall.depth, gardenCoat, 'brick:#a37d6c', true)
  for (const [x, z] of tallPiers)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, -0.056, () => {
        const { width: w, height: h } = tallPier
        k.box(0, h / 2 - 0.2, 0, w, h + 0.1, w, garden)
        k.box(0, 0.14, 0, w + 0.1, 0.66, w + 0.1, garden)
        k.box(0, h * 0.74, 0, w + 0.05, 0.07, w + 0.05, 'brick:#cf987f')
        k.box(0, h - 0.13, 0, w + 0.06, 0.07, w + 0.06, 'brick:#cf987f')
        k.box(0, h - 0.06, 0, w + 0.12, 0.08, w + 0.12, 'brick:#c98f78')
        k.cyl(0, h + 0.07, 0, 0.04, (w + 0.1) * 0.7, 0.18, 'brick:#c98f78', 4, 0, Math.PI / 4)
      })
    )
  const [a, b] = sideHedge
  clipped(k, a, b, sideHedgeSize.height, sideHedgeSize.depth, laurel)
}

/** Slope from the back of a pavement, 6 cm above the ground, down to a yard. A and b lie on the pavement, c and d in the yard. */
function apron(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, tint: string) {
  const at = ([x, z]: Vec2, y: number): Point => [x, y, z]
  plane(k, [at(a, 0.052), at(b, 0.052), at(c, -0.006), at(d, -0.006)], tint)
}

/** The ground of The Pightle and the garage: hedge, drive, side walls and ivy. */
export function pightleGrounds(k: Kit) {
  if (k.scope !== 'district') return
  terrain(k, () => {
    for (const [a, b] of hedges) clipped(k, a, b, hedge.height, hedge.depth, laurel)
    level(k, [[-513.8, 493.95], [-510.7, 494.15], [-509.9, 498.9], [-507.4, 503.6], [-514.5, 503.2], [-514.2, 497.8]], -0.014, gravel) // prettier-ignore
    apron(k, [-513.85, 493.85], [-510.75, 494], [-510.45, 495.1], [-514, 495], gravel)
    apron(k, [-536.3, 492.6], [-531.1, 492.9], [-531.2, 493.8], [-536.3, 493.5], tarmac)
    // Before the garage and along the foot of the street front.
    level(k, [[-536.4, 492.65], [-531, 492.95], [-531.4, 497.1], [-536.4, 496.6]], -0.014, tarmac) // prettier-ignore
    level(k, [[-530.2, 495.1], [-514.6, 496], [-514.6, 497.9], [-528.4, 497.3]], -0.016, soil) // prettier-ignore
    for (const line of gardenLines)
      brickWall(k, line, gardenWalls.height, gardenWalls.depth, oldCoat, 'stock:#b5aa94')
    const [[a, b]] = gardenLines
    rigid(k, k.ground(...b), () =>
      k.at(b[0], 0, b[1], yawOf(b, a), () =>
        climber(k, 97, [0.1, length(a, b) - 0.2], () => 2.25, [], evergreen, {
          z: 0.18,
          size: 0.42,
          density: 30,
        })
      )
    )
  })
  paintTrees(k, 'pine')
}

/** The car park at the surgery with its corner wall, screen, rail and plane tree. */
export function surgeryGrounds(k: Kit) {
  if (k.scope !== 'district') return
  terrain(k, () => {
    level(k, [[-466.6, 498.6], [-460.5, 498.4], [-451.6, 498.4], [-452.3, 522.6], [-467.3, 522.6]], -0.016, tarmac) // prettier-ignore
    level(k, [[-468.2, 498.4], [-466.6, 498.6], [-467.3, 525.2], [-468.8, 524.9]], -0.012, gravel) // prettier-ignore
    level(k, [[-482.7, 496.9], [-461, 498.1], [-461, 498.6], [-468.2, 499.9], [-482.7, 499.2]], -0.018, soil) // prettier-ignore
    level(k, [[-457.6, 503], [-452.5, 502.6], [-452.7, 509.4], [-455.2, 509.4]], -0.008, gravel) // prettier-ignore
    apron(k, [-460.4, 496.92], [-451.7, 497.4], [-451.7, 498.4], [-460.4, 498], tarmac)
    apron(k, [-451.6, 497.5], [-451.75, 522.6], [-452.75, 522.6], [-452.6, 497.5], tarmac)
    // Paving in the recess of the entrance and under the bins.
    const p = (u: number, v: number) => surgery.map(u, v)
    level(k, [p(-2.9, 8.6), p(0.1, 8.6), p(0.1, 13.7), p(-2.9, 13.7)], -0.01, 'asphalt:#c9bfae')
    level(k, [p(-1.7, 0), p(0.1, 0), p(0.1, 3.1), p(-1.7, 3.1)], -0.01, 'asphalt:#c9bfae')
    level(k, [p(-2.9, 11.4), p(-0.35, 11.4), p(-0.35, 13.7), p(-2.9, 13.7)], -0.002, soil)
    const [x, z] = p(shrub.u, shrub.v)
    rigid(
      k,
      k.ground(x, z),
      () =>
      leafyShrub(k, [x, 0, z], shrub.wide, shrub.high, { core: '#4d6a35', tints: ['#a3bf6e', '#8eac5c', '#b6cc80'] }, { seed: 5, sides: 8 }) // prettier-ignore
    )
    wheeledBin(k, ...p(-0.75, 0.95), Math.PI / 2, '#c9a92c')
    wheeledBin(k, ...p(-0.75, 1.65), Math.PI / 2, '#2c568c')
    wheeledBin(k, ...p(-0.75, 2.35), Math.PI / 2, '#3d4345')
    // The strip between the pavement and the wall.
    level(k, [[-482.6, 495.7], [-460.4, 496.9], [-460.4, 498], [-482.6, 496.8]], -0.014, tarmac) // prettier-ignore
    level(k, [[-460.4, 497], [-451.6, 497.4], [-452.4, 498.4], [-460.4, 498.4]], -0.014, tarmac) // prettier-ignore
    surgeryCorner(k)
    binScreen(k)
    parkRail(k)
    cars.forEach(({ at, yaw, paint }) => parkedCar(k, { centre: at, yaw, paint, scale: 1, height: 1 }))
  })
  paintTrees(k, 'plane')
}

/** Forecourt, tall wall and side hedge of number 3. */
export function threeGrounds(k: Kit) {
  if (k.scope !== 'district') return
  terrain(k, () => {
    level(k, [[-428.2, 499.2], [-416.7, 499.85], [-416.2, 507.2], [-428.5, 506.7]], -0.012, gravel) // prettier-ignore
    level(k, [[-424.25, 498.95], [-420.55, 499.15], [-420.55, 499.62], [-424.25, 499.42]], -0.012, gravel) // prettier-ignore
    apron(k, [-424.25, 498.9], [-420.55, 499.12], [-420.55, 500], [-424.25, 499.8], gravel)
    level(k, [[-440.5, 498.1], [-409, 499.9], [-409, 500.3], [-440.5, 498.5]], -0.02, soil) // prettier-ignore
    gardenOfThree(k)
  })
  paintTrees(k, 'lime')
}

function paintTrees(k: Kit, wanted: (typeof trees)[number]['kind']) {
  for (const { kind, ...t } of trees)
    if (kind === wanted) {
      // The fork swells where the great limbs of the plane part.
      if (kind === 'plane')
        rigid(k, k.ground(...t.at), () => k.ball(t.at[0], t.clear, t.at[1], t.girth, 0.42, t.girth, '#837c62'))
      broadTree(k, {
        ...t,
        tints:
          kind === 'pine'
            ? ['#6b8a62', '#5c7a55', '#7a966b']
            : kind === 'plane'
              ? ['#a5b86c', '#93a95f', '#b3c37c']
              : ['#8aa562', '#7b9756', '#99b06e'],
        bark: kind === 'plane' ? '#837c62' : '#6a6155',
        limbs: kind === 'plane' ? 24 : 20,
        sprays: 58,
        size: kind === 'plane' ? 1.05 : 0.95,
        tight: 0.95,
        stems: kind === 'plane' ? 3 : undefined,
      })
    }
}
