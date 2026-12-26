import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { stone, iron } from './garretWindows'
import {
  downpipe,
  panel,
  roundel,
  ashlar,
  coping,
  reveal,
  ivory,
  slate,
  cornice,
  dormer,
  stairDoor,
  climber,
} from './trinityHall'

const orange = 'stone:#c48750',
  pale = 'paintedStock:#f1eee5'

// Concentric mouldings at the springing. The high sill is continuous on
// the inside of the blind outer arch, with the glazing set back from it.
function chapelLight(k: Kit, x: number, south: boolean) {
  const dark = '#453628',
    glass = 'leaded:#404651'
  const rim = south ? orange : stone
  const spring = 5.947,
    sill = 3.35
  if (!south) {
    roundel(k, x, spring, 0.063, 1.35, reveal, true)
    roundel(k, x, spring, 0.079, 1.263, ashlar, true)
    for (const s of [-1, 1]) {
      k.box(x + s * 1.23, 4.394, 0.062, 0.219, 3.173, 0.126, stone)
      k.box(x + s * 1.323, 4.397, 0.081, 0.057, 3.151, 0.093, reveal)
    }
    k.box(x, 3.09, 0.064, 2.345, 0.516, 0.091, ashlar)
    k.box(x, 2.835, 0.115, 2.791, 0.118, 0.186, coping)
  }
  roundel(k, x, spring, 0.105, 1.109, dark, true)
  roundel(k, x, spring, 0.13, 1.022, rim, true)
  roundel(k, x, spring, 0.147, 0.837, dark, true)
  roundel(k, x, spring, 0.163, 0.743, glass, true)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.904, 4.651, 0.138, 0.36, 2.605, 0.087, south ? orange : reveal)
    k.box(x + s * 0.966, spring, 0.154, 0.336, 0.147, 0.137, rim)
    k.box(x + s * 0.777, 4.649, 0.158, 0.081, 2.618, 0.086, dark)
  }
  k.box(x, 4.646, 0.153, 1.488, spring - sill, 0.041, glass)
  for (let i = -2; i <= 2; i++) panel(k, x + i * 0.248, 4.649, 0.183, 0.018, 2.591, iron)
  for (let i = 1; i <= 6; i++) panel(k, x, sill + (i * (spring - sill)) / 6, 0.194, 1.486, 0.024, iron)
  for (let i = 1; i < 8; i++) {
    const a = (i * Math.PI) / 8
    k.tri(
      [x - 0.023, spring, 0.188],
      [x + 0.023, spring, 0.188],
      [x + 0.738 * Math.cos(a), spring + 0.738 * Math.sin(a), 0.188],
      iron
    )
  }
  k.box(x, sill - 0.073, 0.139, south ? 2.333 : 1.929, 0.153, 0.212, stone)
}

function buttress(k: Kit, x: number) {
  const height = 1.839
  for (let i = 0; i < 4; i++) {
    const d = 0.231 - i * 0.028
    k.box(x, (i + 0.5) * height, d / 2, 0.666 - i * 0.046, height, d, i % 2 ? stone : ashlar)
    k.box(x, (i + 1) * height - 0.153, d * 0.688, 0.713 - i * 0.047, 0.428, 0.119, reveal, -0.203)
  }
  k.tri([x - 0.301, 7.328, 0.14], [x + 0.301, 7.328, 0.14], [x, 7.706, 0.14], stone)
  for (const s of [-1, 1]) k.box(x + s * 0.166, 7.53, 0.074, 0.532, 0.072, 0.241, reveal, 0, 0, -s * 0.869)
}

export default {
  id: 'w151178512',
  name: 'Trinity Hall · Chapel arches on Front Court',
  view: [-124.198, -195.504, -124.376, -183.285, 3.926],
  wall: ashlar,
  roof: slate,
  facade(k, { w, h, z }) {
    if (z < -182) {
      cornice(k, w, h)
      if (w < 4) {
        downpipe(k, 1.149, 7.563)
        return true
      }
      for (const x of [-3.218, 1.544]) chapelLight(k, x, false)
      // The mapped door sits precisely at the joint with the short return.
      const door = w / 2
      stairDoor(k, door)
      roundel(k, door, 6.321, 0.126, 0.648, reveal, true)
      roundel(k, door, 6.321, 0.149, 0.509, ivory, true)
      roundel(k, door, 6.321, 0.16, 0.442, 'leaded:#575c62', true)
      k.box(door, 5.557, 0.114, 1.049, 1.554, 0.091, ivory)
      k.box(door, 5.586, 0.161, 0.883, 1.501, 0.028, 'leaded:#575c62')
      k.box(door, 5.786, 0.18, 0.895, 0.053, 0.04, ivory)
      k.box(door, 4.761, 0.118, 1.39, 0.117, 0.223, coping)
      for (const u of [-3.541, 0.558, 4.647]) dormer(k, u, h)
      k.box(5.61, 10.754, -4.028, 0.543, 3.584, 0.93, 'brick:#94735d')
      k.box(5.61, 12.499, -4.028, 0.689, 0.173, 1.039, 'brick:#675446')
      downpipe(k, -5.603, 7.533)
      climber(k, -4.085, 3.118, 2.686)
      climber(k, -0.603, 2.163, 3.652, '#779747')
      climber(k, 2.331, 3.036, 1.622)
    } else if (z > -175) {
      k.box(0, h / 2 - 0.124, 0.001, w, h + 0.245, 0.064, pale)
      k.box(0, h - 0.115, 0.044, w, 0.22, 0.342, iron)
      for (const x of [0.225, 4.982]) chapelLight(k, x, true)
      for (const x of [-2.22, 2.59, 7.102]) buttress(k, x)
      for (const x of [-1.641, 6.479]) downpipe(k, x, h)
      climber(k, 4.682, 3.437, 3.098, '#4f732b')
      climber(k, 0.362, 2.578, 1.657, '#3c6228')
    }
    return true
  },
} satisfies BuildingDetail
