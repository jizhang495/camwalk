import { panel, sheet, stroke, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'

const brass = 'metal:#575449',
  milk = '!#dad5b2',
  lettuce = '!#68922d'

// The three small kana (わさび) above the lettering. Use pen strokes in
// local sign coordinates so this still reads on devices without Japanese fonts.
const kana = [
  [0.28, 0.94, 0.22, 0.08],
  [
    0.04, 0.61, 0.35, 0.68, 0.04, 0.23, 0.37, 0.56, 0.57, 0.7, 0.77, 0.71, 0.9, 0.57, 0.9, 0.35, 0.75, 0.19,
    0.51, 0.13,
  ],
  [1.28, 0.66, 1.73, 0.69, 2.1, 0.81],
  [1.63, 0.97, 1.94, 0.39, 1.63, 0.47, 1.39, 0.43, 1.31, 0.29, 1.4, 0.16, 1.59, 0.09, 1.87, 0.1],
  [
    2.42, 0.75, 2.73, 0.82, 2.54, 0.57, 2.52, 0.31, 2.63, 0.15, 2.82, 0.11, 3.01, 0.22, 3.06, 0.45, 3, 0.8,
    3.13, 0.56, 3.28, 0.45,
  ],
  [3.1, 0.92, 3.19, 0.79],
  [3.23, 0.99, 3.32, 0.86],
]

function lettering(k: Kit, x: number, y: number, z: number, width: number, door: boolean) {
  const h = (door ? 0.392 : 0.348) * width
  const colour = door ? '#bbd6c9' : '#ffedb8'
  const style = {
    font: '"Times New Roman",serif',
    weight: 600,
    border: false,
    raised: true,
    pixelsPerMetre: 420,
  }
  k.sign(x, y, z, width, h, 'wasabi', 'transparent', colour, 0, { ...style, height: 1.31 })
  k.sign(x, y - h * 0.705, z, width, h * 0.476, 'sushi & bento', 'transparent', '#f6d790', 0, {
    ...style,
    height: 1.07,
    tracking: 0.045,
  })
  const a = x - 0.46 * width,
    b = y + h * 0.502,
    s = h * 0.445
  for (const line of kana)
    for (let j = 2; j < line.length; j += 2)
      stroke(
        k,
        a + s * line[j - 2],
        b + s * line[j - 1],
        a + s * line[j],
        b + s * line[j + 1],
        z,
        s * 0.104,
        colour
      )
}

// The illuminated ring is open in the middle. The ceiling lights show
// through the space around the three rice rolls when one walks past.
function roundel(k: Kit, x: number, y: number) {
  const jade = '#253637'
  const ring = (i: number, r: number, z: number): Point => {
    const a = (i * Math.PI) / 16
    return [x + Math.cos(a) * r, y + Math.sin(a) * r, z]
  }
  for (let i = 0; i < 32; i++) {
    const a = i + 1
    sheet(k, ring(i, 0.738, 0.261), ring(i, 0.918, 0.261), ring(a, 0.918, 0.261), ring(a, 0.738, 0.261), jade)
    sheet(
      k,
      ring(i, 0.754, 0.274),
      ring(i, 0.851, 0.274),
      ring(a, 0.851, 0.274),
      ring(a, 0.754, 0.274),
      '!#93bcb7'
    )
    sheet(k, ring(i, 0.918, 0.26), ring(i, 0.918, 0.199), ring(a, 0.918, 0.199), ring(a, 0.918, 0.26), jade)
  }
  k.cyl(x, y + 0.242, 0.23, 0.31, 0.31, 0.025, '#15292a', 16, Math.PI / 2)
  for (const [dx, dy] of [
    [-0.271, 0.317],
    [0.094, 0.474],
    [0.043, -0.009],
  ]) {
    k.cyl(x + dx, y + dy, 0.259, 0.212, 0.212, 0.024, '#15292a', 12, Math.PI / 2)
    k.cyl(x + dx, y + dy, 0.278, 0.158, 0.158, 0.013, '!#c2d4c7', 12, Math.PI / 2)
    k.cyl(x + dx, y + dy, 0.292, 0.073, 0.073, 0.013, '#774238', 12, Math.PI / 2)
  }
  k.sign(x, y - 0.346, 0.285, 0.821, 0.26, 'wasabi', 'transparent', '#cfe1ce', 0, {
    font: '"Times New Roman",serif',
    height: 1.26,
    raised: true,
    pixelsPerMetre: 420,
  })
  for (let i = -2; i <= 2; i++) panel(k, x + i * 0.139, y - 0.532, 0.279, 0.081, 0.054, '#c4a25a')
}

function grille(k: Kit, x: number, y: number, z: number) {
  for (let j = -3; j <= 3; j++)
    for (let i = -6; i <= 6; i++)
      panel(k, x + i * 0.094, y + j * 0.096, z, 0.049, 0.047, lettuce, 0.866 - Math.abs(i) * 0.094)
}

// Only the shallow shelves visible through the entry. A few stacks of
// cartons, bottles and the polished shelf edges pick up the strip lights.
function serviceCase(k: Kit, w: number) {
  const packs = ['#a1a06e', '#af854c', '#bbb499', '#71885b', '#8e6045', '#dfca8d']
  for (let i = 0; i < 3; i++) {
    const x = w * (0.181 + 0.319 * i)
    panel(k, x, 0.827, 0.118, w * 0.312, 1.42, 'glass:#535945', 0.41, 0.93)
    for (const y of [0.478, 0.878, 1.289]) {
      k.box(x, y, 0.174, w * 0.312, 0.024, 0.124, brass)
      panel(k, x, y - 0.018, 0.227, w * 0.301, 0.015, '!#b7a470')
      for (let j = -1; j <= 1; j++) {
        const u = x + 0.154 * j
        const code = Math.round(4 * y) + i * 3 + j
        const h = 0.127 + 0.027 * (code % 4)
        const bottle = code % 5 === 2
        const tint = packs[code % packs.length]
        k.box(u, y + 0.014 + h / 2, 0.176, bottle ? 0.085 : 0.133, h, 0.079, tint)
        if (bottle) k.box(u, y + h + 0.055, 0.176, 0.039, 0.082, 0.047, '#385235')
        panel(k, u, y + h * 0.6, 0.223, 0.07, 0.055, '#f1e3c2')
      }
    }
    k.box(x - w * 0.1595, 0.83, 0.145, 0.026, 1.613, 0.156, brass)
  }
}

// The source shows suspended pendants in front of a lit service bar,
// a suspended menu and a backlit perforated fascia. The short Petty Cury
// return is seen almost edge-on. Continue the fittings there by estimate.
export function wasabiDisplay(k: Kit, w: number, entry: boolean, sidney: boolean) {
  panel(k, w / 2, 2.712, 0.053, w, 2.075, '!#514a37', 0.51, 0.94)
  if (entry) {
    panel(k, w / 2, 1.24, 0.071, w, 2.48, '!#35372c', 0.42, 1.18)
    serviceCase(k, w)
    panel(k, w / 2, 2.132, 0.096, w * 0.82, 0.922, '#54502d')
    grille(k, w / 2, 2.147, 0.108)
    panel(k, w / 2, 1.656, 0.118, w * 0.843, 0.021, milk)
    k.box(w / 2, 3.067, 0.166, w * 0.847, 1.126, 0.066, 'glass:#3a4839')
    for (const u of [0.088, 0.912]) k.box(w * u, 3.064, 0.158, 0.027, 1.344, 0.143, brass)
    lettering(k, w / 2, 3.061, 0.292, 1.423, true)
    return
  }
  for (const u of [0.074, 0.326, 0.555, 0.812]) {
    const x = u * w
    stroke(k, x, 3.109, x + 0.448, 3.631, 0.061, 0.099, '#3c382a')
    stroke(k, x + 0.021, 3.106, x + 0.472, 3.631, 0.066, 0.021, '#94856d')
  }
  panel(k, w / 2, 3.032, 0.069, w, 0.043, '#3b3527')
  for (let j = 0; j < 3; j++) {
    const y = [2.265, 2.472, 2.913][j]
    panel(k, w * 0.307, y, 0.078, w * 0.531, 0.018, milk)
    stroke(k, w * 0.573, y, w * 0.985, y + 0.295, 0.08, 0.018, milk)
  }
  if (sidney) {
    k.box(w * 0.183, 2.186, 0.1, w * 0.354, 1.038, 0.081, '#686638')
    panel(k, w * 0.183, 2.671, 0.148, w * 0.352, 0.032, lettuce, 0.42)
    panel(k, w * 0.36, 2.186, 0.148, 0.027, 1.024, lettuce, 0.42)
    grille(k, w * 0.285, 2.189, 0.15)
    lettering(k, 1.016, 2.197, 0.166, 1.331, false)
    for (const u of [0.693, 0.788]) panel(k, w * u, 3.096, 0.121, 0.018, 1.273, brass)
    k.box(w * 0.735, 2.289, 0.104, 1.783, 0.576, 0.092, '#232822', 0, 0, 0.091)
    k.box(w * 0.735, 2.289, 0.152, 1.696, 0.516, 0.009, 'glass:#293832', 0, 0, 0.091)
    roundel(k, w * 0.91, 2.841)
  }
  const lamps = sidney ? [0.216, 0.307, 0.393, 0.517, 0.595] : [0.183, 0.425, 0.693, 0.82]
  for (const u of lamps) {
    const x = u * w
    panel(k, x, 3.031, 0.208, 0.012, 1.479, brass)
    k.cyl(x, 2.241, 0.208, 0.042, 0.071, 0.163, '#e4e6de', 8)
    k.cyl(x, 2.144, 0.208, 0.081, 0.081, 0.031, milk, 8)
  }
}
