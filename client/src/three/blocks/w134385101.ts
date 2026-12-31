import type { Kit } from '../kit'
import { steppedHome } from '../regional/stMatthewsBlocks'
import { panel } from '../wallPanel'
import { recessedShop } from './norfolkParade'
import type { BuildingDetail } from './types'

// https://www.cqc.org.uk/location/1-27775916623
// The former practice's December 2016 inspection mentions reception
// and waiting space. Keep the treatment room and flats private.
const teal = '#355966',
  white = '#eaeae0'
function fit(k: Kit) {
  k.box(2.7, 2.312, -0.121, 4.62, 0.625, 0.172, white)
  k.sign(2.7, 2.327, -0.029, 4.24, 0.325, 'Norfolk Street Dental Surgery', white, teal, 0, {
    border: false,
    font: 'Arial',
    weight: 500,
  })
  k.box(2.7, 2.074, -0.022, 4.62, 0.038, 0.042, teal)
  for (const x of [1.158, 3.909]) panel(k, x, 1.287, -0.187, x < 2 ? 1.44 : 2.273, 0.05, teal)
  for (const x of [2.135, 2.337]) {
    k.box(x, 1.24, -0.35, 0.182, 0.267, 0.01, white)
    for (let i = 0; i < 8; i++)
      panel(k, x, 1.339 - i * 0.029, -0.342, 0.139, i ? 0.008 : 0.021, i ? '#918675' : teal)
  }
  // Only the waiting area is visible above the privacy band.
  for (let i = 0; i < 4; i++) {
    const z = -1.18 - i * 0.877
    k.box(0.694, 0.327, z, 0.418, 0.394, 0.517, '#736d60')
    k.box(0.694, 0.563, z, 0.51, 0.096, 0.541, teal)
    k.box(0.456, 0.834, z, 0.083, 0.546, 0.541, teal, 0, 0, 0.104)
  }
  k.box(3.873, 0.619, -3.416, 2.5, 0.978, 0.654, '#b29b75')
  k.box(3.873, 1.134, -3.416, 2.571, 0.065, 0.695, white)
  k.box(3.321, 1.338, -3.453, 0.481, 0.341, 0.104, '#4b4b48')
  k.box(3.873, 1.876, -5.285, 1.944, 0.713, 0.052, white)
  k.sign(3.873, 1.899, -5.251, 1.609, 0.203, 'RECEPTION', white, teal, 0, {
    font: 'Arial',
    weight: 500,
    border: false,
    tracking: 0.1,
  })
  k.box(1.582, 1.176, -5.3, 0.965, 2.1, 0.082, '#ae9572')
  k.box(1.946, 1.126, -5.214, 0.113, 0.033, 0.071, 'metal:#b3b7b4')
  k.box(4.609, 1.267, -3.246, 0.318, 0.21, 0.121, teal)
  for (let i = 0; i < 3; i++)
    k.box(4.524 + i * 0.083, 1.421, -3.246, 0.078, 0.169, 0.027, [white, '#c5ca9c', '#a4c2c5'][i])
}

export default {
  id: 'w134385101',
  name: 'Norfolk Street Dental Surgery',
  aliases: ['24 Norfolk Street', 'Norfolk Street Dental Practice'],
  view: [1370.85, -66.89, 1368.14, -75.17, 1.79],
  wall: 'stock:#d8c29f',
  mass(k, b) {
    steppedHome(k, b, 24, (k, s) =>
      recessedShop(
        k,
        s,
        {
          door: 2.36,
          frame: '#f3f2e7',
          base: 0.455,
          pier: 'paintedStock:#e8e0cc',
          flat: '#4e5150',
          floor: '#958f87',
          plaster: '#ddd8c8',
          privacy: true,
        },
        fit
      )
    )
    return true
  },
} satisfies BuildingDetail
