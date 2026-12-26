import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// The parking lane seen in October 2024 (w4076108) serves the flats.
// Front parking is also described in this undated brochure, page 2:
// https://media.onthemarket.com/properties/3452018/doc_0_0.pdf#page=2
// EA TL4060 returns 4–7 m from the lane axis suggest an apron here.
// Length and finish estimated. Meet w885693276 at the back, leaving
// the paths to both doors and the garage access w126290057 clear.
export default {
  *paint(k) {
    pave(
      k,
      [
        [-474.75, -1903.32],
        [-456.52, -1927.28],
        [-453.25, -1924.79],
        [-471.14, -1900.58],
      ],
      -0.033,
      'asphalt:#8f8e89'
    )
    yield
  },
} satisfies Place
