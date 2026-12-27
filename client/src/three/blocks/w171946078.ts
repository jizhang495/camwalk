import type { Kit } from '../kit'
import { plain, reveal, type Hole } from '../regional/castleEndTimber'
import { sheet, threshold, walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// St John's plan (2026.04) shows the entrance, the pairs of lights and the
// striking diagonal rows of roof glazing beside the squash courts.
// https://johnscam.lon1.cdn.digitaloceanspaces.com/OTHER/SJC%20MAP%20102026.pdf
// The map is schematic. Two levels follow the outline tag. Rear openings,
// colours and the angle of the raised lights are estimates.
const brick = 'stock:#f0e5cc',
  cill = 'stone:#c8c4b6',
  zinc = 'metal:#878b8e',
  joinery = 'enamel:#e1e0d7',
  dark = 'enamel:#3c4545',
  parapet = 6.2,
  deck = 5.94

function pair(k: Kit, hole: Hole, glass: string) {
  const { x, y, w, h } = hole
  const mid = y + h / 2
  reveal(k, hole, 0, 0.16, '#867e6f')
  k.box(x, mid, -0.157, w, h, 0.02, glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.036), mid, -0.11, 0.072, h, 0.08, joinery)
    k.box(x, mid + s * (h / 2 - 0.04), -0.113, w - 0.144, 0.08, 0.08, joinery)
  }
  k.box(x, mid, -0.102, 0.074, h - 0.16, 0.086, joinery)
  // Let the dressings project into the opening clear of the reveal planes.
  k.box(x, y - 0.032, -0.02, w + 0.14, 0.094, 0.28, cill)
  k.box(x, y + h + 0.04, -0.072, w + 0.28, 0.11, 0.17, 'stone:#d6cbb7')
}

function entry(k: Kit, hole: Hole) {
  const { x, y, w, h } = hole
  reveal(k, hole, 0, 0.22, '#635948')
  k.box(x, y + h / 2, -0.218, w, h, 0.04, dark)
  for (const s of [-1, 1]) {
    const u = x + s * 0.5
    k.box(u, y + 1.37, -0.19, 0.79, 1.32, 0.032, 'glass:#47535a')
    k.box(u, y + 0.43, -0.19, 0.775, 0.41, 0.028, 'enamel:#535e5c')
    k.box(u, y + 0.1, -0.177, 0.96, 0.16, 0.05, zinc)
    k.box(x + s * 0.11, y + 1.04, -0.126, 0.035, 0.42, 0.15, 'metal:#c2c1bc')
    k.box(x + s * (w / 2 - 0.053), y + h / 2, -0.15, 0.106, h, 0.15, joinery)
  }
  k.box(x, y + 1.05, -0.186, 0.018, 2.1, 0.034, '#161c1d')
  k.box(x, y + 2.35, -0.186, w - 0.22, 0.34, 0.034, 'glass:#606f76')
  k.box(x, y + 2.59, -0.14, w - 0.212, 0.14, 0.16, joinery)
  k.box(x, y - 0.07, -0.01, w + 0.2, 0.17, 0.47, cill)
  k.box(x, y + h + 0.07, 0.315, w + 0.62, 0.17, 1.07, dark)
  k.box(x, y + h + 0.17, 0.38, w + 0.66, 0.068, 1.01, zinc)
  k.box(x + w / 2 + 0.14, y + 1.2, 0.036, 0.12, 0.215, 0.08, dark)
}

function roofLights(k: Kit) {
  // Local x runs from the low corner of the drive up towards Northampton Street.
  // The two straight rows flank five banks set obliquely across the deck.
  for (const [x, z, count] of [
    [10.76, -1.8, 12],
    [5.98, -9.73, 3],
  ]) {
    k.box(x, deck + 0.08, z, count * 1.64 + 0.16, 0.18, 2.29, zinc)
    for (let i = 0; i < count; i++)
      k.box(x + 1.64 * (i - (count - 1) / 2), deck + 0.19, z, 1.49, 0.053, 2.04, 'glass:#718b90')
  }
  for (const [x, z, count] of [
    [2.12, -10.7, 2],
    [6.96, -5.93, 2],
    [10.5, -8.9, 2],
    [13.22, -8.05, 5],
    [16.1, -6.86, 2],
  ])
    k.at(x, deck, z, 0.86, () => {
      const width = 1.14 * count + 0.12
      k.box(0, 0.16, -0.02, width - 0.025, 0.34, 1.46, 'metal:#545b61')
      k.box(0, 0.33, 0, width, 0.27, 1.53, zinc, 0.18)
      for (let i = 0; i < count; i++)
        k.box(1.14 * (i - (count - 1) / 2), 0.48, 0.028, 1.03, 0.045, 1.35, 'glass:#586c72', 0.18)
    })
}

export default {
  id: 'w171946078',
  name: 'St John’s College Maintenance Department',
  partOf: 'r19691160',
  view: [-242, -688, -254, -681, 2.79],
  eaves: parapet,
  roofRise: 0,
  wall: brick,
  roof: 'matte:#696c6c',
  mass(k, site) {
    sheet(
      k,
      site.points.map(([x, z]) => [x, deck, z]),
      'matte:#696c6c'
    )
    walls(k, site, parapet, (face, base, edge) => {
      const { w } = face
      const holes: Hole[] = []
      const light = (x: number, y: number, width: number, h: number, colour: string) => {
        const opening = { x, y, w: width, h }
        pair(k, opening, colour)
        holes.push(opening)
      }
      // The two end pairs on the narrow face look across the lane to the store.
      if (edge <= 1) {
        const bays = edge ? [-7.82, -3.32, 1.6, 7.92] : [-3.97, 3.73]
        for (const x of bays) {
          light(x, 1.07, 1.78, 1.43, x < -3.5 ? 'glass:#49575d' : 'glass:#404c53')
          light(x, 3.89, 1.78, 1.5, x < 0 ? 'glass:#65717b' : 'glass:#596771')
        }
        if (edge === 1) {
          const x = -0.83
          const door = { x, y: threshold(k, site, face, x) + 0.08, w: 2.22, h: 2.66 }
          holes.push(door)
          entry(k, door)
          k.at(-w / 2, 0, 0, 0, () => roofLights(k))
        }
      } else if (edge === 2) {
        for (const x of [-3.9, 0, 3.9]) light(x, 4.15, 2.32, 1.02, 'glass:#677477')
        for (const x of [-3.9, 3.9]) light(x, 1.72, 2.32, 0.91, 'glass:#495457')
      } else {
        // Keep the first 11.4 m blank against the squash courts.
        for (const x of [3.44, 7.46]) light(x, 3.89, 1.68, 1.5, 'glass:#535b61')
      }
      plain(k, -w / 2, w / 2, base, parapet - 0.09, 0, brick, holes)
      k.box(0, parapet - 0.3, -0.09, w, 0.47, 0.16, '#625f5b')
      k.box(0, parapet - 0.045, -0.074, w + 0.1, 0.09, 0.28, zinc)
      if (edge !== 3) {
        const x = w / 2 - 0.42
        k.cyl(x, (base + 6) / 2, 0.08, 0.061, 0.061, 6 - base, dark, 7)
        k.box(x, 5.89, 0.095, 0.24, 0.26, 0.22, dark)
        for (const y of [0.66, 3.12]) k.box(x, y, 0.064, 0.17, 0.045, 0.18, zinc)
      }
    })
    return true
  },
} satisfies BuildingDetail
