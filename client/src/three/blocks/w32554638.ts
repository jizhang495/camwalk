import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { inset } from '../regional/annsCourt'
import { sheet } from '../regional/placeParts'
import { eaves as base, hip } from './sciencePark300Parts'
import { entrance, rearStair } from './sciencePark332Hall'
import { suite } from './sciencePark332Office'
import { clear, ribbon } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'stock:#ddb981',
  stone = 'concreteBlock:#e4d8c5',
  shade = 'metal:#f5efe4'
const trim = 'metal:#787365',
  slate = 'slate:#767574',
  plaster = 'render:#e8e5dc'
const eave = 7.462,
  peak = 10.278
const outline: Vec2[] = [
  [-30.171, 9.415],
  [-12.673, -8.274],
  [0.074, -8.158],
  [0, 0],
  [3.08, -0.07],
  [3.118, 2.186],
  [12.1, 2.228],
  [12.082, -0.126],
  [15.121, 0],
  [15.236, -8.354],
  [27.555, -8.634],
  [45.831, 8.987],
  [50.482, 4.342],
  [52.271, 6.045],
  [57.617, 0.523],
  [56.183, -1.412],
  [60.597, -5.902],
  [36.377, -29.775],
  [20.627, -29.702],
  [20.079, -47.084],
  [-6.3, -46.99],
  [-6.494, -29.968],
  [-21.852, -29.813],
  [-45.606, -5.67],
]

// Alternate wide banks and narrow openings at the corners. Behind the
// east windows the plaster reveals open into the fitted ground floor.
function facade(k: Kit, w: number, i: number) {
  const side = i === 2 || i === 8
  const wall = side || i === 3 || i === 7 ? stone : brick
  const annex = i >= 18 && i <= 20
  const suiteWindow = i === 11 || i === 13 || i === 15 || i === 16
  if (annex || w < 2.612) {
    const h = annex ? 4.041 : eave
    k.box(w / 2, h / 2 - 0.185, -0.108, w, h + 0.37, 0.219, wall)
    k.box(w / 2, h, 0.021, w + 0.061, 0.173, 0.297, shade)
    return
  }
  const count = Math.max(1, Math.round(w / 5.707))
  const width = w / count
  if (suiteWindow) {
    k.box(w / 2, 0.371, -0.143, w, 1.409, 0.286, brick)
    k.box(w / 2, 5.241, -0.136, w, 4.454, 0.272, brick)
    k.box(w / 2, 0.531, -0.312, w, 1.067, 0.083, plaster)
    k.box(w / 2, 3.146, -0.307, w, 0.719, 0.094, plaster)
    for (let j = 0; j <= count; j++) {
      const span = (j && j < count ? 0.297 : 0.148) * width
      const x = j === 0 ? span / 2 : j === count ? w - span / 2 : j * width
      k.box(x, 2.056, -0.129, span, 2.047, 0.254, brick)
      k.box(x, 2.061, -0.261, span + 0.019, 2.011, 0.183, plaster)
    }
  } else k.box(w / 2, 3.583, -0.128, w, 7.798, 0.258, wall)
  k.box(w / 2, 0.081, 0.017, w, 0.313, 0.113, 'brick:#8a694f')
  k.box(w / 2, eave - 0.048, 0.076, w + 0.077, 0.209, 0.228, shade)
  for (let j = 0; j < count; j++) {
    const x = (j + 0.5) * width
    for (const y of [1.06, 5.144]) {
      const h = y < 2 ? 1.973 : 2.028
      const gap = suiteWindow && y < 2
      const span = width * (gap ? 0.708 : y < 2 ? 0.771 : 0.937)
      const l = x - span / 2,
        r = x + span / 2,
        n = Math.round(span / 1.039)
      if (gap) k.at(l, y, -0.094, 0, () => glazing(k, span, h, n, clear, trim))
      else k.at(0, 0, 0.034, 0, () => ribbon(k, l, r, y, y + h, n, trim))
      k.box(x, y - 0.061, -0.089, span + 0.198, 0.138, 0.643, stone)
    }
    if (i <= 10) {
      for (const l of [x - width * 0.444, x + width * 0.444])
        k.rod(l, 3.776, 0.019, l, 3.297, 0.764, 0.024, trim, 6)
      k.box(x, 3.441, 0.479, width - 0.079, 0.057, 1.041, shade, 0.298)
    }
  }
  if (w > 7) k.cyl(w - 0.178, 3.712, 0.171, 0.054, 0.059, 7.424, shade, 7)
}

// The main hipped roof spans both angled wings. The cross-gable extends
// from the tall glazed lobby to the enclosed stair above the lower annex.
function roof(k: Kit) {
  const ring = [0, 1, 10, 11, 16, 17, 22, 23].map((i) => outline[i])
  const ridge = inset(
    ring,
    ring.map(() => 5.768)
  )
  k.at(0, eave - base, 0, 0, () => hip(k, ring, ridge, peak - eave + base, slate, 1))
  deck(k, ridge, peak, slate)
  deck(
    k,
    [...outline.slice(18, 22), [-0.02, -29.945], [-0.02, -40.564], [15.084, -40.564], [15.084, -29.746]],
    4.075,
    'metal:#989791'
  )
  deck(k, outline.slice(12, 16), eave + 0.019, slate)
  const mid = 7.562
  for (const s of [-1, 1]) {
    const x = mid + s * 7.617
    const j = s < 0 ? 1 : 2
    const [u, v] = ring[j],
      [a, b] = ridge[j]
    sheet(
      k,
      [
        [u, eave, v],
        [x, eave, s < 0 ? -8.18 : -8.34],
        [mid, peak, -14.218],
        [a, peak, b],
      ],
      slate
    )
    sheet(
      k,
      [
        [x, eave, 0.23],
        [mid, peak, 0.23],
        [mid, peak, -40.662],
        [x, eave, -40.662],
      ],
      slate
    )
    k.rod(x, eave, 0.23, mid, peak, 0.23, 0.121, shade, 6)
    k.box(x, eave, -20.214, 0.207, 0.241, 40.895, shade)
    k.box(x - s * 0.129, 5.781, -35.131, 0.246, 3.583, 11.061, brick)
    k.tri([x, eave, -40.623], [mid, peak, -40.623], [mid, eave, -40.623], stone)
    const tip = mid + 4.588 * s
    sheet(
      k,
      [
        [tip, 7.616, 2.532],
        [mid, 10.391, 2.532],
        [mid, 10.391, -0.363],
        [tip, 7.616, -0.363],
      ],
      slate
    )
    k.rod(tip, 7.616, 2.532, mid, 10.391, 2.532, 0.081, shade, 6)
    k.box(tip, 7.601, 1.072, 0.207, 0.176, 2.926, shade)
    sheet(
      k,
      [
        [mid + s * 3.462, 7.266, -0.033],
        [x, 7.266, -0.033],
        [x, eave, -0.033],
        [mid + s * 3.462, 8.962, -0.033],
      ],
      stone
    )
    sheet(
      k,
      [
        [mid, 9.804, -0.037],
        [mid, peak, -0.037],
        [mid + s * 3.49, 8.964, -0.037],
        [mid + s * 3.49, 7.856, -0.037],
      ],
      shade
    )
    k.box(mid + 4.012 * s, 3.719, -0.057, 1.113, 7.613, 0.248, shade)
  }
  k.box(mid, 5.744, -40.517, 15.242, 3.454, 0.213, brick)
  k.box(7.522, 10.699, -19.165, 6.423, 0.881, 4.142, 'ribbedMetal:#939590')
  k.box(7.522, 11.26, -19.165, 6.538, 0.294, 4.224, 'glass:#799199')
}

export default {
  id: 'w32554638',
  name: '332 Cambridge Science Park',
  view: [1710.154, -3307.238, 1678.297, -3315.127, 4.331],
  wall: brick,
  roof: '#767574',
  eaves: eave,
  roofRise: peak - eave,
  mass(k) {
    k.at(1671.5, 0, -3310.7, -Math.atan2(-3.1, 14.8), () => {
      outline.forEach((a, i) => {
        if (i >= 4 && i <= 6) return
        along(k, a, outline[(i + 1) % outline.length], (w) => facade(k, w, i))
      })
      roof(k)
      k.at(7.562, 0.133, -0.061, 0, () => entrance(k))
      k.at(6.597, 0.141, -35.277, 0, () => rearStair(k))
      k.at(36.377, 0.152, -29.775, -Math.atan2(0.701986601, 0.712190151), () => suite(k))
    })
    return true
  },
} satisfies BuildingDetail
