import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { apron } from './plans/pianoforte'

// Red block paving at 10–12 Kings Hedges Road. The operator confirms the
// parking apron. Its joins with the neighbouring drives are estimates.
// https://cambridgepianos.co.uk/contact-us/
export default {
  paint(k) {
    pave(
      k,
      [apron(-0.54, -0.05), apron(14.28, -0.05), apron(14.28, 10.87), apron(-0.54, 10.57)],
      0.009,
      'herringbone:#cb9c84'
    )
  },
} satisfies Place
