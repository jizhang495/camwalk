import { bicycle } from '../../furniture'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { thatchedHouse } from '../highStreetThatch'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, pave } from '../placeParts'
import { whitlocks } from '../whitlocks'
import { canopies, cycle, fence, flats, north, planting, rampWalls, thatch } from './plans/whitlocks'

function cottageGarden(k: Kit) {
  const black = 'weatheredOak:#382c25'
  along(k, fence, 1.761, (w, _, last) => {
    for (const h of [0.197, 0.558, 0.912]) k.box(0, h, -0.034, w, 0.056, 0.061, black)
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.459, 0, 0.099, 1.158, 0.094, black)
    const n = 2 * Math.round(w / 0.364)
    for (let j = 0; j < n; j++) {
      const high = j % 2 ? 0.626 : 1.013
      k.box(w * ((j + 0.5) / n - 0.5), high / 2 + 0.036, 0.02, 0.044, high, 0.038, black)
    }
  })
  hedge(k, north, 2.364, 0.913, '#425a28')
  const p = thatch.at
  pave(
    k,
    [p(-6.171, -5.997), p(-2.125, -6.604), p(-2.125, 1.601), fence[0], fence[1], p(-5.664, 6.313)],
    0.018,
    'asphalt:#ad9f90'
  )
}

// The open timber grid is level above the sloping approach. Its rows of
// slim posts sit on the same two low walls as the walking limits.
function canopy(k: Kit, [l, r, b, f]: (typeof canopies)[number], named: boolean) {
  const x = (l + r) / 2,
    z = (b + f) / 2,
    width = r - l
  const roof = 'weatheredOak:#79513f'
  const at = flats.at(x, z)
  rigid(k, k.ground(...at), () =>
    k.at(at[0], 0, at[1], flats.yaw, () => {
      const d = f - b
      for (let i = 0; i < 5; i++) {
        const v = d * (i / 4 - 0.5)
        for (const s of [-1, 1]) k.box((s * width) / 2, 1.208, v, 0.067, 2.571, 0.067, 'metal:#545e65')
        k.box(0, 2.346, v, width + 0.215, 0.184, 0.129, roof)
      }
      for (let j = 0; j < 7; j++) k.box(width * (j / 6 - 0.5), 2.416, 0, 0.078, 0.212, d + 0.331, roof)
      k.box(0, 2.467, d / 2 + 0.144, width + 0.219, 0.246, 0.135, roof)
      if (named)
        k.sign(0, 2.476, d / 2 + 0.217, 1.383, 0.199, 'WHITLOCKS', 'transparent', '#f7f2e3', 0, {
          border: false,
          height: 0.81,
          font: 'Arial, sans-serif',
          weight: 700,
        })
    })
  )
}

export default {
  homes: {
    w150899994(k) {
      k.at(thatch.origin[0], 0, thatch.origin[1], thatch.yaw, () => thatchedHouse(k))
    },
    w150899274(k) {
      k.at(flats.origin[0], 0, flats.origin[1], flats.yaw, () => whitlocks(k))
    },
  },
  *paint(k) {
    cottageGarden(k)
    yield
    const p = flats.at
    const paving = 'asphalt:#9e9488'
    pave(
      k,
      [
        p(-0.827, 3.421),
        p(15.944, 3.418),
        p(15.941, -3.369),
        p(29.053, -3.366),
        p(29.055, 4.442),
        p(-0.883, 4.327),
      ],
      0.019,
      paving
    )
    pave(k, [p(24.865, -55.184), p(27.611, -55.174), p(29.053, -3.366), p(24.863, -3.365)], 0.019, paving)
    pave(k, [p(4.514, 3.423), p(4.51, -3.344), p(7.58, -3.344), p(7.587, 3.422)], 0.019, paving)
    for (const [l, r, b, f] of canopies) {
      // A worn strip leads up to each recessed door. Short metal covers
      // sit flush with the tar just outside the timber frame.
      pave(k, [p(l, b), p(r, b), p(r, f), p(l, f)], 0.026, 'asphalt:#b0a69a')
      const x = (l + r) / 2
      pave(
        k,
        [p(x - 0.462, f + 0.266), p(x + 0.462, f + 0.266), p(x + 0.462, f + 0.539), p(x - 0.462, f + 0.539)],
        0.027,
        'metal:#635d53'
      )
      for (let j = 0; j < 4; j++) {
        const u = x - 0.433 + 0.228 * j
        pave(
          k,
          [p(u, f + 0.292), p(u + 0.171, f + 0.292), p(u + 0.171, f + 0.508), p(u, f + 0.508)],
          0.03,
          'metal:#b4b2a3'
        )
      }
    }
    for (const [j, line] of planting.entries()) hedge(k, line, j ? 1.082 : 1.092, 0.714, '#3d552e')
    for (const [j, line] of rampWalls.entries())
      gardenWall(k, line, j === 3 ? 0.189 : 0.714, 'stock:#fff0cb', 'honedStone:#c8ba98', 0.247)
    for (const [j, bay] of canopies.entries()) canopy(k, bay, j === 1)
    yield
    rigid(k, k.ground(...cycle), () =>
      k.at(cycle[0], 0, cycle[1], flats.yaw, () => bicycle(k, '#433c41', false))
    )
    for (const [j, [x, z, size, h]] of [
      [1.244, 0.764, 2.795, 3.416],
      [4.005, 1.735, 1.021, 1.203],
      [8.752, 1.933, 1.571, 1.447],
      [13.12, 2.014, 1.67, 1.502],
      [14.813, 2.342, 1.227, 1.516],
      [12.995, 3.273, 0.628, 0.719],
      [14.267, 3.317, 0.645, 0.754],
    ].entries()) {
      const q = p(x, z)
      rigid(k, k.ground(...q), () =>
        leafyShrub(k, [q[0], 0, q[1]], size, h, foliage(j > 4 ? '#988053' : j ? '#5a6c31' : '#966039'), {
          seed: 381 + j,
          size: 0.32,
          cards: 75,
        })
      )
    }
  },
} satisfies Place
