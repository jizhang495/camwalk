import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { buff, casement, frame, glassCanopy } from '../orchardAsterParts'
import { gardenRails, pipe, slate, terrace } from '../orchardFacades'
import type { Place } from '../placePainters'
import { along, lampColumn, pitched, stack, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { firstYaw, garden, lamps, pickets, rails } from './plans/orchardAsterGreen'

const iron = 'metal:#827d70'
const dark = 'metal:#47443d'
const pale = 'enamel:#e8e3d4'
const stone = 'castConcrete:#d9b98a'

// The pair of high windows above each entrance lights the stair. The
// white boards run across the whole projection, below its own gutters.
function stair(k: Kit, d: number, h: number) {
  k.box(0, 3.97, 0.171, 3.448, 8.14, 0.602, '#e7e3d7')
  for (let i = 0; i < 39; i++) k.box(0, 0.109 + i * 0.204, 0.474, 3.446, 0.018, 0.015, '#a89e87')
  k.at(0, 0, 0.479, 0, () => {
    casement(k, 0, 4.366, 2.676, 1.163, 4, 'none')
    casement(k, 0, 7.049, 2.339, 1.047, 4, 'none')
    k.box(0, 1.138, 0.051, 1.741, 2.341, 0.172, pale)
    for (const s of [-1, 1]) {
      windowGlass(k, s * 0.405, 1.604, 0.145, 0.717, 1.104, 4)
      k.box(s * 0.08, 1.119, 0.172, 0.056, 0.246, 0.077, iron)
      k.box(s * 0.405, 0.593, 0.137, 0.665, 0.719, 0.057, '#d7d5c9')
      k.box(s * 1.083, 1.732, 0.073, 0.134, 0.284, 0.082, frame)
      k.box(s * 0.483, 2.387, 0.452, 1.034, 0.074, 0.985, pale, 0, 0, -s * 0.173)
    }
    k.box(0, 2.285, 0.463, 2.033, 0.067, 0.949, '#ced0c7')
    k.box(0, 0.038, 0.207, 1.892, 0.146, 0.473, '#b6ab94')
  })
  // The high party fins continue from the front eaves to the ridge.
  for (const s of [-1, 1]) {
    const x = 1.697 * s
    k.rod(x, 8.256, 0.595, x, h + 0.198, -d / 2, 0.179, buff.tint, 6)
    k.rod(x, 8.368, 0.615, x, h + 0.307, -d / 2, 0.122, stone, 6)
    k.box(x, 8.111, 0.49, 0.311, 0.621, 0.324, buff.tint)
    k.box(x, 8.451, 0.502, 0.371, 0.124, 0.405, stone)
    pipe(k, x + s * 0.195, 8.079)
  }
  k.box(0, 8.043, 0.483, 3.408, 0.117, 0.216, dark)
}

// Set the steel balconies forward of the rendered wall. Only the
// French doors and railings align with the lower plinth.
function bay(k: Kit, x: number, finish: string) {
  k.box(x, 4.478, -0.403, 3.567, 9.246, 1.996, finish)
  k.box(x, 9.154, -0.51, 3.708, 0.112, 2.344, iron)
  for (const y of [1.266, 4.109, 6.965]) k.at(x, 0, 0.597, 0, () => casement(k, 0, y, 1.491, 1.996, 2, 'none'))
  for (const y of [2.965, 5.828]) {
    k.box(x, y - 0.081, 1.093, 2.986, 0.164, 1.141, iron)
    balustrade(k, x - 1.416, x + 1.416, y, 1.596, 'bars', 1.038)
    for (const s of [-1, 1]) {
      k.at(x + s * 1.416, y, 0.668, (s * Math.PI) / 2, () =>
        balustrade(k, Math.min(0, -s * 0.928), Math.max(0, -s * 0.928), 0, 0, 'bars', 1.038)
      )
    }
  }
  for (const s of [-1, 1]) k.box(x + s * 1.436, 2.808, 1.528, 0.078, 5.924, 0.078, iron)
}

function apartments(k: Kit, site: Feature) {
  const first = site.id === 'w262521917'
  const low = 8.113,
    high = 11.648
  terrace(
    k,
    site,
    1,
    low,
    high,
    (w, b, d) => {
      panel(k, -w / 2, w / 2, b, low, 0, buff)
      stair(k, d, high)
      bay(k, 1.918 - w / 2, first ? 'render:#b27d60' : 'render:#aebace')
      bay(k, w / 2 - 1.918, first ? 'render:#e3d4b8' : 'render:#eee3d1')
      for (const s of [-1, 1]) {
        for (const u of [3.251, 6.214]) for (const y of [1.472, 4.334, 7.044]) casement(k, u * s, y)
        pipe(k, s * (w / 2 - 0.095), low)
      }
    },
    { colour: buff, rearBays: 7, finish: 'slate:#77736d' }
  )
}

function roofs(k: Kit, x: number, e: number, h: number, d: number) {
  const slope = Math.atan2(h - e, d / 2)
  const y = e + (h - e) * 0.375,
    z = -d * 0.1875
  k.box(x, y + 0.087, z, 0.644, 0.101, 0.908, frame, slope)
  k.box(x, y + 0.148, z + 0.049, 0.528, 0.031, 0.711, 'glass:#8e999c', slope)
}

// Nos. 65 and 67 have cream and white bays rising through the slate.
// The end houses turn the gable through ninety degrees towards the path.
function terraceHouse(k: Kit, site: Feature) {
  const first = site.id === 'w262521915',
    last = site.id === 'w1024286497'
  const low = 5.815,
    high = 10.208
  terrace(
    k,
    site,
    1,
    low,
    high,
    (w, b, d) => {
      panel(k, -w / 2, w / 2, b, low, 0, buff)
      if (first || last) {
        panel(k, -w / 2, w / 2, low, 8.036, 0, buff)
        k.at(0, 0, -d / 4, Math.PI / 2, () =>
          pitched(k, {
            w: d / 4,
            d: w / 2,
            eaves: 8.036,
            ridge: high + 0.086,
            over: 0.098,
            verge: 0.015,
            wall: buff.tint,
            finish: slate,
          })
        )
        for (const s of [-1, 1]) {
          k.box(s * (w / 2 - 0.043), 6.891, -d / 4, 0.085, 2.35, d / 2, buff.tint)
          k.rod((s * w) / 2, 8.063, 0.052, 0, high + 0.125, 0.052, 0.114, stone, 6)
          k.box(s * (w / 2 - 0.136), 8.051, 0.069, 0.471, 0.095, 0.284, stone)
        }
        for (const y of [1.387, 4.142, 6.753]) casement(k, first ? 1.047 : -1.041, y, 1.152, 1.239)
        pipe(k, first ? w / 2 - 0.117 : 0.107 - w / 2, low)
        return
      }
      const hand = site.id === 'w232635647' ? 1 : -1
      const x = -hand * 0.585
      k.box(0, 5.628, 0.047, w, 0.293, 0.197, '#d5d5cc')
      k.box(x, 3.817, -1.023, 2.176, 7.944, 2.731, hand > 0 ? 'render:#eaece8' : 'render:#ebdfc4')
      k.box(x, 7.807, -1.046, 2.214, 0.095, 2.837, 'metal:#77746a')
      k.at(x, 0, 0.343, 0, () => {
        for (const y of [1.431, 4.088, 6.679]) casement(k, 0, y, 1.127, 1.161)
      })
      const u = hand * (w / 2 - 0.874)
      glassCanopy(k, u)
      casement(k, u, 4.102, 0.617, 0.898, 1)
      for (const s of [-1, 1]) roofs(k, s * (w / 2 - 0.611), low, high, d)
      pipe(k, -hand * (w / 2 - 0.132), low)
    },
    { colour: buff }
  )
  if (first || last) {
    walls(k, site, low, (_, __, i) => {
      if (i !== (first ? 0 : 2)) return
      k.box(0, 1.437, 0.174, 3.276, 3.092, 0.441, 'render:#b4c3d4')
      k.box(0, 2.998, 0.182, 3.367, 0.138, 0.587, iron)
      k.at(0, 0, 0.406, 0, () => glassCanopy(k, 0))
      stack(k, first ? 0.04 : -0.042, -0.426, 9.37, 10.899, buff.tint, 2)
    })
  }
}

export default {
  homes: {
    w262521917: apartments,
    w262521916: apartments,
    w262521915: terraceHouse,
    w262521914: terraceHouse,
    w232635647: terraceHouse,
    w1024286497: terraceHouse,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, rails)
    for (const run of pickets) {
      along(k, run, 1.917, (w, _, last) => {
        const count = Math.round(w / 0.218)
        for (let i = 0; i < count; i++)
          k.box(w * ((i + 0.5) / count - 0.5), 0.443, 0.028, 0.119, 1.054, 0.042, '#89785e')
        for (const y of [0.235, 0.742]) k.box(0, y, -0.027, w + 0.036, 0.072, 0.068, '#625341')
        k.box(-w / 2, 0.435, -0.045, 0.092, 1.172, 0.097, '#7e6c56')
        if (last) k.box(w / 2, 0.435, -0.045, 0.092, 1.172, 0.097, '#7e6c56')
      })
      yield
    }
    for (const [i, [x, z]] of lamps.entries()) lampColumn(k, x, z, firstYaw, i ? 6.309 : 6.07, 'metal:#33477a')
  },
} satisfies Place
