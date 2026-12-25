import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { border, lawn } from './plans/kingsGarden'

// Fellows' Garden of King's College beside Garden Hostel. The border of dark
// earth lies in front of the timber bay as in the view of 3 April 2002:
// https://cambridge2000.com/cambridge2000/html/2002/P4035809.html
function* paint(k: Kit) {
  pave(k, lawn, -0.034, 'grass:#78a556')
  yield
  pave(k, border, -0.028, 'matte:#6b5846')
}
export default { paint } satisfies Place
