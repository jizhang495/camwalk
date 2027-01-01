import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel, shaded } from '../homeFinish'
import { casement, glassCanopy } from '../orchardAsterParts'
import { garage, pipe } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { entrance, red, trim } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { clearance, east, garden, soffit, west } from './plans/orchardSweetpeaArch'

const clay = coat('plain:#874938').tint
const dark = 'enamel:#332a25'
const high = 8.289
const low = 5.494
const ridge = 11.264

function arch(k: Kit, site: Feature) {
  const [a, b, c, d, , f, g] = site.points
  bentRoof(k, [a, b, f, g], low, 7.791, red.tint, clay, 'left')
  bentRoof(k, [b, c, d, f], low, 7.791, red.tint, clay)
  for (const ring of [west, east]) {
    const left = ring === west
    walls(
      k,
      site,
      clearance,
      ({ w }, base, i) => {
        const inset = left ? i === 2 : i === 3
        panel(k, -w / 2, w / 2, base, clearance, 0, inset ? shaded(red, 0.746) : red)
        if (!left) return
        if (i === 0) glassCanopy(k, w / 2 - 1.806, dark)
        else if (i === 1) {
          glassCanopy(k, 1.122 - w / 2, '#335047')
          casement(k, 4.149 - w / 2, 1.369, 1.321, 1.236)
        } else if (i === 3 || i === 4) casement(k, 0, 1.339)
      },
      ring
    )
  }
  sheet(k, soffit.map((p) => at(p, clearance)).reverse(), '#71665b')
  walls(k, site, low, ({ w }, _, i) => {
    panel(k, -w / 2, w / 2, clearance, low, 0, red)
    if (i === 0) {
      casement(k, 1.832 - w / 2, 4.151, 1.329, 1.149)
      pipe(k, 0.138 - w / 2, low)
    } else if (i === 1) {
      for (const x of [1.544, 4.779]) casement(k, x - w / 2, 4.092, 1.219, 1.183)
      k.box(8.061 - w / 2, clearance + 0.097, 0.033, 4.17, 0.194, 0.118, trim)
      pipe(k, 5.855 - w / 2, low)
    } else if (i === 4 || i === 5) {
      for (const x of [-w * 0.244, w * 0.244]) casement(k, x, 4.146, 1.157, 1.123)
    }
  })
}

function raised(k: Kit, x: number) {
  k.box(x, 7.466, -0.226, 1.856, 2.414, 0.611, red.tint)
  k.box(x, 8.703, -0.247, 1.944, 0.104, 0.738, 'metal:#726f69')
  k.at(0, 0, 0.081, 0, () => casement(k, x, 7.442, 1.184, 1.309))
}

// No. 10 and the first bay of no. 8 share the taller roof. At the
// step the party wall continues well above the two-storey ridge.
function step(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const ten = site.id === 'w262596854'
  const t = ten ? 1 : 0.503
  const u = mix(a, b, t),
    v = mix(d, c, t)
  bentRoof(k, [a, u, v, d], high, ridge, red.tint, clay, ten ? 'left' : 'right')
  if (!ten) {
    bentRoof(k, [u, b, c, v], low, 7.779, red.tint, clay)
    sheet(k, [at(u, low), at(v, low), at(v, high), at(u, high)], red.tint)
  }
  walls(k, site, high, ({ w }, base, i) => {
    if (i === 1 || (i === 3 && !ten)) return
    if (i === 3) {
      panel(k, -w / 2, w / 2, low, high, 0, red)
      return
    }
    k.at(-w / 2, 0, 0, 0, () => {
      const front = i === 0
      panel(k, front ? 0 : w * (1 - t), front ? w * t : w, base, high, 0, red)
      if (!ten) panel(k, front ? w * t : 0, front ? w : w * (1 - t), base, low, 0, red)
      if (front) {
        pipe(k, 0.142, high)
        entrance(k, ten ? 3.589 : 0.967, dark, 1.785)
        for (const x of ten ? [1.412, 5.891] : [2.551]) {
          raised(k, x)
          for (const y of [1.334, 4.196]) casement(k, x, y, 1.141, 1.178, 2, 'both')
        }
        if (!ten) {
          for (const y of [1.322, 4.202]) casement(k, 5.931, y, 1.176, 1.193)
          pipe(k, 4.054, low)
        }
        return
      }
      for (const x of [1.793, w - 1.723]) {
        for (const y of [1.416, 4.149]) casement(k, x, y, 1.16, 1.231)
        if (ten || x > w / 2) casement(k, x, 7.146, 1.117, 1.229)
      }
    })
  })
}

function returnHouse(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  bentRoof(k, [a, b, e, f], low, 7.779, red.tint, clay)
  bentRoof(k, [b, c, d, e], low, 7.779, red.tint, clay, 'right')
  walls(k, site, low, ({ w }, base, i) => {
    if (i === 5) return
    panel(k, -w / 2, w / 2, base, low, 0, red)
    if (i === 0) {
      entrance(k, 1.381 - w / 2, '#3f423e', 1.8)
      pipe(k, 0.133 - w / 2, low)
      for (const x of [4.151, 7.446]) for (const y of [1.369, 4.096]) casement(k, x - w / 2, y, 1.211, 1.197)
    } else if (i === 1) {
      for (const y of [1.422, 4.166]) casement(k, 2.934 - w / 2, y, 1.168, 1.205)
    } else if (i === 3 || i === 4) {
      for (const y of [1.313, 4.178]) casement(k, 0, y, 1.27, 1.195)
    }
  })
}

export default {
  homes: {
    w262596857: arch,
    w262596854: step,
    w262596855: step,
    w262596856: returnHouse,
    w262596858: (k, s) => garage(k, s, 0, 1),
    w262427080: (k, s) => garage(k, s, 0, 2),
    w262427081: (k, s) => garage(k, s, 1, 2),
  },
  *paint(k) {
    yield* paintYard(k, garden)
  },
} satisfies Place
