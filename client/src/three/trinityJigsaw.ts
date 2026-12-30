import type { Kit } from './kit'
import { sheet, type Point } from './blocks/botolphMasonry'

// Cambridge boutique photographs, including the brass cubbies, carved counter,
// two dresses beside the column and the cross beams below the roof lights.
// https://www.jigsaw-online.com/blogs/news/jigsaw-visits-cambridge
const chalk = '#cabdae'
const plaster = '#97877a'
const brass = 'metal:#b69c69'
const dark = '#28242b'
const oak = 'weatheredOak:#966443'
const shirts = ['#d99d9e', '#bd676b', '#9bb2b4', '#e2dbcc', '#26304e', '#653a43']

export function handbag(k: Kit, x: number, y: number, z: number, colour: string) {
  k.box(x, y + 0.093, z, 0.277, 0.186, 0.119, colour)
  k.box(x, y + 0.149, z + 0.06, 0.279, 0.083, 0.012, colour)
  k.box(x, y + 0.11, z + 0.072, 0.033, 0.022, 0.01, brass)
  for (const s of [-1, 1]) k.rod(x + s * 0.084, y + 0.175, z, x + s * 0.05, y + 0.265, z, 0.009, colour, 5)
  k.box(x, y + 0.265, z, 0.109, 0.017, 0.016, colour)
}

// The racks alternate with slim, open brass units. Vary the hang lengths and
// group colours in pairs, so the sleeves are visible looking along the wall.
function rack(k: Kit, x: number, count: number, start: number) {
  const width = count * 0.137 + 0.132
  for (const s of [-1, 1]) {
    const u = x + (s * width) / 2
    k.box(u, 0.99, 0.344, 0.018, 1.78, 0.018, brass)
    k.box(u, 0.114, 0.344, 0.035, 0.028, 0.43, brass)
  }
  k.box(x, 1.873, 0.344, width, 0.019, 0.019, brass)
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) / 2) * 0.137
    const colour = shirts[(start + Math.floor(i / 2)) % shirts.length]
    const h = 0.654 + 0.118 * ((i + start) % 4)
    k.box(u, 1.816, 0.344, 0.012, 0.108, 0.028, dark)
    k.box(u, 1.759 - h / 2, 0.344, 0.11, h, 0.402, colour)
    for (const s of [-1, 1]) k.box(u, 1.436, 0.344 + s * 0.222, 0.109, 0.62, 0.112, colour, -s * 0.135)
  }
}

function cabinet(k: Kit, x: number) {
  k.box(x, 1.155, 0.047, 0.932, 2.11, 0.038, '#79613d')
  k.box(x, 0.196, 0.229, 0.934, 0.192, 0.425, brass)
  for (const u of [-0.457, 0, 0.457]) k.box(x + u, 1.249, 0.229, 0.018, 1.918, 0.421, brass)
  for (let i = 0; i <= 5; i++) {
    const y = 0.295 + i * 0.382
    k.box(x, y, 0.232, 0.936, 0.014, 0.426, brass)
    if (i === 5) break
    const side = i % 2 ? 0.228 : -0.228
    handbag(k, x + side, y + 0.008, 0.271, [dark, '#975942', '#633740', dark, '#b38b58'][i])
    if (i % 2)
      for (let j = 0; j < 3; j++) k.box(x - side, y + 0.034 + j * 0.052, 0.27, 0.323, 0.051, 0.234, shirts[i])
  }
}

function counter(k: Kit) {
  k.box(0, 0.55, 0, 2.064, 0.9, 0.649, oak)
  for (const y of [0.173, 0.932]) k.box(0, y, 0, 2.128, 0.107, 0.708, '#755338')
  for (const x of [-0.914, 0, 0.914]) {
    k.box(x, 0.56, 0.353, 0.089, 0.799, 0.075, oak)
    k.box(x, 0.84, 0.368, 0.121, 0.107, 0.083, oak, -0.38)
  }
  k.box(0, 1.01, 0, 2.155, 0.062, 0.769, '#b5845c')
  k.box(0, 1.052, 0, 2.168, 0.023, 0.775, chalk)
  k.box(0.36, 1.132, 0, 0.075, 0.159, 0.144, dark)
  k.box(0.36, 1.278, 0, 0.319, 0.236, 0.031, dark, 0.29)
  k.box(0.18, 1.091, 0.215, 0.104, 0.054, 0.161, dark, -0.157)
  for (const x of [0.61, 0.725, 0.84]) k.box(x, 1.151, 0.019, 0.088, 0.172, 0.106, plaster)
}

// The dark dress is on a torso stand with articulated wooden arms. Its
// neighbour has a white head, long sleeves and ankles below an olive hem.
function dresses(k: Kit) {
  for (const olive of [false, true]) {
    const x = olive ? 5.344 : 4.472
    const fabric = olive ? '#827235' : '#1f2233'
    const arm = olive ? fabric : '#cea783'
    k.box(x, 0.108, 0, 0.437, 0.016, 0.361, chalk)
    if (olive) k.ball(x + 0.02, 1.809, 0, 0.096, 0.139, 0.105, chalk)
    else k.box(x, 0.357, 0, 0.022, 0.494, 0.022, brass)
    k.cyl(x, 1.66, 0, 0.065, 0.078, 0.149, chalk, 8)
    k.ball(x, 1.529, 0, 0.218, 0.113, 0.11, fabric)
    k.cyl(x, 1.353, 0, 0.188, 0.135, 0.359, fabric, 10)
    k.tri([x - 0.092, 1.613, 0.084], [x, 1.425, 0.192], [x + 0.092, 1.613, 0.084], chalk)
    k.cyl(x, 0.786, 0, 0.142, 0.269, 0.831, fabric, 12)
    for (const s of [-1, 1]) {
      if (olive) {
        k.box(x + s * 0.131, 0.292, 0, 0.072, 0.27, 0.079, chalk)
        k.ball(x + s * 0.133, 0.163, 0.044, 0.062, 0.053, 0.114, '#6b4332')
      }
      const r = olive ? 0.066 : 0.04
      k.rod(x + s * 0.184, 1.54, 0, x + s * 0.24, 1.227, 0, r, arm, 7)
      k.rod(x + s * 0.24, 1.237, 0, x + s * 0.262, 0.955, 0.062, r * 0.9, arm, 7)
      k.ball(x + s * 0.269, 0.916, 0.064, 0.038, 0.067, 0.036, olive ? chalk : arm)
    }
    if (!olive) {
      k.rod(x + 0.155, 1.597, 0.108, x - 0.113, 1.11, 0.188, 0.009, brass, 5)
      k.box(x - 0.124, 1.049, 0.189, 0.136, 0.186, 0.063, '#989337')
    }
  }
}

// Match the splay of the party wall at No 29, which runs 1.44 m into
// the shop over the first 7.42 m of its depth.
export function jigsaw(k: Kit) {
  const depth = 7.18,
    skew = 0.194
  const left = 0.29,
    end = left + depth * skew,
    right = 9.006
  const front: Point = [left, 3.534, 0.03]
  sheet(k, [right, 3.534, 0.03], front, [end, 3.534, -depth], [right, 3.534, -depth], plaster, 0.82, 0.41)
  const board = (right - left) / 47
  // Lay the oak boards along the room, trimming the first few to the splay.
  for (let i = 0; i < 47; i++) {
    const x = left + i * board
    const run = Math.min(depth, (x + board - left) / skew)
    k.box(
      x + board / 2,
      0.037,
      -run / 2,
      board,
      0.126,
      run,
      'weatheredOak:' + ['#815b41', '#947057', '#89674f', '#815e45', '#8a6547'][i % 5]
    )
  }
  k.box((end + right) / 2, 1.797, -depth, right - end + 0.14, 3.524, 0.127, '#735c50')
  k.box(6.376, 1.8, -depth + 0.077, 2.1, 3.012, 0.041, '#99713c')
  k.box(4.94, 1.818, -4.491, 0.482, 3.496, 0.472, chalk)
  k.box(4.94, 0.199, -4.491, 0.522, 0.198, 0.504, plaster)
  k.box(4.94, 3.344, -4.491, 0.616, 0.22, 0.604, 'paintedStock:#bdae99')
  k.at(left, 0, 0, Math.atan2(1, skew), () => {
    side(k, Math.hypot(depth, end - left))
    cabinet(k, 1.246)
    rack(k, 2.877, 13, 4)
    cabinet(k, 4.429)
    rack(k, 5.945, 11, 0)
  })
  k.at(right, 0, -depth, -Math.PI / 2, () => {
    side(k, depth)
    rack(k, 1.496, 13, 2)
    cabinet(k, 3.27)
    rack(k, 5.03, 14, 3)
  })
  k.at(3.229, 0, -7.111, 0, () => rack(k, 0, 14, 1))
  k.at(6.376, 0, -7.072, 0, () => rack(k, 0, 12, 3))
  // A short angled rail behind the bags leaves both doorways clear and
  // a sightline along its right side to the olive dress and the far wall.
  k.at(4.226, 0, -2.19, -0.26, () => rack(k, 0, 7, 0))
  k.at(2.063, 0, -2.544, Math.atan2(1, skew), () => counter(k))
  k.at(0, 0, -3.857, 0, () => dresses(k))
  // The pale folded-clothes table to the right of the two mannequins.
  for (const z of [-3.166, -4.553])
    for (const x of [6.786, 7.488]) k.box(x, 0.512, z, 0.061, 0.824, 0.061, brass)
  k.box(7.137, 0.938, -3.859, 0.958, 0.059, 1.716, 'honedStone:#b4977d')
  handbag(k, 7.101, 0.969, -4.434, '#463443')
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3 + (i % 2); j++)
      k.box(
        6.925 + (i % 2) * 0.401,
        0.991 + j * 0.047,
        -3.35 - Math.floor(i / 2) * 0.492,
        0.341,
        0.047,
        0.356,
        shirts[4 - i],
        0,
        (j - i) * 0.029
      )
  k.box(3.368, 0.106, -5.416, 1.789, 0.012, 2.045, '#74604c')
  for (const z of [-1.674, -4.49, -6.585]) {
    const l = left - z * skew
    k.box((l + right) / 2, 3.431, z, right - l, 0.225, 0.192, chalk)
    k.box(3.57, 3.52, z + 0.707, 2.412, 0.047, 1.035, 'glass:#879ab4')
    for (let i = -2; i <= 2; i++)
      k.box(3.57 + i * 0.608, 3.478, z + 0.707, i === 0 ? 0.097 : 0.047, 0.081, 1.092, chalk)
    for (const s of [-1, 1]) k.box(3.57, 3.478, z + 0.707 + s * 0.523, 2.485, 0.083, 0.067, chalk)
    for (const x of [2.457, 7.885]) k.box(x, 3.184, z, 0.013, 0.279, 0.013, dark)
    k.box(5.171, 3.051, z, 5.946, 0.041, 0.058, chalk)
    for (const x of [2.32, 3.848, 5.925, 7.959]) {
      const tilt = x < 5 ? -0.4 : 0.4
      k.cyl(x, 2.964, z, 0.068, 0.068, 0.165, chalk, 8, 0, 0, tilt)
      k.cyl(x + 0.084 * Math.sin(tilt), 2.884, z, 0.059, 0.059, 0.013, 'light:#fff0d5', 8, 0, 0, tilt)
    }
  }
}

function side(k: Kit, w: number) {
  k.box(w / 2, 1.797, 0, w + 0.05, 3.524, 0.103, plaster)
  k.box(w / 2, 3.218, 0.036, w, 0.634, 0.048, 'paintedStock:#908278')
  k.box(w / 2, 0.184, 0.037, w, 0.168, 0.069, chalk)
}
