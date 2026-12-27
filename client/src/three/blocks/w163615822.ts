import { quad, upright } from '../regional/clareHallParts'
import { slope } from '../regional/surveyFrame'
import { strip } from '../regional/wallFrame'
import { hallSurvey, iron } from './clareHallMain'
import type { BuildingDetail } from './types'

// Grange Road's covered north stand, Geograph 2624887 (2011) and Avanti's
// section 33 (2025). The six seating sections face south, away from the road.
// https://curufc.com/contact/
const roof = 'enamel:#546854',
  back = 'enamel:#536051',
  rail = 'metal:#c1bcb1'
export default {
  id: 'w163615822',
  name: 'Grange Road rugby ground north stand',
  aliases: ['Cambridge University Rugby Union Football Club north stand'],
  view: [-846, 43, -882, 44.5, 3.2],
  wall: back,
  roof,
  eaves: 6.2,
  roofRise: 1.3,
  mass(k, site) {
    if (site.points.length !== 4) return false
    hallSurvey(k, site, 3, (wall, p) => {
      const w = p[0][0],
        span = (w - 0.48) / 6
      const ridge = 5.48
      slope(k, -0.36, w + 0.35, [0.53, 6.1], [-ridge, 7.5], roof, 0.155)
      slope(k, -0.36, w + 0.35, [-8.26, 6.12], [-ridge, 7.5], roof, 0.14)
      k.box(w / 2, 7.5, -ridge, w + 0.92, 0.11, 0.23, 'metal:#778474')
      for (const d of [-0.49, 8.21]) k.box(w / 2, 6, -d, w + 0.8, 0.19, 0.16, back)
      for (let i = 0; i < 44; i++) {
        const x = (w / 44) * (i + 0.5)
        k.rod(x, 6.117, 0.52, x, 7.51, -ridge, 0.023, back, 4)
      }
      // Rear sheeting and two gable ends. The raked brick cheek meets the
      // height of every terrace, leaving the steelwork visible above it.
      wall(p[1], p[2], (width, base) => {
        quad(k, -width / 2, width / 2, base, 6.21, 0, back)
        quad(k, -width / 2, width / 2, base, 6.21, -0.127, '#383736')
        k.box(0, (base + 1.3) / 2, 0.018, width, 1.3 - base, 0.15, 'brick:#b3977f')
        for (let i = 0; i <= 48; i++)
          k.box((i / 48 - 0.5) * (width - 0.1), 3.76, 0.038, i % 4 ? 0.042 : 0.12, 4.94, 0.103, '#667264')
        for (const x of [-width / 2 + 0.16, -0.1, width / 2 - 0.16])
          k.box(x, (base + 6.2) / 2, 0.145, 0.151, 6.2 - base, 0.162, iron)
      })
      for (const side of [0, 2]) {
        wall(p[side], p[side + 1], (width, base) => {
          const l = -width / 2,
            r = -l,
            high = side === 0 ? r : l,
            low = -high
          const top = low + ((high - low) * ridge) / width
          upright(
            k,
            [
              [l, 5.26],
              [r, 5.26],
              [r, 6.2],
              [top, 7.48],
              [l, 6.2],
            ],
            back
          )
          const a = side === 0 ? 0.95 : 4.05,
            b = side === 0 ? 4.05 : 0.95
          upright(
            k,
            [
              [l, base],
              [r, base],
              [r, b],
              [l, a],
            ],
            'brick:#a4968b'
          )
          strip(k, [l, a, 0], [r, b, 0], 0.13, 0.25, '#8d8277')
          strip(k, [l, a + 0.96, 0], [r, b + 0.96, 0], 0.055, 0.055, rail)
          for (const f of [0.03, 0.35, 0.65, 0.97]) {
            const xx = l + f * width
            k.box(xx, a + (b - a) * f + 0.46, 0, 0.055, 1.03, 0.055, rail)
          }
          k.box(high * 0.98, 4.58, 0, 0.32, 3.1, 0.23, back)
        })
      }
      // The raked brick cheeks already close the ends of the terrace.
      // Draw only its treads and risers, starting with the full pitch-side toe.
      for (let t = 0; t < 10; t++) {
        const y = 0.7 + t * 0.335,
          d = 0.5 + t * 0.765,
          front = t ? d - 0.3825 : 0,
          rear = t === 9 ? 7.83 : d + 0.3825
        quad(k, 0, w, t ? y - 0.335 : -0.245, y, -front, t ? '#77695e' : '#95897e')
        k.tri([0, y, -front], [w, y, -front], [w, y, -rear], '#77695e')
        k.tri([0, y, -front], [w, y, -rear], [0, y, -rear], '#77695e')
        for (let i = 0; i < 6; i++) {
          const x = 0.24 + (i + 0.5) * span
          k.box(x, y + 0.126, -d - 0.08, span - 0.99, 0.25, 0.16, '#4b3c34')
          k.box(x, y + 0.274, -d - 0.08, span - 0.94, 0.095, 0.39, t % 2 ? '#9a826d' : '#89725d')
        }
      }
      for (let i = 0; i <= 6; i++) {
        const x = 0.24 + i * span
        k.box(x, 3.33, -0.115, 0.132, 5.55, 0.147, iron)
        k.box(x, 5.49, -3.83, 0.094, 0.132, 7.49, iron)
        k.rod(x, 4.57, -0.115, x, 5.45, -1.27, 0.055, iron, 4)
        k.rod(x, 5.5, -2.71, x, 6.38, -2.71, 0.047, iron, 4)
        for (const d of [0.28, 3.42, 6.67]) k.box(x, 1.08 + d * 0.44, -d, 0.049, 1.09, 0.049, rail)
        k.rod(x, 1.71, -0.28, x, 4.57, -6.67, 0.034, rail, 5)
        if (i < 6) {
          for (const y of [1.03, 1.54]) k.box(x + span / 2, y, -0.035, span - 0.82, 0.065, 0.065, rail)
          for (const f of [0.05, 0.5, 0.95]) k.box(x + span * f, 1.11, -0.035, 0.056, 0.93, 0.056, rail)
        }
      }
      k.box(w / 2, 5.72, -0.115, w, 0.4, 0.19, back)
    })
    return true
  },
} satisfies BuildingDetail
