import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { atHome } from '../atHome'
import { coat, dim, face, panel, type Point } from '../homeFinish'
import { casement, onFacet, paintHead } from '../homeFronts'
import { frontBays, roofHeight } from '../homePlan'
import type { Place } from '../placePainters'

// What the house kit cannot say about Westcott Terrace, 11 to 25 De Freville
// Avenue: the third storey over the corner bay of 11 with its eight-sided slate
// roof, the red hip beside it, red arches over the attic windows, and the iron rail
// on the bay of 23. Seen in estate agents' pictures of 13, listed on 31 March 2026
// (https://www.rightmove.co.uk/properties/173937854), and of 21, listed on
// 19 August 2026 (https://www.rightmove.co.uk/properties/172781135). The
// Environment Agency survey of 11 December 2019 has the tip of the roof near
// 10.7 m. Other sizes are read off the pictures. The rest is in w513368397.ts.
const white = '#f1efe8',
  slate = coat('slate:#5d6069'),
  hung = coat('tile:#62656a'),
  red = coat('brick:#8f4a38'),
  iron = '#26282a'

/** Eight corners round a centre, from half the width across the flats. */
const octagon = (u: number, out: number, half: number) =>
  Array.from({ length: 8 }, (_, i): Vec2 => {
    const t = Math.PI * (9 / 8 - i / 4),
      r = half / Math.cos(Math.PI / 8)
    return [u + r * Math.cos(t), out + r * Math.sin(t)]
  })

function turret(k: Kit) {
  atHome(k, 'w161580420', (plan) => {
    const u = frontBays(plan)[0].centre,
      out = -0.42,
      half = 1.24
    const [foot, sill, head, eaves, tip] = [6.42, 6.98, 8.42, 8.58, 10.55]
    const ring = octagon(u, out, half)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % 8]
      onFacet(k, a, b, (l) => {
        // The sides over the main roof are hung with slates.
        const open = (a[1] + b[1]) / 2 > out - 0.1
        panel(k, 0, l, foot, open ? sill : eaves, 0, hung, a[0])
        if (!open) return
        casement(k, l / 2, sill, l - 0.09, head - sill, -0.07, 2, 'top', white)
        k.box(l / 2, sill - 0.025, 0.025, l + 0.04, 0.055, 0.14, white)
        k.box(l / 2, (head + eaves) / 2, -0.02, l, eaves - head + 0.02, 0.07, white)
        k.box(0, (sill + head) / 2, -0.035, 0.1, head - sill, 0.1, white)
        k.box(l, (sill + head) / 2, -0.035, 0.1, head - sill, 0.1, white)
      })
    })
    const edge = octagon(u, out, half + 0.3)
    const top: Point = [u, tip, out]
    const at = ([x, y]: Vec2, h: number): Point => [x, h, y]
    edge.forEach((a, i) => {
      const b = edge[(i + 1) % 8]
      const l = Math.hypot(b[0] - a[0], b[1] - a[1])
      face(k, [at(a, eaves), at(b, eaves), top], slate, [
        [0, 0],
        [l, 0],
        [l / 2, Math.hypot(half + 0.3, tip - eaves)],
      ])
      onFacet(k, a, b, (w) => k.box(w / 2, eaves - 0.03, -0.01, w + 0.05, 0.12, 0.09, iron))
      // Boards under the eaves.
      k.tri(at(ring[i], eaves - 0.07), at(a, eaves - 0.07), at(b, eaves - 0.07), dim(white, 0.8))
      k.tri(
        at(ring[i], eaves - 0.07),
        at(b, eaves - 0.07),
        at(ring[(i + 1) % 8], eaves - 0.07),
        dim(white, 0.8)
      )
      k.rod(...at(a, eaves + 0.02), ...top, 0.035, '#50535b', 4)
    })
    // Lead cap and a wrought iron vane.
    k.cyl(u, tip + 0.02, out, 0.03, 0.11, 0.24, '#6e7276', 8)
    k.rod(u, tip, out, u, tip + 0.95, out, 0.014, iron, 5)
    for (const [dx, dz] of [
      [0.2, 0],
      [0, 0.2],
    ])
      k.rod(u - dx, tip + 0.46, out - dz, u + dx, tip + 0.46, out + dz, 0.011, iron, 4)
    k.box(u + 0.09, tip + 0.76, out, 0.3, 0.1, 0.012, iron)
  })
}

/** Red hip of the forward half of 11, with its own pipe beside that of the pair. */
const hip = (k: Kit) =>
  atHome(k, 'w161580420', (plan) => {
    const [from, to] = [1.12, 2.5],
      steps = 4
    const at = (i: number): Point => {
      const t = i / steps,
        v = -0.24 + t * (plan.options.ridgeAt! + 0.24)
      return [from + t * (to - from), roofHeight(plan.main.planes, [from, v]) + 0.05, -v]
    }
    for (let i = 0; i < steps; i++) k.rod(...at(i), ...at(i + 1), 0.085, '#9a4f3c', 6)
    k.rod(from + 0.3, 0.1, 0.07, from + 0.3, plan.eaves - 0.2, 0.07, 0.036, '#26282a', 6)
  })

/** Arch of red brick over the attic window of a gable. */
const arch = (k: Kit, id: string) =>
  atHome(k, id, ({ eaves, options: { gables = [] }, side, wide }) => {
    const [{ at = 0.5, window }] = gables
    const [w, , high = 1, sill = 0.5] = window!
    const u = side > 0 ? wide * (1 - at) : wide * at
    k.at(0, 0, 0.006, 0, () =>
      paintHead(k, u - w / 2 - 0.16, u + w / 2 + 0.16, eaves + sill + high + 0.03, red, true, u)
    )
  })

/** Low iron rail along the roof of the bay. */
const rail = (k: Kit, id: string) =>
  atHome(k, id, (plan) => {
    const [{ centre, out }] = frontBays(plan)
    const [y, z, half] = [plan.eaves - 0.2, out * 0.4, 0.72]
    const line: Vec2[] = [
      [centre - half, 0.02],
      [centre - half, z],
      [centre + half, z],
      [centre + half, 0.02],
    ]
    for (let i = 1; i < line.length; i++)
      onFacet(k, line[i - 1], line[i], (l) => {
        for (const h of [0.05, 0.36]) k.box(l / 2, y + h, 0, l, 0.026, 0.026, iron)
        const n = Math.max(1, Math.round(l / 0.16))
        for (let j = 0; j <= n; j++) k.box((j * l) / n, y + 0.19, 0, 0.014, 0.38, 0.014, iron)
      })
  })

const westcott: Place = {
  *paint(k) {
    turret(k)
    hip(k)
    yield
    for (const id of ['w430319350', 'w430319396', 'w430319403']) arch(k, id)
    rail(k, 'w430319396')
  },
}
export default westcott
