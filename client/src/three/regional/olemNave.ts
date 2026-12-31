import type { Kit } from '../kit'
import { archLine, archRing, foil, plate, ribbon, type Arch, type Pt } from './bodleyMasonry'
import { both, stone, mould } from './englishMartyrsParts'
import { arcade, centre as mid, gates, pews, porch, rails, screen, sideChairs } from './olemPlan'

// Cambridge, Our Lady and the English Martyrs. The parish gives 15 m
// to the nave vault, 16 m across the aisles and 48 m inside length.
// https://olem.org.uk/our-history
// The screen, tiercerons and paving follow Patrick Comerford's August
// 2026 photographs. Taking Stock identifies the Purbeck shafts, rood,
// warm plum sanctuary and south organ gallery. Carving is simplified.
type Point = [number, number, number]
const warm = 'portland:#dbcbaf'
const ribStone = 'portland:#efdfbf'
const web = 'portland:#cbb699'
const purbeck = 'stone:#675d50'
const oak = 'weatheredOak:#74402c'
const dark = 'weatheredOak:#4b2c22'
const gold = 'metal:#d5ae59'
const iron = 'metal:#392f2a'
const blue = 'light:#9abce2'
const ivory = 'light:#fff3dc'
const floor = 0.148

function rect(x: number, w: number, b: number, t: number): Pt[] {
  return [
    [x - w / 2, b],
    [x + w / 2, b],
    [x + w / 2, t],
    [x - w / 2, t],
  ]
}

// Sweep a shallow V section along a rib. The two sides catch different light.
function rib(k: Kit, a: Point, b: Point, width: number) {
  const dx = b[0] - a[0],
    dz = b[2] - a[2],
    d = Math.hypot(dx, dz)
  const edge = ([x, y, z]: Point, s: number): Point => [
    x - (s * width * dz) / d,
    y - 0.023,
    z + (s * width * dx) / d,
  ]
  const keel = ([x, y, z]: Point): Point => [x, y - width * 1.43, z]
  for (const s of both) {
    const [p, q] = s > 0 ? [a, b] : [b, a]
    k.tri(edge(p, s), keel(p), keel(q), ribStone)
    k.tri(edge(p, s), keel(q), edge(q, s), ribStone)
  }
}

// Each quarter of a bay rises from a clustered shaft to two perpendicular
// ridges. Ribs share the same points as the curved masonry webs. The main
// vaults also have paired branches to bosses beside the central boss.
function vault(
  k: Kit,
  x0: number,
  x1: number,
  v0: number,
  v1: number,
  spring: number,
  crown: number,
  branches = false
) {
  const hx = (x1 - x0) / 2,
    hz = (v1 - v0) / 2
  const x = x0 + hx,
    z = -v0 - hz
  const steps = branches ? 5 : 4
  const underside = (a: Point, b: Point, c: Point) => {
    const d = (b[0] - a[0]) * (c[2] - a[2]) - (c[0] - a[0]) * (b[2] - a[2])
    const points = d > 0 ? [a, b, c] : [a, c, b]
    k.tri(
      points[0],
      points[1],
      points[2],
      web,
      points.map(([u, , v]): Pt => [u * 1.73, v * 1.73])
    )
  }
  for (const s of both)
    for (const t of both) {
      const corner: Point = [x + s * hx, spring, z + t * hz]
      let prevX = corner,
        prevZ = corner,
        prevD = corner
      const blend = (p: Point, q: Point): Point => [(p[0] + q[0]) / 2, p[1], (p[2] + q[2]) / 2]
      for (let i = 1; i <= steps; i++) {
        const f = i / steps,
          run = 1 - Math.cos(f * 1.22)
        const rise = (Math.sin(f * 1.22) / Math.sin(1.22)) * (crown - spring)
        const px = corner[0] - (s * hx * run) / (1 - Math.cos(1.22))
        const pz = corner[2] - (t * hz * run) / (1 - Math.cos(1.22))
        const a: Point = [px, spring + rise, corner[2]],
          b: Point = [corner[0], spring + rise, pz],
          c: Point = [px, spring + rise, pz]
        underside(prevX, a, c)
        underside(prevZ, c, b)
        if (i > 1) {
          underside(prevX, c, prevD)
          underside(prevZ, prevD, c)
        }
        rib(k, prevD, c, 0.084)
        if (s < 0) rib(k, prevZ, b, 0.093)
        if (branches) {
          rib(k, blend(prevX, prevD), blend(a, c), 0.064)
          rib(k, blend(prevZ, prevD), blend(b, c), 0.064)
        }
        prevX = a
        prevZ = b
        prevD = c
      }
    }
  rib(k, [x0, crown, z], [x1, crown, z], 0.076)
  rib(k, [x, crown, -v0], [x, crown, -v1], 0.076)
  k.cyl(x, crown - 0.139, z, 0.158, 0.126, 0.116, branches ? gold : warm, 7)
  if (branches)
    for (const t of both) {
      k.cyl(x, crown - 0.123, z + (hz * t) / 2, 0.122, 0.086, 0.119, warm, 6)
      k.cyl(x + (hx * t) / 2, crown - 0.123, z, 0.106, 0.072, 0.12, warm, 6)
    }
}

// Arch, returns and springers worked from the same line, leaving the
// space below it open across the whole aisle.
function arch(k: Kit, span: number, w: number, spring: number, apex: number, top: number, depth: number) {
  const a: Arch = { x: 0, w, sill: 0, spring, apex }
  const line = archLine(a, 0, 4)
  const outline: Pt[] = [[-span / 2, spring], [-span / 2, top], [span / 2, top], [span / 2, spring], ...line]
  for (const s of both)
    k.at(0, 0, s * depth * 0.5, s < 0 ? Math.PI : 0, () => {
      plate(k, outline, [], 0, warm)
      ribbon(k, archLine(a, 0.128, 4), 0.103, -0.027, 0.054, ribStone)
    })
  ribbon(k, line, 0.135, -depth * 0.5 - 0.027, depth * 0.5 + 0.026, ribStone)
}

function shaft(k: Kit, x: number, v: number, spring: number, side = 0) {
  const z = -v
  k.cyl(x, spring / 2, z, 0.303, 0.336, spring, warm, 8)
  k.cyl(x, 0.296, z, 0.377, 0.436, 0.308, mould, 8)
  k.cyl(x, spring - 0.191, z, 0.442, 0.319, 0.338, ribStone, 8)
  k.cyl(x, spring - 0.024, z, 0.452, 0.461, 0.108, stone, 6)
  if (side) {
    for (const s of both) k.cyl(x + s * 0.286, spring / 2, z, 0.093, 0.109, spring, warm, 6)
    k.cyl(x, 5.517, z + side * 0.302, 0.12, 0.136, 10.53, purbeck, 7)
    k.cyl(x, 10.68, z + side * 0.302, 0.219, 0.124, 0.266, ribStone, 8)
  }
}

function glass(k: Kit, w: number, sill: number, spring: number, apex: number, lights: number) {
  const a: Arch = { x: 0, w, sill, spring, apex }
  plate(k, archRing(a, 0, 0, 4), [], 0.023, ivory)
  ribbon(k, archLine(a, 0.099, 4), 0.136, 0.005, 0.127, stone)
  const d = w / lights
  for (let i = 0; i < lights; i++) {
    const x = (i + 0.5 - lights / 2) * d
    const h = spring - sill
    if (i) k.box(x - d / 2, sill + h / 2, 0.098, 0.084, h, 0.162, stone)
    const head = { x, w: d - 0.078, sill: sill + 0.083, spring: spring - 0.23, apex: spring + d * 0.195 }
    plate(k, archRing(head, 0, 0, 2), [], 0.04, i % 2 ? 'light:#bbdcf5' : blue)
    for (let j = 1; j < 4; j++) {
      const y = sill + j * h * 0.211,
        r = d * 0.23
      plate(
        k,
        [
          [x - r, y],
          [x, y + r * 1.69],
          [x + r, y],
          [x, y - r * 1.69],
        ],
        [],
        0.052,
        (j + i) % 2 ? 'light:#d89887' : ivory
      )
    }
  }
  plate(
    k,
    foil(0, spring + 0.543 * (apex - spring), Math.min(w * 0.176, (apex - spring) * 0.348), 4, 0, 2),
    [],
    0.05,
    'light:#ecbd92'
  )
  k.box(0, sill - 0.091, 0.059, w + 0.302, 0.191, 0.273, stone)
}

function nave(k: Kit) {
  for (const s of both) {
    const v = mid + s * 4.48,
      outer = s > 0 ? 21.56 : 5.2
    for (const x of arcade) shaft(k, x, v, 4.91, s)
    for (let i = 1; i < arcade.length; i++) {
      const a = arcade[i - 1],
        b = arcade[i],
        x = (a + b) / 2,
        w = b - a
      // Upper wall turns towards the centre of the nave.
      k.at(x, 0, -v, s > 0 ? 0 : Math.PI, () => {
        arch(k, w, w - 0.598, 4.91, 9.307, 10.98, 0.409)
        plate(k, rect(0, w, 10.94, 15.63), [], 0.204, warm)
        k.box(0, 10.842, 0.238, w, 0.133, 0.149, ribStone)
        k.at(0, 0, 0.204, 0, () => glass(k, 2.477, 11.57, 13.27, 14.92, 3))
      })
      k.at(x, 0, -outer, s > 0 ? 0 : Math.PI, () => {
        plate(k, rect(0, w, 0, 6.83), [], 0, warm)
        k.box(0, 0.294, 0.082, w, 0.291, 0.256, stone)
        if (i > 1) glass(k, 2.148, 2.354, 3.78, s > 0 ? 5.022 : 5.637, 3)
        k.cyl(-w / 2, 0.5 * 4.13, 0.017, 0.132, 0.141, 4.13, stone, 7)
        if (i > 1) {
          k.box(0, 1.363, 0.076, 0.873, 1.166, 0.167, stone)
          k.box(0, 1.369, 0.169, 0.634, 0.906, 0.036, purbeck)
          k.box(0, 1.372, 0.198, 0.076, 0.696, 0.036, gold)
          k.box(0, 1.492, 0.198, 0.421, 0.076, 0.036, gold)
        }
      })
      vault(k, a, b, Math.min(v, outer), Math.max(v, outer), 4.11, 6.67)
    }
  }
  for (let i = 1; i < arcade.length; i++) vault(k, arcade[i - 1], arcade[i], 8.47, 17.43, 10.72, 15.41, true)
  // The outer aisles terminate against the chapels. The centre arch
  // stays clear above the rood beam.
  for (const s of both) {
    const v = s > 0 ? 19.54 : 6.826
    k.at(28.62, 0, -v, -Math.PI / 2, () => {
      plate(k, rect(0, s > 0 ? 4.074 : 3.312, 0.021, 7.84), [], 0, warm)
      glass(k, 1.389, 2.184, 4.249, 5.269, 2)
      k.box(0, 0.662, 0.213, 1.863, 1.016, 0.412, stone)
      k.box(0, 1.212, 0.313, 2.017, 0.118, 0.654, ribStone)
    })
  }
  k.at(28.7, 0, -mid, -Math.PI / 2, () => arch(k, 9.22, 8.31, 9.9, 14.96, 15.85, 0.63))
}

function screenPanel(k: Kit) {
  // Wrought iron over a dark lower grille, with a continuous gilded crest.
  for (const [a, b] of gates) {
    const c = (a + b) / 2,
      w = b - a
    for (const y of [1.32, 1.75, 2.12, 2.53]) k.box(0, y, -c, 0.036, 0.033, w, iron)
    for (const v of [a, b]) k.box(0, 1.86, -v, 0.107, 3.52, 0.089, iron)
    const n = Math.round(w / 0.399)
    for (let i = 0; i < n; i++) {
      const v = a + ((i + 0.5) * w) / n
      k.box(0, 1.78, -v, 0.036, 3.28, 0.036, iron)
      // Narrow uprights at the base and brass collars in the openwork.
      for (const d of [-0.112, 0.112]) k.box(0, 0.74, d - v, 0.02, 1.16, 0.021, iron)
    }
  }
  k.box(0, 3.507, -13.37, 0.087, 0.311, 16.37, iron)
  for (const y of [3.365, 3.411, 3.61, 3.867]) k.box(0, y, -13.37, 0.094, 0.029, 16.37, gold)
  for (let i = 0; i < 42; i++) {
    const v = 5.393 + i * 0.39
    for (const s of both) k.box(0, 3.776, -v + s * 0.098, 0.04, 0.321, 0.021, iron, s * 0.641)
    k.box(0, 3.486, -v, 0.099, 0.093, 0.093, gold, Math.PI / 4)
  }
  // Folded gates in the centre aisle and the two narrower passages.
  for (const [c, half] of [
    [6.575, 0.775],
    [mid, 0.99],
    [19.65, 0.75],
  ]) {
    for (const s of both) {
      const v = c + s * half
      for (const y of [0.234, 1.403, 2.32]) k.box(-0.368, y, -v, 0.741, 0.049, 0.065, iron)
      for (let j = 0; j < 6; j++) k.box(-0.128 - j * 0.127, 1.301, -v, 0.028, 2.295, 0.031, iron)
      k.box(-0.759, 2.486, -v, 0.049, 0.097, 0.051, gold)
    }
  }
}

function narthex(k: Kit) {
  k.at(screen, 0, 0, 0, () => screenPanel(k))
  // Glazed west end and its closed stone-divided entrance.
  k.at(1.139, 0, 0, Math.PI / 2, () => {
    plate(k, rect(10.91, 19.97, 0.108, 14.62), [], 0, warm)
    for (const v of [2.64, 5.63, 19.65]) k.at(v, 0, 0, 0, () => glass(k, 1.39, 6, 9.7, 11.36, 2))
    k.at(mid, 0, 0, 0, () => {
      plate(k, rect(0, 9.93, 14.51, 16.08), [], 0, warm)
      glass(k, 5.312, 6.7, 11.26, 15.64, 6)
      plate(k, archRing({ x: 0, w: 2.74, sill: floor, spring: 2.59, apex: 4.45 }), [], 0.014, dark)
      k.box(0, 1.385, 0.076, 0.25, 2.47, 0.228, stone)
      for (const s of both) for (const y of [0.67, 2.137]) k.box(s * 0.738, y, 0.068, 1.051, 0.083, 0.058, iron)
    })
  })
  k.at(4.68, 0, -0.969, Math.PI, () => {
    plate(k, rect(0, 7.137, 0.11, 14.28), [], 0, warm)
    glass(k, 3.16, 5.6, 9.6, 11.9, 3)
    // The framed Descent from the Cross under the south window.
    k.box(0, 2.827, 0.153, 3.218, 2.757, 0.184, gold)
    k.box(0, 2.817, 0.268, 2.994, 2.516, 0.081, purbeck)
    k.box(0, 2.911, 0.321, 0.102, 2.114, 0.062, dark)
    k.box(0, 3.471, 0.322, 1.353, 0.113, 0.068, dark)
  })
  k.box(8.117, 7.052, -3.098, 0.177, 13.997, 4.272, warm)
  for (const [a, b, lo, hi] of [
    [0.964, 8.47, 8.738, 12.564],
    [8.47, 17.43, 10.72, 15.41],
    [17.43, 21.56, 7.39, 11.04],
  ])
    vault(k, 1.126, 8.2, a, b, lo, hi, true)
  for (const v of [8.47, 17.43]) {
    k.at(4.65, 0, -v, 0, () => arch(k, 7.1, 6.271, 7.25, 10.995, 15.552, 0.316))
    shaft(k, 1.364, v, 7.25)
  }
  // Return of the tower stair beside the entrance passage.
  k.box(1.863, 4.52, -20.915, 1.601, 9.018, 0.196, warm)
  k.box(7.588, 5.537, -21.596, 1.402, 11.037, 0.23, warm)
  k.box(4.712, 9.713, -21.356, 4.376, 5.796, 0.184, warm)
  k.at(4.731, 0, -21.351, 0, () => arch(k, 4.528, 4.069, 4.612, 6.939, 7.36, 0.473))
}

function entrance(k: Kit) {
  const v = 27.16
  k.box(2.569, 3.917, -24.04, 0.125, 7.781, 6.43, warm)
  k.box(6.987, 3.916, -23.729, 0.161, 7.776, 4.85, warm)
  k.box(5.362, 3.916, -26.605, 0.184, 7.776, 1.237, warm)
  k.box(6.104, 3.916, -26.091, 1.707, 7.776, 0.189, warm)
  k.box(porch, 5.376, -27.191, 2.731, 4.308, 0.115, warm)
  vault(k, 2.58, 6.943, 21.312, 27.253, 4.39, 7.816, true)
  k.at(2.661, 0, -23.392, Math.PI / 2, () => {
    plate(k, archRing({ x: 0, w: 0.968, sill: floor, spring: 1.812, apex: 2.476 }), [], 0.008, dark)
    for (const y of [0.553, 1.635]) k.box(0, y, 0.038, 0.75, 0.053, 0.035, iron)
    glass(k, 0.784, 3.016, 4.28, 5.148, 1)
  })
  // The survey records four risers. The height change here is limited by
  // the pavement and terrain beneath the church.
  for (let i = 0; i < 4; i++) {
    const top = floor - 0.058 * i
    k.box(porch, top - 0.129, -v - 0.371 - i * 0.534, 3.183, 0.252, 0.541, stone)
  }
  for (const x of rails) {
    for (const [h, d] of [
      [0.971, 27.478],
      [0.867, 28.547],
      [0.778, 29.47],
    ])
      k.box(x, h * 0.463, -d, 0.034, h * 1.08, 0.038, iron)
    k.rod(x, 0.971, -27.478, x, 0.778, -29.47, 0.033, iron, 6)
  }
}

function rood(k: Kit) {
  k.at(28.348, 0, -mid, -Math.PI / 2, () => {
    const beam: Pt[] = Array.from({ length: 17 }, (_, i) => {
      const t = i / 8 - 1
      return [4.394 * t, 5.232 - 0.82 * t * t]
    })
    ribbon(k, beam, 0.279, -0.144, 0.153, '#79351f')
    for (const s of both) {
      ribbon(
        k,
        beam.map(([x, y]) => [x, y + s * 0.126]),
        0.038,
        0.14,
        0.177,
        gold
      )
      k.box(s * 4.221, 4.361, 0.036, 0.491, 0.421, 0.421, dark)
      // The flanking figures stand on a narrow bridge over the beam.
      k.cyl(s * 1.349, 6.431, 0, 0.171, 0.264, 1.474, s > 0 ? '#325b61' : '#81352b', 8)
      k.cyl(s * 1.349, 7.315, 0, 0.127, 0.151, 0.357, warm, 8)
      k.cyl(s * 1.349, 5.542, 0, 0.272, 0.196, 0.172, gold, 8)
    }
    k.box(0, 5.372, 0, 3.218, 0.246, 0.316, dark)
    k.box(0, 5.478, 0.017, 3.218, 0.049, 0.333, gold)
    k.box(0, 7.676, 0, 0.203, 4.387, 0.204, gold)
    k.box(0, 8.637, 0, 2.521, 0.226, 0.206, gold)
    for (const x of [-1.29, 0, 1.29]) {
      const y = x === 0 ? 9.903 : 8.637
      plate(k, foil(x, y, 0.269, 4, 0, 3), [], 0.173, gold)
    }
    k.cyl(0, 8.052, 0.196, 0.166, 0.203, 1.337, ribStone, 8)
    k.cyl(0, 8.841, 0.196, 0.113, 0.147, 0.296, warm, 8)
    k.box(0, 8.632, 0.19, 1.912, 0.103, 0.104, ribStone)
  })
}

function organ(k: Kit) {
  k.at(33.116, 0, -4.707, Math.PI, () => {
    k.box(0, 5.842, -0.179, 7.947, 3.156, 0.627, oak)
    k.box(0, 4.497, 0.306, 8.016, 0.731, 1.4, warm)
    k.box(0, 4.853, 0.947, 8.051, 0.077, 0.232, iron)
    for (let j = -9; j <= 9; j++) plate(k, foil(j * 0.397, 4.49, 0.181, 4, 0, 2), [], 1.011, purbeck)
    for (let i = -14; i <= 14; i++) {
      const d = Math.abs(i)
      const h = d < 2 ? 5.41 : d < 6 ? 3.582 + (6 - d) * 0.201 : 4.816 - (d - 6) * 0.087
      const z = d < 2 ? 0.893 : d < 6 ? 0.106 : 0.312
      k.cyl(0.254 * i, 5.728 + h / 2, z, 0.105, 0.104, h, 'metal:#6d777c', 6)
      k.box(0.254 * i, 6.018, z + 0.101, 0.142, 0.154, 0.049, gold)
    }
    for (const i of [-15, -6, -2, 2, 6, 15]) {
      const h = Math.abs(i) === 2 ? 5.732 : 5.076
      k.box(i * 0.251, 5.116 + h / 2, 0.537, 0.136, h, 0.517, oak)
    }
  })
}

function sanctuary(k: Kit) {
  for (const s of both) {
    const v = mid + s * 4.48
    shaft(k, 37.481, v, 10.127)
    k.at(33.1, 0, -v, 0, () => arch(k, 8.824, 8.067, 9.9, 14.927, 16.62, 0.49))
    // A pair of bays in each transept flanks the raised crossing.
    const end = mid + s * 12.02
    for (let i = 0; i < 2; i++) {
      const a = v + (end - v) * i * 0.5,
        b = a + (end - v) * 0.5
      vault(k, 28.68, 37.51, Math.min(a, b), Math.max(a, b), 10.13, 15.293)
    }
    k.at(33.1, 0, -end, s > 0 ? 0 : Math.PI, () => {
      plate(k, rect(0, 8.929, 0.069, 15.59), [], 0, warm)
      plate(k, foil(0, 10.6, 2.323, 8, 0, 3), [], 0.24, blue)
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4
        plate(
          k,
          foil(1.574 * Math.cos(angle), 10.6 + 1.574 * Math.sin(angle), 0.49, 4, angle, 3),
          [],
          0.254,
          ivory
        )
      }
    })
  }
  organ(k)
  vault(k, 28.7, 37.5, 8.47, 17.43, 10.534, 18.668, true)
  k.at(37.5, 0, -mid, -Math.PI / 2, () => arch(k, 9.46, 8.281, 9.834, 14.971, 19.097, 0.574))
  for (let i = 0; i < 2; i++) vault(k, 37.5 + 4.56 * i, 42.06 + 4.56 * i, 8.47, 17.43, 10.59, 15.192, true)
  // Five canted faces return behind the high altar.
  const end = Array.from(
    { length: 6 },
    (_, i): Pt => [46.62 + 4.48 * Math.sin((i * Math.PI) / 5), 4.48 * Math.cos((i * Math.PI) / 5) - mid]
  )
  for (let i = 1; i < end.length; i++) {
    const [a, b] = end[i - 1],
      [c, d] = end[i]
    k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(d - b, a - c), () => {
      apsePanel(k)
      glass(k, 1.541, 7.52, 11.95, 14.069, 2)
    })
    const crown: Point = [46.62, 15.192, -mid]
    k.tri([a, 15.192, b], [c, 15.192, d], crown, web)
    rib(k, [a, 15.192, b], crown, 0.083)
  }
  for (const s of both)
    k.at(42.059, 0, -mid - s * 4.48, s > 0 ? 0 : Math.PI, () => {
      for (const x of [-3.432, -1.144, 1.144, 3.432]) k.at(x, 0, 0, 0, () => apsePanel(k, 2.288))
      k.at(s * 2.362, 0, 0, 0, () => glass(k, 1.61, 7.52, 11.95, 14.069, 2))
    })
  // Fixed brass rail separates the congregation from the altar steps.
  k.box(37.93, 0.241, -mid, 16.729, 0.221, 8.926, stone)
  for (let i = 0; i < 3; i++) {
    k.box(37.984 + i * 0.087, 0.36 + 0.089 * i, -mid, 16.493 - 0.174 * i, 0.089, 8.531, warm)
  }
  for (let i = -11; i <= 11; i++) k.cyl(29.614, 0.668, -mid + i * 0.397, 0.023, 0.036, 0.988, gold, 5)
  k.box(29.614, 1.171, -mid, 0.109, 0.071, 8.76, dark)
  k.box(33.556, 1.013, -mid, 1.026, 1.007, 2.422, warm)
  k.box(33.556, 1.672, -mid, 1.348, 0.284, 3.013, '#fff5df')
  for (const s of both)
    for (let i = 0; i < 3; i++) {
      const v = mid + s * (0.891 + 0.21 * i)
      k.cyl(33.591, 2.048, v, 0.039, 0.093, 0.461, gold, 6)
      k.cyl(33.591, 2.499, v, 0.041, 0.041, 0.464, ivory, 6)
    }
  k.at(44.351, 0, -mid, -Math.PI / 2, () => {
    const line: Pt[] = [
      [-2.069, 4.299],
      [0, 6.246],
      [2.069, 4.299],
    ]
    plate(k, [[-2.076, 0.538], [2.076, 0.538], ...line.slice().reverse()], [], 0, '#982724')
    ribbon(k, line, 0.226, -0.04, 0.422, ribStone)
    for (const s of both) {
      k.cyl(1.982 * s, 2.564, 0.063, 0.104, 0.173, 3.918, warm, 8)
      k.cyl(1.982 * s, 5.123, 0.07, 0.033, 0.21, 1.846, ribStone, 6)
    }
    k.box(0, 2.962, 0.097, 1.067, 1.429, 0.157, gold)
    k.box(0, 2.962, 0.189, 0.839, 1.274, 0.06, '#e9ddcc')
    k.box(0, 2.962, 0.228, 0.063, 1.109, 0.058, dark)
    k.box(0, 3.167, 0.228, 0.53, 0.071, 0.063, dark)
    k.box(0, 1.156, 0.552, 3.718, 1.118, 1.006, stone)
  })
  rood(k)
}

function apsePanel(k: Kit, w = 2.773) {
  plate(k, rect(0, w, 0.123, 15.352), [], 0, warm)
  k.box(0, 2.677, 0.048, w, 4.608, 0.091, '#913e40')
  k.box(0, 5.021, 0.092, w, 0.131, 0.183, gold)
  k.cyl(w / 2, 6.178, 0.181, 0.144, 0.199, 12.322, ribStone, 7)
  for (const x of [-0.281, 0.281]) {
    plate(
      k,
      archRing({ x: x * w, w: w * 0.373, sill: 5.183, spring: 6.312, apex: 6.973 }, 0, 0, 3),
      [],
      0.029,
      purbeck
    )
    plate(k, foil(x * w, 6.462, 0.269, 4, 0, 2), [], 0.041, ribStone)
  }
}

function seating(k: Kit) {
  for (const s of both) {
    for (const x of pews) {
      const v = mid + s * 2.414
      k.box(x, 0.722, -v, 0.099, 1.076, 2.782, dark)

      k.box(x + 0.206, 0.588, -v, 0.399, 0.081, 2.8, oak)
      k.box(x, 1.229, -v, 0.121, 0.094, 2.825, oak)
      for (const d of [-1.384, 1.384]) {
        k.box(x + 0.182, 0.606, d - v, 0.497, 0.916, 0.107, oak)
        k.box(x + 0.043, 1.119, d - v, 0.239, 0.201, 0.154, dark)
      }
    }
    for (const x of sideChairs) chair(k, x, mid + s * 5.437)
    for (const x of [6.051, 7.143]) for (const v of [1.797, 2.437]) chair(k, x, mid + s * v)
  }
}
function chair(k: Kit, x: number, v: number) {
  const wood = 'weatheredOak:#bc6a31'
  k.box(x + 0.163, 0.586, -v, 0.456, 0.084, 0.474, wood)
  k.box(x, 1.018, -v, 0.058, 0.184, 0.496, wood)
  for (const d of [-0.207, 0.207]) {
    k.box(x, 0.621, d - v, 0.047, 0.964, 0.046, wood)
    k.box(x + 0.359, 0.376, d - v, 0.048, 0.476, 0.048, wood)
  }
}

function paving(k: Kit) {
  const oakBlock = 'herringbone:#b38561'
  function slab(x1: number, x2: number, v1: number, v2: number, tint: string) {
    k.box((x1 + x2) / 2, floor - 0.066, -(v1 + v2) / 2, x2 - x1, 0.132, v2 - v1, tint)
  }
  slab(1.114, 28.694, 5.173, 21.56, oakBlock)
  slab(1.114, 8.195, 0.95, 5.173, oakBlock)
  slab(28.694, 37.57, 0.949, 24.984, 'flags:#b79c82')
  slab(37.57, 49.963, 8.47, 17.43, 'flags:#b79c82')
  slab(2.59, 6.951, 21.56, 26.131, 'flags:#94604b')
  slab(2.59, 5.31, 26.131, 27.283, 'flags:#94604b')
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < (i < 10 ? 8 : 5); j++) {
      const x = 2.931 + j * 0.511,
        v = 21.814 + i * 0.421
      const r = 0.182,
        y = floor + 0.003
      const a: Point = [x - r, y, -v],
        b: Point = [x, y, -v - r],
        c: Point = [x + r, y, -v],
        d: Point = [x, y, -v + r]
      const tint = (i + j) % 2 ? '#d7b381' : '#66433a'
      k.tri(a, b, c, tint)
      k.tri(a, c, d, tint)
    }
}

export function olemNave(k: Kit) {
  paving(k)
  narthex(k)
  nave(k)
  entrance(k)
  seating(k)
  sanctuary(k)
}
