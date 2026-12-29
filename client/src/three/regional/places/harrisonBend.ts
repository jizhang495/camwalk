import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { raisedFootway } from '../footways'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { footWidth, roadSection } from '../roadSection'
import { strip, thicket } from '../ruralParts'
import { bay, beds, bollard, cars } from './plans/harrisonBend'

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7172071.
// Follow the existing carriageway and stone lips, including the skew
// service junction. Harrison Courts ends 116 m along this long section.
const way = region.roads.find((f) => f.id === 'w4235898')!
type Section = ReturnType<typeof roadSection>

function walk(k: Kit, index: number, section: Section, side: number, start: number) {
  const { point, half } = section
  const width = footWidth(way),
    lip = side * (half + 0.17),
    back = side * (half + width)
  const finish = side > 0 ? 'asphalt:#8d8980' : 'asphalt:#bea28c'
  // Reuse the actual surface breaks. The two sides have different
  // mapped openings, including drops in the middle of segment 10.
  const x0 = point(0, side * half, 0)[0]
  const dx = point(1, side * half, 0)[0] - x0
  const atLip = (kerb: number, rear: number) => kerb + ((rear - kerb) * 0.17) / width
  // Fully dropped bays have no raised walking triangles. Keep their
  // finish just below the road and carry it across the service mouth.
  let previous = start
  function dropped(to: number) {
    if (to - previous > 0.00001) strip(k, section, lip, back, finish, -0.011, previous, to)
  }
  raisedFootway(way, index, side, section, undefined, (a, b, c, d) => {
    const u = (a[0] - x0) / dx,
      v = (d[0] - x0) / dx
    if (v <= start) return
    dropped(u)
    const cut = Math.max(u, start)
    const ratio = (cut - u) / (v - u)
    const near = atLip(a[1], b[1]) + 0.007
    const far = atLip(d[1], c[1]) + 0.007
    // Both sides use the same diagonal as raisedFootway on the ramps.
    const l = point(cut, lip, near + ratio * (far - near))
    const r = point(v, back, c[1] + 0.007)
    k.tri(l, point(cut, back, b[1] + ratio * (c[1] - b[1]) + 0.007), r, finish)
    k.tri(l, r, point(v, lip, far), finish)
    previous = v
  })
  dropped(1)
}

function road(k: Kit, index: number) {
  const section = roadSection(way, index)
  const { d, half } = section
  const start = index === 10 ? 116 / d : 0
  for (const side of [-1, 1]) {
    walk(k, index, section, side, start)
    // Dark worn gutter. The drain interrupts the north pair of lines.
    strip(k, section, side * half, side * (half - 0.106), 'asphalt:#756c61', -0.004, start)
    for (const j of [0, 1]) {
      const r = side * (half - 0.15 - 0.12 * j)
      const line = (a: number, b: number, tint = 'marking:#e8c66b') =>
        strip(k, section, r, r - side * 0.061, tint, 0.001, a, b)
      if (index === 10) {
        // The photographs farther east show much fainter marks.
        line(start, 129 / d, 'marking:#ac985e')
        line(129 / d, 152 / d, 'marking:#c4ab63')
        if (side < 0) line(152 / d, 1)
        else {
          line(152 / d, 1 - 4.22 / d)
          line(1 - 3.67 / d, 1)
        }
      } else line(0, 1)
    }
  }

  // The pale pink repair follows the bend before crossing both lanes.
  const repair = 'asphalt:#d39d86'
  if (index === 10) {
    strip(k, section, -2.01, -1.728, repair, -0.003, 1 - 33 / d, 1 - 6.61 / d)
    strip(k, section, -half + 0.109, half - 0.109, repair, -0.003, 1 - 6.61 / d, 1 - 6.28 / d)
    strip(k, section, -2.01, -1.728, repair, -0.003, 1 - 6.28 / d, 1)
    strip(k, section, 2.421, 2.932, 'metal:#513d34', 0.001, 1 - 4.215 / d, 1 - 3.675 / d)
    strip(k, section, 2.466, 2.89, 'grate:#7c6852', 0.006, 1 - 4.17 / d, 1 - 3.72 / d)
  } else {
    strip(k, section, -2.01, -1.728, repair, -0.003, 0, index === 11 ? 1 : 6.8 / d)
  }
}

function court(k: Kit) {
  // The terrace farther east already has block-paved drives. Limit this
  // apron to the Scholars Court end and its two separate approaches.
  const flags = 'herringbone:#c9b39e'
  for (const [a, b, depth] of [
    [1.41, 4.11, 6.95],
    [4.11, 9.87, 6.996],
    [10.62, 12.94, 6.45],
  ]) {
    pave(k, [bay(a, 4.43), bay(b, 4.43), bay(b, depth), bay(a, depth)], -0.009, flags)
  }
  const [x, z] = bollard
  terrain(k, () => {
    k.cyl(x, 0.346, z, 0.063, 0.075, 0.834, 'metal:#706d62', 8)
    for (let i = 0; i < 5; i++) k.cyl(x, 0.679 + i * 0.029, z, 0.078, 0.078, 0.014, 'metal:#c5c1b1', 8)
    k.cyl(x, 0.818, z, 0.051, 0.079, 0.035, 'metal:#969588', 8)
  })
}

export default {
  *paint(k) {
    for (const index of [10, 11, 12]) {
      terrain(k, () => road(k, index))
      yield
    }
    court(k)
    for (const car of cars) parkedCar(k, car)
    yield
    for (const { line, depth, height } of beds) {
      thicket(k, line, depth, height, { core: ['#4d651c', '#6b842d', '#405e25'], rough: 0.13, sprays: 7 })
      yield
    }
    for (const [s, n, size] of [
      [-1.98, 4.99, 0.414],
      [0.05, 4.991, 0.547],
      [1.02, 5.22, 0.382],
      [10.13, 5.24, 0.69],
      [13.61, 5.02, 0.476],
    ])
      shrub(k, ...bay(s, n), size, '#728536')
  },
} satisfies Place
