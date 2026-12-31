import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { leafCard } from '../plants'
import { sheet, stack, type P3 } from '../regional/placeParts'
import { at } from '../regional/places/plans/cotonRoadCottages'
import { entrance, lights, run } from './grantchesterCottages'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The terrace between Crossways and Grant Cottages. The two photographs
// show a shallow slate pitch and a change from sashes to broader casements.
// https://media.onthemarket.com/properties/2630718/doc_0_0.pdf#page=1
// https://www.onthemarket.com/details/10354048/
const slate = 'slate:#625e5c'
const trim = '#3e3833'
const eaves = 5.028
const ridge = 6.59
const depth = 6.442
const walls = ['paintedStock:#e4e2dc', 'paintedStock:#e6ded1', 'paintedStock:#e3e2de']
const edges = [0, 3.118, 6.81, 15.381]

function sash(k: Kit, x: number, low: boolean) {
  const y = low ? 1.435 : 4.028
  k.box(x, y, 0.011, 0.964, 1.451, 0.033, '#71685c')
  sashWindow(k, x, y, 0.027, 0.889, 1.363, 3, '#efebe3')
  k.box(x, y - 0.733, 0.064, 1.053, 0.073, 0.181, '#e1dcd5')
}

function pipe(k: Kit, x: number) {
  k.cyl(x, 2.347, 0.085, 0.041, 0.041, 4.918, trim, 8)
  k.rod(x, 4.788, 0.085, x, 4.98, 0.245, 0.042, trim, 7)
}

// No. 7's timber log shelter and the vine trained across the brickwork.
// The bottom shelf and the branches are visible past the spring foliage.
function garden(k: Kit) {
  const timber = '#79623f'
  const x = 13.416
  for (const s of [-1, 1]) k.box(x + s * 0.266, 0.826, 0.564, 0.074, 1.776, 0.694, timber, 0, 0, s * 0.319)
  k.box(x, 1.662, 0.564, 0.171, 0.068, 0.711, timber)
  for (const [y, n] of [
    [0.264, 5],
    [0.478, 4],
    [0.804, 3],
    [1.143, 2],
  ]) {
    k.box(x, y - 0.119, 0.542, n * 0.182 + 0.091, 0.057, 0.597, timber)
    for (let i = 0; i < n; i++) {
      const u = x + (i - (n - 1) / 2) * 0.176
      k.cyl(u, y, 0.571, 0.079, 0.081, 0.418 + 0.085 * Math.sin(i * 2 + y), '#9b7b53', 7, Math.PI / 2)
    }
  }
  k.rod(9.151, 0.062, 0.106, 9.337, 1.681, 0.118, 0.042, timber, 6)
  k.rod(9.337, 1.681, 0.118, 9.917, 2.532, 0.136, 0.028, timber, 5)
  for (let i = 0; i < 5; i++) {
    const u = 9.866 + i * 0.728
    const y = 2.573 + 0.12 * Math.sin(i)
    k.rod(u, y, 0.129, u + 0.771, 2.584 + 0.12 * Math.sin(i + 1), 0.139, 0.017, timber, 5)
    k.rod(u + 0.241, y, 0.123, u + 0.522, y - 0.429, 0.109, 0.011, timber, 5)
    for (let j = 0; j < 8; j++) {
      const a = u + 0.11 * j,
        b = y + 0.123 * Math.sin(3 * j + i)
      leafCard(
        k,
        (du, dv) => [a + du * 0.167, b + dv * 0.221, 0.173 + du * 0.056],
        j % 2 ? '#6d7b32' : '#697239'
      )
    }
  }
}

function seven(k: Kit) {
  garden(k)
  for (const x of [9.38, 13.036]) {
    k.box(x, 4.028, 0.011, 1.221, 1.209, 0.046, trim)
    k.at(x, 0, 0.028, 0, () => lights(k, 0, 4.566, 1.089, 1.088, 4))
  }
  // A fixed central light and two casements. A short opening above
  // the picture window has no small panes.
  k.box(11.935, 1.43, 0.028, 1.836, 1.372, 0.066, trim)
  for (const s of [-1, 0, 1]) {
    const x = 11.935 + s * 0.569
    const h = s ? 1.256 : 0.955
    k.box(x, 0.794 + h / 2, 0.065, 0.568, h, 0.045, 'glass:#45483e')
    for (const z of [-1, 1]) {
      k.box(x + z * 0.271, 1.422, 0.091, 0.044, 1.274, 0.05, '#e4e2d6')
      k.box(x, 1.421 + z * 0.623, 0.093, 0.547, 0.045, 0.057, '#e4e2d6')
    }
    for (let i = 1; i <= (s ? 3 : 2); i++) k.box(x, 0.793 + i * 0.314, 0.097, 0.515, 0.024, 0.022, '#e9e8df')
    k.box(x, 0.794 + h / 2, 0.092, 0.021, h, 0.024, '#e9e8df')
  }
  k.box(11.935, 1.893, 0.071, 0.496, 0.249, 0.029, 'glass:#4b513e')
  k.box(11.935, 1.748, 0.097, 0.553, 0.049, 0.049, '#ecebdd')
  k.box(11.935, 0.715, 0.068, 1.901, 0.083, 0.198, '#e1dcd5')
  entrance(k, 7.532, 0.065, '#c59628')
  k.box(8.282, 1.932, 0.136, 0.124, 0.203, 0.106, '#3c382d')
  pipe(k, 15.241)
}

function roof(k: Kit, i: number, wall: string) {
  const a = edges[i] - (i === 0 ? 0.118 : 0)
  const b = edges[i + 1] + (i === 2 ? 0.118 : 0)
  const edge = eaves - 0.083
  for (const s of [-1, 1]) {
    const z = -depth / 2 + s * (depth / 2 + 0.168)
    const p: P3[] = [
      [a, edge, z],
      [b, edge, z],
      [b, ridge, -depth / 2],
      [a, ridge, -depth / 2],
    ]
    sheet(k, s > 0 ? p : p.reverse(), slate)
    k.box((a + b) / 2, edge - 0.038, z - s * 0.074, b - a, 0.069, 0.217, trim)
    k.box((a + b) / 2, edge + 0.005, z + s * 0.052, b - a, 0.083, 0.073, 'metal:#353736')
  }
  k.box((a + b) / 2, ridge, -depth / 2, b - a, 0.099, 0.183, '#514941')
  if (i === 1) return
  const u = i === 0 ? 0 : edges[3]
  sheet(
    k,
    [
      [u, eaves, 0],
      [u, eaves, -depth],
      [u, ridge, -depth / 2],
    ],
    wall
  )
}

function back(k: Kit, wall: string) {
  const left = 9.469,
    right = 15.263
  const x = (left + right) / 2
  k.box(x, 1.017, -7.898, right - left, 2.927, 2.984, wall)
  k.box(x, 2.837, -7.932, right - left + 0.182, 0.117, 3.411, slate, -0.236)
  for (const u of [left, right]) k.tri([u, 2.474, -9.39], [u, 2.474, -depth], [u, 3.167, -depth], wall)
  k.at(x, 0, -9.399, Math.PI, () => {
    for (const u of [-1.452, 0, 1.452]) plainSash(k, u, 1.427, 0, 1.116, 1.272)
  })
}

export function cottage(i: 0 | 1 | 2): BuildingDetail {
  const n = 3 + 2 * i
  const start = edges[i],
    end = edges[i + 1],
    span = end - start,
    x = (start + end) / 2
  const wall = walls[i]
  return {
    id: ['w201402344', 'w201402349', 'w179316429'][i],
    name: n + ' Coton Road, Grantchester',
    partOf: i === 2 ? undefined : 'w179316429',
    view: [-1683.854, 2566.952, ...at(x, 0), 2.795],
    wall,
    roof: slate,
    eaves,
    roofRise: ridge - eaves,
    mass(k, b) {
      const grade = k.scope === 'district' ? k.ground(-1684.32, 2578.51) - foundationLevel(b) : 0
      k.at(0, grade, 0, 0, () =>
        run(k, [-1677.5, 2579.2], [-1692.8, 2577.6], () => {
          k.box(x, 2.246, -depth / 2, span, 5.566, depth, wall)
          k.box(x, 0.121, 0.011, span, 0.242, 0.033, '#473f38')
          roof(k, i, wall)
          if (i === 2) {
            seven(k)
            back(k, wall)
          } else {
            const sx = i === 0 ? 1.056 : 4.341
            sash(k, sx, true)
            sash(k, sx, false)
            entrance(k, i === 0 ? 2.421 : 5.91, 0.061, i === 0 ? '#454e48' : '#8394ac')
            pipe(k, start + 0.124)
          }
          const stackX = [0.336, 3.463, 15.018][i]
          stack(k, stackX, -depth / 2, 5.901, [7.367, 7.546, 7.673][i], 'stock:#957658', i === 1 ? 2 : 1)
          k.at(x, 0, -depth, Math.PI, () => {
            for (const u of i === 2 ? [-2.265, 0.627, 2.776] : [0]) plainSash(k, u, 3.968, 0, 0.938, 1.184)
            if (i === 0) plainSash(k, 0, 1.46, 0, 0.871, 1.159)
            if (i === 1) {
              // The letting particulars identify a partly glazed rear door.
              plainSash(k, 0.681, 1.46, 0, 0.871, 1.159)
              k.box(-0.713, 1.043, 0.041, 0.927, 2.084, 0.079, '#e3dfce')
              plainSash(k, -0.713, 1.512, 0.088, 0.752, 0.874)
            }
          })
        })
      )
      return true
    },
  }
}
