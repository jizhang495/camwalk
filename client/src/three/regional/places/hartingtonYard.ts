import { rigid, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { along, boardFence, pave, shrub } from '../placeParts'
import { at, fences, gate, shrubs, tree } from './plans/hartingtonYard'

// A narrow private drive between Nos. 98 and 100 Hartington Grove
// reaches a yard north of Morley Memorial School. See C/02/1047,
// 19 February 2003, sections 1 and 6. The drive and parking already
// existed. The proposed upper floor was refused (minutes, item 5).
// https://democracy.cambridge.gov.uk/Data/Planning/20030219/Agenda/C021047FP%2098A%20Hartington%20Grove.pdf
// https://democracy.cambridge.gov.uk/Data/Planning/20030219/Agenda/2003-minutes-0219PLAN.pdf#page=4
// The particulars of No. 100 show the paved drive to the right of
// the house and describe the mature hedge and side gate, pp. 1–3.
// https://media.rightmove.co.uk/property-brochure/ab8f3bfb2/94356459/ab8f3bfb280222d78292784f89ebe561.pdf
// April 2026 street view. A pale buff drive between a hedge and pale
// palings, with a clipped tree on the west and a dark blue gate or door
// further in. The surface could be gravel or concrete. Estimate the
// side gate position, garden ends and court limits from the 16 December
// 2026 OSM outlines. Keep the school drive w504829543 entirely separate.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=INcJX6B8ir6W1obJVVntfQ&heading=145&pitch=-10&fov=90
function sideGate(k: Kit) {
  along(k, gate, 2, (width) => {
    const n = 8,
      step = (width - 0.13) / n
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * step
      k.box(x, 0.87, 0, step - 0.005, 1.62, 0.058, i % 2 ? 'matte:#243b50' : 'matte:#2b4359')
    }
    for (const y of [0.29, 1.42]) {
      k.box(0, y, -0.046, width - 0.14, 0.095, 0.04, 'matte:#23374b')
      k.box(-width / 2 + 0.2, y, 0.034, 0.35, 0.045, 0.013, 'metal:#45443e')
    }
    k.box(width / 2 - 0.14, 1.14, 0.039, 0.2, 0.05, 0.02, 'metal:#45443e')
  })
}

function clippedTree(k: Kit) {
  const [x, z] = tree
  const { core, tints, light = 1 } = foliage('#617b38')
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(1.1, 6), () => {
      const bark = 'matte:#655443'
      k.cyl(0, 1.05, 0, 0.084, 0.132, 2.44, bark, 8)
      k.cyl(0, 2.96, 0, 1.5, 1.36, 1.58, core, 4, 0, Math.PI / 4)
      for (let side = 0; side < 4; side++) {
        const a = (side * Math.PI) / 2,
          c = Math.cos(a),
          s = Math.sin(a)
        k.rod(0, 1.86, 0, 0.54 * c, 2.38, 0.54 * s, 0.046, bark, 6)
        for (let i = 0; i < 18; i++) {
          const along = ((i % 6) - 2.5) * 0.32 + 0.062 * Math.sin(13 * i + side)
          const y = 2.25 + Math.floor(i / 6) * 0.47 + 0.07 * Math.cos(8 * i + side)
          leafCard(
            k,
            (across, up) => {
              const out = 0.96 + 0.18 * up,
                u = along + 0.19 * across
              return [c * out - s * u, y + 0.42 * up, s * out + c * u]
            },
            tints[(i + side) % 4],
            [0.59 * light, light]
          )
        }
      }
    })
  )
}

export default {
  *paint(k) {
    // The splayed end slips 8 cm under the asphalt walk of w23911368.
    // A single strip serves the courtyard. Retain both tiled entrances.
    pave(
      k,
      [
        at(-3.12, -30.16),
        at(-6.62, -30.57),
        at(-6.67, -21.89),
        at(-6.67, -4.75),
        at(-3.22, -5.25),
        at(-3.22, -21.56),
      ],
      -0.022,
      'aggregate:#c9ba99'
    )
    // Narrow gravel margins against the gable walls.
    const gravel = 'aggregate:#ab9f87'
    pave(k, [at(-3.22, -21.56), at(-2.62, -21.56), at(-2.75, -13.36), at(-3.22, -13.36)], -0.022, gravel)
    pave(k, [at(-6.67, -21.89), at(-6.98, -21.89), at(-7.03, -12.68), at(-6.67, -12.68)], -0.022, gravel)
    yield
    // Turn in front of the lower range. The short arm passes under
    // the end of the 1 m gravel path leading to the existing door.
    pave(
      k,
      [
        at(-12.42, -4.75),
        at(-12.42, 11.98),
        at(0.02, 12.04),
        at(0.02, -3.79),
        at(1.65, -3.79),
        at(1.65, -5.25),
        at(-3.22, -5.25),
        at(-6.67, -4.75),
      ],
      -0.022,
      'aggregate:#b5aa96'
    )
    yield
    for (const line of fences) {
      boardFence(k, line, 1.78)
      yield
    }
    sideGate(k)
    clippedTree(k)
    yield
    for (const [u, v, h, tint] of shrubs) {
      shrub(k, ...at(u, v), h, tint)
      yield
    }
  },
} satisfies Place
