import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import type { Scenery } from './scenery'
import { slope } from './wesleyCourt'
import type { Point } from '../blocks/botolphMasonry'

// An outline on the lawn of the Fellows' Garden that was traced from aerial
// pictures in 2025. No building stands there in the height survey of December
// 2019 or in photographs of 2016 and 2017, and party tents were pitched on the
// same lawn in 2014. It is drawn as a plain white frame marquee. Everything but
// the outline is an estimate, so it is scenery without a pin. The second outline
// lies in a border of shrubs, see gardenBorder.ts.
// https://www.openstreetmap.org/changeset/168197412 (outline)
// https://www.geograph.org.uk/photo/5275128 (2017, empty lawn)
// https://www.geograph.org.uk/photo/4154919 (21 June 2014, tents)
const cloth = '#f1efe8',
  shade = '#dedcd3',
  frame = 'metal:#c4c7c8',
  clear = 'glass:#a9b6ba'

function marquee(id: string, eaves: number, ridge: number): Scenery {
  return {
    id,
    paint(k, site) {
      const p = site.points
      const long = length(p[0], p[1]) > length(p[1], p[2]) ? 0 : 1
      const q: Vec2[] = [0, 1, 2, 3].map((i) => p[(i + long) % 4])
      const span = length(q[1], q[2]),
        mid: Vec2 = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]
      k.at(mid[0], 0, mid[1], yawOf(q[0], q[1]), () => {
        const w = length(q[0], q[1]),
          bays = Math.max(2, Math.round(w / 3)),
          step = w / bays
        const at = (x: number, y: number, z: number): Point => [x, y, z]
        // Two sloping sheets, each with a short valance.
        for (const s of [-1, 1]) {
          const e = (s * span) / 2
          slope(
            k,
            cloth,
            at(-w / 2 - 0.06, eaves - 0.02, e + s * 0.06),
            at(w / 2 + 0.06, eaves - 0.02, e + s * 0.06),
            at(w / 2 + 0.06, ridge, 0),
            at(-w / 2 - 0.06, ridge, 0)
          )
          k.box(0, eaves - 0.12, e + s * 0.055, w + 0.12, 0.24, 0.012, shade)
          for (let i = 0; i <= bays; i++) {
            const x = (i - bays / 2) * step
            k.box(x, eaves / 2 - 0.1, e - s * 0.04, 0.07, eaves + 0.2, 0.09, frame)
            k.rod(x, eaves - 0.03, e, x, ridge - 0.05, 0, 0.03, frame, 4)
          }
          wallCloth(k, w, bays, e, s, eaves)
        }
        for (const s of [-1, 1])
          k.at((s * w) / 2, 0, 0, (s * Math.PI) / 2, () => {
            // The gable triangle, closed walls and an open doorway.
            k.tri(at(-span / 2, eaves - 0.24, 0), at(span / 2, eaves - 0.24, 0), at(span / 2, eaves, 0), cloth)
            k.tri(at(-span / 2, eaves - 0.24, 0), at(span / 2, eaves, 0), at(-span / 2, eaves, 0), cloth)
            k.tri(at(-span / 2, eaves, 0), at(span / 2, eaves, 0), at(0, ridge - 0.01, 0), cloth)
            const door = 0.8
            for (const t of [-1, 1]) {
              k.box(
                (t * (span / 2 + door)) / 2,
                eaves / 2 - 0.2,
                -0.03,
                span / 2 - door,
                eaves + 0.1,
                0.015,
                cloth
              )
              k.box(t * door, eaves / 2 - 0.1, -0.03, 0.06, eaves + 0.1, 0.07, frame)
              // Curtain tied back beside the doorway.
              k.cyl(t * (door - 0.1), eaves / 2 - 0.1, -0.05, 0.05, 0.11, eaves, shade, 6)
            }
          })
      })
    },
  }
}

/** Side walls with a clear pane in alternate bays. */
function wallCloth(k: Kit, w: number, bays: number, e: number, s: number, eaves: number) {
  const step = w / bays
  for (let i = 0; i < bays; i++) {
    const x = (i + 0.5 - bays / 2) * step
    k.box(x, eaves / 2 - 0.2, e - s * 0.03, step - 0.07, eaves, 0.015, cloth)
    if (i % 2 === 0) k.box(x, 1.45, e - s * 0.03, step - 0.8, 0.9, 0.028, clear)
  }
}

export const sidneyMarquee = marquee('w1410122090', 2.3, 3.2)
