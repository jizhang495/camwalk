import type { Kit } from '../kit'
import type { LibraryFit } from './libraryFit'
import { childrenPlan } from './libraryRooms'

export { libraryChildren } from './libraryRooms'

const { west, arch, posts, engine, table, plane, pillar, stool, throne, couches, beanbags } = childrenPlan

type Point = [number, number, number]
const blue = '#445a83'
const amber = '#ffce23'
const orange = '#ff7136'
const lime = '#9ac73c'
const pink = '#eb548f'
const paper = '#fff5d9'
const black = '#22202b'
const palette = [orange, lime, amber, pink, '#54b8e4']

function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

function dot(k: Kit, x: number, y: number, z: number, r: number, tint: string, hollow = false) {
  const n = r > 0.2 ? 20 : 10
  const p = (i: number, radius: number): Point => {
    const angle = (Math.PI * 2 * i) / n
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle), z]
  }
  for (let i = 0; i < n; i++) {
    if (hollow) quad(k, p(i, r), p(i + 1, r), p(i + 1, r - 0.018), p(i, r - 0.018), tint)
    else k.tri([x, y, z], p(i, r), p(i + 1, r), tint)
  }
}

// Cut letters on the bowed lintel. Draw the strokes in the same matte
// batch as the board, so individual colours don't need separate signs.
const letters: Record<string, number[][]> = {
  C: [[4, 6, 3, 7, 1, 7, 0, 6, 0, 1, 1, 0, 3, 0, 4, 1]],
  h: [
    [0, 7, 0, 0],
    [0, 3, 2, 5, 3, 5, 4, 4, 4, 0],
  ],
  i: [
    [2, 0, 2, 4.7],
    [2, 6.4, 2, 7],
  ],
  l: [[1, 7, 1, 1, 2, 0, 3, 0]],
  d: [
    [4, 7, 4, 0],
    [4, 4, 3, 5, 1, 5, 0, 4, 0, 1, 1, 0, 3, 0, 4, 1],
  ],
  r: [
    [0, 5, 0, 0],
    [0, 3, 2, 5, 4, 5],
  ],
  e: [[0, 2.6, 4, 2.6, 4, 4, 3, 5, 1, 5, 0, 4, 0, 1, 1, 0, 3, 0, 4, 0.7]],
  n: [
    [0, 5, 0, 0],
    [0, 4, 1, 5, 3, 5, 4, 4, 4, 0],
  ],
  "'": [[2, 7, 1.4, 5.5]],
  s: [[4, 4.5, 3, 5, 1, 5, 0, 4, 1, 3, 3, 2, 4, 1, 3, 0, 1, 0, 0, 0.5]],
  L: [[0, 7, 0, 0, 4, 0]],
  b: [
    [0, 7, 0, 0],
    [0, 1, 1, 0, 3, 0, 4, 1, 4, 4, 3, 5, 1, 5, 0, 4],
  ],
  a: [
    [0, 4.5, 1, 5, 3, 5, 4, 4, 4, 0],
    [4, 3, 1, 3, 0, 2, 0, 1, 1, 0, 3, 0, 4, 1],
  ],
  y: [
    [0, 5, 2, 0],
    [4, 5, 1, -2, 0, -2],
  ],
}

function lintel(k: Kit) {
  const rise = (x: number) => 2.64 - 0.0525 * x * x
  for (let i = -10; i < 10; i++) {
    const a = i * 0.195,
      b = a + 0.195
    const p = (x: number, y: number, z: number): Point => [x, rise(x) + y, z]
    for (const z of [-0.04, 0.04]) quad(k, p(a, 0, z), p(b, 0, z), p(b, 0.28, z), p(a, 0.28, z), blue)
    for (const y of [0, 0.28]) quad(k, p(a, y, -0.04), p(b, y, -0.04), p(b, y, 0.04), p(a, y, 0.04), '#a6b3bd')
  }
  const title = "Children's Library"
  for (let i = 0; i < title.length; i++) {
    const centre = (i - (title.length - 1) / 2) * 0.157
    const p = (u: number, v: number): Point => {
      const x = centre + (u - 2) * 0.024
      return [x, rise(x) + 0.068 + v * 0.023, 0.044]
    }
    for (const path of letters[title[i]] ?? [])
      for (let j = 2; j < path.length; j += 2) {
        const u = path[j - 2],
          v = path[j - 1],
          x = path[j],
          y = path[j + 1]
        const scale = 0.5 / Math.hypot(x - u, y - v)
        const dx = scale * (x - u),
          dy = scale * (y - v)
        quad(
          k,
          p(u - dy - dx / 2, v + dx - dy / 2),
          p(u + dy - dx / 2, v - dx - dy / 2),
          p(x + dy + dx / 2, y - dx + dy / 2),
          p(x - dy + dx / 2, y + dx + dy / 2),
          palette[i % 5]
        )
      }
  }
}

function gatepost(k: Kit, left: boolean) {
  k.box(0, 1.35, 0, 0.39, 2.7, 0.094, blue)
  k.box(0, 0.32, 0, 0.404, 0.64, 0.75, '#f5f2e9')
  for (const side of [-1, 1]) k.box(side * 0.19, 1.35, 0, 0.018, 2.7, 0.108, '#a6b3bd')
  if (left) {
    for (let i = 0; i < 4; i++) {
      const y = 0.86 + i * 0.395
      const tint = palette[(i + 1) % 5]
      k.box(0, y, 0.056, 0.29, 0.352, 0.01, paper)
      k.box(0, y + 0.112, 0.065, 0.264, 0.07, 0.008, tint)
      dot(k, 0, y - 0.017, 0.064, 0.074, tint)
      k.tri([-0.113, y - 0.075, 0.066], [0.09, y + 0.046, 0.066], [0.04, y - 0.082, 0.066], blue)
      k.box(0, y - 0.124, 0.065, 0.2, 0.013, 0.009, blue)
    }
  } else {
    // An original owl cut-out above the take-home leaflets.
    dot(k, 0, 1.73, 0.061, 0.18, orange)
    for (const s of [-1, 1]) {
      k.tri([0, 1.81, 0.062], [s * 0.18, 1.96, 0.062], [s * 0.16, 1.73, 0.062], orange)
      dot(k, s * 0.077, 1.78, 0.064, 0.071, paper)
      dot(k, s * 0.074, 1.778, 0.066, 0.034, black)
      dot(k, s * 0.058, 1.792, 0.068, 0.011, '#ffffff')
    }
    k.tri([-0.04, 1.71, 0.063], [0.04, 1.71, 0.063], [0, 1.645, 0.063], amber)
  }
  for (let i = 0; i < 3; i++) k.box((i - 1) * 0.101, 0.714, 0.166, 0.083, 0.158, 0.054, palette[i], -0.29)
}

// Face-out picture books, three deep in each little pigeonhole.
function bin(k: Kit, x: number, index: number) {
  const paint = index === 0 ? '#809aca' : '#7992bf'
  k.box(x, 0.41, 0, 1.28, 0.35, 0.686, paint)
  k.box(x, 0.583, 0, 1.26, 0.008, 0.655, '#544763')
  for (const s of [-1, 1]) {
    k.box(x, 0.445, s * 0.35, 1.28, 0.42, 0.026, paint)
    k.box(x + s * 0.628, 0.61, 0, 0.023, 0.092, 0.683, paint)
    k.box(x + s * 0.21, 0.62, 0, 0.018, 0.13, 0.676, amber)
  }
  k.box(x, 0.62, 0, 1.23, 0.126, 0.022, amber)
  for (let j = -1; j <= 1; j++)
    for (const s of [-1, 1])
      for (let row = 0; row < 3; row++) {
        const n = index * 3 + (j + 1) * 2 + row + s + 1
        const z = s * (0.282 - row * 0.1)
        const y = 0.686 + 0.012 * ((3 * n) % 4) + row * 0.024
        const u = x + j * 0.415
        const a = u - 0.153 + (n % 3) * 0.01,
          b = u + 0.156
        const p = (x: number, h: number, d = 0): Point => [x, y + h, z + s * (d - h * 0.25)]
        const tint = palette[n % 5]
        quad(k, p(a, -0.19), p(b, -0.19), p(b, 0), p(a, 0), tint)
        quad(k, p(a, 0), p(b, 0), p(b, 0, -0.069), p(a, 0, -0.069), paper)
        for (const end of [a, b])
          quad(k, p(end, -0.19), p(end, 0), p(end, 0, -0.069), p(end, -0.19, -0.069), tint)
        quad(
          k,
          p(a + 0.03, -0.016, 0.002),
          p(b - 0.05, -0.016, 0.002),
          p(b - 0.05, -0.029, 0.002),
          p(a + 0.03, -0.029, 0.002),
          paper
        )
        k.tri(p(a, -0.083, 0.002), p(u, -0.041, 0.002), p(b, -0.087, 0.002), blue)
      }
}

// Cambridgeshire Libraries, 14 October 2016. The train also appears in
// the later Sirocco pictures beside the circular green carpet.
// https://commons.wikimedia.org/wiki/File:Inside_Cambridge_central_library_(29684954514).jpg
function train(k: Kit) {
  k.box(0, 0.169, 0, 3.91, 0.13, 0.592, black)
  k.box(0, 0.235, 0, 3.96, 0.05, 0.73, amber)
  for (const s of [-1, 1]) {
    for (const x of [-1.79, -0.87, -0.442, 0.5, 0.96, 1.69]) {
      k.cyl(x, 0.115, s * 0.315, 0.114, 0.114, 0.058, black, 10, Math.PI / 2)
      const spoke = (angle: number): Point => [
        x + 0.094 * Math.sin(angle),
        0.115 + 0.094 * Math.cos(angle),
        s * 0.346,
      ]
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4
        k.tri([x, 0.115, s * 0.346], spoke(a - 0.245), spoke(a + 0.245), '#adb5bc')
      }
    }
  }
  bin(k, -1.31, 0)
  bin(k, 0.04, 1)

  // Two round holes through the cab. Connect a circle to its bounding
  // square on each side of the thin panel and line the inside edges.
  const cab = 0.921
  k.box(cab, 0.387, 0, 0.046, 0.254, 0.71, amber)
  k.box(cab, 0.882, 0, 0.065, 0.032, 0.744, amber)
  for (const s of [-1, 1]) {
    const port = (i: number, side: number, outer = false): Point => {
      const a = (i * Math.PI) / 8,
        c = Math.cos(a),
        d = Math.sin(a)
      const r = outer ? 0.1775 / Math.max(Math.abs(c), Math.abs(d)) : 0.103
      return [cab + side * 0.023, 0.6915 + r * c, s * 0.1775 + r * d]
    }
    for (let j = 0; j < 16; j++) {
      for (const side of [-1, 1])
        quad(k, port(j, side), port(j + 1, side), port(j + 1, side, true), port(j, side, true), amber)
      quad(k, port(j, -1), port(j, 1), port(j + 1, 1), port(j + 1, -1), '#d09821')
    }
    k.box(cab, 0.691, s * 0.354, 0.046, 0.355, 0.004, '#efb212')
    k.cyl(1.993, 0.274, s * 0.299, 0.074, 0.074, 0.071, black, 10, 0, 0, Math.PI / 2)
  }

  k.box(1.38, 0.321, 0, 0.89, 0.132, 0.55, amber)
  const shell = (x: number, i: number, r = 0.275): Point => {
    const a = (Math.PI * i) / 12
    return [x, 0.387 + r * Math.sin(a), r * Math.cos(a)]
  }
  for (let i = 0; i < 12; i++) {
    quad(k, shell(0.94, i), shell(0.94, i + 1), shell(1.825, i + 1), shell(1.825, i), amber)
    k.tri([1.825, 0.387, 0], shell(1.825, i), shell(1.825, i + 1), amber)
    quad(
      k,
      shell(1.49, i, 0.278),
      shell(1.49, i + 1, 0.278),
      shell(1.535, i + 1, 0.278),
      shell(1.535, i, 0.278),
      black
    )
  }
  k.box(1.513, 0.321, 0, 0.046, 0.132, 0.556, black)
  k.cyl(1.833, 0.473, 0, 0.124, 0.124, 0.036, black, 12, 0, 0, Math.PI / 2)
  for (const [x, r, y] of [
    [1.174, 0.079, 0.764],
    [1.659, 0.091, 0.864],
  ]) {
    k.cyl(x, (y + 0.623) / 2, 0, r, r, y - 0.623, black, 10)
    k.cyl(x, y, 0, r + 0.009, r + 0.009, 0.029, '#35303a', 10)
  }
}

function readingTable(k: Kit) {
  k.cyl(0, 0.546, 0, 0.537, 0.537, 0.042, paper, 16)
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      k.box(x * 0.278, 0.273, z * 0.278, 0.05, 0.523, 0.05, '#ebe6d7', -z * 0.14, 0, x * 0.14)
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3
    const tint = [pink, lime, amber][i]
    k.at(0.719 * Math.sin(a), 0, 0.719 * Math.cos(a), a, () => {
      for (const s of [-1, 1])
        for (const t of [-1, 1])
          k.box(s * 0.142, 0.18, t * 0.14, 0.039, 0.354, 0.039, tint, -t * 0.14, 0, s * 0.18)
      k.box(0, 0.356, 0, 0.404, 0.042, 0.385, tint)
      k.box(0, 0.559, 0.184, 0.386, 0.372, 0.033, tint, 0.112)
      k.box(0, 0.75, 0.206, 0.31, 0.037, 0.033, tint)
    })
  }
  k.box(0.18, 0.579, -0.18, 0.209, 0.023, 0.27, pink, 0, 0.36)
  k.box(-0.11, 0.582, 0.085, 0.255, 0.028, 0.201, blue, 0, -0.15)
}

function playTable(k: Kit) {
  for (let i = 0; i < 4; i++) {
    const a = ((i + 0.5) * Math.PI) / 2
    k.cyl(0.373 * Math.cos(a), 0.166, 0.373 * Math.sin(a), 0.18, 0.18, 0.325, i % 2 ? lime : '#aa417a', 10)
  }
  // Scalloped edges sweep down to four feet around the tucked stools.
  const rim = (i: number, top = false): Point => {
    const a = (i * Math.PI) / 12
    const r = top ? 0.48 : 0.611
    return [r * Math.cos(a), top ? 0.518 : 0.021 + 0.415 * Math.abs(Math.sin(2 * a)), r * Math.sin(a)]
  }
  for (let i = 0; i < 24; i++) {
    k.tri([0, 0.542, 0], rim(i + 1, true), rim(i, true), orange)
    quad(k, rim(i), rim(i + 1), rim(i + 1, true), rim(i, true), orange)
  }
}

function beanbag(k: Kit, tint: string) {
  // A hollow in the centre and a raised lip behind the seat.
  const p = (i: number, rim: number, y: number, back = 0): Point => {
    const a = (i * Math.PI) / 6
    return [rim * Math.sin(a), y + back * (1 - Math.cos(a)), rim * Math.cos(a)]
  }
  for (let i = 0; i < 12; i++) {
    const foot = (j: number) => p(j, 0.343, 0.009)
    const waist = (j: number) => p(j, 0.452, 0.234, 0.024)
    const lip = (j: number) => p(j, 0.33, 0.317, 0.179)
    quad(k, foot(i), foot(i + 1), waist(i + 1), waist(i), tint)
    quad(k, waist(i), waist(i + 1), lip(i + 1), lip(i), tint)
    k.tri([0, 0.247, 0.038], lip(i), lip(i + 1), tint, undefined, [0.47, 1, 1])
  }
}

function aeroplane(k: Kit) {
  const ply = '#efd5ab',
    wing = '#818fcf'
  k.box(0, 0.088, 0, 0.52, 0.154, 1.294, ply)
  k.box(0, 0.226, 0.644, 0.53, 0.428, 0.069, ply)
  k.box(0, 0.33, 0, 0.498, 0.456, 0.041, wing)
  k.box(0, 0.36, -0.63, 0.518, 0.512, 0.044, ply)
  for (const s of [-1, 1]) {
    k.box(s * 0.256, 0.282, -0.31, 0.04, 0.544, 0.653, ply)
    k.box(s * 0.256, 0.216, 0.52, 0.04, 0.41, 0.223, ply)
    k.box(s * 0.255, 0.428, 0.478, 0.041, 0.096, 0.257, ply)
    k.box(s * 0.255, 0.384, 0.345, 0.041, 0.175, 0.063, ply, 0.49)
    k.box(s * 0.658, 0.142, -0.182, 0.041, 0.261, 0.491, ply)
    k.box(s * 0.658, 0.142, -0.182, 0.698, 0.261, 0.041, ply)
    const tip = (i: number, y: number): Point => {
      const a = (i * Math.PI) / 8
      return [s * (0.795 + 0.288 * Math.sin(a)), y, -0.182 + 0.288 * Math.cos(a)]
    }
    const root = (i: number, y: number): Point => [s * 0.269, y, tip(i, y)[2]]
    for (const y of [0.271, 0.299]) {
      quad(k, root(0, y), root(8, y), tip(8, y), tip(0, y), wing)
      for (let i = 0; i < 8; i++) k.tri([s * 0.795, y, -0.182], tip(i, y), tip(i + 1, y), wing)
    }
    for (const i of [0, 8]) quad(k, root(i, 0.271), tip(i, 0.271), tip(i, 0.299), root(i, 0.299), wing)
    for (let i = 0; i < 8; i++)
      quad(k, tip(i, 0.271), tip(i + 1, 0.271), tip(i + 1, 0.299), tip(i, 0.299), wing)
    for (let i = 0; i < 3; i++) {
      const j = i + (s + 1)
      k.box(s * 0.111, 0.535, -0.09 - i * 0.081, 0.189, 0.19 + 0.024 * (j % 3), 0.052, palette[j], -0.18)
    }
  }
  k.box(0, 0.31, 0.713, 0.57, 0.058, 0.04, orange, 0, 0, -0.355)
  k.cyl(0, 0.31, 0.742, 0.059, 0.059, 0.055, amber, 10, Math.PI / 2)
  for (const s of [-1, 1]) {
    const x = s * 0.022
    quad(k, [x, 0.454, -0.328], [x, 0.908, -0.67], [x, 0.902, -0.772], [x, 0.432, -0.682], orange)
  }
  k.box(0, 0.689, -0.719, 0.044, 0.447, 0.014, orange, -0.189)
  k.box(0, 0.673, -0.497, 0.044, 0.573, 0.014, orange, -0.65)
  k.cyl(0, 0.819, -0.666, 0.044, 0.044, 0.049, blue, 10, 0, 0, Math.PI / 2)
}

function storyChair(k: Kit) {
  const tangerine = '#ec6629'
  k.box(0, 0.208, 0, 1.03, 0.397, 0.938, tangerine)
  k.box(0, 0.416, 0.059, 0.756, 0.114, 0.835, '#ff9d36')
  k.box(0, 0.81, -0.381, 1.03, 0.984, 0.194, orange)
  for (const s of [-1, 1]) {
    k.box(s * 0.444, 0.513, 0.064, 0.161, 0.372, 0.806, orange)
    k.cyl(s * 0.444, 0.702, 0.064, 0.079, 0.079, 0.809, '#fa9236', 10, Math.PI / 2)
  }
  for (let i = -2; i <= 2; i++) {
    const height = 1.518 - Math.abs(i) * 0.092
    k.box(i * 0.199, height - 0.114, -0.382, 0.205, 0.264, 0.18, orange, 0, 0, -i * 0.1)
    k.cyl(i * 0.21, height, -0.382, 0.094, 0.094, 0.181, orange, 10, Math.PI / 2)
    dot(k, i * 0.21, height, -0.287, 0.038, amber)
  }
  for (const x of [-0.244, 0, 0.244]) for (const y of [0.78, 1.049]) dot(k, x, y, -0.281, 0.027, tangerine)
}

function storySeat(k: Kit) {
  for (const s of [-1, 1])
    for (const t of [-1, 1]) k.box(s * 0.549, 0.081, t * 0.328, 0.046, 0.141, 0.046, '#8e8d91', t * 0.119)
  k.box(0, 0.286, 0, 1.31, 0.319, 0.813, '#e56735')
  k.box(0, 0.432, 0.096, 1.28, 0.065, 0.618, orange)
  k.box(0, 0.602, -0.274, 1.29, 0.348, 0.203, '#ffdb4d', -0.143)
}

function storyWall(k: Kit) {
  // The blue half circle on the back wall meets a matching reading mat.
  const mural = (i: number): Point => {
    const a = (Math.PI * i) / 28
    return [2.57 * Math.cos(a), 0.137 + 2.57 * Math.sin(a), 0]
  }
  for (let i = 0; i < 28; i++) {
    k.tri([0, 0.137, 0], mural(i), mural(i + 1), blue)
    const floor = ([x, y]: Point): Point => [x, 0.014, y - 0.137]
    k.tri([0, 0.014, 0], floor(mural(i + 1)), floor(mural(i)), '#5972a2')
  }
  k.sign(6.48, 2.25, 0, 2.74, 0.45, 'buggy park', 'transparent', '#bd7438', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
    height: 0.78,
    border: false,
  })
}

function bubbles(k: Kit) {
  for (const [x, y, r, colour, ring] of [
    [-3.94, 1.86, 0.35, 2],
    [-3.03, 2.55, 0.27, 0],
    [-2.41, 1.75, 0.31, 4, 1],
    [-1.95, 2.34, 0.18, 3, 1],
    [-1.17, 1.94, 0.27, 1],
    [-0.57, 2.64, 0.33, 2, 1],
    [0.28, 2.45, 0.36, 3],
    [0.72, 1.72, 0.23, 4],
    [1.35, 2.29, 0.2, 2],
    [2.08, 1.86, 0.44, 0, 1],
    [2.95, 2.54, 0.24, 1],
    [3.34, 1.29, 0.31, 4, 1],
  ])
    dot(k, x, y, 0, r, palette[colour], !!ring)
}

export function childrenRoom(k: Kit) {
  const place = (f: LibraryFit, draw: (k: Kit) => void) => k.at(f.x, 0, -f.s, f.yaw, () => draw(k))
  k.at(arch.x, 0, -arch.s, west, () => lintel(k))
  posts.forEach((f, i) => place(f, () => gatepost(k, i === 1)))
  place(engine, train)
  place(table, readingTable)
  place(plane, aeroplane)
  place(stool, playTable)
  place(throne, storyChair)
  couches.forEach((f) => place(f, storySeat))
  beanbags.forEach((f, i) => place(f, () => beanbag(k, i === 0 ? pink : lime)))
  place(pillar, () => {
    k.box(0, 1.53, 0, 0.54, 3.06, 0.54, blue)
    k.box(0, 0.072, 0, 0.548, 0.144, 0.548, '#75766f')
  })
  k.at(155.47, 0, -throne.s, west, () => storyWall(k))
  k.at(151.7, 0, -126.47, 0, () => bubbles(k))
  k.at(148.52, 0, -111.68, Math.PI, () => bubbles(k))
  const circle = (i: number): Point => {
    const a = (Math.PI * i) / 24
    return [141.5 + 4.32 * Math.cos(a), 0.014, -120.54 + 4.32 * Math.sin(a)]
  }
  for (let i = 0; i < 48; i++) k.tri([141.5, 0.014, -120.54], circle(i + 1), circle(i), '#a5b542')
}
