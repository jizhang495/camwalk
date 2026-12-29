import type { Kit } from '../kit'
import { roofBand, type RoofSection } from './botolphBrickwork'
import { panel, sheet } from './botolphMasonry'
import { barber } from './luisBarbershop'
import { drain } from './garretWindows'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The two far edges of these views show 5A between No. 5 and Botolph Court.
// The committee report places the lobby door and the three new dormers.
// https://www.theedkins.co.uk/jo/walks/listed/marpem5.jpg
// https://www.theedkins.co.uk/jo/walks/listed/marpem6.jpg
// https://democracy.cambridge.gov.uk/Data/Planning/20021106/Agenda/C020804FP%205A%20Pembroke%20Street.pdf
// https://www.greatercambridgeplanning.org/media/ekdh5zit/pembroke-street.pdf
// https://luisbarbershop.co.uk/home/about/
const buff = 'stock:#ebc692',
  coping = 'stone:#baaa90',
  lead = 'metal:#5b5e60',
  white = '#eeeadd',
  dark = '#343430',
  slate = 'slate:#9aa3ad',
  eaves = 6.1,
  bays = [-2.531, 0, 2.531]

function dormer(k: Kit, x: number, front: boolean) {
  const w = front ? 1.319 : 0.911
  k.box(x, 7.107, -0.708, w, 1.311, 0.928, lead)
  k.box(x, 7.812, -0.67, w + 0.124, 0.116, 1.073, 'metal:#92989b')
  if (front) sashWindow(k, x, 7.096, -0.241, w - 0.163, 1.164, 2, white)
  else plainSash(k, x, 7.096, -0.234, w - 0.149, 1.146)
  k.box(x, 6.484, -0.197, w, 0.092, 0.202, lead)
}

function upper(k: Kit, w: number, base: number) {
  // Only the shop floor follows both doglegs right to the back of the
  // survey. The 1 m roof profile drops to the yard roof after 7.5 m.
  const half = (base + eaves) / 2,
    height = eaves - base
  k.box(0, half, -0.104, w + 0.019, height, 0.208, buff)
  k.box(4.343, half, -3.752, 0.211, height, 7.567, buff, 0, -0.085)
  k.box(-5.16, half, -4.668, 0.211, height, 5.707, buff, 0, 0.037)
  k.at(-0.299, 0, -7.526, Math.PI, () => {
    k.box(0, half, -0.106, 10.101, height, 0.212, buff)
    k.box(0, 6.094, 0.047, 10.151, 0.111, 0.185, lead)
    for (const x of [-3.164, -0.227, 3.011]) {
      const h = x < 0 && x > -1 ? 1.118 : 1.577
      plainSash(k, x, 4.358, 0.039, 1.035, h)
      k.box(x, 4.296 - h / 2, 0.054, 1.177, 0.113, 0.204, coping)
      dormer(k, x, false)
    }
  })

  // The break in the west party wall is the splay beside the pavement board.
  const brow: RoofSection = [-4.731, 4.217, 8.263, -1.076]
  const corner: RoofSection = [-5.154, 4.284, 8.263, -1.836]
  const rear: RoofSection = [-5.307, 4.61, 8.263, -5.667]
  roofBand(k, [-w / 2, w / 2, eaves, 0], brow, slate, eaves, buff)
  roofBand(k, brow, corner, lead, eaves, buff)
  roofBand(k, corner, rear, lead, eaves, buff)
  roofBand(k, rear, [-5.363, 4.768, eaves, -7.526], slate, eaves, buff)
  k.box(0, 6.091, 0.042, w + 0.036, 0.114, 0.218, coping)
  k.box(-0.252, 8.275, -1.085, 8.979, 0.052, 0.144, lead)
  for (const x of bays) {
    dormer(k, x, true)
    for (const s of [-1, 1]) {
      const u = x + s * 0.424
      sashWindow(k, u, 4.307, 0.012, 0.848, 1.612, 2, white)
      for (const dy of [-0.393, 0.393]) k.box(u, 4.307 + dy, 0.069, 0.757, 0.022, 0.029, white)
    }
    k.box(x, 3.453, 0.072, 1.749, 0.081, 0.221, lead)
  }
}

const pane = 'plateGlass:#a4bac3'
const floor = 0.165

// The Powder Room shares No. 5A. Only the upper part of the salon
// is visible above the privacy film in its Fresha photograph.
function display(k: Kit) {
  const timber = '#81583c',
    brass = 'metal:#bc9867'
  k.box(3.786, 1.32, -2.253, 0.108, 2.491, 4.511, '#d2bead')
  k.box(2.302, 1.32, -4.438, 2.952, 2.491, 0.121, '#e6dbcc')
  k.box(2.302, 0.61, -4.022, 1.993, 0.89, 0.607, timber)
  k.box(2.302, 1.074, -4.022, 2.036, 0.055, 0.634, white)
  k.box(2.564, 1.729, -4.348, 1.206, 1.25, 0.068, brass)
  panel(k, 2.564, 1.729, -4.311, 1.084, 1.129, 'glass:#808489')
  const stock = ['#d5a794', '#a3695b', '#e9d4a6', '#a9878a']
  for (const side of [-1, 1]) k.box(1.466 + side * 0.394, 1.13, -0.358, 0.036, 1.93, 0.229, timber)
  for (const [i, y] of [0.932, 1.363, 1.817].entries()) {
    k.box(1.466, y, -0.358, 0.792, 0.045, 0.243, timber)
    for (let j = 0; j < 4; j++) {
      const x = 1.466 + (j - 1.5) * 0.164,
        n = (i + j) % 4,
        height = [0.151, 0.211, 0.127, 0.236][n]
      k.box(x, y + 0.024 + height / 2, -0.358, 0.104, height, 0.093, stock[n])
      k.box(x, y + 0.026 + height / 2, -0.308, 0.081, 0.052, 0.009, n === 2 ? timber : white)
      k.box(x, y + 0.035 + height, -0.358, 0.066, 0.036, 0.061, n % 2 ? brass : dark)
    }
  }
  // Manicure table, folded towels and a task lamp.
  for (const x of [2.118, 3.281]) k.box(x, 0.54, -1.79, 0.052, 0.75, 0.624, brass)
  k.box(2.699, 0.935, -1.79, 1.302, 0.044, 0.688, pane)
  for (let i = 0; i < 3; i++)
    k.box(2.948, 0.989 + 0.062 * i, -1.755, 0.425, 0.061, 0.292, i % 2 ? white : '#d9aaa2')
  k.rod(2.2, 0.956, -1.83, 2.25, 1.38, -1.83, 0.016, white)
  k.rod(2.25, 1.38, -1.83, 2.626, 1.34, -1.83, 0.032, white)
}

// The 2002 proposal describes two shop entrances off a common lobby
// with the replacement staircase in the middle of the plan.
function lobby(k: Kit) {
  k.box(1.509, floor - 0.066, -3.69, 4.722, 0.132, 7.364, 'stone:#cabca6')
  k.box(0, 2.557, -3.706, 7.608, 0.074, 7.415, '#eceae1')
  k.box(0, 1.32, -2.446, 1.642, 2.421, 0.108, '#d2c7b2')
  k.box(0, 1.188, -2.354, 1.061, 2.049, 0.098, '#75604f')
  k.box(0, 1.187, -2.3, 0.928, 1.947, 0.017, '#957653')
  k.box(0.341, 1.124, -2.259, 0.146, 0.035, 0.072, lead)
  k.box(0.173, 0.174, -0.636, 1.092, 0.018, 0.894, '#494748')
  for (const s of [-1, 1]) {
    const x = s * 0.808
    k.box(s * 1.137, 1.328, -0.373, 0.756, 2.408, 0.286, white)
    k.box(x, 1.328, -4.513, 0.107, 2.408, 5.744, white)
    k.box(x, 2.37, -1.077, 0.107, 0.319, 1.147, white)
    for (const z of [-0.556, -1.6]) k.box(x, 1.2, z, 0.147, 2.091, 0.085, white)
  }
}

// Varsity, 26 October 2018, p. 19. The diagonal strip belongs to the
// glass, independently of the waiting bench and roller blind behind it.
function barberFront(k: Kit) {
  const charcoal = '#57565e',
    lime = '#c5df21'
  const type = { font: 'Arial,sans-serif', height: 1.24, border: false }
  k.box(0, 2.974, 0.044, 2.232, 0.707, 0.069, charcoal)
  k.sign(0.484, 2.909, 0.084, 0.694, 0.533, 'Lui’s', 'transparent', lime, 0, type)
  k.sign(-0.724, 2.811, 0.085, 0.578, 0.095, 'GENTS', 'transparent', white, 0, type)
  k.sign(-0.724, 2.703, 0.085, 0.666, 0.091, 'HAIRDRESSING', 'transparent', white, 0, type)
  sheet(
    k,
    [-1.031, 0.491, 0.111],
    [1.031, 0.491, 0.111],
    [1.031, 1.319, 0.111],
    [-1.031, 0.834, 0.111],
    charcoal
  )
  k.sign(0.611, 0.973, 0.115, 0.583, 0.431, 'Lui’s', 'transparent', lime, 0, type)
  k.sign(0.611, 0.683, 0.115, 0.583, 0.121, 'Barbershop', 'transparent', white, 0, type)
  // Small black poster pasted to the left pane.
  k.box(-0.587, 1.449, 0.098, 0.452, 0.651, 0.009, '#26252c')
  k.sign(-0.513, 1.615, 0.104, 0.248, 0.204, 'Lui’s', 'transparent', lime, 0, type)
  for (let i = 0; i < 4; i++) panel(k, -0.548, 1.416 - i * 0.052, 0.105, 0.192 + 0.025 * (i % 3), 0.018, white)
}

function salonFront(k: Kit) {
  const label = { weight: 400, tracking: 0.072, border: false, height: 1.04 }
  k.box(0, 2.976, 0.044, 2.193, 0.69, 0.069, white)
  k.sign(-0.069, 2.991, 0.083, 1.797, 0.181, 'The Powder Room', 'transparent', '#565052', 0, {
    ...label,
    smallCaps: true,
  })
  k.sign(0.336, 2.81, 0.083, 0.917, 0.083, 'BOUTIQUE BEAUTY SALON', 'transparent', '#565052', 0, label)
  for (const [y, h] of [
    [0.895, 0.808],
    [1.411, 0.075],
    [1.551, 0.075],
  ])
    k.box(0, y, 0.106, 2.062, h, 0.007, '#9cacb1')
}

function lobbyFront(k: Kit, foot: number) {
  // White paired lights alongside the full-height glazed lobby door.
  const drop = foot ? 0.282 : 0
  for (const x of [-1.166, 0.101, 1.166]) k.box(x, 1.249 - drop / 2, 0.046, 0.099, 2.509 + drop, 0.144, white)
  for (const y of [1.962, 2.456]) k.box(0, y, 0.046, 2.245, 0.095, 0.144, white)
  panel(k, 0, 2.209, 0.055, 2.241, 0.403, pane)
  k.box(-0.539, 0.571 - drop / 2, 0.065, 1.178, 0.821 + drop, 0.081, white)
  for (const x of [-0.826, -0.241]) {
    k.box(x, 0.559 - drop / 2, 0.109, 0.449, 0.628 + drop, 0.019, '#c8c0af')
    k.box(x, 0.559 - drop / 2, 0.12, 0.39, 0.563 + drop, 0.014, white)
    panel(k, x, 1.439, 0.063, 0.591, 0.959, pane)
    k.box(x, 1.438, 0.075, 0.028, 0.934, 0.061, white)
  }
  for (const y of [1.274, 1.59]) k.box(-0.539, y, 0.075, 1.185, 0.031, 0.061, white)
  k.box(-0.533, 1.445, 0.065, 0.068, 0.968, 0.085, white)
  k.box(-0.243, 0.924, 0.127, 0.307, 0.06, 0.047, lead)
  k.box(0.634, 0.462 - drop, 0.065, 0.968, 0.603, 0.083, white)
  panel(k, 0.634, 1.34 - drop / 2, 0.063, 0.967, 1.158 + drop, pane)
  k.box(0.634, 0.781 - drop, 0.067, 0.967, 0.057, 0.091, white)
  for (const y of [0.921, 1.225]) k.box(1.073, y, 0.114, 0.062, 0.064, 0.138, lead)
  k.rod(1.073, 0.921, 0.182, 1.073, 1.225, 0.182, 0.021, lead)
  k.box(0, 0.081 - (foot + drop) / 2, 0.051, 2.441, 0.171 + foot - drop, 0.318, coping)
}

function shop(k: Kit) {
  const foot = k.scope === 'district' ? 0.383 : 0
  for (const side of [-1, 1]) {
    k.box(side * 1.313, 1.25 - foot / 2, -0.105, 0.213, 2.504 + foot, 0.21, buff)
    k.at(side * 2.531, 0, 0, 0, () => {
      k.box(0, 0.192 - foot / 2, -0.058, 2.235, 0.402 + foot, 0.126, buff)
      for (const s of [-1, 1]) k.box(s * 1.073, 1.481, 0.049, 0.091, 2.092, 0.21, white)
      panel(k, 0, 1.478, 0.09, 2.061, 1.98, pane)
      k.box(0, 0.437, 0.046, 2.256, 0.115, 0.274, white)
      k.box(0, 2.47, 0.043, 2.232, 0.084, 0.232, white)
      if (side < 0) barberFront(k)
      else salonFront(k)
    })
  }
  lobbyFront(k, foot)
  lobby(k)
  k.at(0, floor, 0, 0, () => barber(k))
  display(k)
}

export default {
  id: 'w149032876',
  name: '5A Pembroke Street shopfront',
  shopOpenings: [{ from: [78.19, 205.4], to: [85.63, 201.82], head: 2.5, span: [0.061, 0.939] }],
  view: [85.752, 211.594, 81.884, 203.556, 2.745],
  wall: buff,
  eaves: 2.664,
  roof: lead,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (x > 81 && z > 202) {
      upper(k, w, h)
      shop(k)
    } else if (z > 204) {
      k.box(0, (h + eaves) / 2, -0.106, w, eaves - h, 0.212, buff)
      k.box(0, eaves - 0.026, 0.051, w, 0.099, 0.183, coping)
      drain(k, -w / 2 + 0.181, eaves)
    } else if (z < 196) {
      k.box(0, h - 0.041, 0.042, w, 0.097, 0.158, lead)
      if (w > 5) {
        k.box(-1.638, 1.083, 0.039, 1.095, 2.173, 0.132, dark)
        k.box(-1.638, 1.648, 0.111, 0.837, 0.771, 0.033, 'glass:#53585a')
        drain(k, w / 2 - 0.171, h)
      }
      plainSash(k, 0.594, 1.711, 0.043, 1.51, 0.823)
    }
    return true
  },
} satisfies BuildingDetail
