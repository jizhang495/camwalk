import type { Kit } from '../kit'
import { curtains } from './clareHallParts'
import { coat } from './homeFinish'
import { panel } from './hughesHall'
import { sheet, type P3 } from './placeParts'
import { glass, lead } from './wolfsonParts'
import { glass as pane, hole, pierced } from './wychfieldParts'

const timber = 'matte:#342b25'
const iron = 'metal:#342e29'
const red = coat('brick:#a5623d:#9d7856:0.79')
export const wall = red.tint

// The old drawing room and loggia survive in part in the Karen Spärck
// Jones Room. Public descriptions mention panels, newspapers and books.
// Locations of the chairs, lamps and reading tables are illustrative.
function readingRoom(k: Kit, warm: boolean) {
  const oak = 'wood:#825432'
  const cloth = warm ? '#7d4338' : '#316367'
  k.box(0, 1.5, -3.916, 3.14, 3.05, 0.1, oak)
  k.box(0, 3, -2, 3.18, 0.15, 3.92, '#bba98f')
  k.box(0, 0.08, -2, 3.12, 0.16, 3.87, '#705243')
  for (const side of [-1, 1]) {
    k.box(side * 1.533, 1.51, -2, 0.104, 3.03, 3.89, oak)
    k.box(side * 1.464, 1.21, -2, 0.07, 0.094, 3.87, '#a2724d')
  }
  for (let i = -2; i <= 2; i++) k.box(i * 0.646, 1.5, -3.848, 0.077, 3.02, 0.067, '#966744')
  for (const y of [1.19, 2.56]) k.box(0, y, -3.85, 3.07, 0.096, 0.073, '#996945')
  for (const side of [-1, 1]) {
    const x = side * 0.62
    k.box(x, 0.69, -2.46, 0.803, 1.035, 0.174, cloth, 0.08)
    k.box(x, 0.462, -2.112, 0.811, 0.441, 0.689, cloth)
    for (const s of [-1, 1]) k.box(x + s * 0.394, 0.586, -2.147, 0.128, 0.578, 0.793, cloth)
  }
  k.box(0, 0.833, -1.28, 1.854, 0.083, 0.821, oak)
  for (const s of [-1, 1]) k.box(s * 0.817, 0.441, -1.28, 0.094, 0.74, 0.61, oak)
  k.box(-0.488, 0.911, -1.187, 0.476, 0.065, 0.316, '#bfb9aa', 0, 0.16)
  k.box(-0.49, 0.949, -1.203, 0.46, 0.022, 0.283, '#d3cdbd', 0, 0.09)
  k.cyl(0.66, 1.136, -1.308, 0.024, 0.047, 0.532, 'metal:#a67943', 7)
  k.cyl(0.66, 1.463, -1.308, 0.137, 0.223, 0.229, '#debd83', 9)
  if (warm) {
    k.box(-0.461, 1.919, -3.791, 1.341, 0.934, 0.082, '#ac8857')
    k.box(-0.461, 1.919, -3.748, 1.201, 0.806, 0.033, '#d8bf91')
    k.box(-0.461, 1.919, -3.726, 1.045, 0.661, 0.018, '#646f62')
  } else {
    const covers = ['#304051', '#a98c5f', '#445e53', '#893827', '#c0b198']
    for (const y of [1.282, 1.684]) {
      k.box(0, y, -3.685, 2.5, 0.083, 0.32, oak)
      for (let i = 0; i < 16; i++) {
        const h = 0.242 + 0.026 * ((3 * i) % 4)
        k.box(
          -1.097 + i * 0.112,
          y + 0.037 + h / 2,
          -3.698,
          0.105,
          h,
          0.224,
          covers[(i + Math.floor(y * 5)) % 5]
        )
      }
    }
  }
}

function leading(k: Kit, x: number, y: number, z: number, w: number, h: number, lights: number) {
  const left = x - w / 2,
    top = y + h
  const rows = Math.max(3, Math.round(h / 0.199))
  for (let i = 1; i < rows; i++) {
    const v = y + (i * h) / rows
    panel(k, left, left + w, v - 0.006, v + 0.006, z, iron)
  }
  for (let i = 0; i < lights; i++) {
    const a = left + ((i + 0.5) * w) / lights
    panel(k, a - 0.006, a + 0.006, y, top, z, iron)
  }
}

// Dark timber mullions in the gables and in the timber oriel.
export function mullioned(k: Kit, x: number, y: number, w: number, h: number, n: number, transom = false) {
  k.box(x, y + h / 2, 0.03, w + 0.139, h + 0.127, 0.09, timber)
  for (let i = 0; i < n; i++) {
    const l = x - w / 2 + (i * w) / n
    panel(k, l + 0.035, l + w / n - 0.035, y, y + (transom ? h * 0.62 : h), 0.08, glass)
    if (transom) panel(k, l + 0.035, l + w / n - 0.035, y + h * 0.62 + 0.07, y + h, 0.08, glass)
  }
  leading(k, x, y, 0.087, w, h, n)
  k.box(x, y - 0.097, 0.076, w + 0.249, 0.089, 0.167, timber)
}

// Garden windows looking into the ground-floor common rooms.
export function commonRoom(k: Kit, l: number, r: number, x: number, wide: number, warm: boolean) {
  const h = hole(x, wide, 0.974, 1.715)
  pierced(k, [l, r], [-0.35, 5], [h], wall, 0.123)
  pane(k, h, -0.123, { lights: 4, bars: [0.684], frame: timber, bar: 0.083, tint: 'plateGlass:#859393' })
  leading(k, x, h.y, -0.107, wide, h.Y - h.y, 4)
  k.box(x, h.y - 0.05, 0, wide + 0.16, 0.109, 0.363, timber)
  curtains(k, h, 0.168, warm ? ['#865f4f', '#654038'] : ['#7c886e', '#5a614f'])
  k.at(x, 0, 0, 0, () => readingRoom(k, warm))
}

export function ornament(k: Kit, x: number, y: number) {
  k.box(x, y, 0.045, 0.32, 0.32, 0.108, '#9f5533', 0, 0, Math.PI / 4)
  k.box(x, y, 0.11, 0.227, 0.227, 0.063, '#bc7953', 0, 0, Math.PI / 4)
  k.box(x, y, 0.139, 0.109, 0.109, 0.041, '#4b352b', 0, 0, Math.PI / 4)
}

// The long shallow panel immediately below the west gable lights.
export function panelledBand(k: Kit, x: number, y: number) {
  k.box(x, y, 0.036, 2.372, 0.586, 0.087, '#9e5733')
  for (const s of [-1, 1]) {
    k.box(x, y + 0.284 * s, 0.091, 2.492, 0.075, 0.093, '#bb7650')
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        b = ((i + 1) * Math.PI) / 4
      k.rod(
        x + s * (0.457 + 0.42 * Math.cos(a)),
        y + 0.196 * Math.sin(a),
        0.092,
        x + s * (0.457 + 0.42 * Math.cos(b)),
        y + 0.196 * Math.sin(b),
        0.092,
        0.027,
        '#b8714b',
        4
      )
    }
  }
}

// Brick arch with a fanlight in the garden and above the northern entrance.
export function archHead(k: Kit, x: number, y: number, r: number, finish: string) {
  const pt = (i: number, radius: number, z: number): P3 => [
    x + radius * Math.cos((i * Math.PI) / 16),
    y + radius * Math.sin((i * Math.PI) / 16),
    z,
  ]
  for (let i = 0; i < 16; i++) {
    const a = pt(i, r, 0.131),
      b = pt(i + 1, r, 0.131)
    sheet(k, [a, pt(i, r + 0.213, 0.131), pt(i + 1, r + 0.213, 0.131), b], finish)
    sheet(k, [a, b, pt(i + 1, r, 0.04), pt(i, r, 0.04)], finish)
    k.rod(...a, ...pt(i, r + 0.21, 0.131), 0.008, '#c1a182', 4)
  }
  k.box(x, y, 0.091, 2 * r, 0.068, 0.075, timber)
  for (const f of [-0.65, -0.32, 0, 0.32, 0.65]) {
    const high = r * Math.sqrt(1 - f * f)
    k.box(x + r * f, y + high / 2, 0.067, 0.037, high, 0.048, timber)
  }
}

export function dormer(k: Kit, x: number, wide: number, mid: boolean) {
  const y = mid ? 7.232 : 6.815,
    h = mid ? 0.783 : 0.652
  k.at(x, y, mid ? -1.637 : -1.297, 0, () => {
    k.box(0, h / 2, -0.72, wide + 0.161, h + 0.185, 1.46, timber)
    k.box(0, -0.115, -0.173, wide + 0.215, 0.222, 0.48, lead)
    k.box(0, -0.063, 0.048, wide + 0.255, 0.091, 0.188, lead)
    for (let i = 0; i < (mid ? 3 : 2); i++) {
      const w = wide / (mid ? 3 : 2),
        left = -wide / 2 + i * w
      panel(k, left + 0.026, left + w - 0.026, 0, h, 0.023, '#d5cfc7')
      panel(
        k,
        left + 0.081,
        left + w - 0.081,
        0.044,
        h - 0.044,
        0.031,
        i === 1 ? 'glass:#66737d' : 'glass:#3c3939'
      )
    }
    k.box(0, h + 0.191, -0.58, wide + 0.393, 0.129, 1.658, lead, 0.175)
    k.box(0, h + 0.058, 0.171, wide + 0.382, 0.073, 0.114, '#554638')
  })
}

// The woody stems train out past the pipes and below the gable lights.
export function gardenVine(k: Kit) {
  const bark = '#67543b'
  for (const [u, v, sign] of [
    [7.005, 6.755, -1],
    [14.161, 14.403, 1],
  ]) {
    k.rod(u, 0, -0.175, v, 1.067, 0.059, 0.068, bark, 5)
    k.rod(v, 1.067, 0.059, v + sign * 0.287, 2.597, 0.153, 0.043, bark, 5)
    let x = v + sign * 0.287,
      y = 2.597
    for (let i = 1; i <= 9; i++) {
      const end = x + sign * 0.487,
        h = 2.931 + 0.119 * Math.sin(1.22 * i)
      k.rod(x, y, 0.153, end, h, 0.153, 0.021, bark, 4)
      if (i % 2) k.rod(x, y, 0.153, end, h + 0.367, 0.169, 0.013, bark, 4)
      x = end
      y = h
    }
  }
}
