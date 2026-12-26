import type { Vec2 } from '../../geo'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { brick, concrete, court, face, frame, lid, panel, podium, rail, stainless } from './attenborough'
import type { BuildingDetail } from './types'

// The freestanding, glazed entrance on the far side of Pembroke Arch.
// https://www.museums.cam.ac.uk/sites/default/files/zoology%20Museum%20visual%20story.pdf
// https://www.museum.zoo.cam.ac.uk/visit-us/access-information
// Plan, long section and photo from the café. Head to the north, tail
// over the helical stair, the raised walkway against the east curtain wall.
// https://architecturetoday.co.uk/laboratory-of-ideas/
// https://cdn.nicholashare.co.uk/uploads/downloads/The-David-Attenborough-Building_University-of-Cambridge.pdf?v=1506608487#page=10
// https://www.museum.zoo.cam.ac.uk/highlights/items/fin-whale

const roof = 9.58
const soffit = 8.98
const window = 'plateGlass:#8eaaa8'
const sea = 'enamel:#5ed1ce'
const slate = 'slate:#a0a0aa'
type Point = [number, number, number]

function whale(k: Kit) {
  const bone = '#e9d3aa',
    joint = '#b9a280',
    ivory = '#f9eac9'
  function chain(points: Point[], radius: number, finish = bone) {
    for (let i = 1; i < points.length; i++) k.rod(...points[i - 1], ...points[i], radius, finish, 5)
  }
  // Paired plates of the rostrum, with a gap along their centre line.
  for (const s of [-1, 1]) {
    const tip: Point = [0.61, 6.77, s * 0.06]
    const crown: Point = [4.44, 8.18, s * 0.09]
    const side: Point = [4.06, 7.48, s * 1.2]
    const hinge: Point = [5.54, 7.17, s * 1.02]
    const nape: Point = [5.97, 7.93, s * 0.15]
    const maxilla: Point = [2.08, 7.15, s * 0.58]
    k.tri(tip, maxilla, crown, ivory)
    k.tri(crown, maxilla, side, bone)
    k.tri(crown, side, nape, joint)
    k.tri(hinge, nape, side, bone)
    k.tri(hinge, maxilla, side, joint)
    k.tri(crown, nape, [4.9, 7.31, 0], bone)
    chain([tip, crown, nape], 0.088)
    chain([tip, maxilla, side, hinge], 0.105)
    chain(
      [[0.52, 6.22, s * 0.08], [1.94, 6.21, s * 0.91], [3.54, 6.46, s * 1.46], [4.8, 6.77, s * 1.44], hinge],
      0.148,
      ivory
    )
    chain([hinge, [5.81, 7.88, 0]], 0.21, joint)
    // Scapula and articulated forelimb angled back from the rib cage.
    const shoulder: Point = [6.9, 6.54, 1.28 * s]
    k.tri([6.45, 7.32, 1.16 * s], [7.82, 7.46, 1.27 * s], shoulder, ivory)
    const elbow: Point = [7.55, 6.12, s * 1.68]
    const wrist: Point = [8.58, 5.67, s * 1.94]
    chain([shoulder, elbow], 0.108)
    chain([elbow, wrist], 0.073)
    chain([elbow, [8.54, 5.82, s * 2.07]], 0.054)
    for (let j = 0; j < 4; j++) {
      const length = 1.4 - 0.18 * Math.abs(1 - j)
      chain([wrist, [8.58 + length, 5.27 + j * 0.14, s * (2.04 + j * 0.11)]], 0.033, ivory)
    }
    for (let j = 0; j < 14; j++) {
      const t = j / 13,
        x = 5.91 + 4.3 * t
      const breadth = 0.85 + 0.56 * Math.sin((t + 0.06) * Math.PI)
      const drop = 1.38 + 0.94 * Math.sin((t + 0.16) * Math.PI)
      chain(
        [
          [x, 7.98, 0],
          [x + 0.1, 7.86, 0.68 * s * breadth],
          [x + 0.23, 7.4, s * breadth],
          [x + 0.37 + t * 0.47, 7.87 - drop * 0.82, s * breadth * 0.94],
          [x + 0.53 + t * 0.82, 7.9 - drop, s * breadth * (0.23 + 0.5 * t)],
        ],
        0.062 - 0.025 * t
      )
    }
  }
  // Taper both the centra and the neural spines. The undulation at the
  // tail keeps the side silhouette legible above the gallery balustrade.
  const height = (t: number) => 7.98 + 0.22 * Math.sin(t * 5) - 0.94 * t
  const spine: Point[] = []
  for (let i = 0; i < 45; i++) {
    const t = i / 44,
      x = 5.76 + 15.56 * t,
      y = height(t),
      r = 0.21 - 0.134 * t * t
    if (i % 4 === 0) spine.push([x, y, 0])
    k.cyl(x, y, 0, r, r, 0.307, bone, 6, 0, 0, Math.PI / 2)
    k.tri([x - 0.125, y + r * 0.74, 0], [x + 0.1, y + r * 0.74, 0], [x + 0.33, y + 3.42 * r, 0], ivory)
    if (i % 2 === 0) k.box(x, y + 0.06, 0, 0.102, 0.073, 5.7 * r, ivory)
  }
  chain(spine, 0.044, rail)
  for (const x of [2.1, 4.6, 6.3, 9.6, 13.2, 17.2, 20.65]) {
    const y = x < 3 ? 7.19 : height((x - 5.76) / 15.56)
    chain(
      [
        [x, y, 0],
        [x, soffit, 0],
      ],
      0.016,
      rail
    )
  }
  k.box(11, soffit - 0.045, 0, 21.8, 0.09, 0.172, rail)
}

function gallery(k: Kit) {
  k.box(9.61, podium - 0.18, -8.02, 18.94, 0.36, 2.61, frame)
  k.box(18.53, podium - 0.18, -6, 2.16, 0.36, 1.5, frame)
  k.box(8.9, podium + 0.53, -6.79, 17.36, 1.06, 0.02, window)
  k.box(8.9, podium + 1.07, -6.79, 17.4, 0.052, 0.055, rail)
  for (let i = 0; i <= 10; i++) {
    const h = i % 2 ? soffit - podium : 1.07
    k.box(0.25 + i * 1.73, podium + h / 2, -6.79, 0.048, h, 0.067, rail)
  }
  k.at(18.62, 0, -4.13, 0, () => {
    k.cyl(0, (podium + court) / 2, 0, 0.12, 0.12, podium - court, frame, 8)
    const step = Math.PI / 12
    for (let i = 0; i < 21; i++) {
      const y = podium - (i * (podium - court)) / 21
      k.at(0, y, 0, i * step, () => {
        k.box(0, -0.058, -0.654, 0.338, 0.113, 1.255, frame)
        if (i % 2 === 0) k.box(0, 0.48, -1.218, 0.035, 0.98, 0.035, rail)
        k.rod(
          0,
          0.98,
          -1.218,
          -1.218 * Math.sin(step),
          0.98 - (podium - court) / 21,
          -1.218 * Math.cos(step),
          0.033,
          rail,
          5
        )
      })
    }
  })
}

// A single clear skin on each side, also across the automatic entrance.
// The door surrounds and track sit over it without a second glass sheet.
function curtain(k: Kit, a: Vec2, b: Vec2, door: number, west: boolean) {
  face(k, a, b, (w) => {
    const h = soffit - court,
      mid = court + h / 2
    k.box(0, mid, -0.063, w, h, 0.019, window)
    k.box(0, roof - 0.3, -0.182, w + 0.095, 0.603, 0.42, concrete)
    k.box(0, roof - 0.01, -0.182, w + 0.14, 0.074, 0.45, stainless)
    k.box(0, court + 0.042, -0.099, w, 0.083, 0.199, frame)
    k.box(0, podium, -0.097, w, 0.12, 0.22, frame)
    const edge = door - 1.36
    for (let j = 0; j < 2; j++) {
      const start = j ? door + 1.36 : -w / 2 + 0.21,
        end = j ? w / 2 - 0.21 : edge
      const n = Math.round((end - start) / 1.63)
      for (let i = 0; i <= n; i++) {
        const x = start + (i * (end - start)) / n
        k.box(x, mid, -0.134, 0.083, h, 0.286, frame)
      }
    }
    k.box(door, mid, -0.021, 0.066, h, 0.102, frame)
    const color = west ? sea : frame
    for (const dx of [-1.36, 1.36]) {
      k.box(door + dx, court + 1.381, 0.075, 0.136, 2.77, 0.32, color)
      k.box(door + dx * 0.93, court + 1.34, 0.01, 0.067, 2.66, 0.16, frame)
    }
    k.box(door, court + 2.78, 0.079, 2.86, 0.236, 0.327, color)
    k.box(door, court + 2.578, 0.027, 2.56, 0.17, 0.135, rail)
    if (west) {
      for (const [word, y] of [
        ['MUSEUM OF', 1.83],
        ['ZOOLOGY', 1.58],
      ] as const) {
        k.sign(door - 2.24, court + y, 0.036, 1.44, 0.268, word, 'transparent', '#faf9e9', 0, {
          font: 'Arial, sans-serif',
          height: 0.9,
          weight: 700,
          border: false,
        })
      }
    }
  })
}

// The slit in the south screen is the mapped window. Suggest the changes
// of grain in the Welsh slate with a few tapered, branching runs.
// https://www.ackroydandharvey.com/slate-works-david-attenborough-building-2016-new-museum-entrance/
function south(k: Kit, w: number) {
  k.box(0, (roof + soffit) / 2, -0.21, w, roof - soffit, 0.436, concrete)
  k.box(0, 4.03, -0.235, w - 0.56, 9.91, 0.47, slate)
  for (const s of [-1, 1]) k.box((w / 2 - 0.31) * s, 4.32, -0.31, 0.623, 10.51, 0.656, concrete)
  const gray = 'slate:#e7e5e4',
    blue = 'slate:#c9cbd4'
  const vein = (x: number, y: number, r: number, X: number, Y: number, R: number, tint: string) => {
    const z = tint === gray ? 0.025 : 0.038
    const a: Point = [x - r, y, z],
      b: Point = [x + r, y, z],
      c: Point = [X + R, Y, z],
      d: Point = [X - R, Y, z]
    const length = Math.hypot(X - x, Y - y),
      u = (X - x) / length,
      v = (Y - y) / length
    const uv = ([x, y]: Point): Vec2 => [x * u + y * v, y * u - x * v]
    k.tri(a, b, c, tint, [uv(a), uv(b), uv(c)])
    k.tri(a, c, d, tint, [uv(a), uv(c), uv(d)])
  }
  vein(-0.96, -0.72, 0.79, -0.39, 2.25, 0.61, gray)
  vein(-0.39, 2.25, 0.61, 1.14, 4.24, 0.51, gray)
  vein(1.14, 4.24, 0.51, 2.72, 5.14, 0.39, gray)
  vein(2.72, 5.14, 0.39, 4.14, 5.5, 0.08, gray)
  vein(-0.83, 2.25, 0.23, -2.81, 4.15, 0.38, blue)
  vein(-2.81, 4.15, 0.38, -3.8, 6.56, 0.12, blue)
  vein(-3.8, 6.56, 0.12, -3.49, soffit, 0.083, blue)
  vein(1.17, 4.24, 0.27, 0.31, 6.52, 0.19, blue)
  vein(0.31, 6.52, 0.19, 0.25, soffit, 0.096, blue)
  vein(1.71, 4.53, 0.16, 2.84, 6.8, 0.214, gray)
  vein(2.84, 6.8, 0.214, 3.38, soffit, 0.08, gray)
  k.box(-1.22, 7.02, 0.04, 1.14, 3.63, 0.104, frame)
  panel(k, -1.22, 7.02, 0.104, 1.021, 3.51, stainless)
  panel(k, -1.22, 7.02, 0.119, 0.894, 3.39, 'glass:#80a9ac')
}

function hall(k: Kit, p: Vec2[]) {
  const corners = [p[0], p[3], p[4], p[8]]
  lid(k, corners, court, 'stone:#ddd6cb')
  lid(k, corners, soffit, 'plaster:#e1dcd3')
  lid(k, corners, roof - 0.024, 'aggregate:#ab8876')
  for (let i = 0; i < 3; i++)
    face(k, corners[i + 1], corners[i], (w) => {
      panel(k, 0, (court - 0.98) / 2, -0.01, w, court + 0.98, brick)
      k.box(0, court - 0.083, -0.135, w, 0.14, 0.277, concrete)
    })
  curtain(k, p[3], p[0], -1.55, true)
  curtain(k, p[8], p[4], 1.987, false)
  face(k, p[0], p[8], (w) => south(k, w))
  face(k, p[4], p[3], (w) => {
    k.box(0, 5.51, -0.087, w, 7.18, 0.17, 'glass:#52696a')
    k.box(0, podium - 0.192, -0.28, w, 0.377, 0.56, frame)
    k.box(0, roof - 0.28, -0.209, w, 0.56, 0.415, concrete)
    for (let i = -3; i <= 3; i++) k.box(i * 1.23, 5.52, -0.163, 0.132, 7.11, 0.34, frame)
  })
  k.at(p[3][0], 0, p[3][1], Math.atan2(p[3][1] - p[0][1], p[0][0] - p[3][0]), () => {
    for (const x of [3.41, 10.83, 17.52]) {
      k.box(x, roof + 0.144, -4.73, 1.67, 0.37, 1.64, 'metal:#66686c')
      k.box(x, roof + 0.401, -4.73, 1.89, 0.187, 1.88, stainless)
    }
    gallery(k)
    k.at(0, 0, -3.88, 0, () => whale(k))
  })
}

export default {
  id: 'r18902598',
  name: 'Whale Hall glass entrance court',
  view: [197.11, 92.21, 213.3, 87.4, 5.2],
  eaves: 9.88,
  roofRise: 0.49,
  wall: concrete,
  roof: 'aggregate:#ab8876',
  mass(k, building) {
    const lift = k.scope === 'district' ? buildingLevel('r18902596') - buildingLevel(building.id) : 0
    k.at(0, lift, 0, 0, () => hall(k, building.points))
    return true
  },
} satisfies BuildingDetail
