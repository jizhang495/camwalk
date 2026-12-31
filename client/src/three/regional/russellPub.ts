import type { Kit } from '../kit'
import { pendant } from '../blocks/millRoadTaprooms'
import { bench } from './millRoadWindowRooms'

const wood = '#4a2e25'
const seat = '#883437'

// Polished table with a pair of low, round upholstered stools. Can be set
// against a wall with a bench behind it, or stand free in the bar.
export function pubTable(k: Kit, booth = false, fabric = seat) {
  if (booth) bench(k, 1.94, fabric)
  const z = booth ? 0.67 : 0
  k.box(0, 0.728, z, 1.19, 0.065, 0.67, '#926042')
  for (const s of [-1, 1]) {
    k.box(s * 0.36, 0.36, z, 0.121, 0.7, 0.118, wood)
    k.box(s * 0.36, 0.063, z, 0.21, 0.076, 0.556, wood)
    const x = s * (booth ? 0.35 : 0.839),
      v = z + (booth ? 0.562 : 0)
    for (const u of [-1, 1])
      for (const a of [-1, 1]) k.box(x + 0.109 * u, 0.2, v + 0.109 * a, 0.038, 0.4, 0.038, wood)
    k.cyl(x, 0.404, v, 0.179, 0.179, 0.057, wood, 10)
    k.cyl(x, 0.459, v, 0.184, 0.19, 0.064, fabric, 10)
    k.box(s * 0.29, 0.765, z - s * 0.11, 0.129, 0.009, 0.129, '#ebd5ba', 0, s * 0.19)
    k.cyl(s * 0.29, 0.844, z - s * 0.11, 0.044, 0.032, 0.147, s > 0 ? '#bb7126' : '#4b281a', 8)
    k.cyl(s * 0.29, 0.927, z - s * 0.11, 0.046, 0.044, 0.02, '#f7ead1', 8)
  }
  pendant(k, 0, z, 2.73, '#315649', 0.698)
}
