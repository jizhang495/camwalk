import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { louvres } from '../regional/babbageParts'
import { origin, turn } from '../regional/places/plans/sciencePark26'
import { panel } from '../wallPanel'
import { atrium } from './sciencePark26Atrium'
import { charcoal, ribbon, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// D09 B005. EA TL4560 1 m (2022). Parking below the entrance podium and
// three office floors. Take the slight change of angle from edge 2.
// https://assets.scottbrownrigg.com/work/projects/26-cambridge-science-park/
const outline: Vec2[] = [
  [0, 0],
  [52.68, 0],
  [55.84, -32.63],
  [60.58, -50.06],
  [9.27, -56.44],
]
const sill = 1.475,
  first = 4.59,
  second = 8.47,
  head = 12.14,
  cap = 13.98
const pearl = 'enamel:#e8e7e2',
  concrete = 'castConcrete:#ddd6c8',
  roof = '#828887'
const bay = 52.68 / 33

// Glass panels are darker below the rail. These spandrels line up at
// the two sides of the recessed entrance, even where the fins stop.
function floor(k: Kit, l: number, r: number, base: number, top: number, n: number) {
  const split = base + (base === second ? 0.97 : 0.641)
  const width = r - l,
    mid = (l + r) / 2
  panel(k, mid, (base + split) / 2, 0, width, split - base, 'glass:#364956')
  ribbon(k, l, r, split, top, n, silver)
  for (let i = 1; i < n; i++)
    panel(k, l + (i * width) / n, (base + split) / 2, 0.018, 0.055, split - base, silver)
  k.box(mid, base + 0.033, 0.042, width, 0.066, 0.134, silver)
}

function side(k: Kit, w: number, n: number, front: boolean) {
  // Continuous screening to the undercroft, broken by concrete piers.
  if (!front) {
    panel(k, w / 2, -0.73, 0, w, 1.4, concrete)
    louvres(k, w / 2, 0.711, w, 1.53, 10, silver)
    floor(k, 0, w, sill, first, n)
    floor(k, 0, w, first, second, n)
    const piers = Math.round(w / 7.7)
    for (let i = 0; i < piers; i++)
      k.box(((i + 0.5) * w) / piers, (first - 1) / 2, 0.115, 0.421, first + 1, 0.329, concrete)
  }
  floor(k, 0, w, second, head, n)
  panel(k, w / 2, (head + cap) / 2, 0, w, cap - head, pearl)
  // The upper blades continue over the solid fascia to a projecting lid.
  k.box(w / 2, cap, 0.21, w + 0.67, 0.085, 0.934, charcoal)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.04) * w) / n
    k.box(x, (cap + second) / 2, 0.313, 0.063, cap - second, 0.705, silver)
    if (!front || i < 15 || i >= 25) k.box(x, (second + first) / 2, 0.142, 0.051, second - first, 0.324, silver)
  }
  if (!front) k.box(w / 2, first - 0.051, 0.116, w, 0.102, 0.295, silver)
}

function entranceElevation(k: Kit) {
  const left = 15 * bay,
    right = 20 * bay
  side(k, 52.68, 33, true)
  floor(k, 0, left, first, second, 15)
  // The secondary entrance and the five bays above it share a setback.
  const end = 25 * bay
  k.at(0, 0, -0.87, 0, () => floor(k, right, end, first, second, 5))
  k.box((right + end) / 2, second - 0.103, -0.33, end - right, 0.207, 1.18, concrete)
  k.box(end, (first + second) / 2, -0.44, 0.148, second - first, 0.921, charcoal)
  floor(k, end, 52.68, first, second, 8)
  for (const [l, r, n] of [
    [0, left, 15],
    [end, 52.68, 8],
  ]) {
    floor(k, l, r, sill, first, n)
    panel(k, (l + r) / 2, (sill - 1) / 2, 0, r - l, sill + 1, concrete)
  }

  // Staggered vertical screens at the western end of all three floors.
  const heights = [sill, first, second, cap]
  for (let j = 0; j < 3; j++) {
    const h = heights[j + 1] - heights[j] - 0.11,
      y = (heights[j + 1] + heights[j]) / 2
    for (let i = 3 - j; i <= 9 - j; i += 3) {
      const x = (i + 0.5) * bay
      panel(k, x, y, 0.063, bay - 0.14, h, '#6b757b')
      for (let a = -3; a <= 3; a++) k.box(x + a * 0.203, y, 0.143, 0.112, h, 0.206, pearl)
    }
  }

  for (const x of [left - 0.2, right + 0.19, end + 0.21, 47.69, 52.31]) {
    const top = x > end + 1 ? first : second
    k.box(x, (top - 0.8) / 2, 0.115, 0.476, top + 0.8, 0.549, concrete)
  }
  atrium(k, left, right, end, sill, first, second)
}

const model: BuildingDetail = {
  id: 'w33831194',
  name: '26 Cambridge Science Park',
  aliases: ['Frontier Developments'],
  view: [1889.28, -3073.23, 1850, -3055.5, 6.84],
  wall: pearl,
  roof,
  eaves: cap,
  roofRise: 0,
  mass(k) {
    k.at(origin[0], 0, origin[1], turn, () => {
      deck(k, outline, cap, roof)
      for (let i = 1; i < outline.length; i++) {
        along(k, outline[i], outline[(i + 1) % outline.length], (w) => side(k, w, Math.round(w / bay), false))
      }
      entranceElevation(k)
      // Raised screens set well back from the road.
      for (const x of [24.71, 36.68]) k.box(x, 14.782, -28.32, 0.127, 1.608, 17.91, 'ribbedMetal:#979e9f')
      for (const z of [-19.41, -37.21]) k.box(30.69, 14.782, z, 11.894, 1.608, 0.127, 'ribbedMetal:#979e9f')
    })
    return true
  },
}
export default model
