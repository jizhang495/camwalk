import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { paintedSheet, rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { front140, marker, pots } from './plans/sciencePark140'

const black = 'metal:#242427'
function number(k: Kit) {
  k.box(0, 0.836, 0, 1.336, 1.673, 0.287, black)
  k.box(0, 0.871, 0.144, 1.302, 1.589, 0.014, 'enamel:#e8e5e3')
  // The number reads upwards. The tenancy changed after the photo,
  // so only the permanent part of the enamel panel carries lettering.
  const { map, onBeforeRender } = paintedSheet(416, 508, (ctx) => {
    ctx.fillStyle = '#191b1e'
    ctx.font = 'bold 23px Arial, sans-serif'
    for (const [i, label] of ['CAMBRIDGE', 'SCIENCE', 'PARK'].entries()) ctx.fillText(label, 202, 48 + 26 * i)
    ctx.translate(145, 248)
    ctx.rotate(-Math.PI / 2)
    ctx.font = '125px Arial, sans-serif'
    ctx.fillText('140', 0, 0)
  })
  const ink = new MeshStandardMaterial({ map, roughness: 0.64, alphaTest: 0.37 })
  ink.onBeforeRender = onBeforeRender
  const plate = new Mesh(new PlaneGeometry(1.302, 1.589), ink)
  plate.position.set(0, 0.871, 0.157)
  k.mountSign(plate)
}

export default {
  *paint(k) {
    k.at(...front140, () => {
      // Widening pavement on the inside of the bend. The driveway and
      // eastern through path stay on their own mapped surfaces.
      pave(
        k,
        [
          [-12.72, 8.74],
          [-12.72, 10.416],
          [7.644, 10.652],
          [9.806, 7.868],
          [12.412, 5.087],
          [15.237, 3.508],
          [14.8, -0.08],
          [0, -0.08],
          [0, 8.74],
        ],
        0.047,
        'flags:#c5b8a3'
      )
      rigid(k, k.ground(marker[0], marker[1]), () => k.at(marker[0], 0, marker[1], marker[2], () => number(k)))
      for (const [i, [x, z]] of pots.entries()) {
        rigid(k, k.ground(x, z), () => {
          k.box(x, 0.307, z, 0.583, 0.553, 0.583, black)
          k.box(x, 0.583, z, 0.63, 0.064, 0.63, black)
          k.cyl(x, 1.509, z, 0.047, 0.065, 1.87, 'matte:#695443', 6)
          const crown = foliage(i % 2 ? '#65752f' : '#82903b')
          k.ball(x, 2.437, z, 0.576, 0.542, 0.568, crown.core)
          leafyShrub(k, [x, 2.014, z], 1.242, 0.989, crown, { seed: i + 1.65, size: 0.172, cards: 48 })
        })
      }
    })
    yield
  },
} satisfies Place
