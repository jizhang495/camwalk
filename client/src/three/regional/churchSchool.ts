import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { glazed, houseDoor, sheet, stack, type P3 } from './placeParts'
import { masonry, stone, voussoirs } from './ansteyOutbuildings'
import { range } from './ansteyRectory'
import { nursery } from './places/plans/churchLane'

const paint = 'paintedStock:#f5f0e8'
const frame = 'metal:#344039'
const tile = 'agedClay:#89745a'

// The M roof has different spans and a raised gutter in the valley.
// Both gables turn the corner onto the western approach.
function twinGables(k: Kit) {
  const { south, north } = nursery
  const [l, r, , f] = south
  const low = 3.029
  masonry(k, south, low, paint)
  masonry(k, north, low, paint)
  const slope = [
    [north[2], low],
    [-7.527, 6.114],
    [south[2], 3.53],
    [-1.547, 5.743],
    [f, low],
  ]
  for (let j = 1; j < slope.length; j++) {
    const [z, y] = slope[j - 1],
      [v, h] = slope[j]
    sheet(
      k,
      [
        [l - 0.129, y, z],
        [l - 0.129, h, v],
        [r + 0.129, h, v],
        [r + 0.129, y, z],
      ],
      tile
    )
    for (const s of [-1, 1]) {
      const x = s < 0 ? l : r
      const end: P3[] = [
        [x, low, z],
        [x, low, v],
        [x, h, v],
        [x, y, z],
      ]
      sheet(k, s < 0 ? end : end.reverse(), paint)
      const verge = x + s * 0.096
      k.rod(verge, y, z, verge, h, v, 0.084, tile, 5)
    }
    if (j % 2) k.rod(l - 0.115, h + 0.032, v, r + 0.115, h + 0.032, v, 0.081, tile, 7)
  }
  for (const z of [f + 0.076, north[2] - 0.076])
    k.box((l + r) / 2, low - 0.024, z, r - l + 0.242, 0.127, 0.156, frame)
  for (const x of [l - 0.115, r + 0.115]) k.box(x, 1.734, south[2], 0.103, 3.553, 0.103, frame)

  // Two stacks visible above the western gables in the 2008 photograph
  // and the council's 2010 appraisal. The taller one behind is the house.
  stack(k, 2.496, -7.714, 5.136, 7.013, 'stock:#aa9678', 2)
  k.box(2.441, 4.382, -3.135, 0.497, 2.771, 0.471, paint)
  stack(k, 2.441, -3.135, 5.597, 6.067, 'stock:#bba27c', 1)
}

function classroom(k: Kit, x: number, w: number, y = 0.837) {
  const h = 4.164 - y
  windowGlass(k, x, y + h / 2, 0.021, w, h, 9, true, 'glass:#3b453f')
  for (let i = 0; i < 4; i++) {
    const u = x + ((i - 1.5) * w) / 4
    // Reflections and the small coloured cards along the lower lights.
    panel(
      k,
      u,
      2.771,
      0.031,
      w / 4 - 0.042,
      2.673,
      ['glass:#4e5954', 'glass:#586461', 'glass:#515e58', 'glass:#505250'][i]
    )
    panel(k, u, y + 0.201, 0.035, w / 4 - 0.158, 0.272, ['#b99b7c', '#988b61', '#8f9e9d', '#ccaf93'][i])
  }
  for (let j = 0; j <= 4; j++)
    k.box(x + (j / 4 - 0.5) * w, y + h / 2, 0.051, j % 4 ? 0.044 : 0.081, h + 0.063, 0.073, frame)
  for (let j = 0; j <= 7; j++) k.box(x, y + (j * h) / 7, 0.055, w + 0.047, j % 7 ? 0.042 : 0.073, 0.076, frame)
  k.box(x, y - 0.094, 0.054, w + 0.201, 0.118, 0.207, stone)
}

function lane(k: Kit) {
  const [l, r, , z] = nursery.south
  k.at(0, 0, z, 0, () => {
    k.box((l + r) / 2, 0.103, 0.014, r - l, 0.197, 0.06, '#645b5b')
    glazed(k, 7.856, 1.323, 1.302, 1.418, { frame, glass: 'glass:#493e3f', lights: 2, sill: stone })
    k.box(11.487, 1.533, 0.085, 0.096, 2.914, 0.111, frame)
    k.box(2.815, 2.062, 0.054, 0.161, 0.222, 0.11, '#d3c8b3')
    // Retain the case without restoring old lettering.
    k.box(5.734, 1.423, 0.071, 1.931, 0.921, 0.139, frame)
    k.box(5.734, 1.929, 0.091, 2.033, 0.086, 0.233, '#635748')
    for (let i = 0; i < 5; i++) {
      const u = 5.006 + i * 0.356
      panel(k, u, i % 2 ? 1.472 : 1.356, 0.143, 0.311, i % 2 ? 0.548 : 0.445, i % 3 ? '#ede9d9' : '#b5c2b8')
    }
    k.box(5.734, 1.423, 0.147, 0.055, 0.901, 0.037, frame)
  })
}

export function churchSchool(k: Kit) {
  const { south, hall, rear, lean } = nursery
  twinGables(k)
  lane(k)
  range(k, hall, 3.357, 6.173, paint, tile)
  for (const part of [rear, lean]) {
    const [l, r, b, f] = part
    masonry(k, part, 2.771, paint)
    k.box((l + r) / 2, 2.812, (b + f) / 2, r - l + 0.153, 0.136, f - b + 0.146, 'metal:#635f58')
  }
  k.at(south[0], 0, 0, -Math.PI / 2, () => {
    classroom(k, -1.481, 1.893, 0.958)
    classroom(k, -7.518, 2.201)
    panel(k, -7.531, 5.531, 0.014, 0.102, 0.329, frame)
  })
  k.at(rear[0], 0, -12.621, -Math.PI / 2, () => {
    houseDoor(k, 0, 0.043, '#374339', paint, false)
    k.rod(0, 1.913, 0, 0, 1.913, 0.077, 0.511, frame, 14)
    voussoirs(k, 0, 1.913, 0.522, 0.136, 0.084, Math.PI, paint)
    for (const x of [-3.731, -6.184, -8.63])
      glazed(k, x, 1.118, 1.214, 1.153, { frame, lights: 2, sill: stone })
  })
}
