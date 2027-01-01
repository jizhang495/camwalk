import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { table } from '../regional/girtonReading'
import { lounge } from './scienceParkNorthParts'
import { ceiling } from './sciencePark300Parts'
import { sheet, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { guard } from './sciencePark316Hall'
import { charcoal, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'

const plaster = 'matte:#f8f6ed',
  wood = 'wood:#bf8757',
  tile = 'matte:#e7e0d3'
const iron = 'metal:#35313a',
  tread = 'stone:#5a5a61'
const landing = 2.372,
  rise = 4.352

function door(k: Kit) {
  k.box(0, 1.088, 0.015, 1.32, 2.176, 0.092, 'matte:#494044')
  k.box(-0.26, 1.093, 0.067, 0.021, 2.134, 0.024, wood)
  panel(k, 0.194, 1.13, 0.068, 0.223, 1.226, wood)
  panel(k, 0.194, 1.13, 0.072, 0.187, 1.194, 'glass:#584b47')
  k.box(-0.08, 1.018, 0.107, 0.033, 0.594, 0.076, silver)
  k.box(0, 0.088, 0.076, 1.336, 0.177, 0.035, silver)
  k.box(0, 2.154, 0.094, 0.299, 0.057, 0.071, silver)
  panel(k, 0, 5.312, 0.072, 1.617, 1.313, 'glass:#a8b3b1')
  for (let j = -7; j <= 7; j++)
    for (const h of [2.261, 6.118]) k.box(0.142 * j, h + 1.072, 0.053, 0.084, 2.144, 0.101, wood)
}

// Thirteen radial treads widen on the outside of the turn. The upper
// flight comes back straight over the reception desk.
function stair(k: Kit) {
  const edge = (r: number, i: number): Vec2 => {
    const a = (i * 0.744) / 13
    return [3.026 - r * Math.cos(a), -1.651 - r * Math.sin(a)]
  }
  const inner = 4.367,
    outer = 5.632
  for (let i = 0; i < 13; i++) {
    const y = ((i + 1) * landing) / 13
    const step = (r: number, j: number, h: number): P3 => {
      const [x, z] = edge(r, j)
      return [x, h, z]
    }
    const a = step(inner, i, y),
      b = step(outer, i, y)
    sheet(k, [a, b, step(outer, i + 1, y), step(inner, i + 1, y)], tread)
    sheet(k, [a, b, step(outer, i, y - landing / 13), step(inner, i, y - landing / 13)], tread)
    k.rod(...a, ...b, 0.019, silver, 5)
  }
  for (const r of [inner, outer]) {
    for (const i of [0, 3, 6, 9]) {
      const j = i === 9 ? 13 : i + 3,
        h = ((j - i) * landing) / 13
      along(k, edge(r, i), edge(r, j), (w) =>
        k.at(0, (i * landing) / 13, 0, 0, () => {
          k.rod(0, 0.074, 0, w, h + 0.074, 0, 0.106, iron, 5)
          guard(k, w, h, wood)
        })
      )
    }
  }
  const ring: Vec2[] = [edge(outer, 13), edge(inner, 13), [1.943, -4.611], [1.943, -6.053], [-1.136, -6.053]]
  deck(k, ring, landing, tread)
  deck(k, ring, landing - 0.19, iron, true)
  for (let j = 0; j < ring.length; j++)
    along(k, ring[j], ring[(j + 1) % ring.length], (w) => {
      k.box(w / 2, landing - 0.092, 0, w, 0.184, 0.053, iron)
    })
  k.at(-0.185, landing, -4.618, 0, () => guard(k, 0.794, 0, wood))
  for (let i = 0; i < 11; i++) {
    const y = landing + ((rise - landing) * (i + 1)) / 11
    k.box(1.243, y - 0.059, -4.477 + 0.279 * i, 1.351, 0.118, 0.297, tread)
    k.box(1.243, y, -4.61 + 0.279 * i, 1.362, 0.021, 0.043, silver)
  }
  for (const x of [0.572, 1.921]) {
    k.rod(x, landing, -4.623, x, rise, -1.522, 0.121, iron, 5)
    k.at(x, landing, -4.617, -Math.PI / 2, () => guard(k, 3.094, rise - landing, wood))
  }
}

function balcony(k: Kit) {
  k.box(1.794, 3.965, 0.611, 2.422, 0.774, 4.317, plaster)
  k.box(1.794, rise + 0.018, 0.608, 2.447, 0.051, 4.335, wood)
  k.at(0.589, rise, -1.527, -Math.PI / 2, () => guard(k, 4.271, 0, wood))
  k.at(0.588, rise, 2.744, 0, () => guard(k, 2.352, 0, wood))
  k.box(2.862, 3.064, 0.493, 0.197, 1.043, 9.141, plaster)
  for (let j = 0; j < 47; j++) {
    const z = -4.08 + 0.191 * j
    k.box(2.711, 4.094, z, 0.12, 2.609, 0.112, wood)
    if (z > -1.453 && z < 2.793) k.box(1.834, 3.569, z, 1.941, 0.098, 0.114, wood)
  }
}

// Cantilevered top and vertical oak staves around both radiused ends.
function counter(k: Kit) {
  k.box(2.078, 0.5, 1.576, 1.458, 1.002, 2.356, iron)
  k.box(2.064, 1.014, 1.576, 1.596, 0.074, 2.381, 'stone:#c8c0b8')
  for (let i = 0; i <= 31; i++) k.box(1.322, 0.534, 0.396 + i * 0.076, 0.055, 0.919, 0.047, wood)
  for (const s of [-1, 1]) {
    const z = 1.576 + s * 1.179
    k.cyl(2.069, 0.498, z, 0.72, 0.72, 1.001, iron, 18)
    k.cyl(2.067, 1.019, z, 0.799, 0.795, 0.074, 'stone:#c8c0b8', 18)
    for (let j = 1; j <= 13; j++) {
      const a = j * 0.119
      k.box(2.068 - 0.74 * Math.cos(a), 0.532, z + s * 0.74 * Math.sin(a), 0.055, 0.919, 0.057, wood, 0, s * a)
    }
  }
}

function chair(k: Kit, x: number, z: number, w: number, a: number) {
  k.at(x, 0, z, a, () => {
    k.box(0, 0.331, 0, w, 0.142, 0.69, 'wood:#bd8951')
    k.box(0, 0.618, -0.297, w, 0.451, 0.159, 'wood:#d79457', -0.151)
    for (const s of [-1, 1]) {
      const x = (s * w) / 2
      k.box(x, 0.527, 0, 0.053, 0.064, 0.74, iron)
      for (const dz of [-0.297, 0.297]) k.box(x, 0.259, dz, 0.043, 0.54, 0.052, iron)
    }
  })
}

function rooflight(k: Kit) {
  // Stop the slatted ceiling inside the brick ends of the bow.
  k.box(0.18, 8.85, 0.012, 5.643, 0.092, 12.164, 'matte:#564231')
  for (let i = 0; i < 63; i++) {
    const z = -5.986 + i * 0.192
    if (z < 0.65 || z > 4.937) k.box(0.169, 8.773, z, 5.606, 0.183, 0.122, wood)
    else {
      k.box(-1.776, 8.773, z, 1.716, 0.183, 0.122, wood)
      k.box(1.945, 8.773, z, 2.054, 0.183, 0.122, wood)
    }
  }
  k.box(0, 8.762, 2.821, 1.824, 0.218, 4.421, plaster)
  k.box(0, 8.655, 2.821, 1.59, 0.039, 4.181, 'light:#fffcf1')
  for (let i = 0; i < 18; i++) {
    const a = i * 0.337,
      x = -1.146 + 0.876 * Math.cos(a),
      z = -1.476 + 1.17 * Math.sin(a)
    const y = 2.93 + i * 0.304
    k.cyl(x, (8.827 + y) / 2, z, 0.008, 0.008, 8.827 - y, silver, 4)
    k.cyl(x, y, z, 0.063, 0.063, 0.294, plaster, 7)
    k.cyl(x, y - 0.153, z, 0.042, 0.042, 0.025, 'light:#fff5db', 6)
  }
}

export function reception(k: Kit) {
  k.box(-0.136, -0.122, 0, 7.481, 0.244, 12.242, tile)
  k.box(-2.774, 0.009, 0.523, 1.767, 0.022, 2.683, 'matte:#514f53')
  k.box(3.037, 4.409, 0, 0.169, 8.978, 12.277, plaster)
  for (const s of [-1, 1]) {
    k.at(0, 0, -6.105 * s, s === 1 ? 0 : Math.PI, () => {
      k.box(0, 4.421, -0.076, 5.794, 9.124, 0.161, plaster)
      door(k)
    })
  }
  rooflight(k)
  stair(k)
  balcony(k)
  counter(k)
  chair(k, -2.675, 0.651, 0.755, 0.68)
  chair(k, -1.531, 0.764, 0.694, -0.5)
  chair(k, -2.144, 2.898, 1.316, Math.PI)
  k.box(-2.091, 0.423, 1.87, 0.959, 0.063, 0.664, wood)
  for (const s of [-1, 1])
    for (const t of [-1, 1]) k.box(-2.091 + s * 0.376, 0.199, 1.87 + t * 0.257, 0.036, 0.431, 0.036, charcoal)
}

// The shared kitchen occupies the other end of the glazed link on the
// August 2026 plan. Its tables can be seen through the terrace doors.
export function kitchen(k: Kit) {
  const floor = 'wood:#c5ad89'
  k.box(0, -0.075, -4.722, 15.996, 0.15, 7.402, floor)
  // The floor follows all eight bays. Keep the deeper slabs behind the glass.
  const rim: Vec2[] = [[-4.744, -1.021]]
  for (let i = -4; i <= 4; i++) {
    const t = i / 4
    rim.push([4.744 * t, 0.103 - 1.013 * t * t])
  }
  rim.push([4.744, -1.021])
  deck(k, rim, 0, floor)
  k.box(0, 3.692, -8.309, 16.063, 7.779, 0.186, plaster)
  for (const s of [-1, 1]) k.box(s * 7.939, 3.784, -4.238, 0.178, 7.833, 8.492, plaster)
  k.at(-7.904, 0.187, -1.041, 0, () => ceiling(k, 15.784, 7.24, 6, 3))
  k.box(0, 3.39, -4.723, 15.872, 0.223, 7.377, plaster)
  k.box(0, 6.987, -4.723, 15.903, 0.163, 7.377, plaster)
  for (let j = 0; j < 9; j++) {
    const x = 2.243 - 0.553 * j
    k.box(x, 0.489, -7.821, 0.545, 0.965, 0.657, wood)
    k.box(x, 1.913, -8.048, 0.547, 0.634, 0.381, 'wood:#eed4aa')
    k.box(x + 0.209, 1.898, -7.834, 0.024, 0.223, 0.045, charcoal)
  }
  k.box(0.059, 0.986, -7.808, 5.091, 0.063, 0.798, 'stone:#bab0a8')
  for (const x of [-3.551, 3.192]) {
    k.at(x, 0, -3.751, 0, () => table(k, 2.064, 0.854, wood, iron))
    k.at(x, 0, -4.53, 0, () => lounge(k, 2.139, 'matte:#923f39'))
    for (const dx of [-0.538, 0.538]) chair(k, x + dx, -3.032, 0.493, Math.PI)
  }
  for (let j = -5; j <= 5; j++) k.box(j * 0.284, 2.893, -6.5, 0.157, 0.145, 3.234, wood)
  for (const x of [-4.379, 4.327]) k.box(x, 2.846, -3.13, 1.825, 0.072, 0.094, 'light:#ffefd2')
}
