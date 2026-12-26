import type { Vec2 } from '../../geo'
import {
  brick,
  coping,
  eaves,
  frame,
  lead,
  pier,
  pipe,
  pitch,
  plinth,
  side,
  weathered,
} from '../regional/westcottStone'
import { panel } from '../wallPanel'
import { arch, archedLight, at, cloister, dormer, light, middle, range, tiles } from './westcottCourt'
import type { BuildingDetail } from './types'

// Five hipped dormers, alternating lights, and the short stretch of arcade
// turning into the west cloister. The bell hangs by the path along its side.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8292219.html
// https://www.patrickcomerford.com/2021/05/praying-in-lent-and-easter-2021-92.html
const eave = 7.31,
  ridge = 11.3
export default {
  id: 'w100328247',
  name: 'Westcott Old Court library arcade',
  view: [349.36, -458.02, 345.39, -436.845, 5.15],
  wall: brick,
  roof: tiles,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const [se, bend, sw, west, joint, nw, , , ne, chapel] = site.points
    const wall = range(k, site)
    const centres = [-6.72, -3.42, -0.12, 3.18, 6.48]
    const bays = centres.map((x) => arch(x, 2.452))
    const windows = centres.map((x, i) => light(x, i % 2 ? 2 : 3, 5.05, 6.61, { quoins: true }))
    wall(ne, nw, eave, windows, {
      cut: bays,
      paint: (w, foot) => {
        for (let i = 0; i < 5; i++) {
          const x = centres[i]
          cloister(k, bays[i], i === 1 ? 'bench' : i === 4 ? 'door' : 'library')
          dormer(k, x, eave, 1.28, true)
          if (i < 4) {
            k.box(x + 1.65, 2.974, -0.09, 0.913, 0.248, 0.453, coping)
            k.box(x + 1.65, 3.161, -0.16, 0.925, 0.212, 0.463, 'stone:#cbc4b2', -0.255)
          }
        }
        eaves(k, -w / 2, w / 2, eave - 0.038, 0.208)
        pipe(k, -w / 2 + 0.24, foot, eave - 0.05, 0, false)
        // Slender brick chimney shafts flank the dormers.
        for (const x of [-6.61, 6.43]) {
          pier(k, x, -4.37, 0.629, 1.445, 9.35, 13.152)
          k.box(x, 13.178, -4.37, 0.696, 0.086, 1.522, coping)
        }
        // w335347586 meets the west end by this little pointed bell niche.
        k.at(8.115, 0, 0.016, 0, () => {
          panel(k, 0, 1.943, 0, 0.442, 1.396, '#25201c')
          for (const s of [-1, 1]) {
            k.box(s * 0.246, 1.937, 0, 0.093, 1.453, 0.151, coping)
            k.box(s * 0.124, 2.757, 0, 0.094, 0.338, 0.152, coping, 0, 0, s * 0.75)
          }
          k.box(0, 2.491, 0.052, 0.421, 0.064, 0.083, lead)
          k.cyl(0, 2.323, 0.09, 0.079, 0.145, 0.253, 'metal:#80725d', 10)
          k.cyl(0, 2.189, 0.09, 0.162, 0.173, 0.042, 'metal:#665a4e', 10)
          k.cyl(0, 1.858, 0.09, 0.014, 0.014, 0.658, '#b5ab9f', 6)
          k.ball(0, 1.528, 0.09, 0.035, 0.056, 0.035, '#b5ab9f')
        })
      },
    })
    // Library lights on the two slightly different bearings of the rear wall.
    const rear = (a: Vec2, b: Vec2, centres: number[], attic: number[]) => {
      const arches = centres.map((x) => frame(x, 1.82, 0.93, 3.48))
      wall(
        a,
        b,
        eave,
        centres.map((x) => light(x, 3, 4.76, 6.46)),
        {
          cut: arches,
          paint: (w, foot) => {
            plinth(k, -w / 2, w / 2, foot)
            for (const opening of arches) archedLight(k, opening, 3)
            for (const x of attic) dormer(k, x, eave, 1.27, true)
            pipe(k, -w / 2 + 0.243, foot, eave - 0.082, 0, false)
            eaves(k, -w / 2, w / 2, eave - 0.045, 0.17)
          },
        }
      )
    }
    rear(sw, bend, [-3.81, -0.26, 3.38], [-2.54, 2.62])
    rear(bend, se, [-2.24, 1.51], [0.08])
    wall(west, sw, eave, [light(-0.53, 3, 1.01, 3.08), light(-0.53, 3, 4.88, 6.52)], {
      paint: (w, foot) => {
        plinth(k, -w / 2, w / 2, foot)
        eaves(k, -w / 2, w / 2, eave - 0.04, 0.17)
      },
    })
    wall(joint, west, eave)
    wall(nw, joint, eave)
    wall(chapel, ne, eave, [light(0, 1, 4.77, 6.38)])
    wall(se, chapel, eave)
    // The hip at the west end follows the jog against H. At the opposite
    // end the library ridge meets the taller, narrower chapel roof.
    const rW: Vec2 = [337.52, -433.61],
      rE = middle(se, ne)
    const A = at(rW, ridge),
      B = at(rE, ridge)
    pitch(k, [at(ne, eave), at(nw, eave), A, B], tiles)
    for (const [a, b] of [
      [nw, joint],
      [joint, west],
      [west, sw],
    ])
      pitch(k, [at(a, eave), at(b, eave), A], tiles)
    const mid = at(middle(rW, rE), ridge)
    pitch(k, [at(sw, eave), at(bend, eave), mid, A], tiles)
    pitch(k, [at(bend, eave), at(se, eave), B, mid], tiles)
    for (const [a, b] of [
      [se, chapel],
      [chapel, ne],
    ])
      k.tri(at(a, eave), at(b, eave), B, brick, [
        [0, 0],
        [Math.hypot(b[0] - a[0], b[1] - a[1]), 0],
        [0, ridge - eave],
      ])
    k.rod(...A, ...B, 0.074, 'slate:#a7785f', 6)
    side(k, ne, nw, (w) => k.box(0, 0.092, 0.043, w - 0.07, 0.17, 0.173, weathered))
    return true
  },
} satisfies BuildingDetail
