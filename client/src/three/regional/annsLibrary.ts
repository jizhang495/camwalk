import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { windowGlass } from '../wallPanel'
import {
  both,
  casement,
  dress,
  frame,
  hipped,
  iron,
  type Light,
  light,
  oak,
  panel,
  parapet,
  pierced,
  type Point,
  quad,
  seam,
  turned,
  zinc,
} from './annsCourt'
import { northGable, streetFront } from './annsLibraryPlan'
import { bar, eachSide, pitch, sweep } from './selwynStone'

// Masonry, gables, roof and lantern of the Bartlam Library and the Quarry
// Whitehouse Auditorium, Selwyn College. Porphyrios Associates, on site from
// late 2019, opened in October 2021. Bays and levels were scaled from these:
// https://www.geograph.org.uk/photo/8347356 (Grange Road, 14 June 2026)
// https://www.geograph.org.uk/photo/6728152 (south gable, 12 January 2021)
// https://www.sel.cam.ac.uk/alumni/supportselwyn/donation-impact/buildings/bartlamlibrary
// (court side with the tower, June 2021)
// https://www.sel.cam.ac.uk/node/5626 (north gable, roof and lantern from the air, undated)
// https://www.sel.cam.ac.uk/alumni/anns-court-north (from the south-east, 2025)
// The Grange Road elevation shows fairly even red stretchers and very pale pointing.
export const brick = 'brick:#edcdb7:#f6ebd4:0.84',
  ashlar = 'portland:#ded7c8',
  shadow = 'stone:#a39b8b',
  bronze = 'enamel:#3a3230',
  clad = 'matte:#4d4645',
  pot = 'matte:#a5624a'

/** Top of the brick parapet, and the leads behind it. */
export const top = 12.25,
  leads = 11.55
export type Gap = { x: number; w: number }
export const gapLights = (gaps: Gap[]): Light[] =>
  gaps.map((g) => light(g.x, g.w, leads + 0.02, top - 0.1, 0, 0.36, brick))
/** A flat band of stone under a thinner drip. It turns the corner at an end marked with one. */
export function band(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  out: number,
  [a, b]: [number, number] = [0, 0]
) {
  const lip = Math.min(0.09, (high - low) * 0.4)
  for (const [from, to, reach] of [
    [low, high - lip, out * 0.6],
    [high - lip, high, out],
  ]) {
    const left = l - a * reach,
      right = r + b * reach
    k.box((left + right) / 2, (from + to) / 2, (reach - 0.1) / 2, right - left, to - from, reach + 0.1, dress)
  }
}
/** Stone cornice, parapet and balusters. */
export function eaves(k: Kit, l: number, r: number, gaps: Gap[] = [], ends: [number, number] = [0, 0]) {
  band(k, l, r, 11.12, 11.46, 0.24, ends)
  parapet(k, l, r, leads, top, brick, gaps, 0.36)
  for (const g of gaps) turned(k, g.x, g.w, leads + 0.03, top - 0.08)
}
/** Smooth stone foot of the walls, between openings. */
export function plinth(k: Kit, l: number, r: number, base: number, high = 1.3, doors: Light[] = []) {
  // Leave a joint where the plinth meets a door lining.
  const stops = [l, ...doors.flatMap((o) => [o.x - o.w / 2 - 0.01, o.x + o.w / 2 + 0.01]), r]
  for (let i = 0; i < stops.length; i += 2) {
    const w = stops[i + 1] - stops[i]
    if (w < 0.02) continue
    const x = (stops[i] + stops[i + 1]) / 2
    k.box(x, (base + high - 0.06) / 2, -0.03, w, high - 0.06 - base, 0.18, ashlar)
    k.box(x, high - 0.03, -0.05, w, 0.07, 0.16, dress)
    k.box(x, 0.68, 0.058, w, 0.014, 0.012, shadow)
  }
}
/** Tall window of the first floor in a broad stone frame. */
export function tall(k: Kit, o: Light, band = 0.34) {
  frame(k, o, band, 0, 0.06)
  const y = o.spring + band
  k.box(o.x, y - 0.03, 0.03, o.w + 2 * band + 0.1, 0.09, 0.2, dress)
  casement(k, o, 2, [o.sill + (o.spring - o.sill) * 0.74], bronze)
}
/** Window straight in the brick, with a thin stone sill. */
export function plain(k: Kit, o: Light, lights = 2, bars = [o.sill + (o.spring - o.sill) * 0.66]) {
  casement(k, o, lights, bars, bronze)
  k.box(o.x, o.sill - 0.05, 0.03, o.w + 0.22, 0.11, 0.24, dress)
}

/** Stone laid along a line of points: courses given by their height, thickness and reach in front. */
export function coping(
  k: Kit,
  line: Vec2[],
  back: number,
  courses: [rise: number, thick: number, out: number][]
) {
  for (let i = 1; i < line.length; i++) {
    const [a, p] = line[i - 1],
      [b, q] = line[i],
      run = Math.hypot(b - a, q - p),
      turn = Math.atan2(q - p, b - a)
    for (const [rise, thick, out] of courses) {
      const s = -Math.sin(turn) * rise,
        c = Math.cos(turn) * rise
      k.box(
        (a + b) / 2 + s,
        (p + q) / 2 + c,
        (out - back) / 2,
        run + thick * 0.35 + rise * 0.3,
        thick,
        out + back,
        dress,
        0,
        0,
        turn
      )
    }
  }
}
const mirror = (line: Vec2[]): Vec2[] => line.map(([x, y]): Vec2 => [-x, y]).reverse()

/** Underside of the coping of an end gable, over half its width. */
export const gableHalf = northGable.half,
  gableEnd = 14.7,
  gableTop = 16.25
export const gableLine: Vec2[] = Array.from({ length: 13 }, (_, i) => {
  const t = i / 6 - 1
  return [t * gableHalf, gableTop - (gableTop - gableEnd) * Math.abs(t) ** 1.6]
})
/** Gable towards the south or the north: three bays under a curved coping. */
export function endGable(
  k: Kit,
  base: number,
  deep: number,
  lights: Light[],
  doors: Light[],
  ground: Light[] = [],
  sides = 11
) {
  // The entrance gable has the same separate stone surrounds as Grange Road.
  const w = gableHalf,
    entrance = doors.length > 0
  for (const x of [-1.95, 0, 1.95]) {
    const first = light(x, 1.3, 5.45, 8.75, 0, 0.3, entrance ? returnStone : undefined),
      second = light(x, 1.2, 11.1, 13.5, 0, 0.26, brick)
    if (entrance) readingLight(k, first, true)
    else tall(k, first)
    plain(k, second)
    lights.push(first, second)
  }
  for (const o of ground) tall(k, o, 0.28)
  pierced(k, -w, w, base, gableLine, brick, [...lights, ...doors, ...ground])
  k.at(0, 0, -deep, Math.PI, () => pierced(k, -w, w, 11, mirror(gableLine), brick))
  for (const s of both)
    k.at(s * w, 0, -deep / 2, (s * Math.PI) / 2, () => panel(k, -deep / 2, deep / 2, sides, gableEnd, 0, brick))
  band(k, -w, w, 5.16, 5.44, 0.16, [1, 1])
  // Return the stone past the brick cheeks by its projection from the front.
  plinth(k, -w - 0.06, w + 0.06, base, 1.3, doors)
  // The moulded coping runs a little past both ends.
  const ends: Vec2[] = [[-w - 0.22, gableEnd - 0.1], ...gableLine.slice(1, -1), [w + 0.22, gableEnd - 0.1]]
  coping(k, ends, deep, [
    [0.07, 0.16, 0.1],
    [0.2, 0.13, 0.2],
    [0.33, 0.15, 0.3],
  ])
}

/** Side of an end gable: a lower wall whose stone edge sweeps up to the coping. */
export function flank(
  k: Kit,
  l: number,
  r: number,
  base: number,
  /** The gable stands at this end. */
  at: -1 | 1,
  wide: number,
  door?: Light
) {
  const e = at > 0 ? r : l
  const curve = sweep(
    [e - at * 0.05, 14.65],
    [e - at * 0.05, 13.4],
    [e - at * wide, 13.9],
    [e - at * wide, top],
    9
  )
  const up = at > 0 ? [...curve].reverse() : curve
  const line: Vec2[] = at > 0 ? [[l, top], ...up, [r, 14.65]] : [[l, 14.65], ...up, [r, top]]
  pierced(k, l, r, base, line, brick, door ? [door] : [])
  k.at(0, 0, -0.4, Math.PI, () => pierced(k, -r, -l, leads, mirror(line), brick))
  coping(k, up, 0.46, [[0.06, 0.15, 0.07]])
  // A small block carries the foot of the curve.
  k.box(e - at * (wide + 0.02), top + 0.12, -0.2, 0.26, 0.26, 0.56, dress)
  const [a, b] = at > 0 ? [l, r - wide] : [l + wide, r]
  band(k, l, r, 11.12, 11.46, 0.24, at > 0 ? [1, 0] : [0, 1])
  if (b - a > 0.05) parapet(k, a, b, leads, top, brick, [], 0.36)
  plinth(k, l, r, base, 1.3, door ? [door] : [])
}

/** Carved scroll beside the gable on Grange Road. It stands on the parapet. */
export function volute(k: Kit, x: number, s: number) {
  const line: Vec2[] = [
    [0, 14.95],
    [0.3, 14.9],
    [0.36, 14.35],
    [0.52, 13.95],
    [0.86, 13.68],
    [1.18, 13.42],
    [1.36, 13.02],
    [1.3, 12.62],
    [1.08, 12.34],
    [0, 12.34],
  ]
  const deep = 0.42,
    heart: Vec2 = [0.3, 12.9],
    p = ([u, y]: Vec2, z: number): Point => [x + s * u, y, z]
  for (let i = 0; i < line.length; i++) {
    const a = line[i],
      b = line[(i + 1) % line.length]
    const [c, d] = s > 0 ? [b, a] : [a, b]
    k.tri(p(heart, 0), p(c, 0), p(d, 0), dress)
    k.tri(p(heart, -deep), p(d, -deep), p(c, -deep), dress)
    quad(k, p(c, 0), p(c, -deep), p(d, -deep), p(d, 0), dress)
  }
  // Raised band that winds into the eye of the scroll.
  const eye: Vec2 = [0.86, 13]
  const band: Vec2[] = [
    [0.18, 14.8],
    [0.24, 14.3],
    [0.4, 13.8],
  ]
  for (let i = 0; i <= 22; i++) {
    const t = 2.3 - i * 0.5,
      r = 0.43 * Math.exp(-0.068 * i)
    band.push([eye[0] + r * Math.cos(t), eye[1] + r * Math.sin(t)])
  }
  for (let i = 1; i < band.length; i++) {
    const [a, y] = band[i - 1],
      [b, v] = band[i]
    k.box(
      x + (s * (a + b)) / 2,
      (y + v) / 2,
      0.02,
      Math.hypot(b - a, v - y) + 0.02,
      0.05,
      0.09,
      dress,
      0,
      0,
      Math.atan2(v - y, s * (b - a))
    )
  }
  k.box(x + s * eye[0], eye[1], 0.02, 0.16, 0.16, 0.09, dress, 0, 0, 0.6)
}

const cutStone = 'honedStone:#fff0d7',
  returnStone = 'honedStone:#d9c5a8'

/** A soldier course over the Grange Road lights and service door. Return
 * its cutout so the upright bricks sit flush with the surrounding wall. */
export function brickHead(k: Kit, { x, w, spring }: Light): Light {
  const l = x - w / 2,
    r = x + w / 2,
    high = spring + 0.225
  quad(k, [l, spring, 0], [r, spring, 0], [r, high, 0], [l, high, 0], brick, [
    [0, 0],
    [0, -w],
    [0.225, -w],
    [0.225, 0],
  ])
  return light(x, w, spring, high, 0, 0)
}

/** The reading room has a light backing behind the bronze bars. */
function readingLight(k: Kit, o: Light, framed: boolean) {
  const { x, w, sill, spring, depth } = o,
    height = spring - sill,
    centre = (sill + spring) / 2,
    transom = sill + height * (framed ? 0.74 : 0.66),
    z = -depth
  if (framed) {
    // Each surround stands alone. Leave a strip of brick between the raised outer fillets.
    for (const s of both) {
      k.box(x + s * (w / 2 + 0.103), centre, 0.02, 0.206, height, 0.1, cutStone)
      k.box(x + s * (w / 2 + 0.174), centre, 0.075, 0.052, height, 0.07, returnStone)
    }
    k.box(x, spring + 0.103, 0.02, w + 0.412, 0.206, 0.1, cutStone)
    k.box(x, spring + 0.174, 0.075, w + 0.4, 0.052, 0.07, returnStone)
  } else k.box(x, sill - 0.05, 0.03, w + 0.22, 0.11, 0.24, cutStone)
  // The light above the transom looks darker in the June view. Both panes
  // still use the moving sky reflection, with one gradient across each pair.
  const lower = framed ? 'glass:#d9ecfb' : 'glass:#9baec7',
    upper = framed ? 'glass:#92a1b5' : 'glass:#697d94'
  windowGlass(k, x, (sill + transom) / 2, z, w, transom - sill, 0, false, lower)
  windowGlass(k, x, (transom + spring) / 2, z, w, spring - transom, 0, false, upper)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.04), centre, z + 0.034, 0.08, height, 0.078, bronze)
    k.box(x, centre + s * (height / 2 - 0.04), z + 0.034, w - 0.16, 0.08, 0.078, bronze)
  }
  k.box(x, centre, z + 0.035, 0.085, height - 0.16, 0.08, bronze)
  k.box(x, transom, z + 0.045, w - 0.16, 0.1, 0.1, bronze)
}

/** Carved stone above the upper lights. The tiny charges and inscription are indistinct. */
function streetShield(k: Kit) {
  const recessed = 'honedStone:#a19a8b',
    field = 'honedStone:#e4d2b7'
  k.box(0, 14.93, 0.02, 1.63, 1.55, 0.14, field)
  k.box(0, 14.02, 0.02, 1.63, 0.26, 0.16, cutStone)
  k.box(0, 14.16, 0.095, 1.64, 0.035, 0.035, recessed)
  const outline: Vec2[] = [
    [-0.55, 16.06],
    [-0.55, 15.18],
    [-0.5, 14.88],
    [-0.34, 14.57],
    [0, 14.29],
    [0.34, 14.57],
    [0.5, 14.88],
    [0.55, 15.18],
    [0.55, 16.06],
    [-0.55, 16.06],
  ]
  for (let i = 1; i < outline.length; i++) {
    const a = outline[i - 1],
      b = outline[i]
    k.tri([0, 15.2, 0.18], [...a, 0.18], [...b, 0.18], field)
    quad(k, [...b, 0.18], [...a, 0.18], [...a, 0], [...b, 0], recessed)
  }
  bar(k, outline, 0.225, 0.05, 0.05, cutStone)
  bar(
    k,
    [
      [0, 14.36],
      [0, 16.01],
    ],
    0.205,
    0.034,
    0.03,
    recessed
  )
  // Suggest the paired groups on the left and the slanting band on the right.
  for (const x of [-0.385, -0.15])
    for (const y of [15.18, 15.68]) {
      const mark: Vec2[] = [
        [x - 0.07, y],
        [x, y - 0.11],
        [x + 0.07, y],
        [x, y + 0.11],
        [x - 0.07, y],
      ]
      bar(k, mark, 0.214, 0.038, 0.036, returnStone)
    }
  for (const y of [15.48, 15.8])
    bar(
      k,
      [
        [0.03, y],
        [0.485, y - 0.66],
      ],
      0.215,
      0.045,
      0.04,
      returnStone
    )
}

/** Shaped gable to Grange Road, four bays over a rusticated stone front. */
export function streetGable(k: Kit, w: number, base: number, deep: number) {
  const h = w / 2,
    shoulder = 15.05,
    in1 = 2.75,
    in2 = 1.95
  const quarter: Vec2[] = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 10
    return [-in1 + (in1 - in2) * Math.sin(a), shoulder + 0.95 * (1 - Math.cos(a))]
  })
  const arc: Vec2[] = Array.from({ length: 9 }, (_, i) => {
    const t = i / 4 - 1
    return [t * 2.25, 15.98 + 0.82 * (1 - t * t)]
  })
  const crown = arc.map(([x, y]): Vec2 => [(x * in2) / 2.25, y + 0.06])
  const line: Vec2[] = [[-h, shoulder], ...quarter, ...crown, ...mirror(quarter), [h, shoulder]]
  const lights: Light[] = []
  for (const x of [-2.925, -0.975, 0.975, 2.925]) {
    const first = light(x, 1.25, 5.85, 9.1, 0, 0.3, returnStone),
      second = light(x, 1.15, 11.15, 13.6, 0, 0.26, brick)
    readingLight(k, first, true)
    readingLight(k, second, false)
    lights.push(first, second, brickHead(k, second))
  }
  // The stone front below covers the wall round its own openings.
  const rooms = [-2.925, -0.975, 0.975, 2.925].map((x) => light(x, 1.02, 0.62, 3.2, 0, 0))
  pierced(k, -h, h, base, line, brick, [...lights, ...rooms])
  k.at(0, 0, -deep, Math.PI, () => pierced(k, -h, h, leads, mirror(line), brick))
  for (const s of both) {
    k.at(s * h, 0, -deep / 2, (s * Math.PI) / 2, () => panel(k, -deep / 2, deep / 2, leads, shoulder, 0, brick))
    k.box((s * (h + in1)) / 2, shoulder + 0.07, -deep / 2 + 0.05, h - in1 + 0.12, 0.14, deep + 0.16, dress)
    coping(k, s < 0 ? quarter : mirror(quarter), 0.5, [[0.05, 0.13, 0.08]])
  }
  coping(k, arc, 0.7, [
    [0.02, 0.14, 0.1],
    [0.15, 0.14, 0.24],
    [0.29, 0.16, 0.38],
    [0.4, 0.08, 0.3],
  ])
  streetShield(k)

  // Stone front of the auditorium with four deep square openings.
  const { out } = streetFront,
    r = h - 0.02,
    front = 'honedStone:#e5d9bd',
    joint = 'honedStone:#716c61'
  const doors = [-2.925, -0.975, 0.975, 2.925].map((x) => light(x, 1.02, 0.62, 3.2, 0, 0.72, front))
  k.at(0, 0, out, 0, () => {
    pierced(k, -r, r, base, 4.6, front, doors)
    for (const o of doors) casement(k, o, 1, [], bronze)
    const piers = [-r, ...doors.flatMap((o) => [o.x - 0.51, o.x + 0.51]), r]
    for (const y of [0.98, 1.72, 2.46])
      for (let i = 0; i < piers.length; i += 2)
        k.box((piers[i] + piers[i + 1]) / 2, y, 0, piers[i + 1] - piers[i], 0.035, 0.012, joint)
    for (const y of [3.22, 3.92]) k.box(0, y, 0, 2 * r, 0.035, 0.012, joint)
    k.box(0, (base + 0.5) / 2, 0.01, 2 * r + 0.08, 0.5 - base, 0.12, ashlar)
    band(k, -r, r, 4.5, 4.74, 0.2, [1, 1])
    band(k, -r, r, 4.74, 5.12, 0.4, [1, 1])
    k.box(0, 5.42, -0.14, 2 * r + 0.16, 0.6, 0.5, ashlar)
    k.box(0, 5.77, -0.16, 2 * r + 0.24, 0.12, 0.56, cutStone)
  })
  for (const s of both)
    k.at(s * r, 0, out / 2, (s * Math.PI) / 2, () => panel(k, -out / 2, out / 2, base, 4.6, 0, front))
}

/** Box dormer in dark metal with a flat roof, set back behind the parapet. */
export function boxDormer(k: Kit, l: number, r: number, xs: number[], w = 1.32) {
  const front = -0.86,
    low = leads,
    high = 14.12,
    back = -2.3
  k.at(0, 0, front, 0, () => {
    const lights = xs.map((x) => light(x, w, 12.3, 13.72, 0, 0.1, clad))
    pierced(k, l, r, low, high, clad, lights)
    for (const o of lights) {
      casement(k, o, 2, [o.sill + 0.95], bronze)
      for (const s of both) k.box(o.x + s * (o.w / 2 + 0.2), 12.95, 0.01, 0.05, 1.9, 0.05, clad)
      k.box(o.x, 13.93, 0.01, o.w + 0.45, 0.05, 0.05, clad)
    }
  })
  for (const s of both) {
    const x = s > 0 ? r : l,
      d = front - back
    k.at(x, 0, (front + back) / 2, (s * Math.PI) / 2, () => panel(k, -d / 2, d / 2, low, high, 0, clad))
  }
  const deep = 0.24 - back + front
  k.box((l + r) / 2, high + 0.06, (0.16 + front + back) / 2, r - l + 0.32, 0.12, deep - 0.08, clad)
  k.box((l + r) / 2, high + 0.17, (0.24 + front + back) / 2, r - l + 0.48, 0.1, deep, zinc)
}

/** Meeting point of two lines, each through two places. */
function cross(a: Vec2, b: Vec2, c: Vec2, d: Vec2): Vec2 {
  const [ux, uz, vx, vz] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]],
    t = ((c[0] - a[0]) * vz - (c[1] - a[1]) * vx) / (ux * vz - uz * vx)
  return [a[0] + ux * t, a[1] + uz * t]
}
const lift = ([x, z]: Vec2, y: number): Point => [x, y, z]
const mix = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
]
/** Seamed slope between an eave AB and a ridge from D to C. */
function slope(k: Kit, a: Point, b: Point, c: Point, d: Point) {
  pitch(k, a, b, c, d, zinc)
  const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.56))
  for (let i = 1; i < n; i++) {
    const p = mix(a, b, i / n),
      q = mix(d, c, i / n)
    k.rod(p[0], p[1] + 0.012, p[2], q[0], q[1] + 0.012, q[2], 0.02, seam, 4)
  }
}

export const eaveOf = 14.35,
  ridge = 15.9
/**
 * Metal roof: steep behind the parapets, then shallow up to a ridge between the
 * middles of the two end gables. The upper part runs on to both gables.
 */
export function roof(k: Kit, ring: [Vec2, Vec2, Vec2, Vec2], north: Vec2, south: Vec2) {
  const t = hipped(k, ring, [0.5, 0.5, 0.5, 0.5], [1.9, 2.1, 1.9, 2.1], leads, eaveOf, zinc, true)
  const [nw, sw, se, ne] = t,
    n = cross(north, south, nw, ne),
    s = cross(north, south, sw, se)
  slope(k, lift(nw, eaveOf), lift(sw, eaveOf), lift(s, ridge), lift(n, ridge))
  slope(k, lift(se, eaveOf), lift(ne, eaveOf), lift(n, ridge), lift(s, ridge))
  for (const [a, b] of [
    [nw, sw],
    [se, ne],
  ])
    k.rod(a[0], eaveOf + 0.01, a[1], b[0], eaveOf + 0.01, b[1], 0.055, seam, 6)
  // From the ends of the upper roof to the back of each gable.
  const reach = gableHalf - 0.15
  const end = (inner: Vec2, outer: Vec2, first: Vec2, last: Vec2) => {
    // Seen from outside, the corner `first` stands on the left.
    const l = Math.hypot(last[0] - first[0], last[1] - first[1]),
      d: Vec2 = [(last[0] - first[0]) / l, (last[1] - first[1]) / l]
    for (const side of both) {
      const corner = side < 0 ? first : last,
        run = Math.hypot(corner[0] - inner[0], corner[1] - inner[1]),
        u = Math.min(reach, run - 0.02),
        y = ridge - ((ridge - eaveOf) * u) / run
      const p: Vec2 = [inner[0] + side * u * d[0], inner[1] + side * u * d[1]],
        q: Vec2 = [outer[0] + side * u * d[0], outer[1] + side * u * d[1]]
      if (side < 0) {
        slope(k, lift(p, y), lift(q, y), lift(outer, ridge), lift(inner, ridge))
        quad(k, lift(p, leads), lift(q, leads), lift(q, y), lift(p, y), zinc)
        k.tri(lift(first, eaveOf), lift(p, eaveOf), lift(p, y), zinc)
      } else {
        slope(k, lift(q, y), lift(p, y), lift(inner, ridge), lift(outer, ridge))
        quad(k, lift(q, leads), lift(p, leads), lift(p, y), lift(q, y), zinc)
        k.tri(lift(p, eaveOf), lift(last, eaveOf), lift(p, y), zinc)
      }
    }
  }
  end(s, south, sw, se)
  end(n, north, ne, nw)
  // Glazed strip along the ridge, two panes wide.
  const l = Math.hypot(south[0] - north[0], south[1] - north[1]),
    at = (d: number): Vec2 => [
      north[0] + ((south[0] - north[0]) * d) / l,
      north[1] + ((south[1] - north[1]) * d) / l,
    ],
    [from, to] = [5.4, 20.6],
    m = at((from + to) / 2),
    w = to - from
  k.at(m[0], 0, m[1], yawOf(north, south), () => {
    const wide = 1.2,
      foot = ridge + 0.02,
      peak = ridge + 0.24
    for (const s of both) {
      k.box(0, foot - 0.16, s * wide, w, 0.42, 0.1, zinc)
      k.box((s * w) / 2, foot - 0.08, 0, 0.1, 0.5, 2 * wide, zinc)
      const face: Point[] =
        s > 0
          ? [
              [-w / 2, foot + 0.05, wide],
              [w / 2, foot + 0.05, wide],
              [w / 2, peak, 0],
              [-w / 2, peak, 0],
            ]
          : [
              [w / 2, foot + 0.05, -wide],
              [-w / 2, foot + 0.05, -wide],
              [-w / 2, peak, 0],
              [w / 2, peak, 0],
            ]
      quad(k, face[0], face[1], face[2], face[3], 'glass:#6f8ba3')
      for (let i = 0; i <= 14; i++) {
        const x = (i / 14 - 0.5) * w
        k.rod(x, foot + 0.07, s * wide, x, peak + 0.02, 0, 0.028, zinc, 4)
      }
    }
    k.box(0, peak + 0.02, 0, w, 0.07, 0.16, zinc)
  })
}

/** White stone block with a row of shafts and clay pots, on the crown of the north gable. */
export function chimney(k: Kit) {
  k.box(0, 16.85, 0, 2.7, 1.1, 0.95, dress)
  k.box(0, 17.42, 0, 2.86, 0.1, 1.1, dress)
  k.box(0, 17.53, 0, 3, 0.12, 1.22, dress)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.52
    k.box(x, 18.05, 0, 0.43, 0.94, 0.6, dress)
    k.box(x, 18.52, 0, 0.5, 0.11, 0.7, dress)
    k.cyl(x, 18.72, 0, 0.11, 0.14, 0.3, pot, 8)
    k.cyl(x, 18.875, 0, 0.08, 0.08, 0.012, 'matte:#231d1a', 8)
  }
}

/** Pale stone dial with four batons and plain hands. */
export function clock(k: Kit, x: number, y: number) {
  const r = 1.22,
    n = 28,
    at = (i: number, r: number, z: number): Point => [
      x + r * Math.sin((2 * Math.PI * i) / n),
      y + r * Math.cos((2 * Math.PI * i) / n),
      z,
    ]
  for (let i = 0; i < n; i++) {
    const j = i + 1
    // Outer edge, raised rim, the step down and the dial.
    quad(k, at(i, r, 0), at(i, r, 0.12), at(j, r, 0.12), at(j, r, 0), dress)
    quad(k, at(i, r, 0.12), at(i, r - 0.2, 0.12), at(j, r - 0.2, 0.12), at(j, r, 0.12), dress)
    quad(k, at(i, r - 0.2, 0.12), at(i, r - 0.23, 0.05), at(j, r - 0.23, 0.05), at(j, r - 0.2, 0.12), shadow)
    k.tri([x, y, 0.05], at(j, r - 0.23, 0.05), at(i, r - 0.23, 0.05), dress)
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    k.box(x + 0.79 * Math.sin(a), y + 0.79 * Math.cos(a), 0.06, 0.05, 0.19, 0.03, bronze, 0, 0, -a)
  }
  // The photograph of June 2021 shows five past ten.
  const hand = (turn: number, long: number, wide: number) => {
    const a = turn * 2 * Math.PI,
      m = (long - 0.22) / 2
    k.box(x + m * Math.sin(a), y + m * Math.cos(a), 0.1, wide, long + 0.22, 0.025, 'metal:#8792a0', 0, 0, -a)
  }
  hand(10.08 / 12, 0.52, 0.1)
  hand(5 / 60, 0.82, 0.08)
  k.cyl(x, y, 0.11, 0.07, 0.07, 0.05, 'metal:#8792a0', 10, Math.PI / 2)
}

/** Round lantern with twelve uprights and three tiers of scale-shaped glazing bars. */
export function lanternRoom(k: Kit, x: number, z: number, low: number) {
  const n = 12,
    r = 1.7,
    corner = r / Math.cos(Math.PI / n),
    sill = low + 0.62,
    head = low + 3.95,
    tier = (head - sill) / 3
  k.cyl(x, low + 0.31, z, corner + 0.02, corner + 0.06, 0.62, bronze, 24)
  k.cyl(x, low + 0.07, z, corner + 0.16, corner + 0.16, 0.14, bronze, 24)
  eachSide(k, n, x, z, r, (_, w) => {
    panel(k, -w / 2, w / 2, sill, head, 0, 'glass:#93a5ae')
    for (let i = 0; i <= 3; i++) k.box(0, sill + i * tier, 0.03, w, i % 3 ? 0.07 : 0.12, 0.1, bronze)
    // Rows of half rings, each row half a step on from the last.
    const g = w - 0.12,
      s = g / 3,
      rise = tier / 3.4
    for (let i = 0; i < 3; i++)
      for (let row = 0; row < 3; row++) {
        const y = sill + i * tier + 0.05 + row * rise
        for (let j = 0; j < 4; j++) {
          const m = (j - 1 - (row % 2) / 2) * s
          const p = (a: number, q: number): Vec2 => [
            Math.max(-g / 2, Math.min(g / 2, m + q * (s / 2) * Math.cos(a))),
            Math.min(y + q * rise * 1.12 * Math.sin(a), sill + (i + 1) * tier - 0.03),
          ]
          for (let c = 0; c < 5; c++) {
            const a = (c * Math.PI) / 5,
              b = ((c + 1) * Math.PI) / 5,
              [u, v] = p(a, 1),
              [e, f] = p(b, 1),
              [o, q] = p(b, 0.88),
              [h, t] = p(a, 0.88)
            if (Math.abs(u - e) < 0.004) continue
            quad(k, [u, v, 0.012], [e, f, 0.012], [o, q, 0.012], [h, t, 0.012], bronze)
          }
        }
      }
  })
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) * 2 * Math.PI) / n,
      at = (d: number): [number, number] => [x + d * Math.sin(a), z + d * Math.cos(a)]
    k.box(at(corner + 0.02)[0], (sill + head) / 2, at(corner + 0.02)[1], 0.13, head - sill, 0.12, bronze, 0, a)
    // A slim upright stands clear of the glass.
    const [u, v] = at(corner + 0.24)
    k.box(u, (low + head) / 2 + 0.05, v, 0.075, head - low + 0.1, 0.1, bronze, 0, a)
    for (const y of [low + 0.3, sill + tier, sill + 2 * tier])
      k.box(at(corner + 0.13)[0], y, at(corner + 0.13)[1], 0.05, 0.05, 0.2, bronze, 0, a)
  }
  // Soffit, dark eaves and a seamed metal cone.
  const wide = 2.36
  k.cyl(x, head + 0.05, z, corner + 0.34, corner + 0.3, 0.12, bronze, 24)
  k.cyl(x, head + 0.17, z, wide, wide - 0.05, 0.14, bronze, 24)
  k.cyl(x, head + 0.27, z, wide + 0.04, wide + 0.04, 0.05, zinc, 24)
  k.cyl(x, head + 0.63, z, 0.1, wide + 0.02, 0.68, zinc, 24)
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12
    k.rod(
      x + wide * Math.sin(a),
      head + 0.3,
      z + wide * Math.cos(a),
      x + 0.1 * Math.sin(a),
      head + 0.985,
      z + 0.1 * Math.cos(a),
      0.022,
      seam,
      4
    )
  }
  k.cyl(x, head + 1.02, z, 0.1, 0.17, 0.14, bronze, 10)
  k.ball(x, head + 1.15, z, 0.09, 0.09, 0.09, bronze)
}

/** Oak doors in a tall stone frame under a hood. */
export function mainDoor(k: Kit, o: Light, foot: number) {
  const band = 0.36,
    z = -o.depth
  for (const s of both) {
    k.box(o.x + s * (o.w / 2 + band / 2), (o.spring + foot) / 2, 0.07, band, o.spring - foot, 0.14, dress)
    k.box(
      o.x + s * (o.w / 2 + band - 0.05),
      (o.spring + foot) / 2 + 0.17,
      0.07,
      0.1,
      o.spring - foot + 0.34,
      0.22,
      dress
    )
  }
  k.box(o.x, o.spring + band / 2, 0.07, o.w + 2 * band, band, 0.14, dress)
  k.box(o.x, o.spring + band + 0.16, 0.01, o.w + 2 * band - 0.1, 0.34, 0.2, ashlar)
  k.box(o.x, o.spring + band + 0.38, 0.1, o.w + 2 * band + 0.2, 0.1, 0.4, dress)
  k.box(o.x, o.spring + band + 0.48, 0.15, o.w + 2 * band + 0.36, 0.1, 0.5, dress)
  k.box(o.x, foot - 0.06, z / 2 + 0.12, o.w + 0.1, 0.13, o.depth + 0.5, dress)
  panel(k, o.x - o.w / 2, o.x + o.w / 2, foot, o.spring, z, oak)
  const high = o.spring - foot
  for (const s of both) {
    const x = o.x + (s * o.w) / 4,
      w = o.w / 2 - 0.03
    k.box(x, foot + high / 2, z + 0.03, w, high - 0.04, 0.06, oak)
    // Three sunk panels in each leaf.
    for (const [a, b] of [
      [0.14, 0.34],
      [0.4, 0.7],
      [0.76, 0.93],
    ]) {
      const y = foot + (high * (a + b)) / 2,
        h = high * (b - a)
      k.box(x, y, z + 0.062, w - 0.24, h, 0.008, 'matte:#5e4730')
      k.box(x, y, z + 0.068, w - 0.3, h - 0.06, 0.014, oak)
    }
    k.rod(
      o.x + s * 0.09,
      foot + 0.95,
      z + 0.12,
      o.x + s * 0.09,
      foot + 1.45,
      z + 0.12,
      0.016,
      'metal:#a5a49b',
      6
    )
  }
  k.box(o.x, foot + high / 2, z + 0.065, 0.02, high, 0.02, 'matte:#5e4730')
}

/** Iron bars between two rails, with a point on every bar. X runs from 0 to w. */
export function bars(k: Kit, w: number, low: number, high: number, step = 0.13) {
  for (const y of [low + 0.12, high - 0.2]) k.box(w / 2, y, 0, w, 0.045, 0.03, iron)
  const n = Math.max(2, Math.round(w / step))
  for (let i = 0; i <= n; i++) {
    const x = (i * w) / n
    k.box(x, (low + high - 0.08) / 2, 0, 0.02, high - 0.08 - low, 0.02, iron)
    k.cyl(x, high - 0.04, 0, 0.002, 0.018, 0.09, iron, 4)
  }
}
