import { kerbside, type Kerbside } from '../kerbside'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { east, west, garden } from './plans/maldenClose'
import { maldenHouse, maldenFlats } from '../maldenClose'

const left: Kerbside = {
  line: east.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open: [
    [0, 5.17],
    [6.8, 9.41],
    [25.52, 32.18],
    [43.01, 46.65],
  ],
  drives: [],
}
const right: Kerbside = {
  line: west.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open: [[0, 5.17]],
  drives: [
    [20.71, 23.9],
    [42.62, 46.65],
  ],
}

export default {
  ribbon(k, f, i, section) {
    kerbside(k, f, i, section, -1, left)
    kerbside(k, f, i, section, 1, right)
  },
  *paint(k) {
    yield* paintYard(k, garden)
  },
  homes: { w1304923074: maldenFlats, w169994350: maldenHouse },
} satisfies Place
