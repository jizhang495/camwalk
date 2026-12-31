import type { Kit } from '../kit'
import { counter, shelves } from '../blocks/displayJoinery'
import { panel } from '../wallPanel'
import { cornerRoom, pendant } from './hillsDisplay'
import { coat, panel as brickFace } from './homeFinish'
import { basin, styling } from './kiteSalons'
import { disc } from './shopProps'

// The two northern displays narrow behind the shopfront.
// Return each lining to a back wall clear of neighbouring premises.
const white = '#efede5'
const dark = '#27262a'
const navy = '#292934'

function room(k: Kit, w: number, h: number, wall: string, floor: string) {
  cornerRoom(
    k,
    [
      [0.032, -0.124],
      [w - 0.032, -0.124],
      [w - 0.169, -3.95],
      [0.523, -3.95],
    ],
    1,
    h + 0.126,
    wall,
    floor
  )
}

// https://www.geograph.org.uk/photo/4475240
// Keep the outer curtains. Behind the red door is the reception only.
export function beautyRoom(k: Kit, w: number, h: number, door: number) {
  room(k, w, h, '#ddd4c6', '#aa8a72')
  const red = '#771f25'
  for (const end of [0, w]) {
    const s = end ? -1 : 1
    const span = w / 2 - 0.668
    const centre = end + s * (span / 2 + 0.167)
    const blind = end + s * (span * 0.249 + 0.167)
    k.box(blind, h / 2 + 0.229, -0.242, span * 0.511, h - 0.297, 0.026, '#e2e1d9')
    for (let j = 0; j < 11; j++) {
      const x = blind + (j - 5) * span * 0.045
      panel(k, x, h / 2 + 0.216, -0.226, 0.012, h - 0.459, '#ccccc2')
    }
    k.box(centre, 0.164, -0.026, span, 0.508, 0.072, '#857052')
    brickFace(k, centre - span / 2, centre + span / 2, -0.09, 0.418, 0.016, coat('gault:#857052'))
    k.box(end + s * 0.079, 0.116, 0.031, 0.218, 0.369, 0.119, dark)
    k.box(end + s * 0.079, 1.493, 0.068, 0.182, 2.411, 0.098, white)
    k.box(end + s * 0.079, h + 0.228, 0.168, 0.226, 0.398, 0.043, white)
  }
  k.box(door, h + 0.522, 0.011, w + 0.163, 0.083, 0.39, 'metal:#656466')
  k.box(door, 3.977, 0.291, 0.093, 0.514, 0.603, '#97938a')
  for (const side of [-1, 1])
    k.at(door + side * 0.056, 3.977, 0.302, (side * Math.PI) / 2, () => panel(k, 0, 0, 0, 0.53, 0.462, white))
  disc(k, door, 1.537, -0.093, 0.139, '#d7cfc3', 12)
  disc(k, door, 1.537, -0.091, 0.107, '#ae9582', 12)
  k.at(1.986, 0, -3.017, 0, () => counter(k, 2.317, '#6c493d', white))
  k.at(w - 1.175, 0, -3.698, 0, () => shelves(k, 1.422, white, ['#ecded0', red, '#f3ebcb', '#a99882'], 3))
  pendant(k, 1.513, -2.476, h + 0.126, '#9e745c')
  // The bright red display is visible just left of the entrance.
  const x = door - 1.156
  k.box(x, 0.882, -0.677, 0.843, 0.916, 0.294, red)
  for (const y of [0.599, 0.887, 1.175]) {
    k.box(x, y, -0.451, 0.859, 0.033, 0.249, '#e1bbb2')
    for (let j = 0; j < 5; j++) {
      const u = x + (j - 2) * 0.145
      k.box(u, y + 0.078, -0.421, 0.083, 0.122, 0.069, j % 2 ? red : '#eaded0')
      k.box(u, y + 0.154, -0.421, 0.066, 0.031, 0.059, 'metal:#c4aa79')
    }
  }
}

// The blinds and projecting box identify the trade. Stock follows the
// Cambridge operator's self-inkers, wooden handles, pads and date stamps.
// https://www.stampsdirect.co.uk/pages/contact
const stock = ['#315877', '#8f2e2b', '#414548', '#2a363e', '#bc925d']

// The blinds hide the top of the room. Through the lower glass, the
// faces of boxed stock and their labels show between the shelf edges.
function stampCabinet(k: Kit) {
  panel(k, 0, 1.068, -0.126, 1.716, 2.085, '#725136')
  for (let row = 0; row < 4; row++) {
    const y = 0.161 + row * 0.482
    k.box(0, y, 0, 1.716, 0.042, 0.294, '#987451')
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.328
      const h = 0.252 + ((i + row) % 3) * 0.068
      panel(k, x, y + 0.021 + h / 2, 0.106, 0.294, h, stock[(i + row) % stock.length])
      panel(k, x, y + 0.184, 0.111, 0.182, 0.071, white)
    }
  }
}

function sample(k: Kit, i: number) {
  if (i % 3 === 2) {
    k.box(0, 0.021, 0, 0.133, 0.042, 0.076, '#a0764b')
    k.cyl(0, 0.075, 0, 0.021, 0.014, 0.067, '#b98d58', 7)
    k.cyl(0, 0.121, 0, 0.032, 0.047, 0.049, '#b98d58', 7)
  } else {
    k.box(0, 0.033, 0, 0.124, 0.066, 0.073, dark)
    k.box(0, 0.093, 0, 0.132, 0.074, 0.082, stock[i % stock.length])
    panel(k, 0, 0.093, 0.043, 0.089, 0.041, white)
  }
}

function blind(k: Kit, centre: number, w: number, h: number, side: number, text: string[]) {
  const pitch = w / 3
  k.box(centre, h - 0.406, -0.211, w, 0.954, 0.038, '#e2e3d4')
  k.box(centre, h - 0.873, -0.208, w, 0.031, 0.054, '#b9bba8')
  for (const [i, words] of text.entries()) {
    // The inner light is narrower behind the shop's deep central piers.
    const inner = i === 1 - side
    const x = centre + (i - 1) * pitch + (inner ? side * 0.178 : 0)
    const [top, bottom] = words.split('/')
    const style = { font: 'Arial, sans-serif', border: false }
    k.sign(x, h - 0.591, -0.181, inner ? 0.462 : 0.662, 0.094, top, 'transparent', navy, 0, style)
    k.sign(x, h - 0.705, -0.181, inner ? 0.463 : 0.634, 0.094, bottom, 'transparent', navy, 0, style)
  }
  k.box(centre, 0.533, -0.684, w - 0.285, 1.046, 0.041, '#555044')
  k.box(centre, 0.626, -0.493, w - 0.286, 0.041, 0.344, '#bf9564')
  for (let j = 0; j < 7; j++) k.at(centre + (j - 3) * 0.277, 0.647, -0.427, 0, () => sample(k, j))
}

export function stampRoom(k: Kit, w: number, h: number, door: number) {
  room(k, w, h, '#d2c7b2', '#927e6d')
  k.at(w / 2 + 0.671, 0, -2.699, 0, () => counter(k, 3.451, '#665947', '#d5b889'))
  for (const x of [1.637, 5.853]) {
    k.at(x, 0, -3.687, 0, () => stampCabinet(k))
    pendant(k, x, -2.372, h + 0.12, white)
  }
  const width = door - 0.657
  const l = 0.156 + width / 2
  blind(k, l, width, h, -1, ['RUBBER/STAMPS', 'SAME DAY/SERVICE', 'SELF-INKING/STAMPS'])
  blind(k, w - l, width, h, 1, ['PRE-INKED/STAMPS', 'SAME DAY/SERVICE', 'DATE/STAMPS'])
  for (const x of [0.135, door - 0.665, door + 0.665, w - 0.135]) {
    k.box(x, h / 2, 0.05, 0.241, h, 0.072, navy)
    k.box(x, 0.171, 0.073, 0.26, 0.394, 0.104, navy)
    k.box(x, h - 0.061, 0.058, 0.259, 0.091, 0.089, '#343443')
  }
  for (const s of [-1, 1]) {
    k.box(door + s * 0.208, 0.372, -0.089, 0.328, 0.518, 0.018, '#41404b')
    k.box(door + s * 0.208, 0.372, -0.078, 0.258, 0.432, 0.012, navy)
    const centre = s < 0 ? l : w - l
    k.box(centre, 0.037, 0.011, width, 0.158, 0.065, dark)
    k.box(centre, 0.415, 0.037, width, 0.041, 0.043, navy)
  }
  k.box(door, 0.776, -0.035, 0.362, 0.074, 0.034, 'metal:#c1bead')
  k.box(door, h + 0.463, 0.128, w + 0.033, 0.097, 0.188, navy)
  k.box(door, h + 0.541, 0.119, w + 0.092, 0.072, 0.259, 'metal:#868378')
  k.sign(w - 0.506, h + 0.227, 0.094, 0.466, 0.139, 'No. 58', 'transparent', '#2a4167', 0, { border: false })
  const x = w - 0.322
  k.box(x, 3.665, 0.402, 0.14, 0.296, 0.832, '#7d7c70')
  for (const s of [-1, 1])
    k.at(x + s * 0.074, 3.665, 0.402, (s * Math.PI) / 2, () => {
      panel(k, 0, 0, 0, 0.783, 0.272, white)
      for (const [i, t] of ['RUBBER', 'STAMPS'].entries())
        k.sign(0, 0.064 - i * 0.124, 0.007, 0.642, 0.099, t, 'transparent', dark, 0, {
          font: 'Arial, sans-serif',
          border: false,
        })
    })
}

// Narrow shop windows alongside separate house doors, n1870104038 and
// n1870104032. The mapped use is known. The two layouts are estimates.
function hairdresser(k: Kit, w: number, h: number, timber: string, chair: string, wall: string) {
  const ceiling = h + 0.104
  cornerRoom(
    k,
    [
      [0.027, -0.124],
      [w - 0.027, -0.124],
      [w - 0.027, -5.545],
      [0.027, -5.545],
    ],
    1,
    ceiling,
    wall,
    '#957a62'
  )
  for (const z of [-1.224, -3.067]) {
    k.at(w - 0.116, 0, z, -Math.PI / 2, () => styling(k, timber, chair))
    pendant(k, w - 1.063, z, ceiling, '#b38758')
  }
  k.at(0.734, 0, -5.318, 0, () => shelves(k, 1.208, timber, ['#e6cbb1', '#767c72', '#dfdbd4', chair], 3))
  k.at(w - 0.845, 0, -5.415, 0, () => basin(k))
}

export function salon21(k: Kit, w: number, h: number) {
  hairdresser(k, w, h, '#866345', dark, '#ded7cc')
}

export function salon29(k: Kit, w: number, h: number) {
  hairdresser(k, w, h, '#533d35', '#663c36', '#d5c7b4')
}
