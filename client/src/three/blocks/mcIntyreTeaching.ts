import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { coat, panel as masonry } from '../regional/homeFinish'
import { bar, paintWall, type Hole } from '../regional/homeFronts'
import { downpipe } from '../regional/ironworksParts'
import { length, yawOf } from '../streetPlan'
import { panel, windowGlass } from '../wallPanel'

// Harrison Drive, Mr Ignavy, 17 April 2022. Four levels at the west corner.
// https://commons.wikimedia.org/wiki/File:Faculty_of_Education_-_geograph.org.uk_-_7172057.jpg
export const teachingBrick = coat('brick:#c78d62:#d3b598:0.66')
export const teachingHeight = 14
const frame = 'metal:#394043'
const cap = 'metal:#687175'
const panes = ['glass:#456675', 'glass:#405462', 'glass:#60909e', 'glass:#76899a']
const boards = ['#504948', '#685d57', '#504b48', '#403d3b', '#766c64']
const storey = 3.47

// The narrow west end has a bank of pale blinds. Across the corner the
// darker teaching rooms alternate with blue glazing at the next level.
function pane(edge: number, floor: number, x: number, i: number) {
  if (edge === 26) {
    if (floor === 3) return 'glass:#7699ad'
    if (floor === 2) return 'glass:#adcfcb'
    if (floor === 1) return i < 2 ? 'glass:#517482' : 'glass:#283338'
  }
  if (edge === 0) {
    if (x < 7) {
      if (floor === 2) return i === 3 ? 'glass:#28576b' : 'glass:#699eb5'
      if (floor === 1) return i < 2 ? 'glass:#23323a' : 'glass:#448499'
    } else {
      if (floor === 3 && x < 17) return 'glass:#182431'
      if (floor === 2) return 'glass:#335965'
      if (floor === 1) return 'glass:#6098aa'
    }
  }
  if (edge === 1 && floor === 3) return 'glass:#9cb6ce'
  return panes[floor]
}

/** Grouped lights behind the masonry face, with a continuous high opening light. */
function glazing(k: Kit, { x, low, top, w, lights, deep }: Hole, floor: number, edge: number) {
  const tall = top - low
  const mid = (top + low) / 2
  const pitch = (w - 0.08) / lights
  const seed = edge === 0 || edge === 26 ? 3 : Math.round(x * 7) + floor * 5
  const ribbon = edge === 1 && floor === 3 && lights > 2
  for (let i = 0; i < lights; i++) {
    const u = x + (i - (lights - 1) / 2) * pitch
    windowGlass(k, u, mid, -deep, pitch, tall - 0.08, seed, false, pane(edge, floor, x, i))
    if (i) bar(k, u - pitch / 2, mid, 0.035 - deep, ribbon ? 0.045 : 0.084, tall - 0.14, 0.07, frame)
  }
  for (const s of [-1, 1]) {
    bar(k, x + s * (w / 2 - 0.04), mid, 0.04 - deep, 0.08, tall, 0.08, frame)
    bar(k, x, mid + s * (tall / 2 - 0.04), 0.04 - deep, w - 0.16, 0.08, 0.08, frame)
  }
  if (!ribbon) {
    bar(k, x, top - 0.58, 0.042 - deep, w - 0.16, 0.088, 0.08, frame)
    bar(k, x, top - 0.67, 0.057 - deep, w - 0.16, 0.055, 0.075, 'metal:#96a4a7')
  }
  if (edge === 26) k.box(x, mid, 0.026 - deep, 0.44, tall - 0.15, 0.17, 'metal:#727b7d')
  if (edge === 0 && x > 17 && floor > 0) bar(k, x, low + 0.41, 0.042 - deep, w - 0.16, 0.081, 0.08, cap)
  k.box(x, low - 0.02, 0.025 - deep / 2, w + 0.04, 0.055, deep + 0.07, cap)
}

/** The two angular oriels face opposite ways. Their pointed ends and
 * brick cheeks are inferred from the projecting heads and soffits. */
function oriel(k: Kit, left: number, reverse: boolean) {
  const low = 8.02,
    top = 12.56
  const tip: Vec2 = [left + (reverse ? 2.75 : 0.77), 1.58]
  const right = left + 3.52
  const ends: Vec2[] = [[left, 0], tip, [right, 0]]
  deck(k, ends, top, cap)
  deck(k, ends, low, '#303235', true)
  for (const i of [0, 1]) {
    const a = ends[i],
      b = ends[i + 1]
    const w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      if (i === (reverse ? 1 : 0)) {
        windowGlass(k, w / 2, (low + top) / 2, 0, w, top - low, 3, false, 'glass:#6e8390')
        for (const x of [0.052, w / 2, w - 0.052])
          bar(k, x, (low + top) / 2, 0.04, 0.104, top - low, 0.09, frame)
        for (const y of [low + 0.08, low + 1.5, top - 0.31]) bar(k, w / 2, y, 0.05, w, 0.115, 0.105, frame)
      } else masonry(k, 0, w, low, top, 0, teachingBrick)
      k.box(w / 2, top, 0, w + 0.07, 0.12, 0.16, 'metal:#a5aaac')
      k.box(w / 2, low, 0, w + 0.045, 0.13, 0.11, frame)
    })
  }
}

/** Working from the left corner of each elevation, looking from outside. */
export function teachingWall(k: Kit, edge: number, w: number, base: number) {
  const holes: Hole[] = []
  const lights = (left: number, right: number, floor: number, count: number, deep = 0.15) => {
    const low = (edge === 0 && left > 15 ? 0.2 : 0.45) + storey * floor
    const hole: Hole = {
      kind: 'window',
      x: (left + right) / 2,
      w: right - left,
      low,
      top: low + 2.08,
      lights: count,
      deep,
    }
    // On the long return the two middle windows share one deep opening
    // between the brick piers, with a dark spandrel across the floor slab.
    if (edge === 1 && left < 27 && (floor === 1 || floor === 2)) {
      if (floor === 1) {
        holes.push({ ...hole, top: hole.top + storey })
        panel(k, hole.x, hole.top + 0.695, -deep, hole.w, 1.39, 'weatheredOak:#413936')
        for (const s of [-1, 1])
          bar(k, hole.x + s * (hole.w / 2 - 0.04), hole.top + 0.695, 0.04 - deep, 0.08, 1.39, 0.08, frame)
      }
    } else holes.push(hole)
    glazing(k, hole, floor, edge)
  }
  for (let floor = 0; floor < 4; floor++) {
    if (edge === 26) {
      lights(2.35, w - 0.055, floor, 4, 0.085)
      if (floor) {
        // Timber spandrels stop at the wraparound glazing.
        const width = (w - 2.405) / 35
        const mid = 0.45 + floor * storey - 0.695
        panel(k, 2.35 + width * 17.5, mid, 0.012, width * 35, 1.39, '#2b2825')
        for (let j = 0; j < 35; j++) {
          const tint = boards[(j * 7 + floor) % boards.length]
          panel(k, 2.35 + (j + 0.5) * width, mid, 0.025, width - 0.009, 1.39, 'weatheredOak:' + tint)
        }
      }
    } else if (edge === 0) {
      lights(floor === 3 ? 0.055 : 0.71, 6.28, floor, 4, floor === 3 ? 0.085 : 0.15)
      lights(w - 3.57, w - 0.91, floor, 2)
      if (floor === 3) lights(w - 5.33, w - 4.03, floor, 1)
    } else if (edge === 1) {
      // A ribbon over two floors of narrow lights. The first pier is blind at ground level.
      if (floor === 3) lights(1.53, 26.32, floor, 12, 0.07)
      else {
        for (let j = floor ? 0 : 1; j < 8; j++) {
          const left = 1.53 + 3.15 * j
          lights(left, left + 2.74, floor, 2, 0.1)
        }
      }
      lights(w - 4.62, w - 1.29, floor, 2)
    } else {
      const count = Math.round(w / 3.03)
      const half = Math.min(2.12, w / count - 0.45) / 2
      for (let j = 0; j < count; j++) {
        const x = ((j + 0.5) * w) / count
        lights(x - half, x + half, floor, 3)
      }
    }
  }
  if (edge === 0 || edge === 1) {
    const x = edge === 0 ? 13.99 : 29.05
    const left = edge === 0 ? 11.54 : 28
    const head = edge === 0 ? x + 0.455 : x - 0.455
    const end = edge === 0 ? left : left + 3.52
    const width = Math.abs(end - head)
    const mid = (head + end) / 2
    // The narrow stair light turns horizontally under the projecting bay.
    holes.push({ kind: 'window', x, w: 0.91, low: 0.45, top: 7.12, deep: 0.17, lights: 1 })
    holes.push({ kind: 'window', x: mid, w: width, low: 7.2, top: 8.02, deep: 0.28, lights: 1 })
    panel(k, x, 3.785, -0.17, 0.91, 6.67, 'glass:#20282b')
    panel(k, mid, 7.61, -0.28, width, 0.82, 'glass:#152029')
    k.box(mid, 7.16, -0.12, width, 0.105, 0.33, frame)
    for (const y of [0.5, 2.5, 3.92, 5.99]) bar(k, x, y, -0.11, 0.91, 0.09, 0.13, 'metal:#7d8789')
    oriel(k, left, edge === 1)
  }
  if (edge === 0) k.box(0.24, 11.9, 0.016, 0.48, 2.08, 0.12, 'metal:#848e91')
  for (const x of edge === 0 ? [6.66, w - 0.42] : edge === 26 ? [0.56] : [])
    downpipe(k, x, base, teachingHeight - 0.67, 'metal:#272d2e')
  paintWall(k, {
    w,
    base,
    holes,
    paint: () => teachingBrick,
    tops: [
      [0, teachingHeight],
      [w, teachingHeight],
    ],
  })
  k.box(w / 2, teachingHeight, -0.09, w + 0.08, 0.15, 0.33, frame)
}

/** Step the roof down behind the classrooms, clear of the glazed circulation strip. */
export function teachingRoof(k: Kit, points: Vec2[], library: number) {
  const bend: Vec2 = [1274.7, 1939.8]
  const back = [points[4], bend, points[24], points[25]]
  const roof = 'metal:#777e7e'
  deck(k, [...points.slice(25), ...points.slice(0, 5), bend, points[24]], teachingHeight, roof)
  deck(k, [...points.slice(4, 25), bend], library, roof)
  back.slice(1).forEach((b, i) => {
    const a = back[i],
      w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      masonry(k, 0, w, library, teachingHeight, 0, teachingBrick)
      k.box(w / 2, teachingHeight, -0.09, w + 0.08, 0.15, 0.33, frame)
    })
  })
  // A low screen and three vents just visible above the west parapet.
  k.at(points[0][0], teachingHeight, points[0][1], yawOf(points[0], points[1]), () => {
    k.box(7.7, 0.4, -2.66, 13, 0.8, 2.45, 'ribbedMetal:#64757f')
    k.box(7.7, 0.81, -2.66, 13.12, 0.064, 2.56, cap)
    for (const x of [8.38, 8.76, 8.99]) k.cyl(x, 1.18, -2.4, 0.077, 0.077, 0.78, 'metal:#c4c3bd', 8)
  })
  // Slender aerial above the west end.
  k.at(points[26][0], teachingHeight, points[26][1], yawOf(points[26], points[0]), () => {
    k.cyl(1.26, 1.36, -0.74, 0.027, 0.04, 2.72, cap, 6)
    k.box(1.37, 1.91, -0.74, 0.32, 0.055, 0.06, cap)
  })
}
