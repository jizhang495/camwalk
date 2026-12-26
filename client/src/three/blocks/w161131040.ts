import type { Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { stonework } from '../regional/emmanuelStone'
import {
  ashlar,
  beam,
  face,
  lights,
  oak,
  parapet,
  pierced,
  pipe,
  rough,
  sooty,
  string,
  tile,
  white,
  worn,
  type Hole,
  type Point,
} from '../regional/northCourt'
import { length, yawOf } from '../roadPlan'
import { panel } from '../wallPanel'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// The south side of Stokes's North Court. The lodge was rebuilt farther
// back in 1968 and the cloister lost its first arch. The college's archive
// shows the old sequence and identifies the six surviving keystones.
// https://apps.emma.cam.ac.uk/college/publications/files/EmmanuelHeraldry.pdf#page=27
// https://www.cambridge2000.com/cambridge2000/html/0004/P4160711.html
// https://www.geograph.org.uk/photo/5568507
const both = [-1, 1]
const iron = 'metal:#403e39',
  oldLead = 'metal:#746f64',
  brick = 'stock:#cec3aa'
const gateEave = 4.28,
  crest = 7.94,
  courtEave = 4.65,
  yardEave = 4.08

// Half-ellipses from springing to springing. Use the same profile for
// the spandrel, mouldings and soffit so that oblique views stay closed.
function arch(k: Kit, x: number, spring: number, r: number, rise: number, z: number) {
  const count = r > 1 ? 16 : 10
  const line = (out: number, front: number) =>
    Array.from({ length: count + 1 }, (_, i): Point => {
      const a = (Math.PI * i) / count
      return [x - Math.cos(a) * (r + out), spring + Math.sin(a) * (rise + out), z + front]
    })
  const reveal = (out: number, back: number, front: number, tint: string) => {
    const a = line(out, back),
      b = line(out, front)
    let run = 0
    for (let i = 0; i < count; i++) {
      const next = run + Math.hypot(a[i + 1][0] - a[i][0], a[i + 1][1] - a[i][1])
      k.tri(a[i], a[i + 1], b[i + 1], tint, [
        [run, back],
        [next, back],
        [next, front],
      ])
      k.tri(a[i], b[i + 1], b[i], tint, [
        [run, back],
        [next, front],
        [run, front],
      ])
      run = next
    }
  }
  return {
    vault(depth: number, tint: string) {
      const head = spring + rise + 0.04
      face(stonework(k), [...line(0, 0), [x + r, head, z], [x - r, head, z]], tint)
      reveal(0, -depth, 0, 'portland:#937f68')
    },
    // Only the exposed part of the rebate between successive bands.
    bands(...profile: [number, number, string][]) {
      let start = 0,
        previous = 0
      for (const [end, front, tint] of profile) {
        face(k, [...line(start, front), ...line(end, front).reverse()], tint)
        reveal(start, previous, front, worn)
        start = end
        previous = front
      }
      reveal(start, previous, 0, worn)
    },
    field(tint: string) {
      face(k, line(0, 0).reverse(), tint)
    },
  }
}

// Small carved escutcheons. Only the main divisions of the worn reliefs
// read from the path, particularly the bends and two chevrons in the court.
function shield(k: Kit, x: number, y: number, z: number, w: number, design = 'cross') {
  const outline = (s: number, d: number, tint: string) => {
    const p: Point[] = [
      [-0.5, 0.5],
      [-0.39, -0.29],
      [0, -0.55],
      [0.39, -0.29],
      [0.5, 0.5],
      [0, 0.42],
    ].map(([a, b]) => [x + a * s, y + b * s, z + d])
    face(k, p, tint)
  }
  outline(w * 1.15, 0, 'portland:#87755d')
  outline(w, 0.018, ashlar)
  const rib = (a: number, b: number, c: number, d: number) => {
    const dy = 0.052 * w
    face(
      k,
      [
        [x + a * w, y + b * w - dy, z + 0.026],
        [x + c * w, y + d * w - dy, z + 0.026],
        [x + c * w, y + d * w + dy, z + 0.026],
        [x + a * w, y + b * w + dy, z + 0.026],
      ],
      worn
    )
  }
  if (design === 'college') {
    rib(-0.34, 0.116, 0.34, 0.116)
    rib(-0.295, 0.213, -0.148, 0.298)
    rib(-0.19, -0.127, 0.174, 0.057)
    rib(-0.024, -0.209, 0.219, -0.241)
  } else if (design === 'chevron') {
    rib(-0.34, -0.17, 0, 0.11)
    rib(0, 0.11, 0.34, -0.17)
  } else if (design === 'bend') {
    rib(-0.34, 0.28, 0.27, -0.24)
    rib(-0.1, 0.32, 0.34, -0.06)
  } else {
    rib(-0.38, 0.08, 0.38, 0.08)
    if (design === 'bar') rib(-0.32, -0.16, 0.32, -0.16)
    else panel(k, x, y, z + 0.029, w * 0.09, w * 0.7, worn)
  }
}

// Segmental window heads of the lodge. The broad tracery light in the
// east return carries the Barnes stone re-used from the lost arch.
function casement(k: Kit, o: Hole, z: number, count = 2) {
  const { x, w, sill, head } = o
  const rise = count === 2 ? 0.31 : 0.48
  lights(k, o, count, z, 0.18, count === 2 ? 0 : 0.68, ashlar, count === 2 ? 1 : 0)
  // The stone dresses over the reveal by 12 mm on each side.
  for (const s of both)
    k.box(
      x + s * (w / 2 + 0.0455),
      (sill + head) / 2 - 0.008,
      z + 0.01,
      0.115,
      head - sill - 0.016,
      0.12,
      ashlar
    )
  k.box(x, sill - 0.038, z + 0.04, w + 0.42, 0.1, 0.22, worn)
  k.box(x, head + 0.058, z + 0.022, w + 0.31, 0.14, 0.17, ashlar)
  const label = arch(k, x, head + 0.14, w / 2 + 0.077, rise, z + 0.013)
  label.field(ashlar)
  label.bands([0.065, 0.064, worn])
  shield(k, x, head + 0.15 + rise * 0.57, z + 0.097, rise * 0.65)
}

function portal(k: Kit, base: number, step: number) {
  const half = 1.065,
    spring = 1.96,
    rise = 0.83,
    depth = 0.32
  const door = { x: 0, w: 2 * half, sill: base, head: spring + rise + 0.04 }
  pierced(k, -1.82, 1.82, 0.42, 3.49, 0, sooty, [door], depth, worn)
  // The plinth is split around the door down to street level.
  pierced(k, -1.82, 1.82, base, 0.42, 0, ashlar, [door], depth, worn)
  const round = arch(k, 0, spring, half, rise, 0)
  round.vault(depth, sooty)
  round.bands(
    [0.105, 0.075, ashlar],
    [0.18, 0.044, worn],
    [0.28, 0.115, ashlar],
    [0.37, 0.173, worn],
    [0.415, 0.2, oldLead]
  )
  for (const s of both) {
    k.box(s * 1.213, (spring + base) / 2, 0.004, 0.32, spring - base, 0.14, ashlar)
    k.box(s * 1.091, 1.25, 0.078, 0.098, 1.38, 0.109, worn)
    k.box(s * 1.212, 0.3, 0.03, 0.36, 0.61, 0.28, worn)
    k.box(s * 1.35, spring + 0.012, 0.11, 0.43, 0.14, 0.23, ashlar)
    k.box(s * 1.35, spring + 0.115, 0.11, 0.52, 0.069, 0.27, oldLead)
  }
  // Recessed plank leaves with paired iron straps, a central meeting
  // stile and an iron kick plate. The mapped wall remains solid.
  panel(k, 0, (base + door.head) / 2, -depth, half * 2, door.head - base, oak)
  for (let i = -7; i <= 7; i++) panel(k, (i * half) / 8, 1.33, -0.31, 0.013, 2.86, '#30261e')
  for (const s of both) {
    panel(k, (s * half) / 2, step + 0.13, -0.295, half - 0.03, 0.22, iron)
    k.box((s * half) / 2, 1.63, -0.28, half - 0.035, 0.087, 0.053, iron)
    beam(k, [s * 0.16, 1.63, -0.27], [s * 0.37, 1.86, -0.27], 0.037, 0.045, iron)
    beam(k, [s * 0.22, 1.69, -0.265], [s * 0.17, 1.87, -0.265], 0.04, 0.04, iron)
    for (let i = 0; i < 4; i++) panel(k, s * (0.28 + i * 0.21), 1.63, -0.25, 0.038, 0.041, oldLead)
  }
  k.box(0, 1.31, -0.29, 0.049, 2.65, 0.05, '#291d16')
  k.box(-0.105, 1.11, -0.253, 0.105, 0.18, 0.046, iron)
  k.box(-0.102, 1.09, -0.216, 0.054, 0.068, 0.045, 'metal:#b9a176')
  k.box(0, step, -0.058, 2.23, 0.086, 0.612, worn)
  shield(k, 0, 2.79, 0.224, 0.228)
  k.box(0, 3.77, 0.061, 0.82, 0.97, 0.17, worn)
  shield(k, 0, 3.84, 0.164, 0.675, 'college')
  k.box(0, 3.275, 0.082, 1.012, 0.096, 0.221, ashlar)
  k.box(0, 3.201, 0.087, 0.815, 0.062, 0.197, worn)
  for (const s of both) {
    // Five-petalled roses on either side of the college arms.
    const x = s * 0.82
    for (const d of both) {
      beam(k, [x + d * 0.166, 3.541, 0.081], [x - d * 0.12, 3.725, 0.081], 0.044, 0.057, worn)
      beam(k, [s * 0.411, 3.673, 0.148], [s * 0.313, 3.801 + d * 0.292, 0.148], 0.054, 0.068, ashlar)
    }
    for (let i = 0; i < 5; i++) {
      const t = (i * 2 * Math.PI) / 5
      k.cyl(
        x + 0.115 * Math.sin(t),
        3.87 + 0.115 * Math.cos(t),
        0.085,
        0.112,
        0.112,
        0.082,
        worn,
        6,
        Math.PI / 2
      )
    }
    k.cyl(x, 3.87, 0.128, 0.082, 0.082, 0.06, ashlar, 8, Math.PI / 2)
  }
}

function gable(k: Kit) {
  const window = { x: 0, w: 2.03, sill: 4.65, head: 5.56 }
  const front = -0.075,
    shoulder = 6.02,
    peak = 7.76
  pierced(k, -1.29, 1.29, 4.28, shoulder, front, ashlar, [window], 0.165)
  lights(k, window, 5, front, 0.165, 0, ashlar, 2)
  k.box(0, 4.6, -0.06, 2.33, 0.11, 0.29, worn)
  k.box(0, 5.68, -0.045, 2.36, 0.11, 0.25, worn)
  face(
    stonework(k),
    [
      [-1.29, shoulder, front],
      [1.29, shoulder, front],
      [0, peak, front],
    ],
    rough
  )
  panel(k, 0, 6.56, -0.055, 1.68, 0.135, ashlar)
  panel(k, 0, 7.12, -0.055, 0.85, 0.1, ashlar)
  const top: Point = [0, peak, front]
  for (const s of both) {
    const foot: Point = [s * 1.29, shoulder, front]
    const back: Point = [s * 1.29, shoulder, -1.88]
    const flank: Point[] = [foot, back, [s * 1.29, 4.29, -1.88], [s * 1.29, 4.29, front]]
    face(k, s < 0 ? flank : flank.reverse(), ashlar)
    const pitch: Point[] = [foot, top, [0, peak, -3.22], back]
    face(k, s < 0 ? pitch : pitch.reverse(), tile, 1.7)
    beam(k, foot, top, 0.26, 0.15, ashlar)
    k.box(s * 1.29, 5.36, -0.107, 0.18, 1.48, 0.26, ashlar)
    k.box(s * 1.29, 5.95, -0.09, 0.26, 0.13, 0.36, worn)
    // Two flat leaded hoods set back into the tile slope.
    const x = s * 2.96
    k.box(x, 5.135, -1.06, 1.06, 1.33, 1.4, oldLead)
    const light = { x, w: 0.91, sill: 4.65, head: 5.69 }
    lights(k, light, 2, -0.245, 0.092, 0, white, 2)
    for (const side of both) {
      k.box(x + side * 0.492, 5.17, -0.29, 0.074, 1.2, 0.14, white)
      k.box(x, 5.17 + side * 0.553, -0.285, 1.02, 0.073, 0.14, white)
    }
    k.box(x, 5.817, -0.962, 1.19, 0.081, 1.63, oldLead)
  }
  k.box(0, 7.87, -0.07, 0.092, 0.36, 0.12, worn)
  k.box(0, 7.92, -0.07, 0.266, 0.078, 0.133, worn)
}

function lodge(k: Kit, w: number, base: number, step: number) {
  // Three fields of split stone between the ashlar piers.
  for (const s of both) {
    const x = s * 3.48
    const light = { x, w: 0.84, sill: 1.17, head: 2.34 }
    pierced(k, x - 1.01, x + 1.01, 0.42, 3.49, 0, sooty, [light], 0.18, worn)
    casement(k, light, 0)
    panel(k, x, 0.77, 0.018, 1.07, 0.7, ashlar)
    k.box(x, 3.49, 0.036, 2.14, 0.088, 0.12, worn)
    k.box(s * 2.145, (3.49 + base) / 2, -0.061, 0.65, 3.49 - base, 0.233, ashlar)
    k.box((s * (4.49 + w / 2)) / 2, (3.49 + base) / 2, -0.061, w / 2 - 4.49, 3.49 - base, 0.233, ashlar)
    k.box(x, (0.42 + base) / 2, -0.06, 2.02, 0.42 - base, 0.23, ashlar)
    parapet(k, s * 4.875, 0.7, gateEave, 4.89)
    parapet(k, s * 4.215, 0.62, gateEave, 4.61)
  }
  k.box(0, (gateEave + 3.49) / 2, -0.08, w, gateEave - 3.49, 0.248, ashlar)
  parapet(k, 0, w, gateEave - 0.02, 4.38)
  parapet(k, 0, 4.44, 4.36, 4.56)
  portal(k, base, step)
  gable(k)
}

// The parapet steps up above each buttress. Keep the setback of the
// passage inside the existing solid perimeter, including at both ends.
function cloister(k: Kit, w: number, base: number) {
  const pitch = w / 6,
    spring = 2.54,
    rise = 1.03,
    half = 1.486,
    depth = 0.56
  const arms = ['bend', 'bar', 'cross', 'bend', 'chevron', 'chevron']
  const holes = arms.map(
    (_, i): Hole => ({
      x: (i - 2.5) * pitch,
      w: 2 * half,
      sill: i === 0 || i === 5 ? base : 1.06,
      head: spring + rise + 0.04,
    })
  )
  pierced(k, -w / 2, w / 2, base, 4.33, 0, rough, holes, depth, worn)
  for (const [i, o] of holes.entries()) {
    const { x, sill, head } = o
    const curve = arch(k, x, spring, half, rise, 0)
    curve.vault(depth, rough)
    curve.bands([0.134, 0.051, ashlar], [0.175, 0.095, worn])
    shield(k, x, 3.73, 0.105, 0.305, arms[i])
    panel(k, x, (head + sill) / 2, -depth, o.w, head - sill, '#352e27')
    for (const s of both) {
      k.box(x + s * (half + 0.068), (sill + spring) / 2, 0.001, 0.16, spring - sill, 0.087, ashlar)
      k.box(x + s * (half + 0.18), spring, 0.015, 0.46, 0.106, 0.19, worn)
    }
    if (sill === base) {
      panel(k, x, 1.13, -0.532, 1.71, 2.26, oak)
      for (const s of both) {
        panel(k, x + s * 0.413, 1.44, -0.518, 0.674, 1.14, 'glass:#383b3b')
        panel(k, x + s * 0.142, 1.09, -0.487, 0.045, 0.267, oldLead)
      }
      k.box(x, 1.13, -0.511, 0.077, 2.26, 0.073, iron)
      k.box(x, 2.29, -0.5, 1.84, 0.111, 0.122, '#695846')
      continue
    }
    // A second plane of glazing in shade behind the stone sill.
    panel(k, x, 2.046, -0.546, 2.68, 1.98, 'glass:#42494a')
    for (let j = -1; j <= 1; j++) panel(k, x + j * 0.67, 2.046, -0.53, 0.064, 1.98, '#8d806b')
    panel(k, x, 2.454, -0.527, 2.68, 0.078, '#8d806b')
    k.box(x, (base + 1.01) / 2, -0.06, pitch - 0.85, 1.01 - base, 0.192, ashlar)
    k.box(x, 1.024, 0.005, 3.4, 0.118, 0.306, worn)
    string(k, x, pitch - 0.69, 0.375, 0.098)
  }
  string(k, 0, w, 4.255, 0.116, 0.143)
  parapet(k, 0, w, 4.3, 5.047)
  for (let i = 0; i <= 6; i++) {
    const x = (i - 3) * pitch
    const end = i === 0 || i === 6
    const at = end ? x - Math.sign(x) * 0.29 : x
    parapet(k, at, end ? 0.58 : 1.11, 5.035, 5.284)
    if (end) {
      k.box(at, (base + 4.2) / 2, -0.021, 0.58, 4.2 - base, 0.155, ashlar)
      continue
    }
    k.box(x, (base + 2.64) / 2, 0.024, 0.81, 2.64 - base, 0.249, ashlar)
    k.box(x, (base + 0.54) / 2, 0.052, 0.985, 0.54 - base, 0.37, worn)
    k.box(x, 0.551, 0.078, 1.038, 0.105, 0.334, ashlar)
    k.box(x, 2.656, 0.055, 1.02, 0.133, 0.344, worn)
    k.box(x, 2.992, 0.049, 0.672, 0.54, 0.229, ashlar)
    k.box(x, 3.284, 0.071, 0.799, 0.091, 0.264, worn)
    // Pointed weatherings above the smaller upper stage.
    k.cyl(x, 3.518, 0.012, 0.08, 0.489, 0.388, ashlar, 4, 0, Math.PI / 4)
  }
  for (const s of both) pipe(k, s * (pitch * 2 - 0.594), base, 4.19, iron, 0.099, 0.22)
}

function side(k: Kit, w: number, base: number, back: boolean) {
  const o: Hole = { x: 0, w: back ? 0.91 : 2.11, sill: 1.18, head: back ? 2.38 : 2.93 }
  pierced(k, -w / 2, w / 2, base, gateEave, 0, back ? rough : sooty, [o], 0.18, ashlar)
  if (back)
    face(
      k,
      [
        [-w / 2, gateEave, -0.02],
        [w / 2, gateEave, -0.02],
        [w / 2, courtEave, -0.02],
      ],
      ashlar
    )
  casement(k, o, 0, back ? 2 : 4)
  string(k, 0, w, 0.375)
  parapet(k, 0, w, gateEave - 0.045, 4.38)
  for (const s of both) {
    const x = s * (w / 2 - 0.34)
    k.box(x, (gateEave + base) / 2, -0.054, 0.68, gateEave - base, 0.185, ashlar)
    parapet(k, x, 0.68, 4.36, 4.89)
  }
  if (!back) {
    parapet(k, 0, 0.99, 4.36, 4.69)
    pipe(k, w / 2 - 0.756, base, 4.177, iron, 0.113, 0.239)
  }
}

function streetReturn(k: Kit, w: number, base: number) {
  const o = { x: w / 2 - 1.236, w: 0.859, sill: 1.11, head: 2.19 }
  pierced(k, -w / 2, w / 2, base, 3.07, 0, sooty, [o], 0.18, worn)
  casement(k, o, 0)
  string(k, 0, w, 0.38)
  parapet(k, 0, w, 3.03, 3.207)
  k.box(-w / 2 + 0.202, (base + 3.05) / 2, -0.022, 0.404, 3.05 - base, 0.185, ashlar)
}

// The rear court is screened from Emmanuel Street by St Andrew's House.
// Simpler high windows and timber service doors here are estimates.
function yard(k: Kit, w: number, base: number, h: number, centres: number[], door?: number) {
  const openings: Hole[] = centres.map((x) => ({ x, w: 1.41, sill: 1.34, head: 2.61 }))
  if (door !== undefined) openings.push({ x: door, w: 1.28, sill: base, head: 2.36 })
  pierced(k, -w / 2, w / 2, base, h, 0, brick, openings, 0.121, worn)
  for (const o of openings) {
    const { x, w, head, sill } = o
    k.box(x, head + 0.085, 0, w + 0.244, 0.194, 0.131, 'stock:#a9977e')
    if (sill === base) {
      panel(k, x, (head + base) / 2, -0.117, w, head - base, '#514336')
      panel(k, x, 1.758, -0.105, 0.972, 0.703, 'glass:#495153')
      panel(k, x - 0.425, 1.061, -0.097, 0.086, 0.222, oldLead)
    } else {
      lights(k, o, 3, 0, 0.121, 0, '#c5bda9')
      k.box(x, sill - 0.045, 0.016, w + 0.15, 0.09, 0.16, worn)
    }
  }
  k.box(0, h - 0.042, -0.082, w, 0.11, 0.312, oldLead)
  if (w > 6) pipe(k, -w / 2 + 0.41, base, h - 0.22, iron, 0.094, 0.234)
}

// Taller, hipped range backing onto Christ's Lane. Only the upper
// part of its end wall looks out over the cloister tiles.
const westEave = 9.965
function west(k: Kit, w: number, base: number, places: number[], first: number) {
  const openings: Hole[] = []
  for (const x of places)
    for (let i = first; i < 3; i++) {
      openings.push({ x, w: i === 0 ? 1.43 : 1.275, sill: 1.15 + 3.033 * i, head: 2.88 + 3.033 * i })
    }
  pierced(k, -w / 2, w / 2, base, westEave, 0, rough, openings, 0.147, ashlar)
  for (const o of openings) {
    lights(k, o, 3, 0, 0.147, 0.588)
    k.box(o.x, o.sill - 0.048, 0.004, o.w + 0.25, 0.103, 0.196, worn)
    k.box(o.x, o.head + 0.054, 0.005, o.w + 0.276, 0.132, 0.148, ashlar)
  }
  if (first === 0) string(k, 0, w, 0.556)
  if (base < 3.468) string(k, 0, w, 3.468)
  string(k, 0, w, 9.623)
  parapet(k, 0, w, 9.682, 10.167)
  if (places.length > 1) pipe(k, w / 2 - 0.456, base, 9.464, iron)
}

// Pick a roof break by its distance along and behind a wall.
function offset(a: Vec2, b: Vec2, along: number, back: number): Vec2 {
  const dx = (b[0] - a[0]) / length(a, b),
    dz = (b[1] - a[1]) / length(a, b)
  return [a[0] + dx * along + dz * back, a[1] + dz * along - dx * back]
}
const at = ([x, z]: Vec2, h: number): Point => [x, h, z]

function roofs(k: Kit, p: Vec2[], tip: Vec2) {
  const pitch = (...ring: Point[]) => face(k, ring, tile, 1.7)
  // Ends of the short lodge ridge, and the T where the cloister meets it.
  const east = at(offset(p[12], p[8], 8.054, 3.15), crest)
  const west = at(offset(p[12], p[8], 0.692, 3.15), crest)
  const crossing = at(offset(p[12], p[8], 1.29, 3.15), crest)
  const end = at(offset(p[6], p[2], length(p[6], p[2]), 5.64), crest)
  const corner = at(p[6], courtEave)
  const left = at(p[12], gateEave),
    right = at(p[8], gateEave),
    side = at(p[7], gateEave)
  pitch(left, right, east, west)
  pitch(right, side, east)
  pitch(side, corner, crossing, east)
  pitch(corner, at(p[2], courtEave), end, crossing)
  pitch(end, at(tip, yardEave), at(p[16], yardEave), at(p[15], yardEave), crossing)
  pitch(crossing, at(p[15], yardEave), west)
  beam(k, east, west, 0.16, 0.1, tile)
  beam(k, end, crossing, 0.17, 0.107, tile)
  beam(k, east, right, 0.135, 0.088, tile)
  beam(k, east, side, 0.135, 0.088, tile)

  // Short return over the last low window, then the two flat rear wings.
  const low = at(p[12], 3.07),
    toe = at(offset(p[12], p[13], 3.06, 0), 3.07)
  const heel = at(offset(p[12], p[13], 3.06, -6.66), 3.07)
  face(k, [left, west, low], ashlar)
  pitch(low, west, heel, toe)
  pitch(heel, west, at(p[15], yardEave))
  face(k, [toe, heel, at(p[15], yardEave), at(p[14], 3.07), at(p[13], 3.07)], oldLead)
  face(
    k,
    [p[19], p[18], p[17], p[16], tip].map((p) => at(p, yardEave)),
    oldLead
  )

  // The survey high point is over the western yards, well away from
  // the lodge. Drop the shoulder beside the neighbouring hip's lights.
  const outer = [p[0], p[21], p[20], p[19], tip, p[2], p[1]]
  const cap = [
    [13.78, 1.37, 12.05],
    [18.47, 1.57, 12.05],
    [18.56, 11.21, 12.05],
    [10.33, 11.19, 12.05],
    [3.84, 9.48, 10.43],
    [3.84, 2.31, 10.43],
    [13.77, 2.64, 12.05],
  ].map(([along, back, h]) => at(offset(p[2], p[6], -along, -back), h))
  outer.forEach((p, i) => {
    const j = (i + 1) % outer.length
    pitch(at(p, westEave), at(outer[j], westEave), cap[j], cap[i])
  })
  face(k, cap, oldLead)
}

const model: BuildingDetail = {
  id: 'w161131040',
  name: 'Emmanuel Street gatehouse and cloister',
  view: [432.282, -55.89, 424.343, -62.358, 4],
  wall: rough,
  roof: tile,
  mass(k, site) {
    const p = site.points,
      level = foundationLevel(site)
    const corner = offset(p[6], p[2], length(p[6], p[2]), 10.81)
    function edge(a: Vec2, b: Vec2, paint: (w: number, base: number) => void) {
      const base = k.scope === 'building' ? -0.14 : wallFooting(a, b, level, -0.14)
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(length(a, b), base))
    }
    // Both gate leaves and the wall of the old lodge are independent
    // of the college entrance and the open side gate on the regional map.
    const step = k.scope === 'building' ? 0 : walkHeight(424.61, -62.148) - level
    edge(p[12], p[8], (w, b) => lodge(k, w, b, step))
    edge(p[8], p[7], (w, b) => side(k, w, b, false))
    edge(p[7], p[6], (w, b) => side(k, w, b, true))
    edge(p[6], p[2], (w, b) => cloister(k, w, b))
    edge(p[13], p[12], (w, b) => streetReturn(k, w, b))
    edge(p[14], p[13], (w, b) => yard(k, w, b, 3.07, [-2.61, 0.057, 2.732]))
    edge(p[15], p[14], (w, b) => {
      yard(k, w, b, 3.07, [])
      face(
        k,
        [
          [-w / 2, 3.07, 0],
          [w / 2, 3.07, 0],
          [-w / 2, yardEave, 0],
        ],
        brick
      )
    })
    edge(p[16], p[15], (w, b) => yard(k, w, b, yardEave, [-3.152, 2.976], -0.44))
    edge(p[17], p[16], (w, b) => yard(k, w, b, yardEave, [-2.606, 1.352]))
    edge(p[18], p[17], (w, b) => yard(k, w, b, yardEave, [-8.626, -5.34, 1.062, 4.7, 8.326], -2.107))
    edge(p[19], p[18], (w, b) => yard(k, w, b, yardEave, [-1.109, 1.109]))
    edge(p[0], p[21], (w, b) => west(k, w, b, [-2.675, 0, 2.675], 0))
    edge(p[21], p[20], (w, b) => west(k, w, b, [], 0))
    edge(p[20], p[19], (w, b) => west(k, w, b, [-3.838, -0.125, 3.838], 0))
    edge(p[19], corner, (w) => west(k, w, yardEave - 0.11, [-3.308, 0, 3.308], 1))
    edge(corner, p[2], (w) => west(k, w, yardEave - 0.08, [-3.407, 3.407], 2))
    edge(p[1], p[0], (w, b) => west(k, w, b, [], 0))
    // Shared with w161131041, whose leaded attic lights begin at 10.43 m.
    edge(p[2], p[1], (w, b) => pierced(k, -w / 2, w / 2, b, westEave, -0.034, rough))
    roofs(k, p, corner)
    return true
  },
}
export default model
