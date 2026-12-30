import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { bistro, counter, lining } from './displayJoinery'
import { adviceDesk } from './andrewDisplays'
import { ivory, lead, rainPipe, sans, sash, terrace } from '../AndrewWest'

// https://historicengland.org.uk/listing/the-list/list-entry/1068665
// https://www.geograph.org.uk/photo/7481457 (2024, No. 6 empty at the time)
// https://www.clampoptometrists.com/contact-us
// https://www.rudyspizza.co.uk/location/cambridge/
// Both rendered houses share one mapped roof. Shop widths are inferred
// from the first-floor sashes. Display furnishings are illustrative.
function pizzeria(k: Kit, w: number) {
  const clay = '#bc6541'
  const oak = '#815436'
  lining(k, w - 0.104, 2.652, 5.738, 'stock:#d4b697', '#997858')
  // Raised hearth, tiled dome, flue and a dark arched mouth with hot coals.
  k.at(-1.971, 0, -4.495, 0.195, () => {
    // Extend the base to the front edge of the hearth. The curved
    // mouth finishes there, above a stack of split logs.
    k.box(0, 0.484, 0.104, 2.131, 0.968, 1.91, clay)
    k.box(0, 0.481, 1.065, 1.665, 0.725, 0.035, '#39251a')
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 7; i++) {
        const dx = (i - 3) * 0.212 + (j % 2) * 0.077
        k.cyl(
          dx,
          0.246 + j * 0.187,
          1.087,
          0.098,
          0.1,
          0.099,
          (i + j) % 2 ? oak : '#c08b5a',
          5,
          Math.PI / 2,
          0.49 * i
        )
      }
    }
    k.ball(0, 1.092, 0, 1.064, 0.921, 0.907, ivory)
    k.cyl(0, 2.275, 0, 0.15, 0.195, 0.752, lead)
    k.box(0, 1.017, 0.347, 2.327, 0.125, 1.625, 'stone:#d3c4ad')
    k.ball(0, 1.197, 0.8, 0.719, 0.572, 0.136, clay)
    k.ball(0, 1.129, 0.904, 0.582, 0.449, 0.069, '#251f1e')
    k.box(0, 1.089, 0.977, 1.357, 0.061, 0.274, lead)
    k.rod(-1.061, 0.308, 1.223, -0.831, 1.92, 1.179, 0.031, oak, 8)
    k.cyl(-1.073, 0.216, 1.229, 0.212, 0.212, 0.032, 'metal:#aaa694', 12, Math.PI / 2)
    for (let i = -2; i <= 2; i++)
      k.ball(i * 0.171, 1.174, 0.972, 0.104, i % 2 ? 0.119 : 0.073, 0.058, i % 2 ? '!#f97c33' : '!#f9b35f')
  })
  k.at(1.487, 0, -4.136, 0, () => counter(k, 3.682, '#627469', ivory))
  for (let i = 0; i < 4; i++)
    k.box(0.156, 0.983 + 0.086 * i, -4.098, 0.428, 0.079, 0.417, i % 2 ? '#b18a5d' : '#c59c69')
  for (const y of [1.197, 1.757]) {
    k.box(1.352, y, -5.474, 3.403, 0.061, 0.338, oak)
    for (let j = 0; j < 8; j++) {
      const x = 0.04 + j * 0.369
      const colour = ['#8a4731', '#4b5e47', '#c88744'][j % 3]
      k.cyl(x, y + 0.151, -5.421, 0.067, 0.067, 0.241, colour, 8)
      k.cyl(x, y + 0.323, -5.421, 0.024, 0.039, 0.106, colour, 8)
    }
  }
  for (const x of [-0.509, 2.222]) k.at(x, 0, -2.462, 0, () => bistro(k, oak, '#995638'))
}

function pizza(k: Kit, w: number) {
  // Cream joinery and long transom above the orange pendant lights.
  const paint = '#f7eee2',
    ink = '#2a2827',
    gold = 'metal:#a0794b'
  const step = (w - 1.447) / 4
  k.at(0, 0.142, 0.108, 0, () => pizzeria(k, w))
  k.box(0, 1.469, 0.128, w - 0.107, 2.843, 0.008, 'plateGlass:#b2a291')
  // Continuous window ledge with place settings between the pendants.
  k.box(0.655, 0.816, -0.261, 4 * step - 0.124, 0.067, 0.643, '#845439')
  k.box(0, 3.147, 0.149, w, 0.658, 0.305, paint)
  k.box(0, 3.506, 0.188, w, 0.092, 0.448, 'stone:#d8ccbc')
  k.sign(0, 3.232, 0.313, 2.05, 0.448, 'Rudy’s', 'transparent', ink, 0, {
    font: '"Segoe Script", "Brush Script MT", cursive',
    height: 0.962,
    weight: 700,
  })
  k.sign(-0.094, 2.965, 0.315, 1.84, 0.127, 'PIZZA NAPOLETANA', 'transparent', ink, 0, {
    ...sans,
    height: 0.95,
    tracking: 0.214,
  })
  for (const y of [2.318, 2.75, 2.832]) k.box(0, y, 0.178, w, 0.087, 0.217, paint)
  const door = -w / 2 + 0.723
  for (const i of [-1, 0, 1, 2, 3, 4]) {
    const u = i < 0 ? -w / 2 + 0.074 : -w / 2 + 1.379 + i * step
    k.box(u, 1.391, 0.187, i === -1 || i === 4 ? 0.135 : 0.085, 2.756, 0.192, paint)
    if (i === 4) continue
    const x = u + 0.5 * step
    if (i >= 0) {
      k.box(x, 0.252, 0.175, step, 0.479, 0.161, paint)
      k.box(x, 0.491, 0.209, step, 0.067, 0.214, paint)
      k.box(x, 1.34, 0.186, step, 0.047, 0.173, paint)
      k.cyl(x, 2.302, -0.261, 0.009, 0.009, 0.984, lead, 6)
      k.cyl(x, 1.774, -0.261, 0.067, 0.137, 0.117, gold)
      k.ball(x, 1.733, -0.261, 0.113, 0.099, 0.109, '!#f7a24f')
      k.cyl(x, 0.87, -0.296, 0.209, 0.134, 0.042, ivory)
      k.cyl(x, 0.902, -0.296, 0.173, 0.173, 0.024, '#d49d52')
      k.cyl(x, 0.915, -0.296, 0.15, 0.15, 0.009, '#b7412a')
      for (const s of [-1, 1]) k.cyl(x + s * 0.064, 0.926, -0.296 + s * 0.058, 0.042, 0.042, 0.013, ivory, 6)
      k.cyl(x + 0.39, 0.94, -0.212, 0.041, 0.044, 0.182, '#597260')
      k.cyl(x + 0.39, 1.062, -0.212, 0.015, 0.022, 0.065, lead)
      k.box(x, 0.477, -0.341, 0.056, 0.673, 0.421, '#543c2b')
      k.cyl(x, 0.365, -0.88, 0.047, 0.047, 0.446, lead, 8)
      k.cyl(x, 0.596, -0.88, 0.219, 0.218, 0.064, '#884c37')
    }
  }
  k.box(door, 0.08, 0.195, 1.202, 0.147, 0.37, 'stone:#aa9b85')
  k.box(door, 0.245, 0.163, 1.173, 0.186, 0.085, paint)
  k.rod(door + 0.443, 0.777, 0.249, door + 0.443, 1.299, 0.249, 0.024, gold)
  for (const y of [0.816, 1.26]) k.rod(door + 0.443, y, 0.249, door + 0.443, y, 0.128, 0.018, gold, 6)
  k.sign(door, 1.672, 0.177, 0.895, 0.241, 'Rudy’s', 'transparent', ivory, 0, { weight: 600, height: 0.836 })
  // Central collection board in front of the display mullion.
  for (const side of [-1, 1]) {
    const x = 0.656 + side * 0.378
    k.box(x, 0.727, 0.351, 0.068, 1.364, 0.07, paint)
    k.box(x, 0.063, 0.395, 0.086, 0.056, 0.253, paint)
  }
  k.box(0.656, 0.792, 0.357, 0.736, 1.137, 0.047, paint)
  k.sign(0.656, 1.139, 0.388, 0.727, 0.352, 'RUDY’S', '#c16633', ivory, 0, { ...sans, height: 0.809 })
  for (const [i, word] of ['CLICK + COLLECT', 'WALK IN', 'ORDER HERE'].entries()) {
    k.sign(0.656, 0.884 - i * 0.133, 0.388, 0.706, 0.111, word, 'transparent', ink, 0, {
      ...sans,
      height: 0.819,
    })
    k.box(0.656, 0.947 - i * 0.133, 0.387, 0.708, 0.016, 0.018, ink)
  }
}

function opticians(k: Kit, w: number) {
  const oak = '#aa8159'
  lining(k, w - 0.158, 2.602, 4.12, '#ecdfc8', '#aa937c')
  k.at(0.839, 0, -2.107, -0.298, () => adviceDesk(k, oak, '#58666b'))
  // Inspection mirror, dispensing lamp and backlit frame wall.
  k.box(0.652, 1.417, -4.036, 1.138, 1.697, 0.055, oak)
  k.box(0.652, 1.417, -3.997, 1.035, 1.588, 0.028, 'glass:#b0bbbc')
  k.cyl(0.191, 0.944, -2.314, 0.018, 0.018, 0.353, lead, 6)
  k.cyl(0.191, 1.159, -2.314, 0.113, 0.113, 0.039, lead, 12, Math.PI / 2)
  k.cyl(0.191, 1.159, -2.287, 0.089, 0.089, 0.02, '!#fff6da', 12, Math.PI / 2)
  for (const x of [-1.287, 1.925]) {
    const width = x < 0 ? 2.239 : 1.106
    k.box(x, 1.246, -4.003, width, 1.966, 0.142, oak)
    k.box(x, 1.486, -3.922, width - 0.094, 1.338, 0.034, '!#ffedce')
    for (let i = 0; i < 5; i++) {
      const y = 0.862 + i * 0.254
      k.box(x, y, -3.796, width - 0.109, 0.032, 0.213, oak)
      const n = x < 0 ? 6 : 3
      for (let j = 0; j < n; j++)
        k.box(
          x + (j - (n - 1) / 2) * 0.312,
          y + 0.052,
          -3.781,
          0.203,
          0.07,
          0.113,
          (i + j) % 2 ? lead : '#8e513e'
        )
    }
  }
}

function clamp(k: Kit, w: number) {
  const frame = '#282629',
    gold = '#e7bd57'
  const door = -w / 2 + 0.642,
    display = w - 1.293
  // Step the lining away from the tapering wall beside the tea shop.
  k.at(0.043, 0.142, 0.081, 0, () => opticians(k, w))
  k.box(0, 1.411, 0.108, w - 0.091, 2.8, 0.008, 'plateGlass:#bbbbb1')
  k.box(0, 3.087, 0.165, w, 0.646, 0.285, frame)
  k.box(0, 3.457, 0.173, w, 0.127, 0.38, lead)
  k.sign(0, 3.089, 0.325, w - 0.396, 0.532, 'CLAMP OPTOMETRISTS', 'transparent', ivory, 0, {
    ...sans,
    tracking: 0.068,
    weight: 500,
  })
  k.box(0.605, 0.337, 0.199, display, 0.646, 0.224, frame)
  for (const y of [0.132, 0.593, 0.666]) k.box(0.605, y, 0.262, display, 0.069, 0.116, lead)
  for (const y of [2.209, 2.763]) k.box(0, y, 0.157, w, 0.099, 0.169, frame)
  for (let i = 0; i <= 3; i++) {
    const u = w / 2 - 0.081 - (i * display) / 3
    k.box(u, 1.381, 0.166, i === 0 || i === 3 ? 0.155 : 0.056, 2.753, 0.198, frame)
    if (i === 3) continue
    const x = u - display / 6
    k.box(x, 2.468, 0.155, display / 3 - 0.106, 0.435, 0.03, gold)
    // Preserve the amber fanlight motif above two suspended oak shelves.
    for (const s of [-1, 1]) k.rod(x + s * 0.584, 0.758, -0.116, x + s * 0.584, 2.744, -0.116, 0.007, lead, 5)
    for (const row of [0, 1, 2]) {
      const top = row === 2,
        y = top ? 2.468 : 0.932 + 0.475 * row
      if (!top) k.box(x, y - 0.141, -0.116, display / 3 - 0.192, 0.044, 0.263, '#9c7951')
      const r = top ? 0.133 : 0.044
      const z = top ? 0.197 : -0.068
      for (const dx of top ? [0] : [-0.393, 0, 0.393]) {
        const square = !top && (row === 1 ? dx === 0 : dx !== 0)
        const tint = top ? frame : dx > 0 ? '#843629' : row ? '#b08b4f' : lead
        const lens = row ? 'glass:#8da39f' : 'glass:#53575a'
        for (const s of [-1, 1]) {
          const cx = x + dx + 1.38 * r * s
          if (square) {
            k.box(cx, y, z, 0.104, 0.075, 0.021, tint)
            k.box(cx, y, z + 0.016, 0.087, 0.059, 0.014, lens)
          } else {
            k.cyl(cx, y, z, r, r, 0.022, tint, 12, Math.PI / 2)
            k.cyl(cx, y, z + 0.017, r * 0.838, r * 0.838, 0.019, top ? gold : lens, 12, Math.PI / 2)
          }
          if (!top) k.box(cx + s * 0.041, y + 0.017, z - 0.058, 0.009, 0.011, 0.126, tint)
        }
        k.box(x + dx, y + r * 0.154, z, r, r * 0.228, 0.028, tint)
        if (!top) k.cyl(x + dx, y - 0.061, z, 0.008, 0.012, 0.122, 'metal:#a88156')
      }
    }
  }
  k.box(-w / 2 + 0.07, 1.4, 0.163, 0.12, 2.791, 0.217, frame)
  k.box(door, 0.079, 0.205, 1.175, 0.149, 0.404, 'stone:#8c8176')
  k.rod(door + 0.403, 0.792, 0.224, door + 0.403, 1.356, 0.224, 0.022, 'metal:#ad905f')
  for (const y of [0.819, 1.329]) k.rod(door + 0.403, y, 0.224, door + 0.403, y, 0.108, 0.016, lead, 6)
  k.sign(door, 1.72, 0.175, 0.852, 0.172, 'CLAMP', 'transparent', ivory, 0, sans)
}

export default {
  id: 'w1039074774',
  name: 'Rudy’s Pizza Napoletana',
  aliases: ['6 St Andrew’s Street', '6 Saint Andrew’s Street', 'Rudy’s', 'Rudy’s Pizza'],
  view: [334.11, -83.07, 328.52, -80.35, 2.88],
  eaves: 9.85,
  shopOpenings: [
    { from: [332.71, -71.74], to: [326.78, -83.92], head: 2.759, span: [0.008, 0.417] },
    { from: [332.71, -71.74], to: [326.78, -83.92], head: 2.796, span: [0.425, 0.996] },
  ],
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) < 0.84 || w < 12) return false
    terrace(k, w, h, 'plaster:#f5e9dc')
    const join = -0.079 * w
    const left = join + w / 2,
      right = w / 2 - join
    for (const side of [-1, 1]) {
      const d = side < 0 ? left : right
      for (const f of [0.215, 0.754]) {
        const x = join + side * d * f
        sash(k, x, 4.996, 1.161, 1.888, side < 0 ? 3 : 2)
        sash(k, x, 7.815, 1.161, 1.528, side < 0 ? 3 : 2)
      }
    }
    for (let i = 0; i < 42; i++) k.box(w * ((i + 0.5) / 42 - 0.5), h - 0.712, 0.151, 0.143, 0.145, 0.162, ivory)
    k.at(join - left / 2, 0, 0, 0, () => clamp(k, left - 0.015))
    k.at(join + right / 2, 0, 0, 0, () => pizza(k, right - 0.019))
    rainPipe(k, -w / 2 + 0.095, h)
    return true
  },
} satisfies BuildingDetail
