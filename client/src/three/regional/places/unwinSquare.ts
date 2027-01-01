import type { Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import { disc, noEntry } from '../regentRoad'
import { thicket } from '../ruralParts'
import { unwinFlat, unwinStore } from '../unwinFlats'
import { unwinHouse } from '../unwinHouses'
import { brick } from '../unwinJoinery'
import {
  apartments,
  exit,
  exitYaw,
  hedges,
  houses,
  lamps,
  lowWalls,
  seat,
  stores,
  type House,
} from './plans/unwinSquare'

const homes: NonNullable<Place['homes']> = {}
for (const plot of houses) homes[plot.id] = (k) => unwinHouse(k, plot)
for (const flat of apartments) homes[flat.id] = (k) => unwinFlat(k, flat)
for (const store of stores) homes[store.id] = (k) => unwinStore(k, store)

function frontGarden(k: Kit, h: House, i: number) {
  const { at, width: w, fromDoor: point, garden: d, offset } = h
  pave(k, [at(0, 0.01), at(w, 0.01), at(w, d + 0.13), at(0, d + 0.13)], -0.014, '#907257')
  const a = offset - 0.556,
    b = offset + 0.556
  pave(k, [point(a, 0.02), point(b, 0.02), point(b, d + 0.156), point(a, d + 0.156)], -0.004, 'flags:#cab890')
  if (h.id === seat.id) return
  // Only a narrow strip remains beside the turn at the two timber ends.
  if (h.form === 'timber') {
    stand(k, point(offset + 1.075, 0.323), h.yaw, () => {
      clump(k, [0, 0.016, 0], 0.66, 0.49, '#7c9343', { spikes: true })
    })
    return
  }
  // Hanging baskets at Nos. 19 and 21 in both views down the west row.
  if (h.id === 'w721265464' || h.id === 'w721265465') {
    for (const side of [-1, 1]) {
      stand(k, point(offset + side * 0.991, 0.326), h.yaw, () => {
        k.box(0, 2.205, -0.15, 0.024, 0.024, 0.373, '#272625')
        k.box(0, 1.997, 0, 0.015, 0.428, 0.015, '#272625')
        k.cyl(0, 1.714, 0, 0.165, 0.072, 0.163, '#5d392a', 7)
        leafyShrub(k, [0, 1.754, 0], 0.446, 0.283, foliage('#829b49'), { cards: 25, size: 0.146 })
      })
    }
  }
  // Plant behind the pier, clear of the door path.
  for (let n = 0; n < 3; n++) {
    const tint = ['#879747', '#a9b152', '#8b9d4a', '#9ba04e', '#899158'][(i * 2 + n) % 5]
    stand(k, point(w - 0.656 - n * 0.647, d * 0.526), h.yaw, () => {
      leafyShrub(k, [0, 0.028, 0], Math.min(1.04, d * 0.89), 0.466 + ((i + n) % 4) * 0.102, foliage(tint), {
        seed: i * 11 + n + 41,
        cards: 41,
        size: 0.264,
      })
    })
  }
}

function bench(k: Kit) {
  // The pale slatted garden seat at No. 30, in the letting view of No. 28.
  // https://street.co.uk/platform/properties/2a426272-44cf-4eb0-bd65-643357cc61f3
  stand(k, seat.at, seat.yaw, () => {
    const colour = 'enamel:#a7ac7e'
    for (const x of [-0.597, 0.597]) {
      for (const z of [-0.238, 0.238]) k.box(x, 0.291, z, 0.061, 0.753, 0.066, colour)
      k.box(x, 0.646, 0, 0.071, 0.062, 0.586, colour)
      k.box(x, 0.776, -0.243, 0.068, 0.384, 0.066, colour)
    }
    for (const x of [-0.31, 0, 0.31]) k.box(x, 0.722, -0.263, 0.061, 0.527, 0.051, colour)
    for (let i = 0; i < 5; i++) {
      k.box(0, 0.447, 0.224 - 0.112 * i, 1.303, 0.047, 0.083, colour)
      k.box(0, 0.547 + i * 0.102, -0.247, 1.292 - Math.max(0, i - 1) * 0.237, 0.064, 0.054, colour)
    }
  })
}

function lamp(k: Kit) {
  const metal = 'metal:#909598'
  k.cyl(0, 3.06, 0, 0.048, 0.067, 6.45, metal, 7)
  k.cyl(0, 0.432, 0, 0.083, 0.091, 1.11, metal, 7)
  k.cyl(0, 6.325, 0, 0.213, 0.292, 0.103, 'metal:#364d73', 10)
  k.cyl(0, 6.257, 0, 0.241, 0.235, 0.058, '#e4e0cf', 10)
}

export default {
  homes,
  *paint(k) {
    for (const [, line, width, height] of lowWalls) gardenWall(k, line, height, brick, '#bfa581', width)
    yield
    for (const [i, house] of houses.entries()) {
      frontGarden(k, house, i)
      yield
    }
    for (const [, line, width, height] of hedges) {
      thicket(k, line, width, height, {
        core: ['#818d46', '#859853', '#869454'],
        size: 0.283,
        rough: 0.038,
        sprays: 12,
      })
      yield
    }
    bench(k)
    for (const at of lamps) stand(k, at, 0, () => lamp(k))
    disc(k, exit, exitYaw, 'enamel:#aa222d', noEntry, '', 2.442)
  },
} satisfies Place
