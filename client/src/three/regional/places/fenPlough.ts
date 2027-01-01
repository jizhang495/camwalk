import type { Vec2 } from '../../../geo'
import { stroke } from '../../blocks/botolphMasonry'
import { bistro } from '../../blocks/displayJoinery'
import { hip } from '../../blocks/pembrokeCourts'
import { spray } from '../../blocks/planting'
import { rigid, terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { at, datum, origin, passage, portals, yaw } from '../fenPloughPlan'
import type { Place } from '../placePainters'
import { pave, pitched } from '../placeParts'
import { picnic } from '../scienceParkParts'
import { paintYard, stand } from '../yardParts'
import {
  bankside,
  bays,
  buoy,
  deckTables,
  picnicTables,
  piers,
  pots,
  rope,
  screens,
  shades,
  shelter,
  shelterPosts,
  yard,
} from './plans/fenPlough'

// w211724267 and w305516915. The newer operator terrace is in front of
// the brick bay. Keep the path round the pines from the 2022 river view.
// https://www.geograph.org.uk/photo/7344497
// https://www.theploughfenditton.co.uk/aboutus
const slate = 'slate:#848a8f'
const wash = 'paintedStock:#e4dfd1'
const iron = 'metal:#343839'
const oak = 'weatheredOak:#836649'
const quarter = Math.PI / 2

// w211724247. Both lanes continue straight under the old outbuilding.
// The photograph predates the refurbishment. Keep the warning bars and
// directions but omit the historic numeric clearance.
// https://www.geograph.org.uk/photo/5044965
function passageRoof(k: Kit) {
  const { left, right, front, back, lintel } = passage
  const w = right - left,
    d = front - back,
    z = (front + back) / 2,
    x = (right + left) / 2
  k.at(x, 0, z, 0, () => {
    pitched(k, {
      w: w / 2,
      d: d / 2,
      eaves: lintel + 0.256,
      ridge: lintel + 1.638,
      finish: slate,
      wall: wash,
      over: 0.231,
      trim: iron,
    })
    k.box(0, lintel + 0.124, 0, w, 0.248, d, wash)
    k.box(0, lintel + 1.632, 0, w + 0.082, 0.107, 0.136, '#787d7e')
    for (const s of [-1, 1]) k.box(0, lintel + 0.095, s * (d / 2 + 0.226), w + 0.312, 0.138, 0.116, iron)
  })
  for (const [a, b] of piers) {
    k.box((a + b) / 2, (lintel - 0.533) / 2, z, b - a, lintel + 0.533, d, wash)
    k.box((a + b) / 2, lintel - 0.051, front + 0.063, b - a + 0.126, 0.149, 0.155, '#c1c0b7')
  }
  for (const [i, [a, b]] of portals.entries()) {
    const centre = (a + b) / 2,
      colour = '#ebba33'
    k.at(centre, lintel + 0.019, front + 0.394, 0, () => {
      k.box(0, 0, 0, 3.013, 0.318, 0.081, '#292826')
      k.box(0, 0, 0.043, 2.145, 0.305, 0.024, colour)
      k.sign(0, 0.066, 0.061, 1.94, 0.157, 'MAXIMUM HEADROOM', colour, '#252524')
      k.sign(
        0.273,
        -0.079,
        0.062,
        0.758,
        0.099,
        i ? 'NO ENTRY' : 'ENTRANCE',
        i ? '#aa3d2f' : '#3a7559',
        '#fff5d8'
      )
      for (const s of [-1, 1])
        for (const q of [1.09, 1.271]) stroke(k, q * s, -0.152, (q + 0.201) * s, 0.152, 0.046, 0.085, colour)
    })
  }
  k.sign(6.173, 1.996, front + 0.01, 0.766, 0.361, 'CAR PARK', '#34312a', '#eee8cf')
}

function lanes(k: Kit) {
  rigid(k, datum, () => k.at(origin[0], 0, origin[1], yaw, () => passageRoof(k)))
  for (const [a, b] of piers) {
    stand(k, at((a + b) / 2, passage.front), yaw, () => {
      k.box(0, 0.203, 0.01, b - a, 0.465, 0.036, 'paintedStock:#94a09d')
    })
  }
  for (const x of [2.786, 3.918, 19.284]) {
    const doorHeight = datum + passage.lintel - k.ground(...at(x, passage.front)) - 0.169
    stand(k, at(x, passage.front), yaw, () => {
      k.box(0, doorHeight * 0.5, 0.037, 0.997, doorHeight + 0.081, 0.079, '#746e67')
      k.box(0, doorHeight * 0.5, 0.092, 0.909, doorHeight, 0.05, '#788784')
      k.box(0, doorHeight - 0.113, 0.132, 0.923, 0.051, 0.042, '#636e69')
      for (const s of [-1, 1]) k.box(s * 0.471, doorHeight * 0.5, 0.129, 0.037, doorHeight, 0.039, '#69716f')
      k.box(0.354, 0.988, 0.147, 0.084, 0.031, 0.073, iron)
      panel(k, 0, doorHeight - 0.381, 0.128, 0.177, 0.191, '#e2e1d7')
    })
  }
  // Short bay dividers on the four ranks of parked cars. Paint only
  // inside the parking polygon, leaving the one-way loop unobstructed.
  terrain(k, () =>
    k.at(origin[0], 0, origin[1], yaw, () => {
      for (const x of bays)
        for (let i = 0; i <= 14; i++) {
          const z = -44.763 - i * 2.475
          k.convexGround(
            [
              [x - 2.359, z],
              [x + 2.359, z],
              [x + 2.359, z - 0.077],
              [x - 2.359, z - 0.077],
            ],
            0.001,
            '#b3afa2'
          )
        }
      for (let i = 0; i < 6; i++) {
        const z = -30.728 + i * 1.586
        k.convexGround(
          [
            [18.246, z],
            [21.386, z + 0.885],
            [21.386, z + 0.733],
            [18.246, z - 0.152],
          ],
          0.012,
          '#bdab68'
        )
      }
    })
  )
}

function rail(k: Kit, line: Vec2[]) {
  const oak = 'weatheredOak:#353335'
  terrain(k, () => {
    for (let i = 1; i < line.length; i++) {
      const [x, z] = line[i - 1],
        [u, v] = line[i]
      const len = Math.hypot(u - x, v - z),
        n = Math.ceil(len / 1.722)
      k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
        for (let j = i === 1 ? 0 : 1; j <= n; j++) {
          const a = (len * j) / n,
            b = (len * (j - 1)) / n
          k.box(a, 0.439, 0, 0.124, 0.958, 0.131, oak)
          k.box(a, 0.919, 0, 0.141, 0.061, 0.148, oak)
          if (j) {
            const mid = (a + b) / 2
            k.rod(b, 0.826, 0, mid, 0.669, 0, 0.025, '#ac9870', 6)
            k.rod(mid, 0.669, 0, a, 0.826, 0, 0.025, '#ab976e', 6)
            k.box(mid, 0.085, 0, a - b, 0.186, 0.118, 'weatheredOak:#846a53')
          }
        }
      })
    }
  })
}

function terrace(k: Kit) {
  // Retain the change of surface and three pale nosings on the low
  // edge of the sloping deck without adding a step through the path.
  pave(
    k,
    [
      at(-13.176, -7.721),
      at(-9.537, -7.721),
      at(-9.537, -6.931),
      at(-5.232, -6.931),
      at(-5.232, 4.481),
      at(-13.176, 4.481),
    ],
    0.058,
    'flags:#b59e8a'
  )
  pave(
    k,
    [at(-13.149, -0.592), at(-13.149, 1.1), at(-18.268, 2.461), at(-18.268, 1.091)],
    0.021,
    'flags:#bcaa96'
  )
  pave(k, [at(-9.51, -7.051), at(0.096, -4.997), at(0.098, 0.733), at(-9.41, 0.694)], 0.043, 'flags:#b8a994')
  for (let j = 0; j < 3; j++) {
    const x = -13.257 - j * 0.287
    pave(k, [at(x, -0.575), at(x, 1.061), at(x - 0.116, 1.061), at(x - 0.116, -0.575)], 0.039, '#e4ddd0')
  }
  for (const line of rope) rail(k, line)
  for (const line of screens)
    for (let j = 1; j < line.length; j++) {
      const [x, z] = line[j - 1],
        [u, v] = line[j],
        w = Math.hypot(u - x, v - z)
      stand(k, [x, z], Math.atan2(z - v, u - x), () => {
        for (const p of [0, w / 2, w]) k.box(p, 0.642, 0, 0.095, 1.327, 0.113, iron)
        for (let i = 0; i < 7; i++) k.box(w / 2, 0.118 + i * 0.186, 0, w, 0.129, 0.057, '#323334')
      })
    }
  for (const p of pots)
    stand(k, p, yaw, () => {
      k.cyl(0, 0.317, 0, 0.369, 0.236, 0.643, '#9c6346', 12)
      k.cyl(0, 0.629, 0, 0.395, 0.381, 0.089, '#b1764f', 12)
      k.cyl(0, 0.672, 0, 0.354, 0.348, 0.013, '#68513a', 12)
      for (let i = 0; i < 8; i++) {
        const x = Math.cos(2.4 * i) * 0.337,
          z = Math.sin(2.4 * i) * 0.345,
          y = 1.11 + i * 0.065
        k.rod(x * 0.243, 0.641, z * 0.218, x, y, z, 0.02, '#705e48', 5)
        spray(k, x, y, z, 0.417)
      }
    })
  for (const [i, p] of deckTables.entries())
    stand(k, p, yaw + ((i % 3) - 1) * 0.108, () => {
      k.at(0, 0.061, 0, 0, () => {
        bistro(k, iron, '#575857')
        k.cyl(0, 0.779, 0, 0.054, 0.04, 0.091, '#af9e85', 7)
        spray(k, 0, 0.857, 0, 0.116)
      })
    })
}

function lawn(k: Kit) {
  for (const p of bankside) stand(k, p, 0, () => k.box(0, 0.451, 0, 0.107, 0.931, 0.107, '#ece5d4'))
  for (const [i, p] of shades.entries())
    stand(k, p, 0, () => {
      k.cyl(0, 1.432, 0, 0.031, 0.033, 2.914, 'metal:#b1aaa2', 6)
      k.cyl(0, 0.049, 0, 0.217, 0.271, 0.127, iron, 8)
      if (i !== 1) {
        k.cyl(0, 1.719, 0, 0.036, 0.169, 2.104, i === 0 ? '#838774' : '#4a5062', 9)
        k.cyl(0, 1.149, 0, 0.146, 0.153, 0.066, '#635849', 9)
      } else {
        k.cyl(0, 2.614, 0, 0.141, 1.49, 0.526, '#46465e', 8)
        k.cyl(0, 2.354, 0, 1.493, 1.49, 0.108, '#48466a', 8)
      }
    })
  for (const [x, z] of picnicTables) picnic(k, x, z, 0.141)
  for (const p of shelterPosts) stand(k, p, 0, () => k.box(0, 1.214, 0, 0.151, 2.529, 0.151, oak))
  rigid(k, k.ground(...shelter), () =>
    k.at(shelter[0], 0, shelter[1], 0, () => {
      hip(k, 3.965, 3.819, 2.357, 0.895, 'slate:#655e44')
      k.box(0, 2.313, 0, 3.875, 0.122, 3.738, '#584b39')
    })
  )
  stand(k, buoy, -quarter, () => {
    k.box(0, 0.832, 0, 0.124, 1.727, 0.133, '#e3ded4')
    k.cyl(0, 1.569, 0.097, 0.419, 0.419, 0.213, '#b83323', 16, quarter)
    k.cyl(0, 1.569, 0.212, 0.365, 0.365, 0.036, '#d0442f', 16, quarter)
    panel(k, 0, 1.64, 0.235, 0.228, 0.067, '#e9ddd1')
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    lanes(k)
    yield
    terrace(k)
    yield
    lawn(k)
  },
} satisfies Place
