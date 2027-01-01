import type { Vec2 } from '../../geo'
import { panel, stroke } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import { display, inside, plinths, rear, tray } from './fenGalleryPlan'

// Installation views towards the arched window and back to High Street.
// https://www.fendittongallery.com/exhibitions-1/objects-and-artworks
// The objects, prints and textiles below are invented for the changing show.
const paper = '#f8f5ef'
const oak = 'weatheredOak:#e2bf91'
const frame = '#393738'
const cream = '#f4eee2'
const turn = Math.PI / 2
type Grade = (x: number, z: number) => number

function boards(k: Kit) {
  terrain(k, () => {
    const wood = ['#c29669', '#c79a70', '#c19971', '#bf9261', '#c89e70']
    for (let j = 0; j < 39; j++) {
      const x = 5.513 + j * 0.179,
        end = Math.min(inside, x + 0.179)
      const back = x < 6.677 ? -4.4 : rear
      const front = x > 5.615 && x < 6.986 ? -0.009 : -0.225
      let v = front
      for (let i = 0; v > back; i++) {
        const z = Math.max(back, v - (i ? 3.311 : 1.073 + 0.712 * (j % 4)))
        k.convexGround(
          [
            [x, v],
            [end, v],
            [end, z],
            [x, z],
          ],
          0.035,
          wood[(i * 2 + j) % 5]
        )
        v = z
      }
    }
  })
}

function lighting(k: Kit) {
  k.box(9.111, 2.98, -3.7, 7.202, 0.252, 7.395, paper)
  k.box(9.106, 2.795, -3.791, 7.162, 0.123, 0.264, cream)
  k.box(12.449, 0.109, -3.694, 0.049, 0.212, 6.937, paper)
  for (const [l, r] of [
    [6.679, 8.82],
    [10.433, inside],
  ])
    k.box((l + r) / 2, 0.113, rear + 0.024, r - l, 0.219, 0.043, paper)
  // The hanging rail is flush to each wall. The inside loop carries
  // paired spotlights with the heads tilted towards the works.
  for (const x of [6.708, 7.493, 11.62, 12.423]) {
    const inner = x === 7.493 || x === 11.62
    k.box(x, 2.818, -3.72, 0.052, 0.068, inner ? 5.291 : 6.96, inner ? '#d6d7d2' : paper)
    if (!inner) continue
    for (const z of [-1.642, -3.181, -4.561, -5.831]) {
      k.box(x, 2.772, z, 0.085, 0.085, 0.227, '#d5d3ca')
      const s = x > 10 ? 1 : -1
      k.rod(x, 2.76, z, x + s * 0.098, 2.606, z - 0.046, 0.058, paper, 8)
      k.rod(x + s * 0.095, 2.611, z - 0.045, x + s * 0.107, 2.594, z - 0.049, 0.046, 'light:#fff5dc', 8)
    }
  }
  for (const z of [-1.087, -6.351]) k.box(9.558, 2.818, z, 4.076, 0.068, 0.057, '#d6d7d2')
}

function mounted(k: Kit, x: number, y: number, w: number, h: number, variant: number) {
  const mount = variant % 2 ? '#413231' : '#564d3e'
  k.box(x, y, 0.024, w, h, 0.047, mount)
  panel(k, x, y, 0.049, w - 0.031, h - 0.031, cream)
  k.box(x, y + h / 2, 0.057, w - 0.026, 0.009, 0.013, '#302b25')
  for (const s of [-1, 1]) {
    const u = x + w * s * 0.331
    stroke(k, u, y + h / 2, u, 2.789, 0.023, 0.004, '#b9b9b1')
  }
  // Vary the original studies across each group of frames.
  const m = w * 0.342,
    t = h * 0.341
  const blue = ['#326776', '#738c99', '#438e95', '#334e68']
  const umber = ['#a75435', '#d8aa50', '#c68d66', '#b75c48']
  panel(k, x, y, 0.051, 2 * m, 2 * t, variant % 2 ? '#c8c1ad' : '#d8d3ba')
  if (variant % 2) {
    panel(k, x, y + t * 0.411, 0.053, 2 * m, t * 1.178, blue[variant])
    k.cyl(x + m * 0.234, y + t * 0.476, 0.055, t * 0.273, t * 0.273, 0.003, umber[variant], 12, turn)
    for (let i = 0; i < 5; i++) {
      const v = y - (i + 0.681) * t * 0.188
      const u = x - m * (i % 2 ? 0.77 : 0.94)
      stroke(k, u, v, x + m * (0.408 + i * 0.121), v + t * 0.06, 0.058, 0.008, i < 3 ? paper : blue[variant])
    }
  } else {
    k.tri([x - m, y + t, 0.053], [x - m, y - t, 0.053], [x + m, y + t * 0.42, 0.053], blue[variant])
    k.tri(
      [x - m * 0.67, y - t, 0.055],
      [x + m, y - t, 0.055],
      [x + m * 0.61, y + t * 0.84, 0.055],
      umber[variant]
    )
    stroke(k, x - m * 0.65, y + t * 0.64, x + m * 0.6, y - t * 0.39, 0.058, 0.013, paper)
  }
  panel(k, x + w * 0.412, y - h * 0.603, 0.005, 0.075, 0.058, cream)
}

function exhibits(k: Kit) {
  k.at(inside, 0, 0, -turn, () => {
    mounted(k, -5.601, 1.79, 0.976, 0.778, 0)
    mounted(k, -4.43, 1.792, 0.521, 0.44, 1)
    mounted(k, -3.716, 1.789, 0.456, 0.616, 2)
    mounted(k, -1.594, 1.652, 0.736, 0.816, 3)
  })
  k.at(6.68, 0, 0, turn, () => {
    mounted(k, 5.189, 1.614, 0.879, 0.851, 1)
    mounted(k, 6.365, 1.543, 0.698, 0.872, 3)
  })
  k.at(5.513, 0, 0, turn, () => {
    mounted(k, 2.467, 1.578, 0.618, 0.72, 2)
    mounted(k, 3.506, 1.611, 0.659, 0.826, 0)
  })
  // A pair of woven panels suspended next to the big garden window.
  for (const [x, y, tint] of [
    [11.137, 1.415, '#b76546'],
    [11.632, 1.418, '#a03f2d'],
  ] as const) {
    k.box(x, 2.342, rear + 0.043, 0.436, 0.019, 0.064, oak)
    stroke(k, x, 2.358, x, 2.788, rear + 0.034, 0.006, '#c1bfb6')
    const bottom = 2 * y - 2.342
    panel(k, x, y, rear + 0.049, 0.377, 2 * (2.342 - y), tint)
    panel(k, x, bottom + 0.341, rear + 0.052, 0.377, 0.682, '#26413a')
    for (let i = 0; i < 9; i++) {
      const z = rear + 0.061
      panel(k, x, bottom + 0.599 + i * 0.043, z, 0.374, 0.041, i < 4 ? '#7e591e' : '#b5802c')
      stroke(k, x + (i - 4) * 0.041, bottom, x + (i - 4) * 0.043, bottom - 0.047, z, 0.009, '#27403a')
    }
  }
  k.at(0, 0, rear, 0, () => mounted(k, 7.773, 1.598, 0.873, 0.776, 1))
}

function bowl(k: Kit, x: number, y: number, z: number, r: number, h: number, tint: string) {
  k.cyl(x, y + h * 0.5, z, r, r * 0.447, h, tint, 12)
  k.cyl(x, y + h + 0.002, z, r * 0.82, r * 0.82, 0.005, '#554837', 12)
  k.cyl(x, y + h + 0.005, z, r * 0.742, r * 0.742, 0.004, tint, 12)
}

function vase(k: Kit, x: number, y: number, z: number, r: number, h: number, tint: string) {
  k.cyl(x, y + h * 0.305, z, r, r * 0.616, h * 0.61, tint, 10)
  k.cyl(x, y + h * 0.742, z, r * 0.412, r, h * 0.268, tint, 10)
  k.cyl(x, y + h * 0.935, z, r * 0.456, r * 0.392, h * 0.142, tint, 10)
  k.cyl(x, y + h * 1.013, z, r * 0.321, r * 0.321, 0.006, frame, 10)
}

function plinth(k: Kit, at: Vec2, grade: Grade, pebble: boolean) {
  const [x, z] = at,
    h = pebble ? 1.013 : 1.12
  k.at(x, grade(x, z), z, 0, () => {
    k.box(0, h * 0.5, 0, 0.452, h, 0.452, paper)
    if (pebble) {
      k.ball(0.024, h + 0.105, 0, 0.188, 0.106, 0.124, 'stone:#c6bca9')
      k.ball(-0.073, h + 0.202, 0.037, 0.08, 0.064, 0.094, '#b2aea4')
    } else bowl(k, 0, h, 0, 0.154, 0.111, '#b66923')
  })
}

function installations(k: Kit, grade: Grade) {
  const [x, z] = display
  k.at(x, grade(x, z), z, 0, () => {
    k.box(0, 0.415, 0, 0.949, 0.83, 1.631, oak)
    k.box(0, 0.859, 0, 1.055, 0.06, 1.781, 'honedStone:#ead2aa')
    for (const s of [-1, 1]) k.box(s * 0.466, 0.818, 0, 0.019, 0.022, 1.638, '#a98461')
    bowl(k, 0.18, 0.89, -0.47, 0.194, 0.157, '#222125')
    bowl(k, -0.147, 0.89, -0.554, 0.133, 0.059, '#9a9282')
    bowl(k, -0.192, 0.89, -0.259, 0.092, 0.089, frame)
    vase(k, -0.18, 0.89, 0.097, 0.084, 0.179, cream)
    vase(k, 0.019, 0.89, 0.121, 0.055, 0.138, paper)
    for (const u of [-0.016, 0.274]) bowl(k, u, 0.89, 0.471, 0.104, 0.102, 'plateGlass:#e9e9e5')
    k.ball(-0.291, 0.983, 0.443, 0.081, 0.081, 0.081, frame)
    for (const v of [-0.29, 0.237, 0.552]) k.box(-0.331, 0.891, v, 0.117, 0.005, 0.087, paper)
  })
  plinth(k, plinths[0], grade, true)
  plinth(k, plinths[1], grade, false)
  k.at(tray[0], grade(...tray), tray[1], 0, () => {
    k.cyl(0, 0.562, 0, 0.268, 0.268, 0.027, oak, 18)
    for (let i = 0; i < 3; i++)
      k.at(0, 0, 0, (2 * Math.PI * i) / 3, () => {
        k.rod(0.177, 0, 0, 0.133, 0.556, 0, 0.019, '#775739', 6)
        bowl(k, 0.105, 0.578, 0, 0.069, 0.073, i === 2 ? frame : cream)
      })
  })
}

function windowsill(k: Kit) {
  k.box(10.017, 0.917, -0.387, 4.815, 0.079, 0.335, oak)
  for (const x of [8.526, 10.846]) {
    k.box(x, 0.439, -0.332, 1.453, 0.637, 0.127, '#d5d4c9')
    for (let i = 0; i < 17; i++) k.box(x + (i - 8) * 0.084, 0.439, -0.407, 0.061, 0.607, 0.073, paper)
    k.box(x, 0.845, -0.406, 0.083, 0.086, 0.299, cream)
  }
  k.box(8.883, 1.008, -0.396, 0.65, 0.105, 0.217, '#946b4b')
  for (const x of [8.673, 8.824, 8.977, 9.1]) k.cyl(x, 1.097, -0.395, 0.047, 0.049, 0.076, cream, 9)
  vase(k, 10.163, 0.957, -0.406, 0.092, 0.275, '#646b65')
  vase(k, 10.368, 0.957, -0.406, 0.046, 0.203, cream)
  bowl(k, 11.368, 0.957, -0.404, 0.139, 0.114, '#73604d')
  k.at(9.661, 1.111, -0.41, Math.PI, () => panel(k, 0, 0, 0, 0.318, 0.304, paper))
}

export function exhibition(k: Kit, grade: Grade) {
  boards(k)
  lighting(k)
  exhibits(k)
  installations(k, grade)
  windowsill(k)
}
