import { framedPrint } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { shopEntrance } from './millSpiceWindows'
import { planter } from './millTenisonDisplays'
import { frontRoom } from './millTownRooms'

// The old bow fronts at 45, 47 and 49 Newnham Road. Keep the door
// closed at the back of each recess. Contents behind the first row of
// displays are estimates. https://www.geograph.org.uk/photo/4124265
const oak = 'matte:#8e6849'
const steel = 'metal:#aaa9a4'
const paper = '#f0e7d2'

// A red and white ribbon winds inside the window, beside the door.
function pole(k: Kit) {
  const at = (i: number, h: number): [number, number, number] => {
    const a = (i * Math.PI) / 5
    return [0.096 * Math.sin(a), 0.917 + 0.038 * i + h, 0.096 * Math.cos(a)]
  }
  k.cyl(0, 1.562, 0, 0.091, 0.091, 1.4, paper, 10)
  for (let i = 0; i < 30; i++) {
    const a = at(i, 0),
      b = at(i + 1, 0),
      c = at(i + 1, 0.18),
      d = at(i, 0.18)
    k.tri(a, b, c, '#ac402c')
    k.tri(c, d, a, '#ac402c')
  }
  for (const y of [0.893, 2.242]) k.cyl(0, y, 0, 0.119, 0.119, 0.093, steel, 10)
}

// Paired mirrors on both side walls. Only the chair and counter stand
// clear of the wall. The repeated fittings read through two glass panes.
function station(k: Kit, barber: boolean, angle: number) {
  const trim = barber ? steel : '#c4ab72',
    seat = barber ? '#5b3630' : '#2c2b2b'
  k.box(0, 0.44, 0.158, 1.04, 0.864, 0.329, barber ? paper : '#cfbca9')
  k.box(0, 0.889, 0.199, 1.176, 0.064, 0.418, seat)
  panel(k, 0, 1.56, 0.045, 1.055, 1.251, trim)
  panel(k, 0, 1.56, 0.057, 0.973, 1.161, 'glass:#a2abae')
  for (const s of [-1, 1])
    panel(k, s * 0.476, 1.56, 0.066, 0.029, 1.09, barber ? 'light:#dcddda' : 'light:#fee6b4')
  k.at(0, 0.016, barber ? 1.322 : 1.081, angle, () => {
    k.box(0, 0.049, 0, 0.413, 0.095, 0.434, trim)
    k.box(0, 0.238, 0, 0.119, 0.318, 0.122, trim)
    k.box(0, 0.477, 0, 0.581, 0.173, 0.528, seat)
    k.box(0, 0.762, 0.217, 0.573, 0.509, 0.121, seat, 0.15)
    for (const s of [-1, 1]) {
      k.box(s * 0.277, 0.581, -0.136, 0.029, 0.117, 0.072, trim)
      k.box(s * 0.285, 0.649, 0.011, 0.045, 0.052, 0.466, trim)
    }
    if (barber) k.box(0, 1.094, 0.259, 0.327, 0.171, 0.103, seat, 0.15)
  })
}

// Small cartons in two ranks beside the window. Painted labels
// sit just proud of the faces.
function goods(k: Kit, barber: boolean) {
  const trim = barber ? '#332c2b' : paper
  k.box(0, 0.568, 0, 0.82, 1.096, 0.243, barber ? '#4e3b31' : '#c1ae98')
  for (const s of [-1, 1]) k.box(s * 0.393, 1.316, -0.076, 0.033, 0.355, 0.117, trim)
  for (const y of [1.15, 1.51]) {
    k.box(0, y - 0.018, 0, 0.88, 0.036, 0.28, trim)
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.153,
        h = barber && y === 1.15 ? 0.121 : 0.207 + (i % 2) * 0.047
      k.box(
        x,
        y + h / 2,
        0.014,
        0.113,
        h,
        0.11,
        ['#708a88', '#b4763c', '#ece3cc', '#93484a'][(i + (y > 1.4 ? 1 : 0)) % 4]
      )
      panel(k, x, y + h * 0.54, 0.073, 0.078, 0.046, paper)
    }
  }
}

function hairdresser(k: Kit, w: number, barber: boolean) {
  // The mirror faces across the room, with daylight from the side.
  for (const side of [-1, 1])
    for (const z of [-0.823, -2.517]) {
      const angle = side * (z < -1 ? -0.167 : 0.29)
      k.at(side * (w / 2 - 0.044), 0, z, (-side * Math.PI) / 2, () => {
        station(k, barber, angle)
      })
    }
  const fabric = barber ? '#55352b' : '#ad857f'
  k.box(0, 0.236, -3.881, 1.87, 0.456, 0.55, fabric)
  k.box(0, 0.641, -4.094, 1.87, 0.462, 0.142, fabric)
  for (let i = 0; i < 3; i++) framedPrint(k, (i - 1) * 0.841, 1.68, -4.217, 0.61, 0.838, i)
  const x = w * 0.316
  k.at(x, 0, 0.39, 0, () => goods(k, barber))
  k.box(-x, 0.355, 0.354, 1.43, 0.71, 0.47, barber ? oak : paper)
  if (barber) {
    k.at(-x + 0.49, 0, 0.365, 0, () => pole(k))
    k.box(-x + 0.49, 0.8, 0.365, 0.27, 0.183, 0.27, steel)
    k.box(-x - 0.154, 0.991, 0.509, 0.573, 0.572, 0.05, steel)
    k.sign(-x - 0.154, 0.991, 0.537, 0.536, 0.549, '45', '#72462e', paper, 0)
  } else {
    planter(k, -x - 0.38, 0.712, 0.351, 0.134, 2, 0.691)
    for (const [i, t] of ['#d5c2a5', '#a39078', paper].entries())
      k.box(-x + 0.278, 0.775 + i * 0.131, 0.386, 0.488 - i * 0.074, 0.131, 0.327, t)
  }
}

function pictures(k: Kit, w: number) {
  // The smaller prints sit on a low shelf in the curve of the bow.
  // Keep clear space behind the suspended frames to see the back wall.
  for (const s of [-1, 1]) {
    const x = s * w * 0.319
    k.box(x, 0.42, 0.318, 1.85, 0.84, 0.509, paper)
    for (const t of [-1, 1]) {
      const index = s + t + 2,
        u = x + t * 0.436,
        h = t === s ? 0.711 : 0.572
      framedPrint(k, u, 0.851 + h / 2, 0.446, 0.78, h, index)
      if (s < 0 || t < 0) {
        framedPrint(k, u, 1.964, 0.399, 0.693, 0.71, index + 1)
        for (const side of [-1, 1]) k.box(u + 0.262 * side, 2.531, 0.398, 0.009, 0.433, 0.008, steel)
      }
    }
    k.at(s * (w / 2 - 0.039), 0, -2.196, (-s * Math.PI) / 2, () => {
      for (const i of [-1, 0, 1]) framedPrint(k, i * 1.112, 1.547, 0, 0.91, 1.12, i + 1)
    })
  }
  for (const i of [-1, 0, 1]) framedPrint(k, i * 1.258, 1.559, -4.217, 1.064, 0.821, 3 - i)
  k.box(-0.275, 0.515, -2.941, 2.122, 1.03, 0.552, oak)
  for (let i = 0; i < 5; i++)
    k.box(-0.741, 1.054 + i * 0.048, -2.947, 0.344, 0.046, 0.287, i % 2 ? paper : '#5a6b7b')
}

export function bowedRoom(k: Kit, index: number, w: number, h: number, trim: string) {
  shopEntrance(k, 0, 1.302, trim, null, h, 0.437)
  k.at(0, -0.085, -0.038, 0, () => {
    frontRoom(k, 0, w, 4.248, index === 0 ? '#c1b6a3' : '#e6dece', 'weatheredOak:#997254', () => {
      if (index === 2) pictures(k, w)
      else hairdresser(k, w, index === 0)
    })
  })
  // Cover the joint between the stepped floor levels and fixed room head.
  panel(k, 0, h - 0.103, -0.042, w, 0.207, trim)
  panel(k, 0, 0.418, 0.158, 0.32, 0.066, 'metal:#8a7042')
}
