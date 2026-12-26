import type { Kit } from '../kit'
import { roofBand, type RoofSection } from './botolphBrickwork'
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
  bays = [-2.748, 0, 2.748]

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
    k.box(x, 4.411, 0.017, 1.261, 1.881, 0.055, dark)
    sashWindow(k, x, 4.411, 0.044, 1.154, 1.78, 2, white)
    for (const s of [-1, 1]) k.box(x, 4.411 + s * 0.42, 0.094, 1.058, 0.023, 0.031, white)
    k.box(x, 3.453, 0.072, 1.315, 0.081, 0.221, lead)
  }
}

function shopWindow(k: Kit, barber: boolean) {
  const frame = '#e8e1d3',
    timber = '#81583c',
    brass = 'metal:#bc9867'
  k.box(0, 1.484, 0.041, 2.823, 2.073, 0.088, barber ? '#56483c' : '#75675b')
  // Cabinets drawn in depth between the brick reveal and the outer glass.
  const mirror = barber ? -0.361 : 0.435
  k.box(mirror, 1.704, 0.085, 1.206, 1.25, 0.03, barber ? timber : brass)
  k.box(mirror, 1.704, 0.103, 1.084, 1.129, 0.023, 'glass:#808489')
  for (const s of [-1, 1]) {
    k.box(mirror + s * 0.676, 1.745, 0.113, 0.082, 0.721, 0.071, 'light:#ffead0')
    k.box(s * 1.383, 1.481, 0.126, 0.085, 2.092, 0.192, frame)
  }
  const display = barber ? 0.858 : -0.866,
    stock = barber ? ['#814321', '#243831', '#baa782', '#503a31'] : ['#d5a794', '#a3695b', '#e9d4a6', '#a9878a']
  for (const [i, y] of [0.993, 1.424, 1.878].entries()) {
    k.box(display, y, 0.132, 0.792, 0.045, 0.137, timber)
    for (let j = 0; j < 4; j++) {
      const x = display + (j - 1.5) * 0.164,
        n = (i + j) % 4,
        height = [0.151, 0.211, 0.127, 0.236][n]
      k.box(x, y + 0.024 + height / 2, 0.137, 0.104, height, 0.093, stock[n])
      k.box(x, y + 0.026 + height / 2, 0.187, 0.081, 0.052, 0.009, n === 2 ? timber : white)
      k.box(x, y + 0.035 + height, 0.137, 0.066, 0.036, 0.061, n % 2 ? brass : dark)
    }
  }
  k.box(0, 0.897, 0.147, 2.703, 0.063, 0.143, timber)
  if (barber) {
    k.box(mirror, 0.928, 0.161, 0.685, 0.549, 0.083, '#211f20')
    k.box(mirror, 1.202, 0.154, 0.131, 0.183, 0.062, 'metal:#aca694')
    k.box(mirror, 1.352, 0.17, 0.361, 0.186, 0.086, '#29272a')
    for (const s of [-1, 1]) k.box(mirror + s * 0.438, 0.847, 0.156, 0.123, 0.072, 0.116, '#282323')
  } else {
    k.box(mirror, 1.088, 0.167, 0.619, 0.381, 0.095, frame)
    k.box(mirror, 1.111, 0.205, 0.519, 0.246, 0.02, '#b7897d')
    k.box(mirror, 1.185, 0.216, 0.564, 0.017, 0.006, brass)
    k.box(mirror, 1.166, 0.218, 0.1, 0.058, 0.005, brass)
  }
  k.box(0, 1.478, 0.228, 2.694, 1.954, 0.01, 'plateGlass:#a4bac3')
  k.box(0, 0.437, 0.102, 2.902, 0.115, 0.276, frame)
  k.box(0, 2.47, 0.134, 2.832, 0.084, 0.193, frame)
}

function shop(k: Kit) {
  // The front pavement falls 0.22–0.33 m below the footprint datum.
  const foot = k.scope === 'district' ? 0.383 : 0
  for (const s of [-1, 1]) {
    k.at(s * 2.252, 0, 0, 0, () => shopWindow(k, s < 0))
    k.box(s * 2.252, 0.192 - foot / 2, 0.017, 2.829, 0.402 + foot, 0.048, 'stock:#b89572')
  }
  // The separate fascia carries a painted barber pole at each end.
  k.at(-2.252, 2.982, 0.049, 0, () => {
    k.box(0, 0, -0.014, 2.914, 0.797, 0.078, white)
    k.sign(0, 0.076, 0.034, 1.764, 0.433, 'LUI’S', 'transparent', dark, 0, { border: false, height: 0.874 })
    k.sign(0, -0.204, 0.035, 1.745, 0.153, 'BARBERSHOP', 'transparent', dark, 0, {
      border: false,
      tracking: 0.098,
    })
    for (const s of [-1, 1]) {
      const x = 1.197 * s
      for (const j of [-1, 0, 1]) k.box(x, j * 0.146, 0.036, 0.188, 0.071, 0.012, '#af4f3e', 0, 0, -0.697)
      for (const j of [-1, 1]) k.box(x, j * 0.283, 0.034, 0.189, 0.044, 0.015, dark)
    }
  })
  // Glazed lobby door and overlight between the two displays.
  const drop = k.scope === 'district' ? 0.192 : 0
  k.box(0, 1.248 - drop / 2, 0.047, 1.527, 2.496 + drop, 0.121, white)
  k.box(0, 1.306, 0.115, 1.264, 1.465, 0.04, 'glass:#57514b')
  for (const y of [1.035, 1.524]) k.box(0, y, 0.143, 1.28, 0.054, 0.066, white)
  k.box(0, 2.293, 0.115, 1.263, 0.284, 0.041, 'glass:#806858')
  k.box(0, 0.33 - drop / 2, 0.112, 1.236, 0.302 + drop, 0.042, '#bab1a0')
  for (const y of [0.896, 1.287]) k.box(-0.581, y, 0.157, 0.073, 0.09, 0.095, 'metal:#947d56')
  k.rod(-0.581, 0.896, 0.187, -0.581, 1.287, 0.187, 0.026, 'metal:#947d56')
  k.box(0, 0.047 - (foot + drop) / 2, 0.117, 1.614, 0.159 + foot - drop, 0.248, coping)
}

export default {
  id: 'w149032876',
  name: '5A Pembroke Street shopfront',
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
