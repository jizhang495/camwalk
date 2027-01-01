import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { lights, run, slope, stack } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// Byron’s Lodge. The former studio rises well above the adjoining
// frontage at No. 61. The southern frame and stack are visible past
// White Cottage in /5002410, with green covering in /6277567 and
// https://www.geograph.org.uk/photo/6472385.
const plaster = 'render:#e9e0ca'
const beam = '#38352d'
const reed = 'thatch:#494539'
const eaves = 5.439
const high = 9.135
const low: Vec2 = [eaves, 0.407]
const top: Vec2 = [high, -3.831]

function front(k: Kit, width: number) {
  k.box(width / 2, 0.197, 0.011, width, 0.394, 0.061, '#383936')
  for (const y of [2.563, 3.984, 5.156]) k.box(width / 2, y, 0.049, width, 0.118, 0.089, beam)
  // The closer framing stops at the wider centre of the studio light.
  for (let i = 0; i <= 18; i++) {
    if (i === 10) continue
    const x = 0.094 + ((width - 0.188) * i) / 18
    k.box(x, 4.593, 0.056, 0.071, 1.266, 0.083, beam)
    if (i % 3 === 0) k.box(x, 3.284, 0.058, 0.09, 1.438, 0.093, beam)
  }
  const centre = 0.094 + ((width - 0.188) * 10) / 18
  lights(k, centre, 5.056, 1.215, 0.972)
  for (const x of [2.096, 6.176, 10.283]) lights(k, x, 2.111, 1.192, 1.265, 4, '#c6c5af')
  // A narrow tiled slope below the timberwork.
  k.box(width / 2, 3.772, 0.267, width, 0.116, 0.751, 'agedClay:#52483d', 0.546)
}

function roof(k: Kit, width: number) {
  const left = -0.161,
    right = width + 0.179
  slope(k, left, right, low, top, reed)
  const crest: P3 = [right, high, top[1]]
  const far: P3 = [left, high, top[1]]
  const joint: P3 = [5.923, eaves, -8.244]
  const a: P3 = [left, eaves, -6.802]
  const b: P3 = [right, eaves, -7.961]
  const mid: P3 = [joint[0], high, top[1]]
  sheet(k, [joint, a, far, mid], reed)
  sheet(k, [b, joint, mid, crest], reed)
  k.box(width / 2, high - 0.014, top[1], width + 0.327, 0.162, 0.293, 'thatch:#544c3c')
  for (const [x, z] of [
    [0, -6.61],
    [width, -7.83],
  ]) {
    sheet(
      k,
      [
        [x, 5.535, 0],
        [x, 5.535, z],
        [x, 5.625, z],
        [x, high, top[1]],
        [x, 5.761, 0],
      ],
      plaster
    )
    const out = x === 0 ? left : right
    for (const end of [low[1], x === 0 ? a[2] : b[2]]) {
      sheet(
        k,
        [
          [out, eaves - 0.217, end],
          [out, high - 0.219, top[1]],
          [out, high, top[1]],
          [out, eaves, end],
        ],
        'thatch:#5a4c3f'
      )
      sheet(
        k,
        [
          [out, eaves - 0.217, end],
          [out, high - 0.219, top[1]],
          [x, high - 0.219, top[1]],
          [x, eaves - 0.217, end],
        ],
        beam
      )
    }
    for (const s of [0.226, 0.451, 0.682]) {
      const height = high - Math.abs(s * z - top[1]) * 0.969
      k.box(x, (height + 5.342) / 2, s * z, 0.091, height - 5.342, 0.088, beam)
    }
  }
  stack(k, 9.985, top[1], 9.982, 0, 'stock:#928771')
  // The east edge of the weather cover is hidden behind the chimney.
  const cover = (x: number, t: number): P3 => [
    x,
    eaves + 0.041 + (high - eaves) * t,
    low[1] + 0.054 + (top[1] - low[1]) * t,
  ]
  const tarp = '#38716b'
  for (let i = 0; i < 5; i++) {
    const a = 7.885 + i * 0.762,
      b = a + 0.762
    const hem = (x: number) => cover(x, -0.012 + 0.018 * Math.sin(x * 8))
    sheet(k, [hem(a), hem(b), cover(b, 1), cover(a, 1)], tarp)
    k.rod(...hem(a), ...cover(a, 1), 0.023, '#477d76', 5)
  }
}

export default {
  id: 'w200837887',
  name: 'Byron’s Lodge, Grantchester',
  view: [-1537.656, 2702.775, -1524.285, 2690.884, 5.249],
  wall: plaster,
  roof: reed,
  eaves,
  roofRise: high - eaves,
  mass(k, site) {
    const p = site.points
    const grade = k.scope === 'district' ? k.ground(-1522.61, 2692.912) - foundationLevel(site) : 0
    k.at(0, grade, 0, 0, () => {
      for (let i = 0; i < p.length; i++)
        run(k, p[i], p[(i + 1) % p.length], (w) => {
          k.box(w / 2, 2.549, -0.092, w + 0.014, 6.02, 0.187, plaster)
          if (i === 4) {
            front(k, w)
            roof(k, w)
          } else if (i === 0 || i === 3) {
            lights(k, w / 2, 4.633, 1.148, 1.237)
            lights(k, w / 2, 2.012, 1.148, 1.175)
          }
        })
    })
    return true
  },
} satisfies BuildingDetail
