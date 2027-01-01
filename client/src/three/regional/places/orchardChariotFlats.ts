import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { dish } from '../matthewsVillaParts'
import { casement } from '../orchardAsterParts'
import { gardenRails, pipe } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { bow, entry, mansard, square, steel } from '../orchardSweetpeaFlats'
import { slate, stock, trim } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { along, cycleStand, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, hoops, rails, screen, sign, turn } from './plans/orchardChariotFlats'

const cream = coat('render:#f0e9d8')
const stair = coat('render:#b69f97')
const h = 11.445,
  ridge = 14.367
const levels = [1.425, 4.235, 7.096, 9.944]

// Black door leaves, intercom and a shallow curved hood below the stair.
function lobby(k: Kit, x: number) {
  const black = 'enamel:#312c2a'
  k.box(x, 1.131, 0.063, 1.674, 2.316, 0.147, black)
  for (const s of [-1, 1]) {
    windowGlass(k, x + s * 0.38, 1.613, 0.146, 0.636, 0.897, 6)
    k.box(x + s * 0.38, 0.573, 0.144, 0.642, 0.781, 0.041, '#242828')
    k.box(x + s * 0.38, 0.568, 0.168, 0.586, 0.735, 0.034, black)
    k.box(x + s * 0.066, 1.23, 0.211, 0.048, 0.314, 0.076, steel)
  }
  k.box(x + 0.962, 1.316, 0.133, 0.134, 0.174, 0.088, '#323432')
  k.box(x + 0.962, 1.323, 0.183, 0.091, 0.119, 0.04, '#aaa195')
  for (let i = -2; i <= 2; i++) {
    const u = x + i * 0.437,
      y = 2.472 - 0.027 * i * i
    k.box(u, y, 0.383, 0.454, 0.091, 0.789, '#eddcbd', 0, 0, -i * 0.121)
    k.box(u, y + 0.067, 0.399, 0.457, 0.055, 0.831, 'metal:#67665c', 0, 0, -i * 0.121)
  }
}

function portal(k: Kit, x: number, w: number) {
  k.box(x, 5.649, 0.009, w, 11.687, 0.204, stair.tint)
  k.at(0, 0, 0.111, 0, () => {
    lobby(k, x)
    for (const y of levels.slice(1)) casement(k, x, y, w - 0.289, 1.109, 4, 'none')
    for (const y of [3.391, 6.151, 9.095]) k.box(x, y, 0.006, w, 0.016, 0.018, '#877160')
  })
  pipe(k, x - w / 2 - 0.093, h)
}

// The lintels and sills are intact below the two floors of casements.
// The ground-floor openings in the 2026 photograph are filled with brick.
function blank(k: Kit, x: number, w: number) {
  k.box(x, 1.312, 0.034, w + 0.083, 1.312, 0.086, '#866243')
  k.box(x, 1.312, 0.068, w, 1.225, 0.063, stock.tint)
  k.box(x, 2.015, 0.077, w + 0.313, 0.181, 0.151, trim)
  k.box(x, 0.664, 0.112, w + 0.108, 0.092, 0.251, '#b49470')
}

function curve(k: Kit, x: number, w: number) {
  blank(k, x, 0.931)
  for (let i = 1; i <= 2; i++) bow(k, x, 2.847 * i, w)
  for (const s of [-1, 1]) k.box(x + (s * w) / 2, 3.185, 0.739, 0.078, 7.217, 0.076, steel)
  mansard(k, x, 1.515)
}

function upper(k: Kit, x: number) {
  for (const y of levels.slice(1)) casement(k, x, y, 1.251, 1.171)
}

function bend(k: Kit, site: Feature) {
  const [a, b, c, d, e, f, g] = site.points
  const j = at(mix(b, c), ridge),
    m = at([47.928, -3168.14], ridge),
    n = at(mix(f, g), ridge)
  sheet(k, [at(c, h), at(d, h), m, j], slate)
  sheet(k, [at(d, h), at(e, h), m], slate)
  sheet(k, [at(e, h), at(f, h), n, m], slate)
  sheet(k, [at(f, h), at(g, h), n], stock.tint)
  sheet(k, [at(g, h), at(a, h), m, n], slate)
  sheet(k, [at(a, h), at(b, h), j, m], slate)
  for (const p of [j, n]) k.rod(...m, ...p, 0.084, slate, 6)
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 1) return
    k.at(-w / 2, 0, 0, 0, () => {
      panel(k, 0, w, base, h, 0, stock)
      if (i !== 5) k.box(w / 2, h - 0.028, 0.075, w + 0.083, 0.124, 0.196, '#dbceb5')
      if (i === 2) {
        k.box(4.046, 10.409, 0.027, 8.121, 2.038, 0.104, 'metal:#c0b6a3')
        curve(k, 2.374, 2.076)
        for (const x of [4.826, 6.953]) {
          blank(k, x, 1.182)
          for (const y of [4.236, 7.123]) casement(k, x, y, 1.151, 1.164)
          mansard(k, x, 1.202)
        }
        pipe(k, 3.793, h)
        portal(k, 9.274, 2.174)
        k.box(10.605, 1.751, 0.085, 0.502, 0.316, 0.045, '#c2b799')
        for (let j = 0; j < 3; j++) k.box(10.713, 0.203 + j * 0.078, 0.072, 0.675, 0.041, 0.073, '#9a8058')
      } else if (i === 3) {
        casement(k, 2.798, 1.191, 1.512, 2.069, 2, 'none')
        for (let j = 1; j < 4; j++) square(k, 2.798, 2.848 * j, 3.064)
        for (const x of [1.266, 4.331]) k.box(x, 4.614, 0.971, 0.074, 10.056, 0.079, steel)
        for (const y of [2.084, 4.96, 7.815]) dish(k, 0.507, y)
      } else if (i === 4) {
        for (const x of [1.381, 4.319, 7.092, 9.467]) {
          casement(k, x, 1.357, 1.243, 1.255)
          upper(k, x)
        }
        pipe(k, w - 0.223, h)
      } else if (i === 0) {
        panel(k, 0, w, 8.835, h, 0.042, cream)
        for (const x of [1.655, 4.816, 8.103, 11.646, 13.843]) {
          if (x === 8.103) entry(k, x)
          else casement(k, x, 1.287, 1.227, 1.187)
          upper(k, x)
        }
        pipe(k, 4.019, h)
        pipe(k, 12.847, h)
        k.box(7.827, h - 0.213, 0.052, 0.231, 0.722, 0.323, stock.tint)
      } else if (i === 6) {
        for (const y of levels) casement(k, w / 2, y, 1.255, 1.177)
      }
    })
  })
}

// The roof drops to the dormer eaves at the northern stair. To the
// south the fifth floor is set back behind an overhanging grey cap.
function avenue(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points
  const split = 0.533
  bentRoof(k, [mix(b, c, split), c, d, mix(a, d, split)], h, ridge, stock.tint, slate, 'left')
  walls(k, site, h, ({ w }, base, i) => {
    if (i === 0 || i === 2) return
    k.at(-w / 2, 0, 0, 0, () => {
      const cut = w * (i === 1 ? split : 1 - split)
      panel(k, 0, cut, base, i === 1 ? 12.015 : h, 0, i === 1 ? cream : stock)
      panel(k, cut, w, base, i === 1 ? h : 12.015, 0, i === 1 ? stock : cream)
      if (i === 1) {
        const d = 8.978
        k.box(cut / 2, 11.976, -d / 2, cut, 0.12, d, '#9d9085')
        k.box(cut / 2, 13.364, -d / 2, cut, 2.931, d - 1.518, 'matte:#694c41')
        k.box(cut / 2, 14.952, -d / 2, cut + 0.34, 0.25, d + 0.975, 'metal:#616465')
        k.box(cut / 2, 12.23, 0.056, cut, 0.598, 0.194, cream.tint)
        k.box(cut / 2, 12.564, 0.072, cut, 0.093, 0.243, '#8c8379')
        for (const x of [2.162, 6.568, 10.469]) {
          k.at(0, 0, -0.749, 0, () => casement(k, x, 13.714, 2.021, 1.33, 3, 'none'))
          if (x === 2.162) {
            casement(k, x, 1.193, 1.604, 2.098)
            for (let n = 1; n < 4; n++) square(k, x, n * 2.84, 2.911)
          } else {
            casement(k, x, 1.384)
            upper(k, x)
          }
        }
        portal(k, 13.269, 2.426)
        for (const x of [16.089, 18.527]) {
          blank(k, x, 1.146)
          for (const y of [4.219, 7.063]) casement(k, x, y)
          mansard(k, x, 1.355)
        }
        k.box(19.626, 10.498, 0.022, 10.464, 1.872, 0.079, 'metal:#bcb3a0')
        curve(k, 21.965, 2.172)
        for (const x of [3.854, 19.853, 23.927]) pipe(k, x, h)
        dish(k, 23.661, 8.035)
      } else {
        for (const x of [1.605, 4.806, 7.934, 10.861, 14.592, 18.534, 22.333]) {
          if (x === 10.861) entry(k, x)
          else casement(k, x, 1.319, 1.361, 1.183)
          upper(k, x)
          if (x > cut) k.at(0, 0, -0.742, 0, () => casement(k, x, 13.717, 1.672, 1.298))
        }
        for (const x of [3.279, 12.896, 21.014]) pipe(k, x, h)
      }
    })
  })
}

export default {
  homes: { w262269426: bend, w262298761: avenue },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    along(k, screen, 2.24, (w) => {
      k.box(0, 0.66, 0, w + 0.041, 1.797, 0.207, 'brick:#965335')
      k.box(0, 1.598, 0, w + 0.053, 0.086, 0.217, 'brick:#763e2d')
    })
    for (const p of hoops) onGround(k, p, Math.atan2(7.3, -1), () => cycleStand(k, 0, 0))
    onGround(k, sign, Math.atan2(sign[1] - turn[1], turn[0] - sign[0]), () => {
      k.box(1.594, 0.809, 0.043, 1.446, 0.197, 0.076, '#eee4d6')
      k.sign(1.594, 0.808, 0.084, 1.38, 0.166, 'CHARIOT WAY', '#f4eee1', '#2c2b27', 0, {
        weight: 600,
        border: true,
      })
    })
  },
} satisfies Place
