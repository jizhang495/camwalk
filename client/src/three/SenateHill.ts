import { terrainHeight } from '@camwalk/shared'
import { rigid, type Kit } from './kit'
import { schoolsFront, schoolsReturn, schoolsWing, warwickVase } from './oldSchools'
import { warwickUrn } from './SenatePassage'
import { caiusPassage } from './blocks/caiusWest'
import { coat, soldiers } from './regional/homeFinish'
import { length, yawOf } from './streetPlan'
import type { Vec2 } from '../geo'

// Elevations around the Senate House lawn. The projecting five-bay range
// and its returns are separate OSM buildings. Keep each on its own plane.
type Wall = [Vec2, Vec2]
type Crop = [number, number, number, number, number, number, number, number]
type Point = [number, number, number]
const limestone = 'portland:#dfdace'
const grey = 'stone:#aea393'
const trim = 'stone:#eadfc9'
const schools: Wall = [
  [-28.11, -132.22],
  [-29.52, -153.02],
]
const tower: Wall = [
  [5.82, -183.62],
  [24.1, -183.68],
]
const endA: Vec2 = [26.21, -184.32],
  endB: Vec2 = [28.13, -186.47]
function wall(k: Kit, [left, right]: Wall, build: (w: number) => void) {
  k.at(left[0], 0, left[1], yawOf(left, right), () => build(length(left, right)))
}
function patch(
  k: Kit,
  name: 'caius',
  left: number,
  right: number,
  base: number,
  top: number,
  cut: Crop,
  depth = 0.054
) {
  const size = [640, 430]
  const point = (u: number, v: number): Point => [left + (right - left) * u, base + (top - base) * v, depth]
  const uv = (u: number, v: number): Vec2 => {
    const row = (i: number) =>
      (cut[6 + i] * (1 - u) + cut[4 + i] * u) * (1 - v) + (cut[i] * (1 - u) + cut[2 + i] * u) * v
    return [row(0) / size[0], 1 - row(1) / size[1]]
  }
  const cols = Math.ceil(right - left)
  const material = name + ':#ffffff'
  for (let j = 0; j < cols; j++) {
    const u = j / cols,
      v = (j + 1) / cols
    k.tri(point(u, 0), point(v, 0), point(v, 1), material, [uv(u, 0), uv(v, 0), uv(v, 1)])
    k.tri(point(u, 0), point(v, 1), point(u, 1), material, [uv(u, 0), uv(v, 1), uv(u, 1)])
  }
}

function eastRange(k: Kit) {
  const south: Vec2 = [-31.83, -131.77],
    north: Vec2 = [-33.14, -152.76]
  wall(k, schools, (w) => schoolsFront(k, w))
  wall(k, [south, schools[0]], (w) => schoolsReturn(k, w))
  wall(k, [schools[1], north], (w) => schoolsReturn(k, w))
  wall(k, [[-30.88, -122.94], south], (w) => schoolsWing(k, w, false))
  wall(k, [north, [-33.75, -161.47]], (w) => schoolsWing(k, w, true))
  // The lawn rises about 0.2 m above the building's foundation.
  const [x, z] = warwickUrn.pos
  rigid(k, terrainHeight(x, z), () => k.at(x, 0, z, 1.64, () => warwickVase(k)))
}
const honey = 'portland:#e0c49d'
const dressed = 'portland:#f4dfbb'
const iron = 'metal:#45433f'

// Waterhouse Building, looking west from King's Parade. The photograph
// includes street furniture and pedestrians below the first string course.
// Model this part at street scale, including the barred basement lights.
// https://www.geograph.org.uk/photo/4290446
// https://commons.wikimedia.org/wiki/File:Cambridge_-_King%27s_Parade_-_View_West_into_Senate_House_Passage_-_On_the_Right-_Gonville_%26_Caius_College_1876_by_Alfred_Waterhouse.jpg
export function plinth(k: Kit, left: number, right: number) {
  const x = (left + right) / 2,
    w = right - left
  k.box(x, 0.39, 0.05, w, 0.86, 0.18, 'portland:#d2bda2')
  k.box(x, 0.83, 0.091, w + 0.02, 0.082, 0.211, dressed)
  k.box(x, 0.92, 0.077, w, 0.101, 0.174, honey)
  k.box(x, 1.318, 0.094, w + 0.066, 0.135, 0.281, dressed)
}

export function crossWindow(
  k: Kit,
  x: number,
  bottom: number,
  top: number,
  w: number,
  mullion: number,
  folds = 2
) {
  const y = (top + bottom) / 2,
    h = top - bottom,
    bar = bottom + h * 0.616
  const rebate = '#352f29',
    frame = '#d9d2bf'
  k.box(x, y, 0.059, w, h, 0.03, rebate)
  for (const s of [-1, 1]) {
    const pane = (w - mullion) / 2,
      centre = x + (s * (w - pane)) / 2
    // Pale sash inside the stone reveal. The upper light catches more sky,
    // while the lower one reflects the opposite wall through the folds.
    const lower = s < 0 ? 'glass:#52585b' : 'glass:#666564'
    k.box(centre, (bottom + bar) / 2, 0.085, pane - 0.078, bar - bottom - 0.079, 0.019, lower)
    k.box(centre, (top + bar) / 2, 0.085, pane - 0.078, top - bar - 0.084, 0.019, 'glass:#7a8892')
    for (let i = 0; i < folds + (s > 0 ? 1 : 0); i++) {
      const u = centre + s * (pane / 2 - 0.102 - 0.049 * i)
      k.box(u, y, 0.102, 0.052, h - 0.119, 0.018, i % 2 ? 'glass:#8b847b' : 'glass:#b7afa2', 0, s * 0.23)
    }
    for (const side of [-1, 1])
      k.box(centre + side * (pane / 2 - 0.052), y, 0.123, 0.049, h - 0.074, 0.067, frame)
    for (const rail of [bottom + 0.069, bar - 0.069, bar + 0.067, top - 0.066])
      k.box(centre, rail, 0.119, pane - 0.081, 0.045, 0.067, frame)
    k.box(x + s * (w / 2 + 0.073), y, 0.151, 0.159, h + 0.16, 0.296, dressed)
    k.box(x + s * (w / 2 - 0.008), y, 0.155, 0.045, h, 0.157, honey)
    if (bottom > 2) continue
    k.box(centre, 0.348, 0.146, pane, 0.506, 0.022, rebate)
    for (let i = 1; i <= 4; i++) k.box(centre + pane * (i / 5 - 0.5), 0.35, 0.17, 0.03, 0.53, 0.039, iron)
  }
  k.box(x, top + 0.065, 0.164, w + 0.336, 0.175, 0.311, dressed)
  k.box(x, bottom, 0.172, w + 0.32, 0.091, 0.343, dressed)
  k.box(x, y, 0.174, mullion, h, 0.207, dressed)
  k.box(x, bar, 0.175, w, 0.105, 0.197, dressed)
}

function waterhouseGate(k: Kit) {
  // Concentric archivolts follow the springing of the wrought-iron gate.
  const spring = 2.08,
    radius = 1.49
  k.box(0, spring / 2, 0.086, 2 * radius, spring, 0.052, '#151719')
  k.cyl(0, spring, 0.085, radius, radius, 0.048, '#151719', 48, Math.PI / 2)
  for (let i = -10; i <= 10; i++) {
    const x = i * 0.14,
      h = spring + Math.sqrt(radius ** 2 - x ** 2)
    k.box(x, h / 2, 0.146, i === 0 ? 0.067 : 0.025, h, 0.035, iron)
    k.cyl(x, h - 0.178, 0.176, 0.005, 0.038, 0.115, 'metal:#bc9b56', 5)
  }
  for (const y of [0.175, 1.082, 1.966, 2.182]) k.box(0, y, 0.163, 2 * radius, 0.049, 0.042, iron)
  let inner = radius
  for (const [width, depth, tint] of [
    [0.174, 0.21, grey],
    [0.087, 0.262, dressed],
    [0.26, 0.3, honey],
    [0.131, 0.382, dressed],
    [0.081, 0.339, trim],
  ] as const) {
    const r = inner + width / 2,
      step = Math.PI / 31
    for (const s of [-1, 1]) k.box(s * r, spring / 2, depth / 2, width, spring, depth, tint)
    for (let i = 0; i < 31; i++) {
      const angle = (i + 0.5) * step
      k.box(
        r * Math.cos(angle),
        spring + r * Math.sin(angle),
        depth / 2,
        width + 0.009,
        (r + width / 2) * step + 0.002,
        depth + (i % 2) * 0.007,
        tint,
        0,
        0,
        angle
      )
    }
    inner += width
  }
  for (const s of [-1, 1]) {
    k.box(s * 1.935, 0.57, 0.196, 0.854, 1.162, 0.409, honey)
    k.box(s * 1.935, 1.19, 0.204, 0.914, 0.127, 0.459, dressed)
  }
}

function caius(k: Kit) {
  wall(k, tower, (w) => {
    const gate = w * 0.618
    // The three west bays meet the corner oriel. Keep the tower and
    // east wing registered to the stone string at photo row 287.
    caiusPassage(k, gate - 2.79)
    patch(k, 'caius', gate - 2.79, gate + 2.79, 4.5, 14.62, [262, 129, 379, 133, 376, 284, 251, 280])
    patch(k, 'caius', gate + 2.79, w, 4.5, 14.62, [379, 133, 436, 136, 431, 287, 376, 284])
    k.box(w / 2, 2.249, 0.008, w, 4.54, 0.083, honey)
    plinth(k, 0, gate - 2.27)
    plinth(k, gate + 2.27, w)
    for (const [x, width, pier, folds] of [
      [1.46, 1.61, 0.116, 2],
      [4.22, 2.09, 0.528, 0],
      [6.94, 1.61, 0.116, 5],
      [16.38, 1.61, 0.116, 3],
    ])
      crossWindow(k, x, 1.384, 3.942, width, pier, folds)
    k.at(gate, 0, 0, 0, () => waterhouseGate(k))
    for (const y of [4.509, 8.867, 14.554]) k.box(w * 0.5, y, 0.118, w, 0.103, 0.294, trim)
    for (const x of [2.726, 5.695, 14.842]) {
      k.cyl(x, 7.29, 0.23, 0.05, 0.056, 14.54, 'metal:#afa99e', 8)
      k.cyl(x, 0.43, 0.23, 0.086, 0.086, 0.86, trim, 10)
      for (let i = 1; i < 7; i++) k.cyl(x, i * 2, 0.23, 0.075, 0.075, 0.062, iron, 8)
    }
    // The gatehouse breaks forward of the range, with an oriel over its arch.
    k.box(gate, 17.69, -2.118, 5.605, 8.381, 4.223, trim)
    patch(k, 'caius', gate - 2.79, gate + 2.79, 14.55, 21.84, [268, 3, 382, 3, 379, 133, 262, 128], 0.088)
    for (const s of [-1, 1]) {
      k.cyl(gate + s * 2.655, 18.451, 0.08, 0.272, 0.296, 8.61, trim, 10)
      k.cyl(gate + s * 2.655, 23.259, 0.08, 0.031, 0.287, 1.196, grey, 10)
    }
    for (const y of [21.702, 22.011]) k.box(gate, y, -2.139, 5.99, 0.145, 4.79, limestone)
    const peak: Point = [gate, 27.345, -2.14]
    const slate = 'slate:#8e918d'
    const corners: Point[] = [
      [gate - 2.873, 22.07, 0.036],
      [gate + 2.873, 22.07, 0.036],
      [gate + 2.873, 22.07, -4.31],
      [gate - 2.873, 22.07, -4.31],
    ]
    for (let i = 0; i < 4; i++) {
      const a = corners[i],
        b = corners[(i + 1) % 4]
      k.tri(a, b, peak, slate, [
        [0, 0],
        [5.75, 0],
        [2.875, 5.94],
      ])
      k.rod(...a, ...peak, 0.054, 'metal:#756f64')
    }
    k.cyl(gate, 27.608, -2.14, 0.022, 0.084, 0.686, grey)
    k.ball(gate, 27.984, -2.14, 0.081, 0.081, 0.081, 'metal:#bf9b4b')
    for (let j = 0; j < 10; j++) k.box(gate - 2.548 + 0.566 * j, 22.294, 0.031, 0.323, 0.556, 0.396, trim)
    k.box(gate, 12.245, 0.257, 2.48, 5.21, 0.591, trim)
    patch(
      k,
      'caius',
      gate - 1.231,
      gate + 1.231,
      9.617,
      14.758,
      [291, 127, 347, 127, 348, 222, 286, 223],
      0.562
    )
    for (const y of [9.531, 9.714, 14.816]) k.box(gate, y, 0.34, 2.721, 0.12, 0.89, trim)
    for (const x of [4.22, 6.94, 16.38]) {
      k.box(x, 15.54, -0.46, 1.953, 2.352, 1.033, trim)
      if (x < gate) crossWindow(k, x, 14.788, 16.525, 1.297, 0.105)
      else patch(k, 'caius', x - 0.975, x + 0.975, 14.41, 16.77, [208, 84, 248, 85, 249, 133, 204, 130], 0.078)
      k.tri([x - 1.084, 16.7, 0.112], [x + 1.084, 16.7, 0.112], [x, 18.38, 0.112], trim)
      k.cyl(x, 18.403, 0.102, 0.055, 0.127, 0.675, grey, 8)
    }
  })
  for (const edge of [
    [tower[1], endA],
    [endA, endB],
  ] as Wall[])
    wall(k, edge, (w) => {
      // The corner oriel is carried on a stepped corbel above a blind base.
      const x = w / 2
      k.box(x, 7.28, 0.014, w + 0.025, 14.56, 0.089, honey)
      plinth(k, 0, w)
      for (let i = 0; i < 5; i++) {
        const depth = 0.165 + 0.092 * i
        k.box(x, 3.019 + i * 0.257, depth / 2, w + depth * 0.53, 0.26, depth, i % 2 ? trim : honey)
      }
      k.box(x, 7.028, 0.3, w + 0.34, 5.563, 0.61, dressed)
      k.at(x, 0, 0.56, 0, () => {
        crossWindow(k, 0, 5.237, 8.217, w - 0.674, 0.115)
        for (const y of [4.366, 5.135, 8.416, 9.298, 9.829])
          k.box(0, y, -0.218, w + 0.513, 0.116, 0.925, dressed)
        for (const y of [4.76, 8.875]) {
          k.box(0, y, 0.066, w - 0.26, 0.49, 0.086, grey)
          const pitch = (w - 0.32) / 5
          for (let i = -2; i <= 2; i++)
            for (const s of [-1, 1])
              k.rod((i - 0.5) * pitch, y - s * 0.2, 0.13, (i + 0.5) * pitch, y + s * 0.2, 0.13, 0.034, dressed)
        }
      })
      k.box(x, 10.332, 0.32, w + 0.275, 0.106, 1.077, honey, 0.925)
      k.box(x, 14.554, 0.136, w + 0.142, 0.109, 0.297, trim)
    })
}

// Only the two ends of w137017535 are boundary walls. The central
// way segments are coincident with the Gate of Honour itself.
// https://www.geograph.org.uk/photo/5141985
function courtWalls(k: Kit) {
  // Andrew Abbott, 3 June 2022. The first blocked arch starts just past
  // the stone return of the gate. Both blocked bays are visible looking
  // west in John Sutton's longer view, 3 October 2022.
  // https://www.geograph.org.uk/photo/7254894
  // https://commons.wikimedia.org/?curid=158715856
  const joint = 'honedStone:#4c4034'
  // Worn, uneven arrises, with more of the old mortar visible at one end.
  function block(a: number, b: number, y: number, top: number, seed: number, colour: string, light: number) {
    const gap = (n: number) => 0.007 + 0.004 * Math.sin(1.34 * seed + 4.3 * n)
    const p: Point = [a + gap(0), y + gap(1), 0.177],
      q: Point = [b - gap(2), y + gap(3), 0.177],
      r: Point = [b - gap(4), top - gap(5), 0.177],
      s: Point = [a + gap(6), top - gap(7), 0.177]
    const tint = 'honedStone:' + colour
    k.tri(p, q, r, tint, undefined, [0.71 * light, 0.91 * light, light])
    k.tri(p, r, s, tint, undefined, [0.71 * light, light, 1.08 * light])
  }
  function blockedArch(x: number, half: number, spring: number, patched = false) {
    const stone = ['#b9996d', '#978165', '#a27364', '#c4ab83', '#ad9572', '#937755', '#a68d6b']
    const left = x - half,
      right = x + half
    k.box(x, spring / 2, 0.148, 2 * half, spring, 0.038, joint)
    // A larger pale block interrupts two of the courses below the head.
    // The second bay is foreshortened so only repeat the broad pattern.
    const courses = [5, 4, 5, 6, 4, 6, 5, 6, 5, 5, 5, 6]
    const bed = (row: number) => {
      const t = row / courses.length
      return spring * t + 0.013 * Math.sin(t * Math.PI * 7)
    }
    for (const [row, n] of courses.entries()) {
      const patch = patched && (row === 9 || row === 10)
      const light = Math.min(1, 0.42 + row * 0.084)
      let a = left
      for (let j = 1; j <= n; j++) {
        const seed = j * 17 + row * 31 + Math.round(x * 11)
        let b = j === n ? right : left + (2 * half * j) / n + 0.049 * Math.sin(seed)
        if (patch && j === 2) b = x - 0.155
        if (patch && j === 3) {
          b = x + 0.166
          if (row === 9) block(a, b, bed(9), bed(11), seed, '#c2ae8d', 1)
        } else {
          const tone = light * (0.88 + 0.15 * Math.cos(seed * 0.78))
          block(a, b, bed(row), bed(row + 1), seed, stone[seed % stone.length], tone)
        }
        a = b
      }
    }
    // The single dark ring has radial joints. Use whole stretchers so a
    // perpend from the next course cannot divide each brick in half.
    const head = (t: number, out: number): Point => [
      x + t * (half + out * 0.48),
      spring + (1 - Math.abs(t)) * (0.26 + 0.045 * Math.abs(t)) + out,
      0.184,
    ]
    const red = coat('brick:#532f23:#40332b:1')
    for (let j = 0; j < 4; j++) {
      const a = j / 2 - 1,
        b = a + 0.5
      const l = head(a, 0),
        r = head(b, 0)
      const span = Math.hypot(r[0] - l[0], r[1] - l[1])
      soldiers(k, [l, r, head(b, 0.203), head(a, 0.203)], red, 0.203, l[0], l[0] + span)
      k.tri([x, spring, 0.167], [r[0], r[1], 0.167], [l[0], l[1], 0.167], joint)
      const p: Point = [l[0] + 0.008, spring + 0.006, 0.177],
        q: Point = [r[0] - 0.008, spring + 0.006, 0.177]
      const tint = j === 1 || j === 2 ? 'honedStone:#b7a07c' : 'honedStone:#9e8866'
      const top: Point = [q[0], r[1] - 0.006, 0.177],
        end: Point = [p[0], l[1] - 0.006, 0.177]
      if (j < 3) k.tri(p, q, top, tint, undefined, [0.9, 1, 0.72])
      if (j > 0) k.tri(p, j === 3 ? q : top, end, tint, undefined, [0.9, 0.72, 0.8])
    }
  }

  // The red Flemish bond and eastern rubble meet the same steep, stepped
  // stone coping. Leave a short flat shoulder beside each gate pier.
  // https://www.geograph.org.uk/photo/7513077 (Sandy Gerrard, 3 April 2023)
  function coping(w: number, east: boolean) {
    const width = w - 0.202,
      start = east ? 0.202 : 0,
      n = Math.ceil(width / 0.83)
    k.box(w / 2, 3.076, 0, w + 0.014, 0.093, 0.391, east ? 'portland:#776e60' : 'portland:#a7a093')
    k.box(start + width / 2, 3.209, 0, width, 0.217, 0.198, 'portland:#827b72')
    // Abbott shows a grey apron below a much darker mottled crest.
    const apron = east ? ['portland:#949396', 'portland:#a19a90'] : ['portland:#c1baad', 'portland:#a59f98']
    const crest = east ? ['rubble:#878c99', 'rubble:#b5bccc'] : ['rubble:#c6cdd3', 'rubble:#9c9896']
    for (let j = 0; j < n; j++) {
      const x = start + ((j + 0.5) * width) / n,
        span = width / n - 0.009
      for (const side of [-1, 1]) {
        k.box(x, 3.195, side * 0.14, span, 0.086, 0.224, apron[j % 3 ? 0 : 1], side * 0.803)
        k.box(x, 3.358, side * 0.059, span, 0.084, 0.222, crest[j % 4 ? 0 : 1], side * 0.916)
      }
    }
  }

  const runs: Wall[] = [
    [
      [-44.46, -180.79],
      [-37.02, -181.19],
    ],
    [
      [-31.95, -181.45],
      [-17.21, -182.36],
    ],
  ]
  runs.forEach((edge, i) =>
    wall(k, edge, (w) => {
      const east = i === 1
      const brick = 'mixedStock:#cea298:#afa491:0.96'
      // The west end falls 22 cm below the gate datum. Bury the foot
      // while keeping the long coping level with the gate entablature.
      k.box(w / 2, 1.36, 0, w + 0.024, 3.42, 0.292, east ? 'rubble:#f0e2ce' : brick)
      const tint = east ? 'roughRubble:#fff9ed' : brick
      const heights = [-0.34, 0.34, 0.92, 1.89, 2.75, 3.066]
      const shade = east ? [0.34, 0.57, 0.86, 0.99, 0.82, 0.41] : [0.35, 0.47, 0.79, 0.95, 0.89, 0.51]
      const n = Math.ceil(w / 0.72)
      const at = (col: number, row: number): Point => [(col * w) / n, heights[row], 0.155]
      const tone = (col: number, row: number) =>
        shade[row] * (1 + (east ? 0.27 : 0.18) * Math.sin(1.9 * col + row * 0.86))
      // Estimate 12–18 cm across from the opening, about half the length
      // of the Trinity Lane pieces. Keep the same lifts and continuous beds.
      const uv = ([u, v]: Point): Vec2 => [u * (east ? 1.84 : 1), v]
      for (let col = 0; col < n; col++) {
        for (let row = 1; row < heights.length; row++) {
          const a = at(col, row - 1),
            b = at(col + 1, row - 1),
            c = at(col + 1, row),
            d = at(col, row)
          const p = tone(col, row - 1),
            q = tone(col + 1, row - 1),
            r = tone(col + 1, row),
            s = tone(col, row)
          k.tri(a, b, c, tint, [uv(a), uv(b), uv(c)], [p, q, r])
          k.tri(a, c, d, tint, [uv(a), uv(c), uv(d)], [p, r, s])
        }
      }
      if (east) {
        // A narrow run of dressed stones turns the corner at the pier.
        k.box(0.085, 1.56, 0.143, 0.176, 3.031, 0.048, joint)
        const bed = (j: number) => 0.045 + (2.99 * j) / 15 + 0.021 * Math.sin(j * 2.13)
        for (let j = 0; j < 15; j++) {
          const light = j < 3 ? 0.55 + j * 0.1 : 0.94 + 0.12 * Math.sin(j * 3.83)
          block(-0.003, 0.173, bed(j), bed(j + 1), j, j % 3 ? '#c6af8c' : '#a99175', light)
        }
        blockedArch(0.786, 0.602, 1.744, true)
        blockedArch(6.12, 0.62, 1.765)
      } else {
        k.box(w / 2, -0.02, 0.022, w, 0.661, 0.316, 'rubble:#eeeadb')
      }
      coping(w, east)
    })
  )
}

// The Fellows' bicycle shed backs onto the brick boundary wall.
// https://www.cai.cam.ac.uk/sites/default/files/hero-images/Senate%20House%20Passage.JPG
// The eastward views show brick darkening below the cap and at the foot,
// a boarded opening and one small grille. Txllxt TxllxT, 12 September 2010.
// https://commons.wikimedia.org/?curid=71351213 and ?curid=71351217
function bicycleShed(k: Kit) {
  wall(k, [[-9.37, -182.95], tower[0]], (w) => {
    // Keep continuous metre UVs through the uneven patches of weathering.
    const brick = 'brick:#aab0aa:#948371:1'
    k.box(w / 2, 1.68, 0.026, w, 3.84, 0.112, brick)
    const levels = [-0.24, 0.34, 1.03, 2.22, 2.94, 3.39, 3.57]
    const light = [0.26, 0.49, 0.74, 0.59, 0.96, 1, 0.4]
    const value = (i: number, j: number) => light[j] * (0.9 + 0.19 * Math.cos(2.38 * i + 0.7 * j))
    const at = (i: number, j: number): Point => [(w * i) / 12, levels[j], 0.093]
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < levels.length - 1; j++) {
        const a = at(i, j),
          b = at(i + 1, j),
          c = at(i + 1, j + 1),
          d = at(i, j + 1)
        const p = value(i, j),
          q = value(i + 1, j),
          r = value(i + 1, j + 1),
          s = value(i, j + 1)
        k.tri(a, b, c, brick, undefined, [p, q, r])
        k.tri(a, c, d, brick, undefined, [p, r, s])
      }
    }
    k.box(w / 2, 3.523, 0.072, w, 0.089, 0.173, 'stone:#655c4f')
    k.box(w / 2, 3.626, -0.037, w, 0.193, 0.445, 'stone:#786c59')
    const stones = Math.round(w / 0.83)
    for (let i = 0; i < stones; i++)
      k.box(
        ((i + 0.5) * w) / stones,
        3.76,
        -0.061,
        w / stones - 0.008,
        0.135,
        0.389,
        i % 3 ? 'stone:#706f58' : 'stone:#5e5c4a',
        0.21
      )
    // A closed timber panel, its position inferred relative to the vent.
    const panel = 5.42
    k.box(panel, 0.926, 0.111, 1.091, 2.149, 0.047, '#281e1a')
    for (let i = -4; i <= 4; i++)
      k.box(panel + i * 0.114, 0.919, 0.136, 0.105, 2.096, 0.026, i % 3 ? '#553a2a' : '#473025')
    k.box(panel, 2.031, 0.141, 1.274, 0.135, 0.093, '#40302a')
    const vent = w - 2.29
    k.box(vent, 1.295, 0.1, 1.04, 0.833, 0.051, '#3c352e')
    for (let i = -5; i <= 5; i++)
      k.box(vent + i * 0.091, 1.295, 0.14, 0.047, 0.8, 0.04, i % 2 ? '#67584b' : '#746357')
    for (const s of [-1, 1]) {
      k.box(vent + s * 0.518, 1.295, 0.143, 0.055, 0.88, 0.072, '#79635a')
      k.box(vent, 1.295 + s * 0.412, 0.143, 1.04, 0.056, 0.072, '#79635a')
    }
    k.cyl(vent - 1.04, 0.36, 0.16, 0.053, 0.053, 0.72, 'metal:#928f88')
    k.rod(vent - 1.04, 0.72, 0.16, vent - 1.04, 0.8, 0.066, 0.056, 'metal:#928f88')
  })
}

function wallLantern(k: Kit, edge: Wall, offset: number) {
  const black = 'metal:#2b2c30'
  wall(k, edge, () =>
    k.at(offset, 2.98, 0.087, 0, () => {
      k.box(0, -0.057, 0, 0.147, 0.352, 0.21, black)
      k.rod(0, -0.06, 0, 0, 0, 0.701, 0.029, black)
      k.rod(0, -0.17, 0, 0, -0.031, 0.38, 0.017, black)
      k.cyl(0, 0.15, 0.701, 0.015, 0.043, 0.33, black)
      k.box(0, 0.31, 0.701, 0.258, 0.041, 0.258, black)
      k.cyl(0, 0.552, 0.701, 0.293, 0.164, 0.45, '!#ede3d1', 4, 0, Math.PI / 4)
      for (const x of [-1, 1])
        for (const z of [-1, 1])
          k.rod(x * 0.116, 0.32, 0.701 + z * 0.116, x * 0.21, 0.78, 0.701 + z * 0.21, 0.014, black)
      k.box(0, 0.787, 0.701, 0.461, 0.054, 0.461, black)
      k.cyl(0, 0.883, 0.701, 0.071, 0.31, 0.149, black, 4, 0, Math.PI / 4)
      k.cyl(0, 1.012, 0.701, 0.008, 0.077, 0.126, black, 8)
    })
  )
}

// Called once from each district's OSM shell, separate from its survey roof.
export function hillDetail(k: Kit, id: string) {
  if (id === 'w137017447') courtWalls(k)
  if (id === 'w135762298') eastRange(k)
  if (id === 'w13864058') caius(k)
  if (id === 'w137017437') bicycleShed(k)
  if (id === 'w137017439')
    wallLantern(
      k,
      [
        [-17.21, -182.36],
        [-9.37, -182.95],
      ],
      5.22
    )
  if (id === 'w137017426')
    wallLantern(
      k,
      [
        [-78.8, -179.64],
        [-51.72, -180.48],
      ],
      13.8
    )
}
export function replacesHillWall(id: string, x: number, z: number, yaw: number) {
  if (id === 'w135762298' || id === 'w137017437') return true
  if (id === 'w135762296' || id === 'w135762301') return x > -34.5 && Math.sin(yaw) > 0.75
  return id === 'w13864058' && z > -186.14 && x >= 5.82
}
