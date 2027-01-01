import type { Kit } from '../kit'
import { coat, panel } from '../regional/homeFinish'
import { glazed, houseDoor, sheet, threshold, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D10 B262, opposite Kendal Way. The long north wall contains two doors.
// The two broad dark windows are on the much narrower end, over the fence.
// https://www.rightmove.co.uk/house-prices/details/09494c83-4ad2-44f0-b6e2-0c18d3ada87f
const stock = 'stock:#fffcdf:#b8a68b:0.54'
const buff = coat('gault:#d1b888:#bea67f:0.55')
const tile = 'slate:#8e7a68'
const timber = 'enamel:#4c3930'
const iron = 'metal:#443735'
const eaves = 5.273
const crown = 7.306

// The five hips draw in to four corners. A small flat crown follows
// the level centre in the Environment Agency surface model.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const feet: P3[] = [
  [2104.852, eaves, -2020.316],
  [2107.904, eaves, -2024.736],
  [2107.904, eaves, -2030.197],
  [2095.465, eaves, -2030.609],
  [2094.249, eaves, -2027.625],
]
const top: P3[] = [
  [2104.471, crown, -2023.771],
  [2105.489, crown, -2025.245],
  [2105.489, crown, -2028.399],
  [2097.367, crown, -2028.668],
]
function cap(k: Kit) {
  sheet(k, top, 'matte:#685c50')
  for (let i = 0; i < feet.length; i++) {
    const a = feet[i],
      b = feet[(i + 1) % feet.length]
    const p = top[Math.min(i, 3)],
      q = top[Math.min((i + 1) % feet.length, 3)]
    sheet(k, [a, b, q, p], tile)
    k.rod(...a, ...p, 0.048, 'matte:#6e5d4c', 6)
    if (p !== q) k.rod(...p, ...q, 0.053, 'matte:#695747', 6)
    k.rod(...a, ...b, 0.064, iron, 7)
  }
}

function lintel(k: Kit, x: number, width: number, y: number) {
  k.box(x, y + 0.099, 0.019, width, 0.198, 0.043, 'brick:#9a5439')
  const count = Math.round(width / 0.087)
  for (let j = 1; j < count; j++)
    k.box(x + width * (j / count - 0.5), y + 0.103, 0.042, 0.009, 0.184, 0.006, 'stone:#c19d79')
}

function windowPair(k: Kit, x: number, width: number, split = 2) {
  for (const y of [0.862, 3.608])
    glazed(k, x, y, width, 1.407, {
      frame: timber,
      lights: split,
      glass: y < 2 ? 'glass:#645d5a' : 'glass:#817874',
      transom: 0.443,
      sill: 'stone:#af926a',
    })
  lintel(k, x, width + 0.117, 2.276)
}

export default {
  id: 'w135922253',
  name: '130 and 132 Green End Road',
  view: [2083.122, -2042.52, 2100.269, -2028.852, 4.307],
  wall: stock,
  roof: tile,
  eaves,
  roofRise: crown - eaves,
  mass(k, site) {
    if (site.points.length !== 5) return false
    walls(k, site, eaves, (face, base, i) => {
      const w = face.w
      k.box(0, (face.h + base) / 2, -0.072, w + 0.036, face.h - base, 0.132, stock)
      panel(k, -w / 2, w / 2, base, face.h, 0, buff)
      k.box(0, (0.161 + base) / 2, 0.003, w, 0.161 - base, 0.023, 'brick:#8c684e')
      k.box(0, eaves - 0.103, 0.078, w + 0.291, 0.162, 0.222, timber)
      k.at(-w / 2, 0, 0, 0, () => {
        if (i === 2) {
          for (const x of [5.837, 10.648]) {
            const level = threshold(k, site, face, x - w / 2)
            houseDoor(k, x, level, timber, 'enamel:#42332c')
            lintel(k, x, 1.161, level + 2.153)
            glazed(k, x, 3.627, 0.844, 1.397, {
              frame: timber,
              lights: 1,
              transom: 0.432,
              sill: 'stone:#ba9d71',
            })
          }
          windowPair(k, 1.053, 1.303)
        } else if (i === 3) {
          windowPair(k, w / 2, 1.794)
        } else if (i === 4) {
          for (const u of [1.618, 4.832, 7.819, 10.969]) windowPair(k, u, 1.634)
        } else windowPair(k, w / 2, 1.556)
        if (i !== 3) k.cyl(0.156, 2.512, 0.067, 0.048, 0.054, 5.273, iron, 7)
      })
    })
    cap(k)
    return true
  },
} satisfies BuildingDetail
