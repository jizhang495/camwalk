import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// The shop describes the forecourt and corner entrance at 79 Victoria Road.
// https://winegod.co.uk/pages/our-shops (read 26 Dec 2026).
// Continue the flags of w136615543 through the cut corner to the back
// of the Holland Street footway. The extent along the side is estimated.
export default {
  paint(k) {
    pave(
      k,
      [
        [92.838, -1239.106],
        [92.468, -1237.63],
        [89.947, -1238.261],
        [89.922, -1238.162],
        [90.819, -1236.66],
        [88.588, -1229.703],
        [90.444, -1229.239],
        [93.091, -1239.043],
      ],
      0.026,
      'pavement:#cbc5b9'
    )
  },
} satisfies Place
