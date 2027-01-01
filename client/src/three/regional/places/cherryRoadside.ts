import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { footwayBack, forecourt } from '../footwayBack'
import { noWaiting, twenty } from '../laidPavement'
import { letterBox } from '../millFixtures'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { gardenWall, pave, type P3 } from '../placeParts'
import { table } from '../prospectParts'
import { cycleStand } from '../stEdmundsCycles'
import { railings } from '../trumpingtonFronts'
import {
  at,
  cars,
  hotelTable,
  innSign,
  palm,
  pins,
  postBox,
  pots,
  racks,
  rail,
  standard,
  tables,
  walls,
  yaw,
} from './plans/cherryRoadside'

// John Sutton's views establish the relationship of the shop doors to the
// footway, the cycle stands and the red box. Use the pub gallery for the
// patio after the refit and the Sorrento entrance for the opening in its wall.
// https://www.geograph.org.uk/photo/7348179
// https://www.geograph.org.uk/photo/7720955
// https://www.geograph.org.uk/photo/6916737
// https://www.therockcambridge.co.uk/gallery
// https://sorrentohotel.co.uk/
const iron = 'enamel:#2c3036'
const gold = '#f1d694'
const paleBrick = 'paintedStock:#e6d5ab'
const tar = 'asphalt:#98928a'
const wood = 'matte:#a13633'

function level(k: Kit, [x, z]: Vec2, paint: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0.014, z, yaw, paint))
}

// Split fans in three tiers above the cut bases of dead leaves.
function fanPalm(k: Kit) {
  k.cyl(0, 1.695, 0, 0.201, 0.148, 3.45, 'bark:#5c4737', 9)
  for (let i = 0; i < 12; i++) k.cyl(0, 1.37 + 0.174 * i, 0, 0.199 + i * 0.007, 0.164, 0.182, 'bark:#725741', 9)
  for (let i = 0; i < 30; i++)
    k.at(0, 3.22 + i * 0.025, 0, 2.39996 * i, () => {
      const row = Math.floor(i / 10)
      const up = [-0.23, 0.1, 0.72][row]
      const r = [0.69, 0.87, 0.74][row] + (i % 3) * 0.042
      const stem: P3 = [0, up * 0.49, r * 0.67]
      k.rod(0, 0, 0, ...stem, 0.026, '#72703b', 4)
      for (let j = -3; j <= 3; j++) {
        const x = j * 0.127
        const h = up - Math.abs(x) * 0.313
        const a: P3 = [x - 0.069, h, r]
        const b: P3 = [x + 0.069, h, r]
        const tip: P3 = [x * 1.47, h + up * 0.57 - 0.437 + (j % 2) * 0.045, r * 1.33]
        const colour = ['#716034', '#556732', '#6f7e36'][row]
        k.tri(stem, a, b, colour)
        k.tri(stem, b, a, colour)
        k.tri(a, tip, b, colour)
        k.tri(a, b, tip, colour)
      }
    })
}

function shade(k: Kit, folded: boolean) {
  k.cyl(0, 1.18, 0, 0.023, 0.029, 2.4, folded ? '#bb8c55' : iron, 7)
  if (folded) {
    const hem = (i: number): P3 => {
      const a = (i * Math.PI) / 10
      const r = i % 2 ? 0.276 : 0.372
      return [r * Math.cos(a), 1.114 + 0.086 * (i % 2), r * Math.sin(a)]
    }
    for (let i = 0; i < 20; i++) k.tri([0, 2.432, 0], hem(i + 1), hem(i), i % 2 ? '#c1422d' : '#db4a33')
    k.cyl(0, 2.155, 0, 0.043, 0.195, 0.48, '#da4b34', 10)
    k.cyl(0, 2.461, 0, 0.033, 0.043, 0.129, 'metal:#bd8f56', 8)
  } else {
    k.cyl(0, 2.293, 0, 0.043, 1.43, 0.433, '#2b2828', 10)
    k.cyl(0, 2.03, 0, 1.43, 1.43, 0.123, '#312c2c', 10)
  }
}

function signPost(k: Kit) {
  k.box(0, 2.137, 0, 0.148, 4.34, 0.148, iron)
  const paint = 'enamel:#213448'
  k.box(0, 4.04, 0, 0.176, 1.325, 1.061, paint)
  k.box(0, 2.298, 0, 0.177, 1.111, 0.904, paint)
  for (const s of [-1, 1]) {
    k.box(0, 4.04, s * 0.617, 0.083, 1.527, 0.057, iron)
    k.box(0, 4.04 + s * 0.759, 0, 0.083, 0.063, 1.286, iron)
    k.at(s * 0.099, 0, 0, (s * Math.PI) / 2, () => {
      for (const [i, text] of ['THE', 'ROCK', 'CAMBRIDGE'].entries())
        k.sign(
          0,
          4.311 - i * 0.283,
          0,
          i === 1 ? 0.762 : 0.58,
          i === 2 ? 0.084 : 0.224,
          text,
          'transparent',
          gold,
          0,
          { tracking: 0.076 }
        )
      for (const y of [3.626, 4.55]) k.box(0, y, 0.001, 0.681, 0.019, 0.015, gold)
      for (const [i, text] of ['PUB', 'SPORT', 'DINING', '& PATIO'].entries())
        k.sign(0, 2.605 - i * 0.194, 0, i === 0 ? 0.38 : 0.604, 0.125, text, 'transparent', gold, 0, {
          font: 'Georgia,serif',
        })
    })
  }
}

function paving(k: Kit) {
  // Westbound roundel and double yellows in Geograph 6916737. The
  // November 2024 view (7913576) also shows the pair up to Blinco Grove.
  twenty(k, (right, ahead) => at(-25.1 - ahead, 1.55 - right))
  noWaiting(k, [at(-4.26, 2.963), at(-28.94, 3.036)])
  noWaiting(k, [at(24.74, 3.122), at(4.36, 2.981)])
  const back = footwayBack('w436110096', -1)
  terrain(k, () => {
    for (const [east, west] of [
      [54.51, 4.26],
      [-4.57, -28.98],
    ])
      forecourt(back, [at(east, 7.69), at(west, 7.69)], (a, b, c) => k.tri(a, b, c, tar))
  })
  // Carry the terrace paving up to the shop thresholds. Retain the public
  // footway and its dropped kerbs and leave both sides of Blinco open.
  for (const [east, west] of [
    [-4.57, -28.98],
    [18.74, 4.26],
    [54.51, 18.74],
  ]) {
    for (let a = west; a < east; a += 4) {
      const b = Math.min(east, a + 4)
      pave(k, [at(a, 7.63), at(b, 7.63), at(b, 14.54), at(a, 14.54)], 0.009, tar)
    }
  }
  pave(k, [at(5.56, 8.94), at(18.64, 8.94), at(18.64, 14.18), at(5.56, 14.05)], 0.018, 'asphalt:#d5ba92')
  pave(k, [at(-28.8, 8.94), at(-8.18, 8.94), at(-8.18, 14.1), at(-28.8, 13.99)], 0.018, 'flags:#d7cbb4')
}

export default {
  *paint(k) {
    paving(k)
    yield
    for (const [i, wall] of walls.entries()) {
      gardenWall(k, wall, 1.13, paleBrick, 'stone:#cbc0aa', 0.23)
      for (const p of i ? wall.slice(0, 2) : wall.slice(1))
        level(k, p, () => {
          k.box(0, 0.619, 0, 0.386, 1.426, 0.386, paleBrick)
          k.box(0, 1.364, 0, 0.468, 0.095, 0.468, 'stone:#bdb29a')
        })
      yield
    }
    for (const p of pots)
      level(k, p, () => {
        const stone = 'stone:#cbc4b5'
        k.cyl(0, 0.219, 0, 0.269, 0.16, 0.438, stone, 10)
        k.cyl(0, 0.427, 0, 0.303, 0.304, 0.076, stone, 10)
        k.cyl(0, 0.511, 0, 0.035, 0.042, 0.237, 'bark:#54433a', 6)
        leafyShrub(k, [0, 0.519, 0], 0.68, 1.71, foliage('#486031'), { size: 0.22, cards: 83 })
      })
    yield
    level(k, palm, () => fanPalm(k))
    level(k, hotelTable, () => {
      table(k, 'matte:#865538')
      shade(k, false)
    })
    level(k, standard, () => {
      k.box(0, 1.189, 0, 0.077, 2.45, 0.077, iron)
      k.box(0, 2.072, 0, 0.128, 0.778, 1.426, iron)
      for (const s of [-1, 1])
        k.at(s * 0.072, 0, 0, (s * Math.PI) / 2, () => {
          k.sign(0, 2.154, 0, 1.27, 0.236, 'SORRENTO', 'transparent', gold, 0, { font: 'Georgia,serif' })
          k.sign(0, 1.897, 0, 0.639, 0.156, 'HOTEL', 'transparent', gold)
        })
    })
    yield
    for (const line of rail) {
      railings(k, line, { high: 1.025, gap: 0.118 })
      yield
    }
    level(k, innSign, () => signPost(k))
    for (const [p, folded] of tables) {
      level(k, p, () => {
        table(k, wood)
        if (folded) shade(k, true)
      })
      yield
    }
    for (const car of cars) {
      parkedCar(k, car)
      yield
    }
    for (const p of pins)
      level(k, p, () => {
        k.cyl(0, 0.436, 0, 0.053, 0.053, 0.911, 'metal:#b1b0a9', 8)
        k.cyl(0, 0.795, 0, 0.055, 0.055, 0.057, '#e6b92a', 8)
      })
    level(k, postBox, () => letterBox(k, false))
    for (const [i, [point, bikes]] of racks.entries()) {
      level(k, point, () => {
        cycleStand(k, i + 16, bikes)
        for (const x of [-0.36, 0.36]) k.cyl(x, 0.653, 0, 0.026, 0.026, 0.037, '#edc147', 6)
      })
      yield
    }
  },
} satisfies Place
