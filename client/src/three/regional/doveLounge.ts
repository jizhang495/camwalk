import { panel } from '../blocks/botolphMasonry'
import { clearPane } from '../blocks/norfolkJoinery'
import type { Kit } from '../kit'
import type { Hole } from './homeFronts'
import { metal } from './railwayLights'

const alloy = 'metal:#838387'
const lining = 'matte:#d2cfc6'
const fabric = 'matte:#b9af9f'

// The box window looks the length of the room to the doors.
// Keep the partition and the blinds even where the view is oblique.
// https://www.onthemarket.com/details/20818066/#/photos/2
// https://www.onthemarket.com/details/20818066/#/floorplans/1
export function lounge(k: Kit, depth: number) {
  const centre = 1.833
  k.box(centre, 0.061, -depth / 2, 3.361, 0.132, depth - 0.194, 'matte:#bbad9d')
  k.box(centre, 2.494, -depth / 2, 3.361, 0.115, depth - 0.197, 'matte:#eee8df')
  for (const x of [0.188, 3.476]) {
    k.box(x, 1.261, -depth / 2, 0.155, 2.471, depth - 0.149, lining)
    k.box(x, 0.204, -depth / 2, 0.184, 0.15, depth - 0.232, 'matte:#faf3e5')
  }
  function seat(x: number, z: number, w: number) {
    k.box(x, 0.366, z, 0.774, 0.384, w, fabric)
    k.box(x + 0.318, 0.706, z, 0.212, 0.701, w, 'matte:#c4b9a6')
    k.box(x - 0.057, 0.579, z, 0.657, 0.113, w - 0.122, 'matte:#c8bdad')
    for (const side of [-1, 1]) k.box(x, 0.594, z + side * (w / 2 - 0.065), 0.753, 0.343, 0.121, fabric)
  }
  seat(2.879, -4.629, 1.997)
  seat(2.771, -1.261, 0.909)
  k.box(0.493, 0.319, -4.451, 0.423, 0.383, 1.536, 'matte:#433f3a')
  k.box(0.428, 0.977, -4.474, 0.053, 0.719, 1.132, metal)
  k.box(0.458, 0.977, -4.474, 0.009, 0.683, 1.099, 'glass:#373641')
  k.box(1.564, 0.313, -4.687, 0.247, 0.37, 0.363, metal)
  k.box(1.564, 0.506, -4.687, 0.593, 0.046, 1.121, 'matte:#605953')
  k.cyl(3.018, 0.796, -2.196, 0.025, 0.025, 1.373, 'metal:#888581', 6)
  k.rod(3.018, 1.447, -2.196, 2.582, 1.838, -2.196, 0.023, metal, 6)
  k.cyl(2.542, 1.775, -2.196, 0.071, 0.172, 0.172, alloy, 9)
}

function panes(k: Kit, { x, w, low, top }: Hole, z: number, division: number, clear: boolean) {
  const y = (top + low) / 2,
    h = top - low
  panel(k, x, y, z, w, h, clear ? clearPane : 'glass:#727f83')
  for (const t of [low + 0.041, top - 0.041]) k.box(x, t, z, w, 0.082, 0.131, alloy)
  for (const t of [x - w / 2 + 0.041, x + w / 2 - 0.041, division])
    k.box(t, y, z, 0.082, h - 0.136, 0.131, alloy)
  if (clear) {
    for (let i = 0; i < 12; i++)
      k.box(x, top - 0.116 - 0.063 * i, z - 0.054, w - 0.153, 0.021, 0.033, 'matte:#c7bfad')
  }
}
export function rearDoors(k: Kit, o: Hole) {
  panes(k, o, -0.071, o.x, true)
  k.box(o.x - 0.053, 1.066, 0.02, 0.133, 0.036, 0.069, alloy)
}
export function squareBay(k: Kit, o: Hole, right: boolean) {
  const { x, w, low, top } = o
  const y = (low + top) / 2
  for (const side of [-1, 1]) {
    k.box(x, y + (side * (top - low)) / 2, 0.184, w + 0.137, 0.126, 0.504, alloy)
    k.box(x + (side * w) / 2, y, 0.184, 0.121, top - low, 0.504, alloy)
  }
  panes(k, o, 0.307, x + (right ? -0.332 : 0.332), !right)
}
