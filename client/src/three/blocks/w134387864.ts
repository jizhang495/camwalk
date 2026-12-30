import type { Kit } from '../kit'
import { counter, shelves } from './displayJoinery'
import { paradeRoom, plate } from './paradeDisplays'
import { paradeDormer } from './paradeRoofs'
import type { BuildingDetail } from './types'

// https://capturingcambridge.org/centre/kings-parade/19-kings-parade/
// https://britishlistedbuildings.co.uk/101126178-18-21-kings-parade-cambridge-market-ward
// https://www.colourmydays.com/place/kings-parade-buildings-attractions-and-shops-a-must-visit-in-cambridge/
// Spudgun67, 6 April 2026. The name is gilt on the left window.
// https://commons.wikimedia.org/wiki/File:19_King%27s_Parade_Cambridge_CB2_1SP.jpg
const blue = '#18376e'
const edge = '#265398'
const ivory = '#fff8e6'
const gilt = '#f6d484'
const chalk = '#f3efe2'
const sides = [-1, 1]

function casement(k: Kit, x: number, y: number, height: number) {
  k.box(x, y, 0.133, 1.54, height, 0.083, '#4f4843')
  k.box(x, y, 0.18, 1.41, height - 0.1, 0.055, 'glass:#667682')
  for (const dx of [-0.702, 0, 0.702]) k.box(x + dx, y, 0.226, 0.077, height, 0.072, chalk)
  for (const f of [-0.48, 0.18, 0.48]) k.box(x, y + f * height, 0.226, 1.47, 0.075, 0.077, chalk)
  k.box(x, y + height / 2 + 0.05, 0.198, 1.718, 0.096, 0.285, '#ded7c7')
  k.box(x, y - height / 2 - 0.056, 0.198, 1.69, 0.112, 0.26, '#cec8b8')
}

function bear(k: Kit, x: number, y: number, z: number, fur: string, scarf: string) {
  k.ball(x, y + 0.106, z, 0.095, 0.115, 0.085, fur)
  k.ball(x, y + 0.242, z, 0.109, 0.095, 0.085, fur)
  for (const side of sides) {
    k.ball(x + side * 0.086, y + 0.31, z, 0.043, 0.047, 0.04, fur)
    k.ball(x + side * 0.101, y + 0.126, z, 0.044, 0.081, 0.048, fur)
    k.ball(x + side * 0.062, y + 0.047, z + 0.064, 0.048, 0.046, 0.059, fur)
    k.ball(x + side * 0.043, y + 0.256, z + 0.079, 0.013, 0.014, 0.013, '#28231f')
  }
  k.ball(x, y + 0.217, z + 0.079, 0.05, 0.036, 0.028, '#eed4a1')
  k.ball(x, y + 0.235, z + 0.103, 0.019, 0.013, 0.013, '#28231f')
  k.cyl(x, y + 0.17, z, 0.086, 0.1, 0.046, scarf, 8)
  k.box(x - 0.043, y + 0.12, z + 0.091, 0.05, 0.129, 0.024, scarf, 0, 0, -0.215)
}

function souvenirs(k: Kit, x: number, width: number) {
  const colours = ['#9a3141', '#407080', '#d7a64a', '#e7dcc2', '#243453', '#9ab29a']
  k.box(x, 0.414, 0.025, width, 0.637, 0.829, blue)
  k.box(x, 0.4, 0.445, width - 0.11, 0.472, 0.029, edge)
  k.box(x, 0.4, 0.465, width - 0.176, 0.41, 0.022, blue)
  k.box(x, 0.756, 0.041, width, 0.07, 0.886, edge)
  k.box(x, 1.765, 0.419, width, 2.005, 0.009, plate)
  // The risers step back under a row of soft toys. Keep the brass
  // lettering clear against the darker stock wall behind the glass.
  for (let row = 0; row < 3; row++) {
    const z = 0.259 - 0.291 * row
    const y = 0.804 + 0.235 * row
    k.box(x, y - 0.016, z, width - 0.079, 0.032, 0.286, '#ba8857')
    if (row) k.box(x, y - 0.133, z + 0.111, width - 0.106, 0.212, 0.045, '#895539')
    if (row === 2) {
      for (let i = -2; i <= 2; i++) bear(k, x + i * 0.371, y, z, i % 2 ? '#754837' : '#b68152', colours[i + 2])
      continue
    }
    for (let i = 0; i < 9; i++) {
      const u = x + ((i - 4) * (width - 0.113)) / 9
      const colour = colours[(i + row * 2) % 6]
      if (row) {
        k.box(u, y + 0.111, z, 0.182, 0.222, 0.031, ivory, -0.16)
        k.box(u, y + 0.123, z + 0.022, 0.156, 0.146, 0.02, colour, -0.16)
        k.box(u, y + 0.09, z + 0.047, 0.132, 0.046, 0.012, '#d7b883')
        k.box(u + 0.04, y + 0.132, z + 0.042, 0.031, 0.079, 0.012, '#d7b883')
      } else {
        k.cyl(u, y + 0.076, z, 0.069, 0.061, 0.15, colour, 10)
        k.cyl(u, y + 0.147, z, 0.07, 0.07, 0.014, ivory, 10)
        k.ball(u + 0.072, y + 0.083, z, 0.046, 0.052, 0.019, colour)
        k.box(u, y + 0.085, z + 0.065, 0.064, 0.044, 0.009, gilt)
      }
    }
  }
  for (const side of sides) {
    const u = x + side * (width / 2 - 0.217)
    for (let j = 0; j < 6; j++)
      k.ball(
        u + Math.sin(j * 4) * 0.062,
        2.721 - j * 0.096,
        0.272,
        0.108 - 0.009 * j,
        0.105,
        0.073,
        j % 2 ? '#47734a' : '#375a35'
      )
  }
  const type = { border: false, weight: 400, height: 0.914, font: 'Georgia, serif' }
  k.sign(x, 2.451, 0.433, 1.262, 0.302, 'PARADE', 'transparent', gilt, 0, type)
  k.sign(x, 2.241, 0.433, 1.167, 0.143, 'THE GIFT SHOP', 'transparent', gilt, 0, type)
  for (const y of [2.154, 2.318]) k.box(x, y, 0.43, 1.257, 0.014, 0.005, gilt)
}

// Both sides of the checkerboard threshold turn back to the glazed door.
function entrance(k: Kit) {
  const x = 1.021
  const recess = -0.352
  k.box(1.133, 0.103, 0.034, 2.034, 0.023, 0.826, '#292729')
  for (let i = 0; i < 13; i++) {
    for (let j = i % 2; j < 5; j += 2)
      k.box(0.197 + i * 0.156, 0.117, 0.35 - j * 0.156, 0.156, 0.007, 0.156, ivory)
  }
  for (const s of sides) {
    const u = x + s * 0.583
    const v = s < 0 ? 0.163 : 2.23
    k.box(u, 1.433, recess, 0.126, 2.706, 0.149, blue)
    k.box(v, 1.438, 0.416, 0.087, 2.707, 0.109, edge)
    const width = Math.hypot(v - u, 0.768)
    k.at((u + v) / 2, 0, 0.032, -Math.atan2(0.768, v - u), () => {
      k.box(0, 0.443, 0, width, 0.687, 0.087, blue)
      k.box(0, 1.773, 0, width, 2.021, 0.011, plate)
      k.box(0, 0.768, 0, width, 0.066, 0.108, edge)
    })
  }
  k.box(x, 1.537, recess, 1.079, 2.444, 0.009, plate)
  k.box(x, 0.343, recess, 1.086, 0.472, 0.093, blue)
  k.box(x, 2.351, recess, 1.078, 0.247, 0.103, blue)
  k.sign(x, 2.355, recess + 0.057, 0.212, 0.171, '19', 'transparent', gilt, 0, { border: false })
  k.box(x - 0.441, 1.193, recess + 0.068, 0.041, 0.54, 0.046, 'metal:#ceaf67')
  for (const y of [0.964, 1.422]) k.box(x - 0.441, y, recess + 0.033, 0.04, 0.047, 0.114, 'metal:#ceaf67')
  // Narrow card rack and a Union flag above the right return.
  for (let j = 0; j < 4; j++) {
    const y = 0.828 + 0.272 * j
    k.box(1.903, y, -0.355, 0.278, 0.039, 0.235, '#b28e63')
    k.box(1.903, y + 0.123, -0.331, 0.253, 0.211, 0.069, j % 2 ? ivory : '#cebba1')
    k.box(1.903, y + 0.128, -0.289, 0.213, 0.162, 0.022, j % 2 ? '#628a9e' : '#a16949')
  }
  k.box(1.913, 2.412, -0.336, 0.353, 0.529, 0.047, '#1e3260')
  for (const s of sides) k.box(1.913, 2.412, -0.308, 0.046, 0.595, 0.012, ivory, 0, 0, s * 0.578)
  for (const [i, tint] of [ivory, '#ac2e39'].entries()) {
    const z = -0.294 + 0.012 * i
    k.box(1.913, 2.412, z, 0.104 - i * 0.052, 0.529, 0.014, tint)
    k.box(1.913, 2.412, z, 0.353, 0.104 - i * 0.052, 0.011, tint)
  }
}

function giftShop(k: Kit, w: number) {
  paradeRoom(k, w, 2.712, 5.36, 0.109, '#c4a47c', '#9b714c')
  const stock = ['#b93440', '#5a8aa3', '#e2b046', '#344670', '#f0e1c6']
  k.at(-1.242, 0, -3.998, 0, () => counter(k, 2.339, blue, '#b98759'))
  k.at(-0.575, 0, -5.156, 0, () => shelves(k, 3.658, ivory, stock, 5))
  k.at(1.539, 0, -2.52, 0.109 - Math.PI / 2, () => shelves(k, 3.396, '#a46e40', stock))
  // Four-sided postcard carousel with a wire lip along each row.
  k.at(-0.064, 0, -1.797, Math.PI / 6, () => {
    k.cyl(0, 0.037, 0, 0.292, 0.326, 0.074, blue, 10)
    k.cyl(0, 0.974, 0, 0.034, 0.034, 1.831, 'metal:#aa9974', 8)
    for (let i = 0; i < 4; i++) {
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        k.box(0, 1.072, 0.196, 0.414, 1.432, 0.03, edge)
        for (let j = 0; j < 6; j++) {
          const y = 0.492 + j * 0.23
          for (const s of sides) {
            const x = s * 0.099
            k.box(x, y, 0.23, 0.18, 0.211, 0.038, ivory)
            k.box(x, y + 0.014, 0.253, 0.148, 0.147, 0.01, stock[(i + j + s + 1) % stock.length])
          }
          k.box(0, y - 0.067, 0.263, 0.421, 0.019, 0.014, 'metal:#bdad88')
        }
      })
    }
    k.box(0, 1.819, 0, 0.467, 0.072, 0.469, blue)
  })
}

export default {
  id: 'w134387864',
  shopOpenings: [{ from: [22.98, -102.44], to: [22.13, -97.69], head: 2.81 }],
  name: '19 King’s Parade · Parade Gifts',
  view: [16.52, -100.51, 22.55, -100.06, 3.44],
  wall: chalk,
  roof: 'slate:#ae7760',
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) > -0.9) return false
    // K043 shares the west building line. Carry the roughcast past that shell.
    k.box(0, (h + 3.52) / 2, 0.054, w, h - 3.52, 0.145, chalk)
    k.box(0, h - 0.097, 0.16, w, 0.208, 0.285, '#c8c1b1')
    k.box(0, h, 0.192, w, 0.1, 0.389, '#494941')
    for (const side of sides) {
      const x = side * w * 0.247
      paradeDormer(k, x, h)
      casement(k, x, 5.04, 1.779)
      casement(k, x, 8.025, 1.584)
    }
    const enamel = '#b6a17b'
    k.cyl(0, 5.34, 0.164, 0.345, 0.345, 0.114, '#c6b693', 24, Math.PI / 2)
    k.cyl(0, 5.34, 0.22, 0.309, 0.309, 0.049, enamel, 24, Math.PI / 2)
    k.sign(0, 5.376, 0.251, 0.554, 0.112, 'EDWARD FITZGERALD', enamel, '#726248', 0, { border: false })
    k.sign(0, 5.261, 0.251, 0.47, 0.106, '1809 – 1883', enamel, '#726248', 0, { border: false })

    k.at(0, 0.098, 0, 0, () => giftShop(k, w))
    const outer = w / 2 - 0.179
    const span = outer + 0.16
    souvenirs(k, 0.16 - span / 2, span)
    entrance(k)
    for (const side of sides) k.box(side * (w / 2 - 0.094), 1.74, 0.193, 0.188, 3.47, 0.568, blue)
    k.box(0, 0.049, 0.247, w, 0.098, 0.507, '#bcb5a7')
    k.box(0, 3.151, 0.226, w, 0.685, 0.468, blue)
    for (const y of [2.808, 3.52]) k.box(0, y, 0.266, w, 0.081, 0.548, edge)
    k.box(1.133, 2.781, 0.042, 2.169, 0.055, 0.824, blue)
    k.box(1.014, 2.738, -0.021, 0.32, 0.046, 0.219, 'light:#ffdf95')
    return true
  },
} satisfies BuildingDetail
