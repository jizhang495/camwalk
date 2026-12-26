import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { beam, plane } from './conduitShell'
import { garageDoor, glazed, houseDoor, sheet, walls, type P3 } from './placeParts'

// Illyria, at the end of the private drive w510742585. The 2003 proposal
// puts the main rooms on the garden side, sheltered by a copper roof.
// https://democracy.cambridge.gov.uk/Data/Planning/20030219/Agenda/C020949FP%2012%20Landsdowne%20Road.pdf
// The 2009 appraisal records a pale yellow brick fan and mono-pitches.
// https://democracy.cambridge.gov.uk/documents/s64734/Appendix%207.4%20Cambridge%20PPF%20response%20to%20ConduitHead_HowesPlace%20CAA.pdf
// Mapped curves and EA 1 m composite range at b4224293. The high side,
// roof patina, western wing, entry position and openings are estimates.

const copper = 'metal:#67786f',
  brick = 'stock:#ebd4a5',
  frame = 'metal:#454842'

export function illyria(k: Kit, site: Feature) {
  // Follow each kink of the two unequal arcs. A shared chord separates
  // the one-storey service range from the taller, south-facing rooms.
  for (const high of [true, false]) {
    const ids = high
      ? Array.from({ length: 25 }, (_, i) => i + 2)
      : [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 0, 1, 2]
    const ring = ids.map((i) => site.points[i])
    const top = ids.map((i) => (high ? (i <= 17 ? 9.7 : 6.3) : i >= 31 && i <= 35 ? 4.77 : 3.17))
    const corners = ring.map(([x, z], i): P3 => [x, top[i], z])
    for (const tri of ShapeUtils.triangulateShape(
      ring.map(([x, z]) => new Vector2(x, z)),
      []
    ))
      plane(
        k,
        tri.map((i) => corners[i]),
        copper
      )
    walls(
      k,
      site,
      9.7,
      ({ w }, base, i) => {
        const id = ids[i],
          a = top[i],
          b = top[(i + 1) % top.length]
        const joint = i === ids.length - 1
        if (joint && !high) return
        sheet(
          k,
          [
            [-w / 2, base, 0],
            [w / 2, base, 0],
            [w / 2, b, 0],
            [-w / 2, a, 0],
          ],
          brick
        )
        beam(k, [-w / 2, a - 0.09, 0.045], [w / 2, b - 0.09, 0.045], 0.21, 0.14, copper)
        if (joint) return
        const light = (y: number, h: number, width: number, lights: number) =>
          glazed(k, 0, y, width, h, { lights, frame })
        if (high && id < 17 && id > 4) {
          if (id === 5) {
            light(0.65, 1.93, 4.6, 5)
            light(3.82, 1.65, 4.6, 5)
          } else {
            if (id === 12) houseDoor(k, 0, 0, '#604834', frame)
            else light(0.18, 2.46, w - 0.34, 2)
            light(3.32, 2.26, w - 0.34, 2)
            light(6.37, 1.99, w - 0.38, 2)
            k.box(0, 3.04, 0.43, w + 0.13, 0.15, 0.89, copper)
            k.box(0, 6.07, 0.27, w + 0.08, 0.12, 0.58, copper)
            k.box(-w / 2 + 0.07, 4.29, 0.082, 0.135, 8.58, 0.18, '#976f45')
          }
        } else if (high) {
          if (id === 17) {
            light(0.82, 1.61, 5.77, 5)
            light(3.85, 1.76, 5.77, 5)
          } else if (w > 1.9) {
            light(1.24, 1.19, Math.min(w - 1, 1.79), 2)
            if (id % 2 === 0) light(3.96, 1.45, 1.52, 2)
          }
        } else if (id === 1) {
          for (const x of [-2.7, 2.7]) garageDoor(k, x, 0, 4.57, '#5e6057')
        } else if (w > 3) light(1.32, 1.09, Math.min(w - 1, 3.56), 3)
      },
      ring
    )
  }
}
