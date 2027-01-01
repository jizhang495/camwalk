import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { solar } from '../regional/janesCourt'
import { deck } from '../regional/accordiaParts'
import { sheet, type P3 } from '../regional/placeParts'
import { front330, portal } from '../regional/places/plans/sciencePark330'
import { panel } from '../wallPanel'
import { louvres } from './alliaParts'
import { hall } from './sciencePark330Hall'
import { charcoal, ribbon } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'stock:#b88964',
  tile = 'slate:#786d62',
  iron = 'metal:#33393f'
const shoulder = 3.438,
  skirt = 4.859,
  eave = 6.582,
  top = 8.829
const walls: Vec2[] = [
  [-5.115, 7.156],
  [-1.367, 7.165],
  [1.108, 2.881],
  [0, 0],
  [30.056, 0],
  [29.948, -19.446],
  [-11.752, -17.911],
  [-16.232, -10.836],
  [-22.365, -9.674],
  [-24.695, -5.109],
  [-21.852, 0.006],
  [-27.116, 6.741],
  [-14.824, 31.715],
  [-16.715, 32.807],
  [-13.562, 39.615],
  [-10.964, 38.511],
  [-8.179, 44.406],
  [6.688, 36.806],
  [8.927, 35.355],
]
const gutter: Vec2[] = [
  [-4.725, 7.187],
  [0.172, 0.335],
  [30.393, 0.335],
  [30.281, -19.793],
  [-11.942, -18.239],
  [-27.5, 6.723],
  [-8.325, 44.862],
  [9.373, 35.498],
]
const strip: Vec2[] = [
  [-8.209, 6.91],
  [-1.368, -2.66],
  [27.381, -2.66],
  [27.303, -16.687],
  [-10.242, -15.305],
  [-24.069, 6.88],
  [-7.022, 40.785],
  [5.389, 34.218],
]
// The lower eaves turn around both arms under a continuous ribbon of
// dark lights. Two of the intermediate ridges turn towards the new hall.
const ridge: Vec2[] = [
  [-15.416, 6.338],
  [-4.556, -8.856],
  [21.151, -8.856],
  [21.143, -10.26],
  [-6.725, -9.234],
  [-16.97, 7.205],
  [-4.328, 32.349],
  [-2.852, 31.568],
]
const pt = ([x, z]: Vec2, y: number): P3 => [x, y, z]

function roof(k: Kit) {
  for (let j = 0; j < gutter.length; j++) {
    const n = (j + 1) % gutter.length
    const lower = [pt(gutter[j], shoulder), pt(gutter[n], shoulder), pt(strip[n], skirt), pt(strip[j], skirt)]
    const upper = [pt(strip[j], eave), pt(strip[n], eave), pt(ridge[n], top), pt(ridge[j], top)]
    sheet(k, lower, tile)
    sheet(k, upper, tile)
    // The later aerial confirms the two inward-facing arrays above
    // the north court. The rest of the proposal remains unverified.
    if (j === 7) {
      solar(k, lower, [0.113, 0.825, 0.126, 0.821], 15, 2)
      solar(k, upper, [0.179, 0.871, 0.124, 0.796], 14, 3)
    }
    along(k, gutter[j], gutter[n], (w) => k.box(w / 2, shoulder - 0.038, -0.048, w + 0.047, 0.132, 0.148, iron))
    along(k, strip[j], strip[n], (w) => {
      k.box(w / 2, (skirt + eave) / 2, -0.147, w, eave - skirt + 0.128, 0.238, iron)
      ribbon(k, 0.032, w - 0.032, skirt + 0.063, eave - 0.197, Math.round(w / 1.241), iron)
      k.box(w / 2, eave - 0.056, 0.086, w + 0.118, 0.163, 0.37, iron)
    })
  }
  deck(k, ridge, top, 'metal:#807d7b')
  deck(k, walls, shoulder - 0.084, iron)
}

function openings(k: Kit, w: number, s: number) {
  // The six small lights nearest the doors have individual opening lights.
  const left = s > 0
  for (const offset of [2.827, 4.988, 7.144, 9.937, 12.106, 14.173]) {
    const x = left ? offset : w - offset
    ribbon(k, x - 0.508, x + 0.508, 1.042, 3.071, 1, iron)
    panel(k, x, 2.645, 0.023, 1.015, 0.081, iron)
    k.box(x, 1.03, 0.053, 1.121, 0.087, 0.186, iron)
  }
  const x = left ? 20.62 : w - 20.62
  ribbon(k, x - 3.895, x + 3.895, 0.743, 3.123, 5, iron)
  louvres(k, x - 4.043, x + 4.043, 2.51, 3.386, 4, iron)
  k.cyl(left ? 8.691 : w - 8.691, 1.618, 0.127, 0.064, 0.072, 3.615, iron, 7)
}

export default {
  id: 'w36538546',
  name: '330 Cambridge Science Park',
  view: [1584.315, -3368.638, 1617.435, -3368.175, 3.669],
  wall: brick,
  roof: '#797266',
  eaves: eave,
  roofRise: 3.392,
  mass(k) {
    k.at(...front330, () => {
      for (let j = 3; j < walls.length; j++) {
        along(k, walls[j], walls[(j + 1) % walls.length], (w) => {
          k.box(w / 2, 1.586, -0.139, w, 3.772, 0.226, brick)
          if (j === 3 || j === 18) openings(k, w, j === 3 ? 1 : -1)
          else if (w > 5.313)
            ribbon(k, 1.27, w - 1.146, 1.128, 2.906, Math.round((w - 2.367) / 1.318), charcoal)
        })
      }
      roof(k)
      k.at(...portal, () => hall(k))
    })
    return true
  },
} satisfies BuildingDetail
