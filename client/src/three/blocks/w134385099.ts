import type { Kit } from '../kit'
import { board } from '../regional/gwydirParts'
import { cup } from '../regional/shopProps'
import { steppedHome } from '../regional/stMatthewsBlocks'
import { panel } from '../wallPanel'
import { hydraulicChair } from './luisBarbershop'
import { recessedShop, shopLights } from './norfolkParade'
import type { BuildingDetail } from './types'

// The operator's 2026 gallery supersedes Harmony Hair in the April panorama.
// https://primebarberscambridge.co.uk/gallery/
const black = '#262326',
  white = '#f2f0ec',
  wood = '#987253',
  metal = 'metal:#aaa9a5'

function pole(k: Kit) {
  const x = 0.142,
    z = 0.13
  k.box(x, 2.141, 0.037, 0.077, 0.476, 0.096, black)
  k.cyl(x, 2.135, z, 0.079, 0.079, 0.388, white, 12)
  for (const side of [-1, 1]) {
    k.cyl(x, 2.135 + side * 0.201, z, 0.099, 0.099, 0.048, black, 12)
    k.cyl(x, 2.135 + side * 0.245, z, 0.046, 0.081, 0.047, black, 10)
  }
  for (const [j, tint] of ['#be2831', '#2049ac'].entries()) {
    const at = (i: number, rise: number): [number, number, number] => {
      const angle = ((i + j * 6) * Math.PI) / 6
      return [x + 0.084 * Math.sin(angle), 1.942 + i * 0.011 + rise, z + 0.084 * Math.cos(angle)]
    }
    for (let i = 0; i < 32; i++) {
      k.tri(at(i, 0), at(i + 1, 0), at(i, 0.036), tint)
      k.tri(at(i, 0.036), at(i + 1, 0), at(i + 1, 0.036), tint)
    }
  }
}
function fit(k: Kit) {
  shopLights(k, [0.841, 2.561, 4.345])
  pole(k)
  k.box(0.187, 1.449, 0.049, 0.211, 0.292, 0.098, metal)
  panel(k, 0.187, 1.514, 0.101, 0.156, 0.015, black)
  k.box(2.7, 2.259, -0.14, 4.623, 0.537, 0.138, '#584334')
  board(k, 2.7, 2.171, -0.068, 4.62, 0.361, (c, w, h) => {
    c.fillStyle = white
    c.fillRect(0, 0, w, h)
    c.fillStyle = black
    c.font = '400 ' + h * 1.05 + 'px "Times New Roman",serif'
    c.fillText('PRIME', w * 0.407, h * 0.526, w * 0.229)
    c.font = '400 ' + h * 0.554 + 'px Georgia,serif'
    c.fillText('barbers', w * 0.621, h * 0.646, w * 0.136)
  })
  // Round projecting box at the left end of the fascia.
  k.cyl(0.581, 2.181, -0.014, 0.134, 0.134, 0.117, black, 12, Math.PI / 2)
  k.cyl(0.581, 2.181, 0.047, 0.119, 0.119, 0.009, white, 12, Math.PI / 2)
  for (const side of [-1, 1])
    k.rod(0.581 - 0.046 * side, 2.201, 0.056, 0.581 + 0.046 * side, 2.263, 0.056, 0.009, black, 4)
  for (const y of [2.142, 2.17]) panel(k, 0.581, y, 0.056, 0.133, 0.012, black)
  // Paper service list. Omit prices and hours that can change.
  k.box(0.671, 1.459, -0.205, 0.242, 0.262, 0.009, white)
  panel(k, 0.671, 1.566, -0.198, 0.236, 0.036, '#78403c')
  for (let j = 0; j < 8; j++)
    panel(k, 0.656, 1.526 - j * 0.024, -0.198, 0.192 - 0.017 * (j % 3), 0.006, '#776962')
  k.sign(3.056, 1.562, -0.177, 0.574, 0.096, 'OPENING TIMES', 'transparent', white, 0, { border: false })
  panel(k, 3.056, 1.505, -0.178, 0.578, 0.012, '#863e32')
  for (const [i, width] of [0.32, 0.26, 0.19, 0.282].entries()) {
    const y = 1.456 - 0.067 * i
    for (const side of [-1, 1]) panel(k, 3.056 + side * width * 0.26, y, -0.178, width * 0.464, 0.014, white)
  }
  for (const z of [-1.19, -2.665, -4.141]) {
    k.at(3.504 - z * 0.097, 0.13, z, -Math.PI / 2 + 0.11 * Math.cos(z), () => hydraulicChair(k))
    k.box(5.133, 1.643, z, 0.042, 1.181, 1.329, black)
    k.box(5.103, 1.646, z, 0.024, 1.151, 1.292, 'glass:#9baba8')
    k.box(4.94, 1.068, z, 0.413, 0.056, 1.409, wood)
    for (let i = 0; i < 4; i++) {
      const h = 0.114 + i * 0.023,
        u = z + 0.507 - i * 0.098
      cup(k, 4.933, 1.095 + h / 2, u, 0.039, 0.039, h, [black, '#768f88', '#b44734', white][i], 7)
      cup(k, 4.933, 1.106 + h, u, 0.017, 0.017, 0.025, black, 6)
    }
    k.box(5.129, 0.426, z - 0.42, 0.032, 0.101, 0.178, white)
    k.rod(5.085, 0.431, z - 0.415, 4.992, 1.049, z - 0.503, 0.008, black, 4)
  }
  for (const x of [0.717, 1.46]) {
    k.box(x, 0.327, -1.127, 0.57, 0.356, 0.501, black)
    k.box(x, 0.555, -1.127, 0.584, 0.124, 0.537, '#363332')
    k.box(x, 0.837, -0.879, 0.582, 0.532, 0.094, black)
    for (const side of [-1, 1]) k.box(x + side * 0.268, 0.663, -1.127, 0.084, 0.263, 0.524, black)
  }
  // Slatted return behind the chairs, with a plain staff door and air unit.
  k.box(2.708, 1.382, -5.352, 4.878, 2.525, 0.092, '#4a372c')
  for (let i = 0; i < 70; i++) panel(k, 0.329 + i * 0.069, 1.378, -5.301, 0.046, 2.48, wood)
  k.box(3.014, 1.151, -5.264, 0.992, 2.078, 0.079, white)
  k.box(2.694, 1.07, -5.196, 0.096, 0.032, 0.067, metal)
  k.box(1.643, 2.276, -5.174, 1.32, 0.302, 0.249, white)
  panel(k, 1.643, 2.182, -5.047, 1.252, 0.035, '#686461')
}

export default {
  id: 'w134385099',
  name: 'Prime Barbers',
  aliases: ['16 Norfolk Street', 'Prime Barbers & Salon'],
  view: [1354.07, -69.82, 1351.23, -78.06, 1.79],
  wall: 'stock:#d8c29f',
  mass(k, b) {
    steppedHome(k, b, 16, (k, s) =>
      recessedShop(
        k,
        s,
        {
          door: 2.26,
          frame: '#f5f5f2',
          base: 0.383,
          pier: 'stock:#d8c29f:#a2947d:0.76',
          flat: '#373634',
          floor: '#a39786',
          plaster: '#f2eadf',
          leaf: '#262526',
          kickplate: 0.204,
        },
        fit
      )
    )
    return true
  },
} satisfies BuildingDetail
