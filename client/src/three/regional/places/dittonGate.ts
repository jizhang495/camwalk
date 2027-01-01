import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { grate } from '../grantchesterGates'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import { strip } from '../ruralParts'
import { end, fence, finger, fork, inner, meadow, outer, returnRail, river, timber } from './plans/dittonGate'

// John Sutton, from the south steps in August 2024 and back toward
// the entrance in June 2026. Keep the separate light rails, black
// swing gate and timber returns at the two public openings.
// https://www.geograph.org.uk/photo/7844169
// https://www.geograph.org.uk/photo/8344613
const zinc = 'metal:#a9b2b3'
const black = 'metal:#28282a'
const wood = 'weatheredOak:#847b67'

function* boards(k: Kit, line: Vec2[]) {
  yield* alongParts(k, line, 1.65, (width, _i, last) => {
    const x = width / 2
    k.box(-x, 0.45, 0, 0.107, 1.32, 0.107, wood)
    if (last) k.box(x, 0.45, 0, 0.107, 1.32, 0.107, wood)
    for (const y of [0.25, 0.6, 0.96]) k.box(0, y, 0.056, width + 0.01, 0.106, 0.046, wood)
  })
}

function* silver(k: Kit, line: Vec2[]) {
  yield* alongParts(k, line, 1.56, (width, _i, last) => {
    const x = width / 2
    k.cyl(-x, 0.53, 0, 0.032, 0.032, 1.3, zinc, 7)
    if (last) k.cyl(x, 0.53, 0, 0.032, 0.032, 1.3, zinc, 7)
    k.box(0, 1.166, 0, width + 0.012, 0.054, 0.054, zinc)
    for (const y of [0.1, 0.925]) k.box(0, y, 0, width, 0.038, 0.041, zinc)
    const n = Math.ceil(width / 0.137)
    for (let i = 1; i < n; i++) k.box((width * i) / n - x, 0.51, 0, 0.019, 0.815, 0.019, zinc)
  })
}

// Both posts of the meadow grid have round heads and reflectors.
// The gate rests back along the timber return. A closed leaf in the
// middle of the way would block the public route.
// https://www.geograph.org.uk/photo/7152526
// https://www.geograph.org.uk/photo/8070418
function crossing(k: Kit, { at, flank, divider, leaf }: typeof river) {
  grate(k, at, 0.712)
  rigid(k, k.ground(...at(0, 0)), () => {
    for (const [x, z] of [...flank, ...divider, ...leaf]) {
      k.cyl(x, 0.48, z, 0.043, 0.043, 1.19, black, 8)
      k.cyl(x, 0.023, z, 0.059, 0.059, 0.059, black, 8)
      k.cyl(x, 0.92, z, 0.045, 0.045, 0.076, 'enamel:#b84232', 8)
      k.box(x, 0.92, z + 0.044, 0.032, 0.076, 0.005, 'enamel:#e9e4d6')
      k.cyl(x, 1.056, z, 0.058, 0.032, 0.063, black, 8)
      k.cyl(x, 1.112, z, 0.026, 0.058, 0.049, black, 8)
    }
    for (const [a, b] of [flank, divider]) {
      if (!b) continue
      for (const y of [0.48, 0.91]) k.rod(a[0], y, a[1], b[0], y, b[1], 0.019, black, 6)
    }
  })
  const [a, b] = leaf
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  stand(k, b, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    for (const y of [0.1, 0.921]) {
      k.box(-w / 2, y, 0, w, 0.04, 0.042, black)
      k.box(-0.05, y, 0.007, 0.11, 0.058, 0.071, zinc)
    }
    for (let i = 1; i < 9; i++) k.box((-w * i) / 9, 0.51, 0, 0.022, 0.817, 0.022, black)
    k.box(-w + 0.105, 0.86, 0.042, 0.158, 0.025, 0.048, zinc)
  })
}

// The blue cycle blades carry a red route badge and the smaller black
// fingers point to the two paths below them. The names are indistinct.
function directions(k: Kit) {
  stand(k, finger, 0, () => {
    k.cyl(0, 1.152, 0, 0.041, 0.041, 2.646, 'metal:#525359', 8)
    const blade = (h: number, angle: number, width: number, blue: boolean) => {
      k.at(0, h, 0, angle, () => {
        const height = blue ? 0.187 : 0.14,
          colour = blue ? 'enamel:#246299' : black
        k.box(width / 2, 0, 0, width, height, 0.035, colour)
        for (const z of [-0.019, 0.019]) {
          const half = (Math.sign(z) * height) / 2
          k.tri([width, -half, z], [width + 0.074, 0, z], [width, half, z], colour)
          if (blue) k.box(width * 0.5, 0.017, z, 0.1, 0.093, 0.005, 'enamel:#bb3d44')
          for (const x of [0.23, 0.78]) k.box(width * x, 0, z, 0.21 * width, 0.013, 0.004, 'enamel:#deded2')
        }
      })
    }
    blade(2.38, 0.19, 0.82, true)
    blade(2.247, 2.85, 0.86, true)
    blade(2.099, -1.34, 0.64, false)
    blade(1.96, 2.85, 0.69, false)
  })
  // The short post at the fork is visible from both the south flight
  // and the trail. Its red and blue markers face the approaches.
  stand(k, fork, 0.54, () => {
    k.box(0, 0.216, 0, 0.127, 0.742, 0.127, wood)
    k.box(0, 0.509, 0.065, 0.09, 0.11, 0.008, 'enamel:#3269a5')
    k.box(-0.065, 0.475, 0, 0.008, 0.171, 0.083, 'enamel:#ba4435')
  })
}

export default {
  ribbon(k, _way, _i, section) {
    // The short span sits flush between the two asphalt paths.
    strip(k, section, -1.09, 1.09, 'asphalt:#827e75', -0.011)
  },
  *paint(k) {
    yield* boards(k, timber)
    yield* boards(k, fence)
    yield* boards(k, end)
    yield* silver(k, outer)
    yield* silver(k, inner)
    yield* silver(k, returnRail)
    crossing(k, river)
    yield
    crossing(k, meadow)
    yield
    directions(k)
    yield
    // Mixed weeds in the strip between the post-and-rail fence and
    // the stair path. Keep the near kerb and all three sight lines open.
    const rand = rng(7844169)
    yield* alongParts(k, fence.slice(0, 5), 1.03, (width) => {
      for (let i = 0; i < 24; i++) {
        const x = rand(width) - width / 2,
          z = rand(1.1) - 0.83
        const spike = rand() < 0.17
        rigid(k, k.ground(x, z), () =>
          clump(k, [x, -0.097, z], 0.64 + rand(0.45), 0.44, spike ? '#a6a269' : '#697e3c', {
            seed: rand(6.28),
            cards: 4,
            spikes: spike,
          })
        )
      }
    })
  },
} satisfies Place
