import type { Feature } from '../../../geo'
import { run } from '../../blocks/grantchesterCottages'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { laciesBarn } from '../laciesBarn'
import type { Place } from '../placePainters'
import { along, gravelUV, hedge, pave, pitched, sheet, type P3 } from '../placeParts'
import { corner, drive, fence, garden, gate, privet, yaw } from './plans/laciesYard'

// Lacies Farm, D04 B786. Keep the existing cart shed, farm lane,
// timber rail and road shoulder. The black rail runs from the high
// barn corner to a capped post. The gravel sweep is visible through
// the drive in N Chadwick's photograph, 12 March 2016.
// https://www.geograph.org.uk/photo/5019015
// https://www.geograph.org.uk/photo/5972139
// https://www.geograph.org.uk/photo/8306526
const iron = 'metal:#333b36'
const green = 'metal:#355c54'
const red = 'metal:#8b4934'
const faded = 'weatheredOak:#534d48'
const black = 'weatheredOak:#312e2c'
const cement = 'castConcrete:#817b72'

function rail(k: Kit, length: number) {
  const n = Math.round(length / 0.319),
    w = length / n
  for (const y of [0.087, 0.576, 1.034]) k.box(0, y, 0, length, 0.035, 0.024, iron)
  for (let j = 0; j < n; j++) {
    const x = -length / 2 + w * (j + 0.5)
    for (const s of [-1, 1]) {
      k.box(x + (s * w) / 2, 0.827, 0, 0.018, 0.487, 0.021, iron)
      // Lattice panels between the lower rails.
      k.rod(x - s * w * 0.5, 0.087, s * 0.009, x + s * w * 0.5, 0.576, s * 0.009, 0.017, iron, 4)
    }
    for (let i = 0; i < 6; i++) {
      const t = (i * Math.PI) / 6,
        p = t + Math.PI / 6
      k.rod(
        x + w * 0.5 * Math.cos(t),
        1.044 + 0.201 * Math.sin(t),
        0,
        x + w * 0.5 * Math.cos(p),
        1.044 + 0.201 * Math.sin(p),
        0,
        0.011,
        iron,
        4
      )
    }
  }
}

function driveGate(k: Kit) {
  along(k, gate, 3, (w) => {
    for (const s of [-1, 1]) {
      k.box((s * w) / 2, 0.486, 0, 0.061, 1.186, 0.061, red)
      k.rod(-w * 0.496, 0.535 - s * 0.341, 0.012 * s, w * 0.496, 0.535 + s * 0.341, 0.012 * s, 0.018, red, 5)
    }
    for (const y of [0.169, 0.547, 0.924]) k.box(0, y, 0, w, 0.044, 0.044, red)
  })
  along(k, fence, 1.47, (w) => rail(k, w))
  for (const [x, z] of drive) {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.731, 0, 0.194, 1.592, 0.194, green)
        for (const h of [0.119, 1.349, 1.485]) k.box(0, h, 0, 0.233, 0.055, 0.233, green)
        k.box(0, 1.536, 0, 0.253, 0.051, 0.253, green)
        k.cyl(0, 1.597, 0, 0.035, 0.145, 0.089, green, 4)
      })
    )
  }
  hedge(k, privet, 1.82, 0.786, '#526631')
  hedge(k, garden, 1.843, 1.01, '#405632')
  // The high foliage is at the barn end in the 2021 view. Dense last
  // returns follow it down to the clipped hedge beside the open gate.
  rigid(k, k.ground(-1926, 2484.3), () => {
    leafyShrub(k, [-1927.65, 1.62, 2484.21], 3.547, 4.64, foliage('#3a512d'), { seed: 0.67 })
    leafyShrub(k, [-1925.81, 0.68, 2483.54], 2.789, 3.803, foliage('#516338'), { seed: 2.36 })
    leafyShrub(k, [-1924.63, 0.42, 2485.48], 1.954, 1.821, foliage('#455c31'), { seed: 3.99 })
  })
}

function* paint(k: Kit) {
  // Keep the edge at the back of the pavement. The metal piers and
  // shorter gate on the farm side are separate from this open drive.
  pave(
    k,
    [
      [-1923.82, 2490.347],
      [-1922.816, 2487.063],
      [-1922.061, 2480.524],
      [-1917.441, 2475.67],
      [-1916.801, 2470.062],
      [-1915.656, 2468.131],
      [-1914.216, 2466.22],
      [-1911.801, 2466.579],
      [-1910.699, 2472.802],
      [-1906.208, 2473.526],
      [-1898.681, 2473.561],
      [-1898.868, 2476.33],
      [-1906.736, 2477.159],
      [-1910.941, 2477.591],
      [-1916.435, 2483.062],
      [-1917.178, 2489.363],
      [-1917.885, 2492.295],
    ],
    0.012,
    'looseGravel:#c4ab90',
    gravelUV
  )
  yield
  pave(
    k,
    [
      [-1922.312, 2458.123],
      [-1905.219, 2459.672],
      [-1905.914, 2463.522],
      [-1912.002, 2463.151],
      [-1911.731, 2466.908],
      [-1917.311, 2466.269],
      [-1916.348, 2462.56],
      [-1922.121, 2461.942],
    ],
    0.011,
    'looseGravel:#bda58a',
    gravelUV
  )
  yield
  pave(
    k,
    [
      [-1892.571, 2468.903],
      [-1890.996, 2469.263],
      [-1891.391, 2476.546],
      [-1901.237, 2476.24],
      [-1900.647, 2474.311],
      [-1893.162, 2474.326],
    ],
    0.015,
    'looseGravel:#ccb092',
    gravelUV
  )
  driveGate(k)
}

// The freestanding yard building is behind the high barn, with only
// glimpses from the drive. Estimate the lower wall and door divisions.
// TL4055 shows a ridge parallel to the long wall at about 6.4 m.
function range(k: Kit, { points: p }: Feature) {
  run(k, p[0], p[1], (w) => {
    const depth = 6.842,
      top = 4.218
    k.box(w / 2, 1.838, -depth / 2, w, 4.756, depth, faded)
    k.box(w / 2, 0.426, -depth / 2, w + 0.041, 1.882, depth + 0.048, coat('gault:#a39174:#a69a88:0.35').tint)
    for (let i = 0; i < 4; i++) {
      const x = (w * (i + 0.5)) / 4
      for (let j = 0; j < 18; j++)
        k.box(
          x + w * ((j + 0.5) / 18 - 0.5) * 0.25,
          2.773,
          0.019,
          w / 72 - 0.018,
          2.865,
          0.061,
          j % 4 === 0 ? 'weatheredOak:#51493c' : faded
        )
      if (i === 2) continue
      k.box(x, 1.158, 0.104, 2.883, 2.867, 0.096, black)
      for (const s of [-1, 1]) k.box(x + s * 0.682, 1.223, 0.158, 1.345, 2.635, 0.062, 'weatheredOak:#524d41')
    }
    k.at(w / 2, 0, -depth / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: depth / 2,
        eaves: top,
        ridge: 6.439,
        finish: 'agedClay:#62544a',
        wall: faded,
        trim: black,
        over: 0.147,
      })
    )
  })
}

// The pale barrel roof beyond the cart shed in Geograph 8306521.
// The 2022 EA section rises through 6.2 m across the short bay.
// A lower ridge turns behind it, screened by trees along the lane.
function backShed(k: Kit, { points: p }: Feature) {
  run(k, p[5], p[0], (w) => {
    k.box(w / 2, 1.831, -4.538, w, 4.703, 9.076, faded)
    k.box(w / 2, 0.44, -4.538, w + 0.066, 1.843, 9.132, cement)
    for (let i = 0; i <= 6; i++) {
      k.box((i * w) / 6, 2.775, 0.029, 0.071, 2.834, 0.103, 'metal:#494545')
      if (i < 6) k.box(((i + 0.5) * w) / 6, 2.777, 0.014, w / 6 - 0.154, 2.479, 0.047, black)
    }
    const curve = (u: number, t: number): P3 => [u, 4.172 + 2.074 * Math.sin(t), -4.538 + 4.628 * Math.cos(t)]
    for (let i = 0; i < 14; i++) {
      const s = (i * Math.PI) / 14,
        t = ((i + 1) * Math.PI) / 14
      sheet(
        k,
        [curve(-0.082, s), curve(w + 0.079, s), curve(w + 0.079, t), curve(-0.082, t)],
        i % 3 ? cement : 'castConcrete:#939080'
      )
      k.tri([0, 4.165, -4.538], curve(0, s), curve(0, t), faded)
      k.tri([w, 4.165, -4.538], curve(w, t), curve(w, s), faded)
      for (const x of [0, w / 2, w]) k.rod(...curve(x, s), ...curve(x, t), 0.034, 'metal:#5c5a54', 5)
    }
    k.at(6.885, 0, -14.229, Math.PI / 2, () => {
      k.box(0, 1.364, 0, 10.372, 3.829, 5.959, faded)
      pitched(k, {
        w: 5.186,
        d: 2.979,
        eaves: 3.27,
        ridge: 4.709,
        wall: faded,
        finish: cement,
        trim: black,
        over: 0.141,
      })
    })
  })
}

export default {
  paint,
  ribbon(k, f, i, { point, half, d }) {
    // The centreline joins the middle of Coton Road at both ends.
    // Stop the gravel at the 2.95 m kerb, allowing for the more acute
    // first junction so that its outer corner also clears the road.
    const from = i === 0 ? 3.37 / d : 0
    const to = i === f.points.length - 2 ? 1 - 3.1 / d : 1
    const count = Math.ceil((d * (to - from)) / 4)
    const t = (n: number) => from + ((to - from) * n) / count
    for (let j = 0; j < count; j++) {
      const a = point(t(j), -half, -0.009)
      const b = point(t(j), half, -0.009)
      const c = point(t(j + 1), half, -0.009)
      const e = point(t(j + 1), -half, -0.009)
      const uv = ([x, , z]: P3) => gravelUV([x, z])
      k.tri(a, b, c, 'looseGravel:#c4ab90', [uv(a), uv(b), uv(c)])
      k.tri(a, c, e, 'looseGravel:#c4ab90', [uv(a), uv(c), uv(e)])
    }
  },
  homes: {
    w179316456: (k) => k.at(corner[0], 0, corner[1], yaw, () => laciesBarn(k)),
    w179316458: range,
    w179316486: backShed,
  },
} satisfies Place
