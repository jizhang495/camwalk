import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { origin, turn } from '../regional/places/plans/bioInnovation'
import { panel } from '../wallPanel'
import { foyer } from './bioInnovationFoyer'
import { charcoal, ribbon, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// Scott Brownrigg, plot 25. The public forecourt has a fine upper
// screen at both ends and at the lower sun-facing bays. Other sides
// use the same continuous glazing with the ribs spaced further apart.
// https://cambridgesciencepark.co.uk/property/bio-innovation-centre-unit-25/
const span = 76.84,
  top = 12.53,
  step = 4.16
const grey = 'metal:#5e6f7b',
  trim = 'metal:#bbc7cc',
  roof = 'metal:#82888b'
const outline: Vec2[] = [
  [0.01, -22.99],
  [0, 0],
  [40.564, -0.211],
  [span, 0],
  [76.896, -22.901],
]

function upper(k: Kit, w: number, front = false) {
  const n = front ? 50 : Math.round(w / 1.736),
    s = w / n
  for (let i = 1; i <= 2; i++) {
    const y = step * i
    ribbon(k, 0, w, y + 0.055, y + 3.344, n, grey)
    panel(k, w / 2, y + 3.77, 0, w, 0.884, 'glass:#4a5865')
    k.box(w / 2, y, 0.126, w, 0.094, 0.431, trim)
  }
  for (let i = 0; i <= n; i++) {
    k.box(i * s, 8.343, 0.156, 0.068, 8.368, 0.382, silver)
    if (!front || i === n) continue
    const bay = Math.min(i, n - i - 1)
    // Upper screens do not run continuously down the building.
    if (bay < 5) for (let j = 1; j < 3; j++) k.box((i + j / 3) * s, 10.413, 0.194, 0.059, 4.1, 0.424, trim)
    if (bay === 5 || (bay > 6 && bay < 13)) k.box((i + 0.5) * s, 6.234, 0.152, 0.063, 4.074, 0.416, trim)
  }
  k.box(w / 2, top, 0.126, w, 0.121, 0.505, trim)
}

function ground(k: Kit, l: number, r: number, deep: number) {
  const w = r - l,
    x = (l + r) / 2
  k.box(x, (0.163 - deep) / 2, -0.105, w, deep + 0.163, 0.224, 'concreteBlock:#5a6062')
  ribbon(k, l, r, 0.16, step, Math.round(w / 1.54), charcoal)
}

function face(k: Kit) {
  upper(k, span, true)
  const l = 27.441,
    r = 50.491
  ground(k, 0, l, 0.864)
  ground(k, r, span, 0.864)
  k.box((l + r) / 2, -0.344, -0.104, r - l, 0.962, 0.216, grey)
  k.at(l, 0, 0, 0, () => foyer(k, r - l))
  // The outer ground-floor panels are screened behind the planted beds.
  for (const x of [8.604, span - 8.604]) {
    for (let i = 0; i < 13; i++) k.box(x, 0.408 + i * 0.257, 0.164, 16.895, 0.069, 0.282, grey)
    for (let i = -3; i <= 3; i++) k.box(x + i * 2.54, 2.085, 0.187, 0.055, 4.015, 0.243, silver)
  }
}

const model: BuildingDetail = {
  id: 'w688989551',
  name: 'Bio-Innovation Centre',
  view: [1930.95, -3053.95, 1911.6, -3017.9, 4.52],
  wall: grey,
  roof,
  eaves: top,
  roofRise: 0,
  mass(k) {
    k.at(origin[0], 0, origin[1], turn, () => {
      deck(k, [outline[0], outline[1], outline[3], outline[4]], top, roof)
      face(k)
      for (const i of [0, 3, 4])
        along(k, outline[i], outline[(i + 1) % outline.length], (w) => {
          upper(k, w)
          ground(k, 0, w, 3.278)
        })
      // The plant deck is set well behind the upper screen. Heights
      // estimated from the 2022 Environment Agency TL4560 composite.
      k.box(38.613, 13.634, -14.587, 60.829, 2.24, 11.08, 'ribbedMetal:#707982')
      k.box(38.613, 14.789, -14.587, 61.027, 0.103, 11.244, grey)
      for (const x of [17.87, 32.06, 39.1, 53.51]) {
        k.box(x, 15.307, -14.996, 3.39, 1.184, 3.467, grey)
        for (const a of [-0.728, 0.728]) k.cyl(x + a, 15.964, -14.883, 0.531, 0.526, 0.138, charcoal, 10)
      }
    })
    return true
  },
}
export default model
