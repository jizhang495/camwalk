import type { Vec2 } from '../../geo'
import { brick, coping, iron, lead, pipe, pitch, plinth, side } from '../regional/westcottStone'
import { panel } from '../wallPanel'
import { arch, at, casement, cloister, joinery, range } from './westcottCourt'
import type { BuildingDetail } from './types'

// The white, flat-topped storey was added over the brick and stone arcade.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8292221.html
// https://commons.wikimedia.org/wiki/File:Quadrangle_at_Westcott_House_-_geograph.org.uk_-_2358521.jpg
const parapet = 7.79
const roof = 9.5
const screen = 'matte:#efeee7'
export default {
  id: 'w100328275',
  name: 'Westcott Old Court west cloister',
  view: [363.574, -449.054, 339.086, -452.714, 4.275],
  wall: brick,
  roof: lead,
  eaves: roof,
  roofRise: 0,
  mass(k, site) {
    const wall = range(k, site)
    const [turn, back, , hall, , , south, notch, joint, corner] = site.points
    const attic = (span: number, centres: number[]) => {
      panel(k, 0, (roof + parapet) / 2, 0, span, roof - parapet, screen)
      k.box(0, parapet, 0.015, span, 0.075, 0.106, coping)
      k.box(0, roof - 0.085, 0.073, span + 0.12, 0.12, 0.39, joinery)
      k.box(0, roof - 0.009, 0.067, span + 0.15, 0.066, 0.42, lead)
      for (const x of centres) {
        casement(k, x, parapet + 0.075, 1.11, 1.37, 2)
        for (const dx of [-1.06, 1.06]) panel(k, x + dx, 8.62, 0.012, 0.022, 1.51, '#d3d2ca')
      }
    }
    const step = Math.hypot(hall[0] - south[0], hall[1] - south[1]) / 9
    const centres = Array.from({ length: 9 }, (_, i) => (i - 4) * step)
    const arcade = centres.map((x) => arch(x, step - 0.63))
    wall(south, hall, parapet, [], {
      cut: arcade,
      paint: (w, foot) => {
        attic(w, centres)
        const balcony = 3 * step
        for (let j = 0; j < centres.length; j++) {
          const x = centres[j],
            wide = j > 5
          cloister(k, arcade[j], j === 1 || j === 4 ? 'door' : j === 8 ? 'screen' : 'wall')
          if (j < 8) {
            k.box(x + step / 2, 2.886, -0.085, 0.666, 0.24, 0.296, coping)
            k.box(x + step / 2, 3.034, -0.084, 0.684, 0.087, 0.348, 'stone:#dbc5a4')
          }
          if (wide) casement(k, x, 3.64, 2.43, 2.714, 3, 2.12)
          else {
            const full = j === 1 || j === 4,
              span = j === 5 ? 0.64 : 1.26
            casement(k, x, full ? 3.67 : 4.39, span, full ? 2.2 : 1.48, j === 5 ? 1 : 2)
            if (full) {
              k.box(x, 4.684, 0.19, 1.31, 0.044, 0.053, iron)
              for (let m = -3; m <= 3; m++) k.box(x + m * 0.201, 4.18, 0.19, 0.018, 1, 0.018, iron)
            } else k.box(x, 4.015, 0.019, span, 0.658, 0.079, 'stone:#d0b080')
          }
        }
        // One continuous iron balcony across the three transomed pairs
        // next to the hall. There are shorter guards at the other doors.
        k.box(balcony, 3.556, 0.422, balcony + 0.12, 0.162, 0.911, 'portland:#b6ab96')
        k.box(balcony, 4.708, 0.842, balcony + 0.06, 0.043, 0.045, iron)
        k.box(balcony, 3.783, 0.842, balcony + 0.06, 0.044, 0.045, iron)
        for (let j = 0; j <= 54; j++)
          k.box(balcony * (0.5 + j / 54), 4.145, 0.842, j % 18 ? 0.019 : 0.043, 1.112, 0.024, iron)
        for (const s of [-1, 1]) {
          k.box(balcony * (1 + s * 0.5), 4.71, 0.42, 0.04, 0.044, 0.86, iron)
          for (let j = 0; j < 4; j++)
            k.box(balcony * (1 + s * 0.5), 4.145, 0.12 + j * 0.18, 0.022, 1.112, 0.022, iron)
        }
        for (let i = 0; i <= 3; i++) {
          const x = balcony / 2 + step * i
          k.box(x, 3.425, 0.4, 0.226, 0.133, 0.86, coping)
          k.box(x, 3.24, 0.285, 0.156, 0.112, 0.694, coping, -0.476)
        }
        pipe(k, -w / 2 + 0.11, foot, parapet - 0.13, 0, false)
      },
    })
    // The private garden elevation narrows on its way south to Block G.
    const west = [-11.35, -8.06, -4.76, -1.52, 1.66, 4.88, 8.1, 11.3]
    wall(back, turn, parapet, [], {
      paint: (w, foot) => {
        plinth(k, -w / 2, w / 2, foot, 0.51)
        attic(w, west)
        west.forEach((x, i) => {
          const small = i === 3 || i === 6
          casement(k, x, small ? 1.42 : 0.97, small ? 0.79 : 1.4, small ? 1.02 : 1.71, small ? 1 : 2)
          casement(k, x, 4.52, 1.33, 1.58, 2)
        })
        for (const x of [-9.7, 0.06, 9.7]) pipe(k, x, foot, parapet - 0.09)
      },
    })
    wall(turn, corner, parapet, [], {
      paint: (w, foot) => {
        attic(w, [0])
        casement(k, 0, 1.21, 1.157, 1.53, 2)
        casement(k, 0, 4.48, 1.157, 1.6, 2)
        plinth(k, -w / 2, w / 2, foot)
      },
    })
    // The last cloister turns into this corner. Keep its side wall clear
    // below the upper casement on the narrow return beside the hall.
    wall(hall, back, parapet, [], {
      paint: (w) => {
        attic(w, [-2.82])
        casement(k, -2.82, 4.48, 1.157, 1.6, 2)
      },
    })
    const close = (a: Vec2, b: Vec2) => side(k, a, b, (w) => panel(k, 0, roof / 2, 0, w, roof, brick))
    close(corner, joint)
    close(joint, notch)
    close(notch, south)
    pitch(
      k,
      [back, hall, south, notch, turn].map((p) => at(p, roof)),
      lead
    )
    pitch(
      k,
      [turn, notch, joint, corner].map((p) => at(p, roof)),
      lead
    )
    return true
  },
} satisfies BuildingDetail
