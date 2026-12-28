import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import {
  ashlar,
  pale,
  dark,
  relief,
  bead,
  crown,
  returns,
  pilaster,
  order,
  shellHead,
  worn,
  edgeStone,
} from './honourStone'

// Gate of Honour, southern (Senate House Passage) side. The lower wall
// and oak leaves are visible in Geograph, the dial and attic in the
// college survey and Colour My Days.
// https://www.geograph.org.uk/photo/5141985
// https://www.colourmydays.com/travel/trinity-lane-and-senate-house-passage-cambridge/
// https://www.greatercambridgeplanning.org/media/1543/historic-core-appraisal-2016-senate-house-passage.pdf
const iron = 'metal:#322b28'
type Point = [number, number, number]

// Follow the same low arch round the opening, the deep soffit and the
// three beads. A continuous section avoids joints between lengths of rod.
const arch = (x: number) => 1.946 + 0.304 * Math.sqrt(Math.max(0, 1 - x * x)) - 0.087 * Math.abs(x)

function surround(k: Kit) {
  const profile: [number, number, string][] = [
    [-0.021, 0.085, dark],
    [0, 0.214, dark],
    [0.029, 0.239, pale],
    [0.044, 0.214, ashlar],
    [0.058, 0.235, pale],
    [0.094, 0.219, ashlar],
    [0.11, 0.249, pale],
    [0.137, 0.234, ashlar],
    [0.161, 0.244, pale],
    [0.177, 0.184, ashlar],
    [0.178, 0.003, dark],
  ]
  const section = (i: number): Point[] => {
    const t = (i / 22 - 0.5) * Math.PI,
      x = Math.sin(t)
    return profile.map(([d, z]): Point => [(0.69 + d) * x, arch(x) + Math.cos(t) * d * 1.3, z])
  }
  let a = section(0)
  for (let j = 1; j <= 22; j++) {
    const b = section(j)
    // Back the narrow joints in the boards with timber all the way up
    // to the arch. The original ashlar shell is solid behind the gate.
    k.tri([0, 1.86, 0.025], [b[0][0], b[0][1], 0.025], [a[0][0], a[0][1], 0.025], '#1b1614')
    for (let i = 1; i < profile.length; i++) {
      const finish = profile[i][2]
      k.tri(a[i - 1], b[i - 1], b[i], finish)
      k.tri(a[i - 1], b[i], a[i], finish)
    }
    a = b
  }
}

function stud(k: Kit, x: number, y: number, z: number) {
  const d = 0.012,
    t: Point = [x, y, z + 0.012]
  k.tri([x - d, y, z], [x, y - d, z], t, iron)
  k.tri([x, y - d, z], [x + d, y, z], t, iron)
  k.tri([x + d, y, z], [x, y + d, z], t, iron)
  k.tri([x, y + d, z], [x - d, y, z], t, iron)
}

// Front faces have metre UVs with V running along the grain. Return the
// edges into the joint so the ironwork and the inset wicket keep their depth.
function board(k: Kit, x: number, foot: number, head: (u: number) => number, z: number, finish: string) {
  const half = foot ? 0.0395 : 0.04
  const left = x - half,
    right = x + half
  const a: Point = [left, foot, z],
    b: Point = [right, foot, z]
  const c: Point = [right, head(right), z],
    d: Point = [left, head(left), z]
  const shade = foot ? 0.83 : 0.55
  k.tri(
    a,
    b,
    c,
    finish,
    [
      [left, foot],
      [right, foot],
      [right, c[1]],
    ],
    [0.95, 0.95, shade]
  )
  k.tri(
    a,
    c,
    d,
    finish,
    [
      [left, foot],
      [right, c[1]],
      [left, d[1]],
    ],
    [0.95, shade, shade]
  )
  const back = (p: Point): Point => [p[0], p[1], foot ? 0.088 : 0.024]
  k.tri(back(a), a, d, '#1b1614')
  k.tri(back(a), d, back(d), '#1b1614')
  k.tri(b, back(b), back(c), '#1b1614')
  k.tri(b, back(c), c, '#1b1614')
}

function oak(k: Kit) {
  const wicket = (x: number) => 1.643 + 0.246 * Math.sqrt(Math.max(0, 1 - (x / 0.308) ** 2))
  const outer = (x: number) => arch(x / 0.706) + 0.024
  k.box(0, 0.931, 0.015, 1.36, 1.862, 0.03, '#1b1614')
  for (let j = -8; j <= 8; j++) {
    const x = j * 0.082
    board(k, x, 0, outer, 0.088, j % 2 ? 'weatheredOak:#281f1c' : 'weatheredOak:#30241f')
    const central = Math.abs(j) < 4
    if (central) board(k, x, 0.318, wicket, 0.098, j % 2 ? 'weatheredOak:#452f23' : 'weatheredOak:#40291f')
    for (let m = 0; m < 9; m++) {
      const y = 0.39 + m * 0.224
      if (y < outer(x) - 0.064) stud(k, x, y, central && y < wicket(x) ? 0.098 : 0.088)
    }
  }
  surround(k)
  for (const s of [-1, 1]) {
    // Carry both spandrels to the crown and under the projecting cornice.
    const p: Point = [0, 2.49, 0.122],
      q: Point = [s * 0.893, 1.914, 0.122],
      r: Point = [s * 0.893, 2.49, 0.122]
    k.tri(p, s < 0 ? r : q, s < 0 ? q : r, ashlar)
    bead(k, s * 0.776, 2.354, 0.123, 0.076, 0.076, 0.026, 0.015, true)
    k.cyl(s * 0.776, 2.354, 0.14, 0.027, 0.036, 0.033, worn, 7, Math.PI / 2)
    k.box(s * 0.903, 2.178, 0.105, 0.033, 0.595, 0.097, edgeStone)
    for (const y of [1.405, 1.593]) {
      k.box(s * 0.488, y, 0.103, 0.352, 0.041, 0.028, iron)
      for (const x of [0.358, 0.493, 0.62]) stud(k, x * s, y, 0.117)
    }
    k.box(s * 0.306, 0.973, 0.106, 0.029, 1.359, 0.035, iron)
    for (let j = 0; j < 8; j++) {
      const a = 0.308 * Math.sin((j * Math.PI) / 16),
        b = 0.308 * Math.sin(((j + 1) * Math.PI) / 16)
      k.rod(s * a, wicket(a), 0.118, s * b, wicket(b), 0.118, 0.022, iron, 6)
    }
    k.box(s * 0.755, 0.935, 0.103, 0.167, 1.877, 0.19, pale)
    k.box(s * 0.759, 1.864, 0.133, 0.226, 0.095, 0.248, edgeStone)
    k.box(s * 0.758, 0.917, 0.204, 0.108, 1.622, 0.021, worn)
    k.box(s * 0.756, 1.784, 0.168, 0.205, 0.047, 0.111, dark)
    k.cyl(s * 0.654, 0.483, 0.248, 0.013, 0.02, 0.966, iron, 6)
    k.cyl(s * 0.654, 0.977, 0.248, 0.028, 0.02, 0.048, iron, 6)
  }
  // The wicket stops above the full-width foot rail. Retain the stone step.
  k.box(0, 0.082, 0.098, 1.424, 0.165, 0.32, dark)
  k.box(0, 0.239, 0.098, 1.352, 0.155, 0.044, 'matte:#352d27')
  k.box(0, 0.306, 0.116, 0.599, 0.038, 0.034, iron)
  k.box(0.248, 1.192, 0.107, 0.045, 0.084, 0.019, 'metal:#925e37')
  k.box(0.248, 1.192, 0.119, 0.012, 0.031, 0.01, iron)
  k.box(0.041, 1.142, 0.106, 0.085, 0.108, 0.022, iron)
  k.cyl(0.041, 1.164, 0.137, 0.019, 0.026, 0.05, iron, 8, Math.PI / 2)
  for (let j = 0; j < 10; j++) {
    const a = (j * Math.PI) / 5,
      b = ((j + 1) * Math.PI) / 5
    k.rod(
      0.041 + 0.039 * Math.sin(a),
      1.127 + 0.04 * Math.cos(a),
      0.152,
      0.041 + 0.039 * Math.sin(b),
      1.127 + 0.04 * Math.cos(b),
      0.152,
      0.008,
      'metal:#67594e',
      4
    )
  }
}

function upper(k: Kit) {
  k.box(0, 3.145, -0.743, 4.971, 0.109, 1.833, dark)
  k.box(0, 4.034, -0.746, 2.236, 1.785, 1.727, worn)
  returns(k)
  k.box(0, 3.405, 0.126, 2.195, 0.339, 0.025, dark)
  for (let j = -1; j <= 1; j++) {
    const x = j * 0.743
    k.box(x, 3.661, 0.172, 0.574, 0.099, 0.179, ashlar)
    k.box(x, 4.029, 0.124, 0.326, 0.633, 0.04, 'honedStone:#b19e82')
    bead(k, x, 4.315, 0.147, 0.184, 0.16, 0.049, 0.026)
    shellHead(k, x)
    k.box(x, 4.524, 0.185, 0.483, 0.063, 0.111, pale)
    k.box(x, 4.634, 0.152, 0.203, 0.157, 0.08, ashlar)
    for (const u of [-1, 1]) {
      k.box(x + u * 0.166, 4.022, 0.17, 0.043, 0.626, 0.066, pale)
      k.box(x + u * 0.227, 4.106, 0.194, 0.047, 0.811, 0.094, pale)
      k.box(x + u * 0.105, 4.746, 0.203, 0.241, 0.056, 0.119, pale, 0, 0, -u * 0.282)
    }
    for (let u = -1; u <= 1; u++) {
      const axis = x + 0.151 * u
      k.cyl(axis, 3.337, 0.187, 0.042, 0.021, 0.14, edgeStone, 6)
      k.cyl(axis, 3.467, 0.187, 0.022, 0.039, 0.179, pale, 6)
      k.cyl(axis, 3.408, 0.187, 0.041, 0.046, 0.04, pale, 6)
    }
  }
  for (const j of [-1.5, -0.5, 0.5, 1.5]) {
    const x = 0.743 * j
    k.box(x, 3.419, 0.172, 0.155, 0.417, 0.204, pale)
    order(k, x)
    for (const y of [3.336, 3.482]) k.box(x, y, 0.28, 0.071, 0.071, 0.039, ashlar, 0, 0, Math.PI / 4)
    for (const y of [3.63, 4.881]) k.box(x, y, 0.202, 0.181, 0.087, 0.219, pale)
  }
  for (const y of [3.233, 3.586, 4.927, 5.025])
    k.box(0, y, -0.686, 2.574, 0.074, 1.97, y < 4 ? worn : edgeStone)
  k.box(0, 4.979, -0.686, 2.522, 0.039, 1.947, dark)
  crown(k)
}

export default {
  id: 'w137017447',
  name: 'Gonville and Caius · Gate of Honour',
  view: [-34.22, -175.85, -34.48, -181.34, 2.98],
  eaves: 3.154,
  wall: ashlar,
  roof: dark,
  shell(b) {
    return { ...b, tags: { ...b.tags, 'roof:shape': 'flat' } }
  },
  facade(k, { w, yaw }) {
    if (w < 4 || Math.cos(yaw) < 0.99) return true
    oak(k)
    for (const s of [-1, 1]) {
      for (const u of [1.126, 2.278]) {
        pilaster(k, s * u)
      }
    }
    for (const y of [2.522, 2.614, 3.042, 3.169])
      k.box(0, y, 0.076, w + 0.067, 0.085, 0.319, y > 3 ? dark : edgeStone)
    relief(k, w)
    upper(k)
    return true
  },
} satisfies BuildingDetail
