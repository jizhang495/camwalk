import type { Feature } from '../../../geo'
import { panel } from '../../wallPanel'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet } from '../placeParts'
import { at, screen } from './plans/graylingClose'

// https://www.geograph.org.uk/photo/7391804, 28 January 2023. The
// chalky piers, ventilating lights and ribbed doors stand above one
// continuous patch of hardstanding. Colours at the far end are estimates.
const doors = [
  '#aaa395',
  '#ad9f83',
  '#c3c8c4',
  '#9b8cb4',
  '#bd93a9',
  '#8097a5',
  '#e3e2d8',
  '#484441',
  '#74aaa7',
  '#204f99',
  '#304258',
  '#96999b',
  '#51616b',
]
const chalk = 'enamel:#e6e1d6'

function garages(k: Kit, b: Feature) {
  const [end, back, far, start] = b.points
  const span = length(start, end)
  const pitch = span / doors.length
  const datum = foundationLevel(b)
  const top = 2.665
  function side(i: number) {
    const a = b.points[i],
      q = b.points[i + 1]
    k.at(a[0], 0, a[1], yawOf(a, q), () => {
      const d = length(a, q)
      k.box(d / 2, top / 2 - 0.255, -0.064, d + 0.024, top + 0.484, 0.128, 'stock:#af9576')
      k.box(d / 2, top - 0.017, 0.011, d + 0.077, 0.119, 0.082, 'metal:#5c5d57')
    })
  }
  for (let i = 0; i < 3; i++) side(i)
  sheet(
    k,
    [
      [start[0], top, start[1]],
      [end[0], top, end[1]],
      [back[0], top, back[1]],
      [far[0], top, far[1]],
    ],
    'asphalt:#817d73'
  )
  k.at(start[0], 0, start[1], yawOf(start, end), () => {
    // A deep backing remains just behind the door edges. The leaf itself
    // meets the apron at its local height even where the street falls.
    k.box(span / 2, 1.071, -0.159, span, 3.132, 0.095, '#343439')
    k.box(span / 2, top - 0.008, 0.037, span + 0.139, 0.093, 0.17, 'metal:#565855')
    for (let i = 0; i <= doors.length; i++) {
      const u = pitch * i
      k.box(u, 1.081, -0.016, 0.135, 3.047, 0.211, i % 3 === 0 ? 'stock:#b29b81' : chalk)
    }
    for (const [i, tint] of doors.entries()) {
      const x = (i + 0.5) * pitch
      const base = k.ground(x, 0.157) - datum + 0.043
      const width = pitch - 0.159
      const h = 2.113 - base
      const surround = i % 3 === 1 ? '#bfb9ac' : chalk
      k.box(x, base + h / 2, -0.048, width, h, 0.073, 'enamel:' + tint)
      const n = i % 4 === 3 ? 8 : 14
      for (let j = 1; j < n; j++) panel(k, x, base + (h * j) / n, -0.007, width - 0.038, 0.012, '#434a4b')
      k.box(x, base + 0.864, 0.022, 0.146, 0.052, 0.059, 'metal:#393e3c')
      k.box(x, 2.157, 0.008, pitch - 0.041, 0.077, 0.111, surround)
      panel(k, x, 2.407, -0.025, width, 0.427, i === 9 || i === 11 ? chalk : 'glass:#889298')
      if (i === 9 || i === 11) {
        for (let j = 0; j < 4; j++) panel(k, x, 2.243 + j * 0.101, -0.011, width - 0.044, 0.011, '#898982')
      } else {
        for (const s of [-1, 1]) k.box(x + (s * width) / 6, 2.41, 0.006, 0.059, 0.43, 0.084, surround)
      }
    }
  })
}

export default {
  homes: { w135763035: garages },
  *paint(k) {
    // The hardstanding continues past the last garage into the turning head.
    pave(
      k,
      [
        ...screen,
        at(16.508, -8.336),
        at(51.796, -8.809),
        at(62.874, -8.912),
        at(63.152, -2.927),
        at(8.488, -2.927),
      ],
      0.024,
      'asphalt:#a7a298'
    )
    for (const [a, b] of [
      [9.113, 17.348],
      [24.734, 38.193],
      [44.182, 51.843],
      [52.116, 61.933],
    ]) {
      pave(
        k,
        [at(a, -3.01), at(a + 0.362, -3.382), at(b - 0.301, -3.293), at(b, -3.01)],
        0.029,
        'asphalt:#7b7973'
      )
    }
    yield* alongParts(k, screen, 1.984, (w, _, last) => {
      k.box(0, 0.886, 0, w, 2.018, 0.076, 'matte:#393c3d')
      for (const u of last ? [-w / 2, w / 2] : [-w / 2]) k.box(u, 0.827, 0, 0.112, 2.172, 0.122, '#3e3f3d')
      k.box(0, 1.867, 0, w, 0.057, 0.096, '#565550')
    })
  },
} satisfies Place
