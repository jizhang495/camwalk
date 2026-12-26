import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// Name boards, small signs and goods of the shops at the Beehive Centre, drawn as plain shapes and
// letters. A name stands on a board only where a dated photograph shows it.
export type Look = {
  sign: 'plain' | 'carpets' | 'dreams' | 'tapi' | 'craft' | 'pets'
  /** Frame of the big board, ground of the small ones and of the band over the doors. */
  edge: string
  blade: string
  name: string
  /** Colour behind the top row of the shop windows. */
  band?: string
  /** Boards instead of glass over the entrance. */
  dark?: string
  floor: string
  wall: string
  goods: 'rolls' | 'beds' | 'racks' | 'mats'
}
const sans = 'Arial,Helvetica,sans-serif',
  heavy = '"Arial Black","Archivo Black",Impact,sans-serif'

type Style = { font?: string; weight?: number; height?: number; tracking?: number }
/** Letters on their own ground, w metres wide at most. */
function word(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  ground: string,
  ink: string,
  style: Style = {}
) {
  k.sign(x, y, 0.012, w, h, text, ground, ink, 0, {
    font: sans,
    weight: 700,
    height: 0.8,
    border: false,
    ...style,
  })
}
const field = (k: Kit, x: number, y: number, w: number, h: number, tint: string, z = 0) =>
  k.box(x, y, z, w, h, 0.012, tint)

/** A flat disc, cut off at a level line. */
function disc(k: Kit, x: number, y: number, r: number, foot: number, tint: string, z: number) {
  const ring = Array.from({ length: 18 }, (_, i): Vec2 => {
    const a = (i * Math.PI) / 9
    return [x + r * Math.cos(a), Math.max(foot, y + r * Math.sin(a))]
  })
  for (let i = 2; i < ring.length; i++) k.tri([...ring[0], z], [...ring[i - 1], z], [...ring[i], z], tint)
}

/** A thin curved stroke, w wide in its middle. */
function swoosh(k: Kit, x: number, y: number, long: number, dip: number, w: number, tint: string, z: number) {
  const n = 12
  const at = (i: number, side: number): [number, number, number] => {
    const t = i / n
    return [
      x + long * (t - 0.5),
      y - dip * Math.sin(Math.PI * t ** 0.8) + dip * 0.5 * t + side * w * Math.sin(Math.PI * t),
      z,
    ]
  }
  for (let i = 0; i < n; i++) {
    k.tri(at(i, -1), at(i + 1, -1), at(i + 1, 1), tint)
    k.tri(at(i, -1), at(i + 1, 1), at(i, 1), tint)
  }
}

const scallops = ['#2fa79b', '#8f9a35', '#d8602f', '#c42f35', '#6b3a96', '#5a2f8e', '#2f9ad0', '#4fa85a', '#d29a35', '#c0303a'] // prettier-ignore
const blue = '#2b2a90'

function carpets(k: Kit, w: number, h: number, small: boolean) {
  const foot = -h / 2,
    step = w / (small ? 6 : 10)
  field(k, 0, 0, w, h, blue)
  field(k, 0, foot + h * 0.12, w, h * 0.24, '#f0efe9', 0.004)
  for (let i = 0; i < (small ? 6 : 10); i++)
    disc(
      k,
      foot * 0 + step * (i + 0.5) - w / 2,
      foot + step * 0.28,
      step * 0.54,
      foot,
      scallops[(i * (small ? 7 : 1)) % 10],
      0.013 + (i % 2) * 0.003
    )
  const yellow = '#f1e92f'
  if (small) {
    word(k, -w * 0.08, h * 0.31, w * 0.74, h * 0.22, 'CARPETS', blue, yellow, { font: heavy, weight: 900 })
    word(k, -w * 0.24, h * 0.03, w * 0.2, h * 0.3, '4', blue, '#ea3038', { font: heavy, weight: 900 })
    word(k, w * 0.08, h * 0.03, w * 0.42, h * 0.22, 'LESS', blue, yellow, { font: heavy, weight: 900 })
    return
  }
  word(k, 0.35, h * 0.27, 4.5, 0.98, 'CARPETS', blue, yellow, { font: heavy, weight: 900 })
  word(k, -0.72, -h * 0.07, 1.05, 1.3, '4', blue, '#ea3038', { font: heavy, weight: 900, height: 0.92 })
  word(k, 1.18, -h * 0.05, 2.55, 0.94, 'LESS', blue, yellow, { font: heavy, weight: 900 })
  // The figure beside the name: a rolled carpet, drawn as two ovals.
  const x = w * 0.355
  for (const [dx, r, tint, z] of [
    [0.1, 0.36, '#f4f3ef', 0.02],
    [-0.12, 0.27, '#5248b4', 0.026],
    [-0.16, 0.17, '#8d86d6', 0.031],
  ] as const) {
    const ring = Array.from({ length: 16 }, (_, i): [number, number, number] => {
      const a = (i * Math.PI) / 8
      return [x + dx + r * Math.cos(a), 0.12 + 3.1 * r * Math.sin(a) * (r > 0.3 ? 0.98 : 1.18), z]
    })
    for (let i = 2; i < ring.length; i++) k.tri(ring[0], ring[i - 1], ring[i], tint)
  }
}

function dreams(k: Kit, w: number, h: number, small: boolean) {
  const paper = '#e9ebf0',
    navy = '#2b3270'
  field(k, 0, 0, w, h, paper)
  field(k, 0, -h * 0.43, w, h * 0.14, small ? '#2a2358' : '#34488f', 0.004)
  word(k, 0, h * 0.13, w * 0.84, h * (small ? 0.36 : 0.56), 'Dreams', paper, navy, {
    font: 'Georgia,"Times New Roman",serif',
    height: 0.92,
  })
  swoosh(k, 0, -h * (small ? 0.13 : 0.17), w * 0.72, h * 0.09, h * 0.022, '#e8a3b4', 0.02)
}

function tapi(k: Kit, w: number, h: number, small: boolean) {
  const ground = '#2a4350'
  field(k, 0, 0, w, h, ground)
  const y = small ? h * 0.05 : h * 0.2
  word(
    k,
    0,
    y,
    small ? w * 0.72 : 3.3,
    small ? h * 0.42 : 1.35,
    'Tapi',
    ground,
    small ? '#e4e6e4' : '#e9d9bd',
    { weight: 500, height: 0.86 }
  )
  if (small)
    return word(k, 0, -h * 0.32, w * 0.7, h * 0.09, 'CARPETS & FLOORS', ground, '#cfd6d6', { weight: 400 })
  word(k, 0, -h * 0.24, 3.9, 1.25, 'carpets', ground, '#dfa14d', { weight: 400, height: 0.8 })
}

function craft(k: Kit, w: number, h: number, small: boolean) {
  const ground = '#4c1b31',
    pale = '#dccbd0',
    pink = '#ee4b5f'
  field(k, 0, 0, w, h, ground)
  if (small) {
    word(k, 0, h * 0.16, w * 0.8, h * 0.3, 'hobby', ground, pale, { height: 0.72 })
    word(k, 0, -h * 0.14, w * 0.8, h * 0.3, 'craft', ground, pink, { height: 0.72 })
    return
  }
  word(k, -w * 0.205, 0.02, w * 0.42, 1.5, 'hobby', ground, pale, { height: 0.8 })
  word(k, w * 0.205, 0.02, w * 0.38, 1.5, 'craft', ground, pink, { height: 0.8 })
  // A stitched line runs round the edge.
  const n = Math.round(w / 0.42),
    m = Math.round(h / 0.42)
  for (const s of [-1, 1]) {
    for (let i = 0; i < n; i++)
      field(k, (w * (i + 0.5)) / n - w / 2, s * (h / 2 - 0.12), 0.24, 0.03, pink, 0.004)
    for (let i = 1; i < m; i++)
      field(k, s * (w / 2 - 0.12), (h * (i + 0.5)) / m - h / 2, 0.03, 0.24, pink, 0.004)
  }
}

function pets(k: Kit, w: number, h: number, small: boolean) {
  const green = '#1d9b57',
    deep = '#113f37'
  field(k, 0, 0, w, h, green)
  if (small) {
    word(k, 0, h * 0.17, w * 0.8, h * 0.36, 'pets', green, '#f0f2ee', { height: 0.72 })
    word(k, 0, -h * 0.12, w * 0.8, h * 0.24, 'at home', green, deep, { height: 0.72 })
    return
  }
  field(k, 0, -h * 0.355, w, h * 0.29, deep, 0.004)
  word(k, -w * 0.27, h * 0.15, w * 0.35, 1.5, 'pets', green, '#f0f2ee', { height: 0.82 })
  word(k, w * 0.19, h * 0.15, w * 0.54, 1.5, 'at home', green, deep, { height: 0.82 })
  word(k, 0, -h * 0.355, w * 0.92, 0.52, 'pet shop | vet surgery | pet grooming', deep, '#e8ece8', {
    height: 0.72,
  })
}

/** The wide board of 2a. Its panels are read from a photograph taken at night, on which no name can be read. */
function plain(k: Kit, w: number, h: number, small: boolean) {
  field(k, 0, 0, w, h, '#3d434d')
  if (small) return
  field(k, -w * 0.29, 0, w * 0.2, h * 0.86, '#e6e8e6', 0.006)
  field(k, w * 0.205, 0, w * 0.55, h * 0.9, '#7f2fb4', 0.006)
}

const arts = { carpets, dreams, tapi, craft, pets, plain }
export const boardArt = (k: Kit, w: number, h: number, look: Look) => arts[look.sign](k, w, h, false)
export const bladeArt = (k: Kit, w: number, h: number, look: Look) => arts[look.sign](k, w, h, true)

/** What stands on the band over the doors and, at Tapi, on the boards above it. */
export function doorArt(k: Kit, x: number, z: number, w: number, look: Look) {
  k.at(x, 3.35, z, 0, () => {
    if (look.sign === 'carpets' || look.sign === 'pets')
      word(k, 0, 0, w * 0.36, 0.56, 'welcome', look.name, '#e9ebe9', { weight: 500 })
    if (look.sign === 'dreams')
      word(k, 0, 0, w * 0.86, 0.62, 'The Bed Specialist', look.name, '#33364f', { height: 0.62 })
    if (look.sign === 'craft') word(k, w * 0.02, 0, w * 0.3, 0.5, 'hobbycraft', look.name, '#dccbd0')
    if (look.sign === 'tapi') {
      word(k, 0, 0.02, w * 0.84, 0.5, 'CARPETS & FLOORS', look.name, '#eef0ee', { weight: 500 })
      k.at(0, 0, -0.1, 0, () =>
        word(k, 0, 1.38, w * 0.5, 1.1, 'Tapi', look.dark!.split(':').pop()!, '#a9b2b6', { weight: 500 })
      )
    }
  })
}

const rugs = ['#9b8f7f', '#6f7780', '#b6a68c', '#84705e', '#a7a9a8', '#5f6a63', '#c1b39c', '#7b6f78']
const packs = ['#c9573f', '#3f7fa8', '#e2b84a', '#5d9a5b', '#d9d6cc', '#8a5a94', '#d98a3c', '#4a5a78']

/** Goods seen through the windows, in one or two rows. */
export function stock(k: Kit, a: number, b: number, back: number, look: Look) {
  const n = Math.floor((b - a - 1) / 1.45)
  for (let i = 0; i < n; i++) {
    const x = a + 0.5 + ((b - a - 1) * (i + 0.5)) / n
    if (look.goods === 'rolls') {
      // Upright rolls along the back and sample stands before them.
      for (let j = 0; j < 3; j++)
        k.cyl(
          x + (j - 1) * 0.42,
          1.35 + (j % 2) * 0.16,
          back + 0.4,
          0.17,
          0.17,
          2.7 + (j % 2) * 0.32,
          rugs[(i * 3 + j) % 8],
          9
        )
      if (i % 2) {
        k.box(x, 0.45, -1.9, 1.05, 0.9, 0.62, '#d8d4c9')
        for (let j = 0; j < 4; j++)
          k.box(x - 0.39 + j * 0.26, 0.98, -1.86, 0.22, 0.3, 0.46, rugs[(i + j * 3) % 8], 0.5)
      }
    } else if (look.goods === 'beds') {
      if (i % 2) continue
      k.box(x, 0.24, -2.1, 1.5, 0.4, 2, '#8c8a92')
      k.box(x, 0.55, -2.1, 1.5, 0.24, 2, '#eceae5')
      k.box(x, 0.72, -2.85, 1.3, 0.14, 0.42, '#f6f5f1')
      k.box(x, 0.7, -3.16, 1.62, 1.36, 0.1, rugs[i % 8])
    } else if (look.goods === 'mats') {
      k.box(x, 0.12, -2.7, 1.38, 0.2, 2.6, packs[(i * 5) % 8])
    } else {
      // Racks across the shop with four shelves of goods.
      k.box(x, 1.05, back + 0.35, 1.36, 2.1, 0.1, '#e2e1dc')
      for (let j = 0; j < 4; j++) {
        k.box(x, 0.18 + j * 0.52, back + 0.55, 1.36, 0.035, 0.42, '#c9c9c4')
        for (let m = 0; m < 3; m++)
          k.box(
            x - 0.43 + m * 0.43,
            0.38 + j * 0.52,
            back + 0.54,
            0.38,
            0.34,
            0.3,
            packs[(i * 2 + j * 3 + m * 5) % 8]
          )
      }
      if (i % 2) k.box(x, 0.65, -2, 1.2, 1.3, 0.55, packs[(i * 3 + 1) % 8])
    }
  }
}
