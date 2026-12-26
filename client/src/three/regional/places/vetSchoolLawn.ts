import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'

// Teaching block w28103209, 1955. The two mapped steps w164365665 and
// w164365671 converge at the stair window. Fill just the strip between the
// entrance and the turning circle w776772048, under the mapped surfaces.
// The lawn, curved drive and planting follow the Department's photographs
// (https://www.vet.cam.ac.uk/about and the 20 Oct 2025 anniversary account
// linked in the site record). Sizes, planting positions and paving estimated.
// Keep the mapped tree in the centre and both approaches clear.
export default {
  *paint(k) {
    pave(
      k,
      [
        [-1960.13, -845.51],
        [-1957.74, -845.39],
        [-1955.27, -849.24],
        [-1955.33, -834.51],
        [-1958.39, -838.46],
        [-1960.81, -838.67],
      ],
      -0.022,
      'flags:#c9c1b3'
    )
    yield
    shrub(k, -1956.7, -858.6, 1.25, '#698242')
    shrub(k, -1956.6, -856.9, 1.42, '#547443')
    shrub(k, -1956.85, -855.45, 1.08, '#789149')
    yield
    shrub(k, -1948.42, -830.27, 0.94, '#657744')
    shrub(k, -1947.39, -829.18, 1.31, '#728d43')
    shrub(k, -1945.9, -828.43, 1.17, '#82723d')
    shrub(k, -1944.46, -827.54, 1.22, '#577341')
    shrub(k, -1943.09, -826.7, 1.38, '#637f46')
    yield
  },
} satisfies Place
