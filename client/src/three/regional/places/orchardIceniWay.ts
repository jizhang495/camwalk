import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { casement } from '../orchardAsterParts'
import { gardenRails, pipe } from '../orchardFacades'
import { bentRoof } from '../orchardSweetpeaBends'
import { chalk, entrance, keyed, slate, stock, trim, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lamps, rails } from './plans/orchardIceniWay'

const buff = coat('gault:#c79669')
const eave = 8.443
const white = 'enamel:#f4eee0'

function frontage(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const first = site.id === 'w262226507'
  const fifth = site.id === 'w262226509'
  const third = !first && !fifth
  const top = fifth ? 10.699 : 10.527
  const h = fifth ? 8.174 : eave
  bentRoof(k, [c, d, a, b], h, top, buff.tint, slate, 'both')
  walls(k, site, h, ({ w }, base, i) => {
    if ((i === 1 && !first) || (i === 3 && !fifth)) return
    panel(k, -w / 2, w / 2, base, h, 0, buff)
    if (i === 2) {
      const x = w * 0.283
      if (fifth) {
        panel(k, -w / 2, w / 2, base, 2.718, 0.033, chalk)
        k.box(0, 2.747, 0.069, w, 0.101, 0.184, trim)
      } else {
        panel(k, -w / 2, w / 2, 5.806, h, 0.043, chalk)
        k.box(0, 5.798, 0.069, w, 0.093, 0.164, trim)
      }
      if (third) {
        k.box(-x, (5.842 + base) / 2, 0.197, 2.051, 5.842 - base, 0.529, 'render:#c5745e')
        k.box(-x, 5.898, 0.211, 2.149, 0.102, 0.627, trim)
      }
      k.box(0, h - 0.046, 0.15, w, 0.139, 0.253, 'metal:#393837')
      for (const sign of [-1, 1]) {
        const bay = third && sign === -1
        k.at(0, 0, bay ? 0.463 : 0, 0, () => {
          for (const y of [1.399, 4.281]) {
            if (bay || (fifth && y < 2)) casement(k, x * sign, y, 1.132, 1.222)
            else keyed(k, x * sign, y, 1.139, 1.274)
          }
        })
        k.at(0, 0, 0.043, 0, () => casement(k, x * sign, 7.15, 1.161, 1.075))
      }
      keyed(k, 0, 4.303, 0.557, 1.214, 1)
      k.box(0, 7.237, 0.052, 0.774, 1.153, 0.119, trim)
      k.at(0, 0, 0.112, 0, () => casement(k, 0, 7.241, 0.448, 0.773, 1, 'none'))
      k.box(0, 1.175, 0.076, 1.383, 2.296, 0.191, trim)
      k.at(0, 0, 0.158, 0, () => entrance(k, 0, white, 1.968))
      if (first || third) pipe(k, w / 2 - 0.201, h)
      verge(k, -w / 2 + 0.104, fifth ? 6.857 : first ? 6.259 : 6.377, h, top)
      if (fifth) verge(k, w / 2 - 0.121, 6.857, h, top)
      if (first) {
        k.box(-1.103, 0.643, 0.077, 0.451, 0.789, 0.127, '#f3e8dc')
        k.box(-3.464, 3.956, 0.079, 0.223, 0.319, 0.16, '#f3ede7')
        k.box(-3.464, 3.917, 0.161, 0.208, 0.096, 0.014, '#8d2924')
      }
      if (third)
        for (const s of [-1, 1]) {
          k.box(s * 0.897, 2.301, 0.237, 0.079, 0.061, 0.484, 'metal:#373432')
          k.rod(s * 0.897, 2.303, 0.471, s * 0.897, 1.792, 0.468, 0.012, 'metal:#52483c', 4)
          k.ball(s * 0.897, 1.774, 0.468, 0.152, 0.121, 0.146, '#60562c')
        }
    } else if (i === 0) {
      for (const u of [-2.293, 0, 2.293]) for (const y of [1.368, 4.271, 7.097]) casement(k, u, y, 1.21, 1.227)
    } else {
      for (const y of [1.407, 4.27, 7.111]) casement(k, 0.318, y, 0.721, 1.112, 1)
      pipe(k, w / 2 - 0.156, h)
    }
  })
}

// The two lower houses have quite different cross sections. No. 7
// presents a long eave to the street. No. 9 has its gable at the road.
function lower(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points,
    ninth = site.id === 'w262234093'
  const h = ninth ? 5.412 : 5.296
  bentRoof(k, ninth ? [b, c, d, a] : [c, d, a, b], h, ninth ? 7.727 : 6.918, stock.tint, slate, 'both')
  walls(k, site, h, ({ w }, base, i) => {
    if (ninth ? i === 1 : i === 3) return
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i === 2) {
      entrance(k, ninth ? 1.316 - w / 2 : 0, white, 1.946)
      for (const x of ninth ? [1.093] : [-2.813, 2.813]) {
        keyed(k, x, 1.425, 1.236, 1.123)
        casement(k, x, 4.063, 1.204, 1.219)
      }
      if (!ninth) casement(k, 0, 4.079, 0.613, 1.125, 1)
      pipe(k, w / 2 - 0.19, h)
    } else {
      for (const x of w > 7 ? [-2.342, 2.342] : [0])
        for (const y of [1.391, 4.049]) casement(k, x, y, 1.221, 1.14)
    }
  })
}

export default {
  homes: {
    w262226507: frontage,
    w262226508: frontage,
    w262226509: frontage,
    w262289386: lower,
    w262234093: lower,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    lampColumn(k, ...lamps[0], 1.944, 8.316, 'metal:#38465c')
    lampColumn(k, ...lamps[1], -1.014, 5.836, 'metal:#a6a39e')
  },
} satisfies Place
