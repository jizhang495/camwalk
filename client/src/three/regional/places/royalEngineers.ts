import { bins, column, stand } from '../parkerFurniture'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { bin, lamp } from './plans/royalEngineers'

// Column, back of the sign and blue bin at the end of the terrace.
// https://www.geograph.org.uk/photo/7783909 (John Sutton, 28 May 2024)
export default {
  paint(k) {
    pave(
      k,
      [
        [1243.8, -83.8],
        [1235.1, -85.3],
        [1215.9, -91.8],
        [1213.5, -91.65],
        [1214.1, -93.45],
        [1235.485, -86.65],
        [1244.055, -85.17],
      ],
      -0.007,
      'flags:#c8b9a3'
    )
    bins(k, [bin])
    column(k, lamp, bin.yaw, 6.55)
    stand(k, lamp, bin.yaw + Math.PI / 2, () => {
      const back = 'metal:#4a5155'
      k.box(0, 2.46, -0.077, 0.65, 0.35, 0.035, back)
      k.tri([-0.325, 2.631, -0.06], [0.325, 2.631, -0.06], [0, 3.219, -0.06], back)
      k.tri([0.325, 2.631, -0.094], [-0.325, 2.631, -0.094], [0, 3.219, -0.094], '#adaeab')
      for (const y of [2.399, 2.763]) k.box(0, y, -0.003, 0.147, 0.042, 0.148, '#777e82')
      k.box(0, 2.302, 0.083, 0.13, 0.237, 0.024, '#d5d9d6')
    })
  },
} satisfies Place
