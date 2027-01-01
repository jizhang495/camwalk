import type { Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { stand } from '../parkerFurniture'
import { garage } from '../piperGarages'
import { townhouse } from '../piperHouses'
import type { Place } from '../placePainters'
import { boardFence, pave } from '../placeParts'
import { frameAt } from '../solidSpans'
import { plot } from '../yardPlan'
import {
  dividers,
  garages,
  greenYaw,
  houses,
  lamp,
  picnic,
  picnicYaw,
  planting,
  posts,
  type House,
} from './plans/piperGreen'

const homes: NonNullable<Place['homes']> = {}
houses.forEach((h, i) => {
  homes[h.id] = (k, site) => townhouse(k, site, h, i)
})
for (const id of garages) homes[id] = garage

function garden(k: Kit, h: House, i: number) {
  const { at, door, width: w, depth: d, yaw } = h
  const x = (u: number) => (h.left ? u : w - u)
  const low = d - 0.147
  const pathHalf = i === 4 || i === 5 ? 1.005 : 0.737
  const left = door - pathHalf,
    right = door + pathHalf
  const ends = (l: number, r: number, z: number) => [at(l, 0.018), at(r, 0.018), at(r, z), at(l, z)]
  pave(k, ends(0, w, low), -0.019, 'aggregate:#7a6044')
  pave(k, ends(left, right, d + 0.102), -0.009, 'flags:#d4cab6')
  if (i === 4 || i === 5) {
    pave(k, ends(i === 4 ? right : 0, i === 4 ? w : left, d + 0.069), -0.007, 'flags:#bcb39c')
  }
  const green = ['#707b32', '#7c8b3d', '#85904b', '#879a4b', '#5e733a']
  // Dense shrub at the end of the pair, with a lower strip of lavender
  // or grass edging the flagstones. Vary the front gardens individually.
  stand(k, at(x(0.694), d * 0.445), yaw, () => {
    const height = [0.836, 1.227, 0.659, 1.341, 0.867, 1.839, 0.69, 0.937][i % 8]
    leafyShrub(k, [0, 0, 0], 1.492, height, foliage(green[i % 5]), { cards: 38, seed: i })
  })
  for (let j = 0; j < 4; j++) {
    const u = x(0.327 + 0.579 * j)
    stand(k, at(u, d - 0.552 - 0.064 * (j % 2)), yaw, () => {
      const tint = j % 3 ? '#928853' : '#8d875d'
      const height = 0.366 + 0.081 * ((i + j) % 3)
      const seed = 13 * i + j
      if (j % 2 === 0) clump(k, [0, 0, 0], height, 0.813, tint, { seed, cards: 12, spikes: true })
      else leafyShrub(k, [0, 0, 0], 1.113, height, foliage('#9c9d74'), { seed, cards: 16 })
    })
  }
  if (i === 4) {
    stand(k, at(w, 0.546), yaw, () => {
      leafyShrub(k, [0, 0, 0], 1.543, 2.774, foliage('#81903c'), { cards: 87, size: 0.45, seed: 22 })
      leafyShrub(k, [0.352, 0, 0.324], 1.12, 1.411, foliage('#748045'), { cards: 34, seed: 40 })
    })
  } else if (i !== 5) {
    stand(k, at(x(w - 0.566), 0.622), yaw, () => {
      clump(k, [0, 0, 0], 0.419 + (i % 3) * 0.147, 1.133, green[(i + 2) % 5], { seed: 7 * i })
    })
  }
  // The planting at No. 27 continues round the end past the downpipe.
  if (i === 7) {
    for (let j = 0; j < 4; j++) {
      stand(k, at(w + 0.689 + j * 0.763, 1.317 + 0.128 * (j % 2)), yaw, () => {
        leafyShrub(k, [0, 0, 0], 1.764, 1.034 + 0.156 * j, foliage(green[j]), { cards: 36, seed: 74 + j })
      })
    }
  }
}

function table(k: Kit) {
  const wood = 'weatheredOak:#b6b692'
  for (const x of [-0.461, 0.461]) {
    k.box(x, 0.393, 0, 0.073, 0.066, 1.271, wood)
    for (const s of [-1, 1]) {
      k.box(x, 0.334, s * 0.219, 0.077, 0.848, 0.078, wood, -s * 0.538)
      k.box(x, 0.36, s * 0.489, 0.076, 0.087, 0.392, wood)
    }
  }
  for (const s of [-1, 1]) {
    k.box(0, 0.437, s * 0.58, 1.492, 0.074, 0.261, wood)
    k.box(0, 0.711, s * 0.141, 1.451, 0.079, 0.271, wood)
  }
}

// The young trees in the lawn are part of the district canopy. Draw
// the stake frame and mulch only, leaving the mapped paths untouched.
function green(k: Kit) {
  const timber = 'weatheredOak:#c69d63'
  for (const { at } of planting) {
    pave(k, plot(at, greenYaw, 0.899, 1.021), -0.009, 'aggregate:#8c6f4d')
    stand(k, at, greenYaw, () => {
      for (const z of [-0.341, 0.341]) k.cyl(0, 0.386, z, 0.038, 0.042, 0.961, timber, 7)
      k.box(0, 0.832, 0.002, 0.071, 0.082, 0.773, timber)
      k.box(0.051, 0.784, 0, 0.104, 0.071, 0.176, '#5c584b')
    })
  }
  for (const p of posts)
    stand(k, p, greenYaw, () => {
      k.box(0, 0.314, 0, 0.136, 0.849, 0.136, 'weatheredOak:#9f845f')
      k.box(0, 0.671, 0, 0.139, 0.017, 0.139, '#6b563b')
    })
}

export default {
  homes,
  *paint(k) {
    for (const [i, h] of houses.entries()) {
      garden(k, h, i)
      yield
    }
    stand(k, picnic, picnicYaw, () => table(k))
    stand(k, lamp, houses[6].yaw, () => {
      const metal = 'metal:#353638'
      k.cyl(0, 2.812, 0, 0.043, 0.068, 5.779, metal, 7)
      k.cyl(0, 0.468, 0, 0.083, 0.083, 1.096, metal, 8)
      k.rod(0, 5.631, 0, 0, 5.794, 0.486, 0.035, metal, 6)
      k.box(0, 5.793, 0.637, 0.211, 0.111, 0.555, metal)
      k.box(0, 5.725, 0.662, 0.174, 0.028, 0.39, 'light:#ffefca')
    })
    for (const { at, span, yaw } of dividers) {
      const frame = frameAt(at, yaw)
      boardFence(k, [frame(0, -span / 2), frame(0, span / 2)], 1.752, '#aa8b60')
    }
    yield
    green(k)
  },
} satisfies Place
