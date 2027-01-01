import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { at, pots } from './plans/millworksCourt'

// Bidwells, Newnham Mill, September 2025, p. 1 (w143469256 site).
// Grey-brown herringbone runs from the doors to the lane. Slip the
// apron below the adjoining roads so all mapped walks remain visible.
export default {
  paint(k) {
    pave(
      k,
      [at(0, -0.05), at(16.5, -0.05), at(16.74, 6.65), at(14.38, 5.51), at(1.36, 1.19), at(0, 1.31)],
      -0.025,
      'herringbone:#968a83'
    )
    for (const [x, z] of pots) {
      rigid(k, k.ground(x, z), () => {
        k.cyl(x, 0.227, z, 0.264, 0.188, 0.55, '#2f3031', 10)
        k.cyl(x, 0.488, z, 0.279, 0.273, 0.053, '#454345', 10)
        k.cyl(x, 0.515, z, 0.247, 0.247, 0.009, '#39322c', 10)
        leafyShrub(k, [x, 0.486, z], 0.579, 0.38, foliage('#30462c'), { size: 0.169, seed: z })
      })
    }
  },
} satisfies Place
