import { sheet } from '../regional/placeParts'
import { between, board, door, elevations, light, loading, point } from './brickyardEstate'
import type { BuildingDetail } from './types'

// The 2018/19 particulars put the steel frame at about 5.37 m to eaves.
// The yard side steps back twice. The reverse is much plainer, with a
// large board on the short railway end in the May 2025 Railpen views.
const brick = 'brick:#b5745d'
const cladding = 'metal:#5f5249'
const roof = 'metal:#9d9278'
const h = 5.37
const ridge = 6.8

export default {
  id: 'w133375959',
  name: 'Brickyard stepped transport depot',
  partOf: 'w133390997',
  tenantUnverified: true,
  view: [2200.553, -720.431, 2212.453, -713.971, 2.565],
  wall: brick,
  roof,
  eaves: h,
  roofRise: ridge - h,
  mass(k, site) {
    const p = site.points,
      e = p.map((v) => point(v, h))
    // Hips over the deep end, then a second ridge on the offset end bay.
    const l = between(p[9], p[6], 0.5)
    const r = between(between(p[9], p[0], 0.8), between(p[6], p[5], 0.6), 0.5)
    const a = point(l, ridge),
      b = point(r, ridge)
    const end = between(p[2], p[3], 0.5)
    const c = point(between(between(p[1], p[4], 0.5), end, 0.24), ridge)
    const d = point(end, ridge)
    for (const face of [
      [e[9], e[0], b, a],
      [e[0], e[4], b],
      [e[4], e[5], b],
      [e[5], e[6], a, b],
      [e[6], e[7], a],
      [e[7], e[8], a],
      [e[8], e[9], a],
      [e[1], e[2], d, c],
      [e[3], e[4], c, d],
      [e[4], e[0], c],
      [e[0], e[1], c],
    ])
      sheet(k, face, roof)
    sheet(k, [e[2], e[3], d], cladding)
    k.rod(...a, ...b, 0.087, 'metal:#867e6f', 5)
    k.rod(...c, ...d, 0.087, 'metal:#867e6f', 5)
    // The particulars describe daylight panels, without giving a count.
    for (const t of [0.26, 0.54, 0.82]) {
      const panel = (x: number, y: number) =>
        point(between(between(p[6], p[5], x), between(l, r, x), y), h + (ridge - h) * y + 0.033)
      sheet(
        k,
        [panel(t + 0.033, 0.22), panel(t - 0.033, 0.22), panel(t - 0.033, 0.79), panel(t + 0.033, 0.79)],
        'metal:#d5d7c9'
      )
    }
    elevations(
      k,
      site,
      h,
      { brick, cladding },
      {
        0: { openings: [door(0.78, 'enamel:#544d43')] },
        1: { pipes: [7.66] },
        2: { gutter: false, openings: [light(2.53, 1.72, 1.45, 0.74, 2)] },
        3: { pipes: [-7.13], openings: [loading(-2.43, 3.58, 'enamel:#74695a'), door(2.24, 'enamel:#5f5443')] },
        4: { pipes: [1.99] },
        5: {
          openings: [
            loading(1.39, 3.96, 'enamel:#686d70', true),
            door(-3.22, 'enamel:#575451'),
            light(-4.28, 2.41, 3.47, 0.99, 3),
          ],
        },
        6: { openings: [light(0.74, 1.69, 3.47, 0.99, 2)] },
        7: {
          openings: [
            loading(-1.74, 3.96, 'enamel:#706e68', true),
            door(1.48, 'enamel:#494c49', true),
            light(3.49, 1.8, 1.02, 1.2, 2),
            light(2.58, 3.56, 3.47, 0.99, 4),
          ],
        },
        8: { pipes: [-7.55], openings: [door(5.59, 'enamel:#474648', true), light(5.53, 1.77, 3.36, 0.82, 2)] },
        9: { pipes: [-12.34, -0.64, 11.86], openings: [door(9.56, 'enamel:#5f534d')] },
      },
      (edge) => {
        if (edge === 8) board(k, -1.56, 3.88, 9.73, 1.76, 'UNITS  2 – 4', '#303634')
      }
    )
    return true
  },
} satisfies BuildingDetail
