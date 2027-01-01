import type { Kit } from '../kit'
import { coat, type Point } from '../regional/homeFinish'
import { onFacet, paintWall, type Hole } from '../regional/homeFronts'
import { centre, hall } from '../regional/places/plans/sedleyBow'
import { chimney, luardForm, luardRoad } from './luardRoad'
import type { BuildingDetail } from './types'

// Alcantara, A H Chapman, 1934. The list entry identifies the five
// upper lights, blue brick bands, angled doorway and oval entrance.
// https://gb.britishlistedbuildings.co.uk/101246641-alcantara-cambridge-queen-ediths-ward
// https://www.theedkins.co.uk/jo/walks/listed/edith.htm
const form = { eaves: 5.26, roofRise: 2.91, wall: 'gault:#ece5d5', roof: 'plain:#535a6b' }
const blue = 'brick:#485365'
const trim = '#51575d'
const steel = 'metal:#d5d7ce'

// Thin rolled steel profiles. Keep the transoms aligned across all
// three lights, including the fixed central one.
function casement(k: Kit, { x, w, low, top, deep, lights }: Hole) {
  const h = top - low
  const y = (low + top) / 2
  const z = -deep + 0.011
  const rows = h > 1.6 ? 5 : h > 1 ? 3 : 2
  k.box(x, y, z - 0.043, w + 0.026, h + 0.023, 0.036, 'glass:#3e4c52')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.024), y, z, 0.052, h, 0.068, steel)
    k.box(x, y + s * (h / 2 - 0.023), z, w, 0.046, 0.066, steel)
  }
  for (let j = 1; j < lights; j++)
    k.box(x + w * (j / lights - 0.5), y, z + 0.005, 0.033, h - 0.077, 0.055, steel)
  for (let j = 1; j < rows; j++) k.box(x, low + (h * j) / rows, z + 0.004, w - 0.063, 0.023, 0.047, steel)
  k.box(x, low - 0.05, -0.012, w + 0.18, 0.1, 0.37, blue)
  k.box(x, top + 0.066, 0.006, w + 0.16, 0.132, 0.105, blue)
}

function entrance(k: Kit) {
  const paint = '#2d424b'
  k.box(0, 0.023, 0.069, 1.32, 0.18, 0.43, 'stone:#8a8b83')
  k.box(0, 1.194, -0.16, 1.09, 2.178, 0.06, paint)
  for (const s of [-1, 1]) {
    // A clipped top corner on each side of the door leaf.
    const head: Point = [0.336 * s, 2.28, -0.031]
    const jamb: Point = [0.536 * s, 2.08, -0.031]
    k.tri([0.536 * s, 2.28, -0.031], s > 0 ? head : jamb, s > 0 ? jamb : head, 'stone:#d9d2c3')
    k.box(s * 0.51, 1.096, -0.089, 0.059, 1.992, 0.092, trim)
    k.box(s * 0.417, 2.17, -0.09, 0.06, 0.31, 0.09, trim, 0, 0, (s * Math.PI) / 4)
    k.box(s * 0.214, 1.624, -0.12, 0.345, 0.86, 0.044, 'glass:#334248')
    k.box(s * 0.214, 0.599, -0.118, 0.337, 0.689, 0.038, '#374c53')
    k.rod(s * 0.817, 2.415, 0.016, s * 0.817, 2.399, 0.671, 0.026, trim, 6)
  }
  k.box(0, 2.249, -0.09, 0.707, 0.063, 0.091, trim)
  k.box(0, 1.047, -0.089, 0.327, 0.067, 0.043, 'metal:#c6bc9c')
  k.cyl(0.424, 1.11, -0.073, 0.041, 0.041, 0.113, 'metal:#c9b599', 8, Math.PI / 2)
  k.box(0, 2.443, 0.246, 1.91, 0.041, 0.94, 'glass:#889899')
  k.box(0, 2.444, 0.719, 1.97, 0.065, 0.058, trim)
  for (const s of [-1, 1]) k.box(0.951 * s, 2.444, 0.246, 0.05, 0.065, 0.94, trim)
}

function frontage(k: Kit) {
  const brick = coat(form.wall)
  function elevation(w: number, top: number, holes: Hole[], phase: number) {
    paintWall(k, {
      w,
      base: -0.46,
      tops: [
        [0, top],
        [w, top],
      ],
      holes,
      paint: () => brick,
      phase,
      sills: 'street',
    })
    for (const h of holes) if (h.kind === 'window') casement(k, h)
  }
  function light(x: number, low: number, top: number, w: number, lights = 3): Hole {
    return { x, low, top, w, kind: 'window', lights, deep: 0.112 }
  }
  const side = centre - 1.73
  for (const left of [0, centre + 1.73]) {
    k.at(left, 0, 0, 0, () => {
      elevation(side, form.eaves, [light(side / 2, 0.741, 2.2, 2.39), light(side / 2, 3.55, 4.83, 2.12)], left)
      k.box(side / 2, form.eaves - 0.041, 0.05, side, 0.134, 0.157, trim)
    })
  }
  k.at(centre, 0, 0, 0, () => {
    let phase = side
    for (const [index, b] of hall.slice(1).entries()) {
      const a = hall[index]
      onFacet(k, a, b, (w) => {
        const holes: Hole[] = []
        if (index === 3) {
          holes.push(light(w / 2, 2.967, 4.851, 1.042), {
            x: w / 2,
            low: 0.106,
            top: 2.28,
            w: 1.071,
            kind: 'door',
            lights: 0,
            deep: 0.154,
          })
          k.at(w / 2, 0, 0, 0, () => entrance(k))
        } else if (index === 2 || index === 4) {
          holes.push(light(w / 2, 1.23, 2.058, 0.441, 1), light(w / 2, 3.835, 4.664, 0.441, 1))
        }
        elevation(w, 5.34, holes, phase)
        k.box(w / 2, 5.315, 0.012, w + 0.028, 0.088, 0.156, blue)
        phase += w
      })
      k.tri([0, 5.34, -0.007], [a[0], 5.34, a[1]], [b[0], 5.34, b[1]], trim)
    }
  })
}

export default {
  id: 'w172139003',
  name: 'Alcantara',
  // Public pavement north of the private access to the playing field.
  view: [1129.1, 2658.21, 1111.49, 2657.36, 3.09],
  ...luardForm(form),
  mass(k, b) {
    const { wall, point: p, roof, ridge, crest } = luardRoad(k, b, form)
    const [x, z] = b.points[0]
    const [u, v] = b.points[1]
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => frontage(k))
    const back = 1.65
    wall(1, back, {
      pipe: 0.26,
      windows: [
        [2.51, 0.85, 1.78, 1.37, 3],
        [2.51, 3.56, 1.78, 1.26, 3],
        [5.31, 3.82, 0.91, 0.91, 1],
      ],
    })
    wall(back, 4, { from: 2.77, windows: [[2.51, 3.59, 1.89, 1.18, 3]] })
    wall(4, 5, {
      windows: [
        [1.67, 0.83, 1.89, 1.39, 3],
        [1.67, 3.59, 1.89, 1.18, 3],
        [5.41, 0.83, 2.13, 1.39, 3],
        [5.41, 3.59, 2.13, 1.18, 3],
      ],
    })
    wall(5, 6, {
      pipe: 6.47,
      windows: [
        [1.58, 0.91, 1.58, 1.32, 2],
        [1.58, 3.65, 1.58, 1.17, 2],
        [4.65, 0.91, 1.87, 1.32, 3],
        [4.65, 3.65, 1.87, 1.17, 3],
      ],
    })
    // A low flat return fits in the mapped rear corner.
    // Windows and wall heights here are inferred from the EA section.
    const h = 2.77
    wall(back, 2, { h, windows: [[1.99, 1.29, 1.45, 0.81, 2]] })
    wall(2, 3, { h, pipe: 0.26, windows: [[1.36, 0.94, 1.67, 1.29, 2]], door: [3.92, -0.08, trim] })
    wall(3, 4, { h, windows: [[1.78, 1.24, 1.23, 0.87, 2]] })
    k.tri(p(back, h), p(2, h), p(3, h), 'metal:#666665')
    k.tri(p(back, h), p(3, h), p(4, h), 'metal:#666665')
    const left = p(0.273, crest, 3.38),
      right = p(0.727, crest, 3.38)
    roof(0, 1, right, left)
    roof(1, back, right)
    roof(back, 5, left, right)
    roof(5, 0, left)
    ridge(left, right)
    ridge(0, left)
    ridge(5, left)
    ridge(1, right)
    ridge(back, right)
    const [cx, , cz] = p(0.348, crest, 3.38)
    k.at(cx, 0, cz, Math.atan2(z - v, u - x), () =>
      chimney(k, 0, 0, crest - 0.71, crest + 0.92, 'stock:#d4c8ac')
    )
    return true
  },
} satisfies BuildingDetail
