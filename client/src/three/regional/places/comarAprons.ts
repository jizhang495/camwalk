import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// Comar Mews w486177983. Paving widths and finishes estimated from
// the 16 December 2026 map and the steps in the two block plans.
// https://www.deananddean.org.uk/projects/comar-mews/
export default {
  *paint(k) {
    // The south step of w172265147 faces the inside of the bend. Fit
    // an estimated 1.68 m strip to the splayed back edge of the flags.
    pave(
      k,
      [
        [1730.12, 1893.79],
        [1731.78, 1893.51],
        [1732.02, 1894.94],
        [1730.42, 1895.56],
      ],
      -0.027,
      'flags:#cfc8ba'
    )
    yield

    // The flags stop just short of the easternmost of the three
    // entrances on the north wall of w486177984.
    pave(
      k,
      [
        [1739.34, 1901.53],
        [1737.64, 1901.84],
        [1737.43, 1900.65],
        [1739.13, 1900.35],
      ],
      -0.027,
      'flags:#cfc8ba'
    )
    yield

    // The workshop w496949937 has a door and louvres beside the parallel
    // lane w23721098. Continue the concrete sill to the edge of that lane.
    pave(
      k,
      [
        [1728.37, 1930.12],
        [1729.31, 1935.35],
        [1727.84, 1935.62],
        [1726.89, 1930.38],
      ],
      -0.027,
      'asphalt:#bcb6aa'
    )
    yield
  },
} satisfies Place
