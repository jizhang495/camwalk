import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { casement } from '../orchardAsterParts'
import { garageDoor, gardenRails, pipe } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { chalk, entrance, keyed, slate, trim, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { angle, blade, garden, lamp, rails } from './plans/orchardIceniCorner'

const stock = coat('gault:#cd9e76')
const green = coat('render:#d3ddc6')

function timber(k: Kit, x: number) {
  k.box(x, 2.621, 0.14, 2.889, 5.626, 0.394, 'matte:#654f44')
  for (let j = -8; j <= 8; j++)
    k.box(x + j * 0.169, 2.702, 0.341, 0.154, 5.46, 0.022, j % 3 ? 'matte:#8f796a' : 'matte:#826752')
  k.box(x, 5.481, 0.171, 2.963, 0.104, 0.472, 'metal:#56514e')
  k.at(x, 0, 0.364, 0, () => {
    for (const s of [-1, 1]) for (const y of [1.415, 4.124]) casement(k, 0.64 * s, y, 0.514, 1.246, 1)
  })
  for (const s of [-1, 1]) casement(k, x + 0.638 * s, 7.012, 0.507, 1.167, 1)
}

function frontage(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const first = site.id === 'w262226505'
  const depth = first ? 7.582 : 6.785
  const h = 8.282,
    high = 10.493
  const basePaint = first ? chalk : green
  bentRoof(k, [a, b, c, d], h, high, stock.tint, slate, 'both')
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, 2.821, 0, basePaint)
    panel(k, -w / 2, w / 2, 2.821, h, 0, stock)
    k.box(0, 2.835, 0.061, w, 0.077, 0.143, trim)
    if (i === 0) {
      k.box(0, h - 0.014, 0.118, w, 0.109, 0.251, 'metal:#383531')
      for (const s of [-1, 1]) {
        const x = s * w * 0.301
        verge(k, s * (w / 2 - 0.141), depth, h, high)
        casement(k, x, 1.319, 1.233, 1.196)
        keyed(k, x, 4.191, 1.216, 1.208)
        casement(k, x, 7.109, 1.259, 1.163)
      }
      keyed(k, 0, 4.187, 0.583, 1.183, 1)
      casement(k, 0, 7.107, 0.565, 1.124, 1)
      entrance(k, 0, 'enamel:#efeada', 2.251)
      pipe(k, -w / 2 + 0.207, h)
    } else if (i === 2) {
      for (const y of [1.311, 4.169, 7.067]) for (const x of [-2.268, 2.291]) casement(k, x, y, 1.274, 1.243)
      entrance(k, 0, 'enamel:#e5e0d3')
    } else if (first && i === 1) timber(k, 0.364)
    else if (i === 3 && first) pipe(k, -w / 2 + 0.181, h)
  })
}

// The third house turns away from the camera at the mouth of the service
// lane. Its taller rear ridge is measured. Openings follow the near pair.
function turn(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  const h = 8.106,
    high = 10.656
  const ll = at(mix(c, b), high),
    rr = at(mix(d, e), high)
  sheet(k, [at(c, h), at(d, h), rr, ll], slate)
  sheet(k, [at(d, h), at(e, h), rr], stock.tint)
  sheet(k, [at(e, h), at(f, h), ll, rr], slate)
  sheet(k, [at(f, h), at(a, h), ll], stock.tint)
  sheet(k, [at(a, h), at(b, h), ll], slate)
  sheet(k, [at(b, h), at(c, h), ll], stock.tint)
  k.rod(...ll, ...rr, 0.066, slate, 6)
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i === 2) {
      panel(k, -w / 2, w / 2, base, 2.763, 0.032, chalk)
      entrance(k, 0, 'enamel:#f1eedc')
      for (const s of [-1, 1]) {
        for (const y of [1.299, 4.088, 6.921]) casement(k, s * 2.174, y, 1.117, 1.209)
        verge(k, s * (w / 2 - 0.14), 8.108, h, high)
      }
      pipe(k, -w / 2 + 0.212, h)
      for (const y of [4.172, 6.977]) casement(k, 0, y, 0.591, 1.195, 1)
    } else if (i === 4) for (const y of [1.341, 4.237, 6.977]) casement(k, 0.82, y)
  })
}

function garage(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  bentRoof(k, [b, c, d, a], 2.366, 3.19, stock.tint, slate, 'both')
  walls(k, site, 2.366, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, 2.366, 0, stock)
    if (i === 2) garageDoor(k, 0, 2.439, 'enamel:#524943')
  })
}

export default {
  homes: { w262226505: frontage, w262226506: frontage, w262226510: turn, w262296067: garage },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    lampColumn(k, ...lamp, angle, 6.978, 'metal:#303639')
    onGround(k, blade, angle, () => {
      k.box(0, 0.872, 0.03, 1.218, 0.181, 0.07, '#eee9db')
      k.sign(0, 0.87, 0.071, 1.183, 0.16, 'ICENI WAY', '#ece9df', '#283033', 0, { weight: 600, border: true })
    })
  },
} satisfies Place
