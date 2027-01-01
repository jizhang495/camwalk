import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { dish } from '../matthewsVillaParts'
import { casement } from '../orchardAsterParts'
import { pipe } from '../orchardFacades'
import { at, bentRoof, mix } from '../orchardSweetpeaBends'
import { entry, mansard, square, steel } from '../orchardSweetpeaFlats'
import { entrance, slate, stock, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { garden, lamps, yaw } from './plans/orchardButtercupTower'

const cream = coat('render:#eee7d9'),
  sand = coat('render:#d9c9b0')
const pale = 'render:#dbe4e4'
const floors = [1.426, 4.286, 7.136]

function bay(k: Kit, x: number, w: number, d: number, finish: string, paired = true) {
  k.box(x, 4.069, d / 2, w, 8.866, d, finish)
  k.box(x, 8.513, d / 2, w + 0.113, 0.107, d + 0.083, 'metal:#87837a')
  k.at(x, 0, d, 0, () => {
    for (const y of floors)
      if (paired) for (const s of [-1, 1]) casement(k, s * w * 0.224, y, 1.13, 1.135)
      else casement(k, 0, y, 1.291, 1.146)
  })
}

// The last pair on Iceni Way face the busway. Their end and middle
// party walls both stand proud of the common slate ridge.
function gables(k: Kit, site: Feature) {
  const first = site.id === 'w262226519',
    h = 8.734,
    high = 12.239
  bentRoof(k, site.points, h, high, stock.tint, slate, first ? 'left' : 'right')
  walls(k, site, h, ({ w }, base, i) => {
    if (first ? i === 1 : i === 3) return
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i === 0) {
      k.at(-w / 2, 0, 0, 0, () => {
        verge(k, 0.117, 9.172, h, high)
        if (first) {
          for (const y of floors) {
            casement(k, 1.519, y + 0.036, 0.758, 0.585, 1, 'both')
            casement(k, 3.924, y, 1.216, 1.143, 2, 'both')
          }
          pipe(k, 0.341, h)
        } else {
          bay(k, 1.573, 2.348, 0.487, cream.tint, false)
          entrance(k, 3.986, 'enamel:#f5ead5', 1.803)
          casement(k, 3.988, 4.37, 0.621, 1.093, 1)
          casement(k, 3.988, 7.226, 0.569, 0.553, 1)
          pipe(k, 2.852, h)
        }
      })
    } else if (i === 2) {
      for (let j = 0; j < 3; j++) {
        const y = floors[j]
        casement(k, -1.176, y, 1.172, 1.149)
        casement(k, 1.233, y, 0.978, 1.117)
      }
    } else if (first) {
      entrance(k, w / 2 - 1.44, 'enamel:#ede6d9', 1.762)
      dish(k, w / 2 - 0.839, 5.161)
    }
  })
}

function lowWing(k: Kit, site: Feature) {
  const [a, b, c, d, e, f] = site.points
  const h = 8.875,
    high = 11.858
  const left = mix(a, f),
    right = mix(b, c, 0.376)
  const l = at(left, high),
    r = at(right, high),
    m = at(mix(left, right, 0.642), high),
    t = at(mix(d, c), high)
  sheet(k, [at(a, h), at(b, h), r, l], slate)
  sheet(k, [at(b, h), at(c, h), r], stock.tint)
  sheet(k, [at(c, h), at(d, h), t], stock.tint)
  sheet(k, [at(c, h), t, m, r], slate)
  sheet(k, [at(d, h), at(e, h), m, t], slate)
  sheet(k, [at(f, h), at(a, h), l], stock.tint)
  sheet(k, [at(e, h), at(f, h), l, m], slate)
  k.rod(...l, ...r, 0.075, slate, 6)
  k.rod(...m, ...t, 0.077, slate, 6)
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, h, 0, stock)
    if (i === 0) {
      k.at(-w / 2, 0, 0, 0, () => {
        panel(k, 0, 2.01, base, h, 0.059, sand)
        bay(k, 3.856, 4.921, 0.594, pale)
        casement(k, 8.165, 1.123, 1.339, 2.094)
        for (const y of [2.877, 5.727]) square(k, 8.165, y, 1.918)
        for (const x of [7.206, 9.124]) k.box(x, 3.162, 0.965, 0.064, 7.201, 0.063, steel)
        pipe(k, 1.269, h)
        pipe(k, w - 0.069, h)
      })
    } else if (i === 1) {
      entrance(k, w / 2 - 1.168, 'enamel:#212223', 1.752)
      for (const y of floors.slice(1)) casement(k, w / 2 - 1.171, y, 1.178, 1.132)
      pipe(k, w / 2 - 0.083, h)
    } else if (i === 2) {
      for (const x of [-1.616, 1.473]) for (const y of [4.173, 7.041]) casement(k, x, y, 1.241, 1.175)
    }
  })
}

// The railing folds around the corner to Chariot Way. Leave the
// ground clear below these cantilevered balconies.
function returnBay(k: Kit, w: number) {
  const x = w - 1.746
  casement(k, x, 1.092, 1.388, 2.14)
  for (let j = 1; j < 4; j++) {
    const y = j * 2.875
    casement(k, x, y + 1.08, 1.354, 2.108)
    k.box(w - 1.11, y - 0.087, 0.472, 4.221, 0.166, 1.067, steel)
    balustrade(k, w - 3.193, w + 0.989, y, 0.978, 'bars', 1.021)
    k.at(w, 0, 0, Math.PI / 2, () => {
      k.box(1.824, y - 0.087, 0.461, 3.672, 0.166, 1.059, steel)
      balustrade(k, -0.991, 3.661, y, 0.976, 'bars', 1.021)
    })
    k.at(w - 3.188, 0, 0, Math.PI / 2, () => balustrade(k, -0.989, 0, y, 0, 'bars', 1.02))
  }
}

function front(k: Kit, w: number) {
  for (let j = 1; j < 3; j++) {
    const y = j * 2.876
    casement(k, 2.354, y + 1.083, 1.352, 2.061)
    k.box(2.917, y - 0.087, 0.512, 4.741, 0.144, 1.112, steel)
    balustrade(k, 0.632, 5.212, y, 0.971, 'bars', 0.975)
    for (const x of [0.632, 5.212])
      k.at(x, 0, 0, Math.PI / 2, () => balustrade(k, -0.981, -0.027, y, 0, 'bars', 0.974))
  }
  for (const x of [0.632, 5.212]) k.box(x, 3.15, 0.964, 0.083, 7.091, 0.084, steel)
  for (const x of [0.211, 5.833, 11.041]) pipe(k, x, 9.366)
  bay(k, 8.618, 4.384, 0.929, cream.tint)
  mansard(k, 2.546, 1.509)
  mansard(k, 8.362, 3.473, 4)
  // The stair projection stands above both the tiled roof and white return.
  k.box(13.389, 7.407, -0.927, 3.529, 15.529, 2.151, sand.tint)
  k.box(13.389, 15.154, -1.371, 3.701, 0.237, 3.332, 'metal:#5b6369')
  k.at(0, 0, 0.15, 0, () => {
    entry(k, 14.042, 1.528)
    for (const y of [4.481, 7.408, 10.298, 13.64]) casement(k, 13.447, y, 1.865, 1.039, 3, 'none')
  })
  for (const y of [...floors, 10.063]) casement(k, 17.321, y, 1.199, 1.083)
  returnBay(k, w)
}

function tower(k: Kit, site: Feature) {
  const [a, b, c, d] = site.points,
    cut = 11.786
  const l = mix(a, b, cut / 22.29),
    r = mix(d, c, cut / 22.29)
  const h = 9.379
  bentRoof(k, [a, l, r, d], h, 14.163, stock.tint, slate, 'both')
  walls(k, site, 12.012, ({ w }, base, i) => {
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 0) {
        panel(k, 0, cut, base, h, 0, stock)
        panel(k, cut, w, base, 12.012, 0, cream)
        verge(k, 0.141, 7.756, h, 14.163)
        k.box(16.979, 11.963, -3.877, w - cut, 0.127, 7.788, '#988b79')
        k.box(16.863, 13.48, -4.653, 9.724, 2.923, 6.262, 'matte:#695446')
        k.box(17.087, 15.008, -4.546, 10.827, 0.205, 7.42, 'metal:#525d62')
        k.at(0, 0, -1.511, 0, () => casement(k, 18.761, 13.467, 2.241, 1.481, 3, 'none'))
        k.box(18.733, 12.119, 0.017, 7.204, 0.657, 0.136, cream.tint)
        k.box(18.723, 12.456, 0.027, 7.238, 0.102, 0.237, steel)
        front(k, w)
      } else if (i === 1) {
        panel(k, 0, w, base, 12.012, 0, cream)
        for (const y of [...floors, 10.029]) {
          casement(k, 1.814, y - 0.294, 1.372, 2.019)
          casement(k, 5.593, y, 1.154, 1.176)
        }
        k.at(0, 0, -0.557, 0, () => casement(k, 4.583, 13.373, 1.571, 1.084))
      } else if (i === 2) {
        panel(k, 8.909, w - cut, base, 12.018, 0, cream)
        panel(k, w - cut, w, base, h, 0, stock)
        for (const x of [10.181, 12.756, 15.991, 18.492, 20.96]) {
          for (const y of floors) casement(k, x, y, 1.276, 1.188)
          if (x > 11) mansard(k, x, 1.203)
        }
      } else panel(k, 0, w, 8.863, h, 0, stock)
    })
  })
}

export default {
  homes: { w262226519: gables, w262226520: gables, w868477872: lowWing, w868477871: tower },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const p of lamps) lampColumn(k, ...p, yaw, 6.079, steel)
  },
} satisfies Place
