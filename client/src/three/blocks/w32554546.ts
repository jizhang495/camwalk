import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { sheet, type P3 } from '../regional/placeParts'
import { entry316 } from '../regional/places/plans/sciencePark316'
import { panel, windowGlass } from '../wallPanel'
import { hall } from './sciencePark316Hall'
import { clear, ribbon, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'stock:#d3a875',
  steel = 'metal:#414955',
  slate = 'slate:#85817e'
const soffit = 7.376,
  band = 4.292,
  top = 10.647
// The twelve glazed bays follow a circular fit to the four mapped
// returns. The last two bays of each wing turn round the stair glazing.
function arc(j: number, offset = 0): Vec2 {
  const a = 1.3261 - (j * 1.06116) / 12,
    r = 13.258 + offset
  return [14.991 + r * Math.cos(a), -26.358 + r * Math.sin(a)]
}

function entrance(k: Kit) {
  for (let j = 0; j < 12; j++)
    along(k, arc(j), arc(j + 1), (w) => {
      if (j === 0 || j === 11) k.box(w / 2, 3.621, -0.082, w, 7.554, 0.166, steel)
      else {
        glazing(k, w, soffit, 1, clear, steel)
        const low = j === 5 || j === 6 ? 2.54 : 3.699
        k.box(w / 2, (low + band) / 2, -0.073, w - 0.057, band - low, 0.168, 'metal:#666e77')
        k.box(w / 2, 2.555, 0.024, w, 0.056, 0.137, steel)
        k.box(w / 2, 0.013, -0.095, w, 0.279, 0.206, 'castConcrete:#9e9387')
        for (let i = 1; i < 8; i++) panel(k, (w * i) / 8, 1.558, 0.011, 0.039, 0.061, 'matte:#f1efed')
        if (j === 5 || j === 6) {
          const x = j === 5 ? w - 0.128 : 0.128
          k.box(x, 1.121, 0.087, 0.029, 0.884, 0.034, silver)
          for (const y of [0.694, 1.531]) k.box(x, y, 0.054, 0.029, 0.037, 0.104, silver)
          k.box(w / 2, 2.488, 0.021, w, 0.085, 0.113, silver)
        }
      }
      for (const y of [3.707, band]) k.box(w / 2, y, 0.038, w, 0.08, 0.136, steel)
      k.box(0, 3.767, 0.025, 0.076, 7.403, 0.171, steel)
    })
  const curve = Array.from({ length: 13 }, (_, i): Vec2 => {
    const [x, z] = arc(i)
    return [-19.118 - z, x - 17.349]
  })
  k.at(17.349, 0.136, -19.118, Math.PI / 2, () => hall(k, curve))
}

function upper(k: Kit, l: number, r: number, n: number) {
  const w = (r - l) / n
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * w
    windowGlass(k, x, 5.838, 0.025, w, 3.095, i + 3, false, i % 3 ? 'glass:#477393' : 'glass:#668999')
    k.box(l + i * w, 5.833, 0.074, 0.429, 3.076, 0.192, steel)
    k.box(l + i * w + 0.172, 5.884, 0.181, 0.037, 2.991, 0.038, 'metal:#646971')
  }
  k.box((l + r) / 2, band, 0.035, r - l + 0.391, 0.208, 0.143, steel)
}

function office(k: Kit, w: number) {
  k.box(w / 2, 3.53, -0.135, w, 7.701, 0.241, brick)
  upper(k, 1.006, w - 0.863, Math.round((w - 1.869) / 1.247))
  const n = Math.round(w / 6.031)
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n
    ribbon(k, x - 1.702, x + 1.702, 1.086, 2.644, 3, steel)
    k.box(x, 2.733, 0.172, 3.541, 0.241, 0.486, 'metal:#52555b')
    k.box(x, 1.041, 0.064, 3.526, 0.076, 0.244, steel)
  }
  k.cyl(w / 2, 0.5 * soffit, 0.118, 0.071, 0.071, soffit, steel, 6)
}

function end(k: Kit, w: number, right: boolean) {
  // The vertical stair windows sit behind deep charcoal fins.
  const l = right ? 0.096 : w - 4.246
  k.at(right ? 4.35 : 0, 0, 0, 0, () => office(k, w - 4.35))
  k.box(l + 2.078, 3.574, -0.133, 4.356, 7.66, 0.21, steel)
  ribbon(k, l, l + 4.163, 0.131, 7.323, 5, steel)
  for (let j = 0; j < 4; j++) k.box(l + 0.634 + j * 0.859, 3.721, 0.228, 0.124, 7.388, 0.463, 'metal:#626772')
  for (const y of [1.905, 3.724, 5.437]) k.box(l + 2.106, y, 0.15, 4.151, 0.184, 0.288, steel)
}

function roof(k: Kit) {
  const eave: Vec2[] = [
    [18.177, 1.64],
    ...Array.from({ length: 13 }, (_, i) => arc(i, 0.645)),
    [41.996, -22.031],
    [41.584, -41.921],
    [-0.622, -42.526],
    [-0.91, 1.54],
  ]
  const crown: Vec2[] = [
    [12.598, -4.978],
    ...Array.from({ length: 13 }, (_, i) => arc(i, -6.129)),
    [35.388, -27.926],
    [35.194, -35.824],
    [5.173, -36.086],
    [4.996, -4.946],
  ]
  const h = soffit + 0.338
  const point = ([x, z]: Vec2, y: number): P3 => [x, y, z]
  for (let i = 0; i < eave.length; i++) {
    const j = (i + 1) % eave.length
    sheet(k, [point(eave[i], h), point(eave[j], h), point(crown[j], top), point(crown[i], top)], slate)
    along(k, eave[i], eave[j], (w) => {
      k.box(w / 2, h - 0.081, -0.063, w + 0.08, 0.185, 0.141, steel)
      k.box(w / 2, h - 0.211, -0.041, w, 0.066, 0.057, 'light:#dfddcb')
    })
  }
  deck(k, eave, soffit + 0.012, 'matte:#dbd3c7', true)
  deck(k, crown, top, 'metal:#909290')
}

export default {
  id: 'w32554546',
  name: '316 Cambridge Science Park',
  view: [1535.208, -3291.881, 1516.747, -3311.297, 4.447],
  wall: brick,
  roof: '#8b8580',
  eaves: soffit,
  roofRise: top - soffit,
  mass(k) {
    k.at(...entry316, () => {
      along(k, [0, 0], [17.75, 0], (w) => end(k, w, false))
      along(k, [17.75, 0], arc(0), (w) => office(k, w))
      entrance(k)
      along(k, arc(12), [40.197, -22.7], (w) => office(k, w))
      along(k, [40.197, -22.7], [39.624, -40.98], (w) => end(k, w, true))
      along(k, [39.624, -40.98], [0.3, -41.69], (w) => office(k, w))
      along(k, [0.3, -41.69], [0, 0], (w) => office(k, w))
      roof(k)
    })
    return true
  },
} satisfies BuildingDetail
