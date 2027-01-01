import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { boardedDoor, lights, lime, run, slope, stack, wall } from './grantchesterCottages'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Crossways stands end-on to Coton Road. The tiled addition was once
// a butcher's shop. Its small window now belongs to the cottage.
// https://historicengland.org.uk/listing/the-list/list-entry/1127785
// https://www.geograph.org.uk/photo/7198899 12 June 2022
// https://www.geograph.org.uk/photo/7029488 27 November 2021
const reed = 'thatch:#514b40'
const cut = 'thatch:#42392f'
const tile = 'agedClay:#715848'
const lead = 'metal:#464544'
const edge = 0.564
const eave = 2.684
const ridge = 6.184
const hip = 4.727
const head = 1.19
const apex = 2.875
const shop = 1.726

function leanTo(k: Kit, w: number) {
  wall(k, 0, w, 2.301)
  lights(k, w * 0.526, 2.149, 1.692, 1.065)
  const left: P3 = [-0.176, 2.277, 0.201]
  const right: P3 = [w + 0.176, 2.277, 0.201]
  const a: P3 = [0.707, 3.008, -shop]
  const b: P3 = [w - 0.707, 3.008, -shop]
  sheet(k, [left, right, b, a], tile)
  sheet(k, [[-0.176, 2.277, -shop], left, a], tile)
  sheet(k, [right, [w + 0.176, 2.277, -shop], b], tile)
  k.box(w / 2, 2.237, 0.14, w + 0.398, 0.092, 0.123, lead)
  for (const x of [-0.123, w + 0.123]) k.box(x, 2.237, -shop / 2 + 0.089, 0.107, 0.091, shop + 0.207, lead)
  k.cyl(0.122, 1.052, 0.073, 0.042, 0.042, 2.317, lead, 8)
  k.cyl(0.56, 2.023, 0.059, 0.105, 0.105, 0.035, '#797267', 12, Math.PI / 2)
}

// The half hip stops above the attic opening. Keep the cut end of
// the reed visible under the three pitched faces at street level.
function roadEnd(k: Kit, w: number, inset: number) {
  leanTo(k, w)
  k.at(0, 0, -shop, 0, () => {
    wall(k, 0, w, 2.965)
    sheet(
      k,
      [
        [0, 2.946, 0],
        [w, 2.946, 0],
        [w - inset + 0.088, hip - 0.176, 0],
        [inset - 0.088, hip - 0.176, 0],
      ],
      lime
    )
    lights(k, w * 0.426, 4.077, 1.099, 1.053, 2)
    k.cyl(w * 0.423, 4.321, 0.048, 0.139, 0.139, 0.049, '#a88747', 12, Math.PI / 2)
    k.cyl(w * 0.717, 3.701, 0.041, 0.146, 0.146, 0.052, '#98513b', 12, Math.PI / 2)
  })
  const rim: P3[] = [
    [-edge, eave, -head],
    [inset, hip, -head],
    [w - inset, hip, -head],
    [w + edge, eave, -head],
  ]
  sheet(k, [rim[1], rim[2], [w / 2, ridge, -apex]], reed)
  for (let i = 1; i < rim.length; i++) {
    const a = rim[i - 1],
      b = rim[i]
    const lower = (p: P3, z: number): P3 => [p[0], p[1] - 0.296, z]
    sheet(k, [lower(a, -head), lower(b, -head), b, a], cut)
    sheet(k, [lower(b, -head), lower(a, -head), lower(a, -shop - 0.033), lower(b, -shop - 0.033)], '#44392e')
  }
}

export default {
  id: 'w179316417',
  name: 'Crossways, Coton Road',
  partOf: 'w179316471',
  view: [-1666.2, 2558.89, -1673.49, 2569.2, 3.31],
  wall: lime,
  roof: reed,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, b) {
    const p = b.points
    const width = Math.hypot(p[2][0] - p[3][0], p[2][1] - p[3][1])
    const mid = width / 2
    const inset = ((mid + edge) * (hip - eave)) / (ridge - eave) - edge
    run(k, p[1], p[2], (length) => {
      wall(k, 0, length - shop, 2.654)
      wall(k, length - shop, length, 2.289)
      lights(k, 2.027, 2.011, 1.195, 0.94)
      lights(k, 6.507, 2.046, 1.347, 0.983)
      boardedDoor(k, 4.192)
      const end = length - head
      const crest = length - apex
      slope(k, -0.299, crest, [eave, edge], [ridge, -mid], reed, [
        { x: 2.048, width: 1.566, face: 0.066, head: 3.708, peak: 0.28 },
        { x: 6.119, width: 2.019, face: 0.084, head: 3.766, peak: 0.207 },
      ])
      sheet(
        k,
        [
          [crest, eave, edge],
          [end, eave, edge],
          [end, hip, -inset],
          [crest, ridge, -mid],
        ],
        reed
      )
      sheet(
        k,
        [
          [end, eave, -width - edge],
          [-0.299, eave, -width - edge],
          [-0.299, ridge, -mid],
          [crest, ridge, -mid],
          [end, hip, -width + inset],
        ],
        reed
      )
      k.box((crest + end) / 2, eave - 0.153, 0.097, end - crest, 0.306, 0.929, '#44392e')
      k.box((end - 0.299) / 2, eave - 0.15, -width - 0.096, end + 0.299, 0.3, 0.93, '#44392e')
      k.box((crest - 0.299) / 2, ridge - 0.015, -mid, crest + 0.299, 0.136, 0.249, '#5a4d3e')
      k.box(length - 5.83, 5.705, -mid, 0.661, 2.056, 0.71, 'brick:#bb8672')
      stack(k, length - 5.83, -mid, 7.309, 0)
      k.at(length, 0, 0, Math.PI / 2, () => roadEnd(k, width, inset))
      k.at(length, 0, -width, Math.PI, () => {
        wall(k, 0, shop, 2.289)
        wall(k, shop, length, 2.615)
        for (const x of [4.046, 8.14]) plainSash(k, x, 1.493, 0, 0.906, 0.824)
      })
      k.at(0, 0, -width, -Math.PI / 2, () => {
        wall(k, 0, width, 3.224)
        k.tri([0, 3.215, 0], [width, 3.215, 0], [mid, ridge, 0], lime)
      })
    })
    return true
  },
} satisfies BuildingDetail
