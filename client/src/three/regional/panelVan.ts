import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import type { P3 } from './placeParts'

/** Local +X faces forwards. The body stays rigid while each tyre sits on the surveyed surface. */
export function panelVan(k: Kit, [x, z]: Vec2, yaw: number, surfaceOffset: number, paint = '#dededa') {
  const level = k.ground(x, z)
  rigid(k, level, () => k.at(x, surfaceOffset, z, yaw, () => bodywork(k, level, paint)))
}

function bodywork(k: Kit, level: number, body: string) {
  const trim = '#272b30'
  const pane = '#42565c'
  // One continuous skin. Darken the sill, and let the glass pick up more sky near the roof.
  function panel(a: P3, b: P3, c: P3, d: P3, paint: string, bottom = 1, top = 1) {
    k.tri(a, b, c, paint, undefined, [bottom, bottom, top])
    k.tri(a, c, d, paint, undefined, [bottom, top, top])
  }
  const section = (y: number, x: number, width: number) => ({
    nose: (s: number): P3 => [x, y, s * (width - 0.1)],
    shoulder: (s: number): P3 => [x - 0.14, y, s * width],
    back: (s: number): P3 => [-2.35, y, s * width],
  })
  type Section = ReturnType<typeof section>
  function band(a: Section, b: Section, front: string, lower = 1) {
    panel(a.nose(1), a.nose(-1), b.nose(-1), b.nose(1), front, front === pane ? 0.22 : lower)
    panel(a.back(-1), a.back(1), b.back(1), b.back(-1), body, lower)
    for (const s of [-1, 1]) {
      const [lo, hi] = s > 0 ? [a, b] : [b, a]
      panel(lo.shoulder(s), lo.nose(s), hi.nose(s), hi.shoulder(s), front === pane ? body : front)
      panel(lo.back(s), lo.shoulder(s), hi.shoulder(s), hi.back(s), body, s > 0 ? lower : 1, s > 0 ? 1 : lower)
    }
  }
  const sill = section(0.29, 2.32, 0.856)
  const bumper = section(0.68, 2.39, 0.89)
  const bonnet = section(1.03, 2.34, 0.92)
  const cowl = section(1.23, 1.77, 0.92)
  const brow = section(1.9, 1.18, 0.84)
  const roof = section(1.96, 1.11, 0.8)
  band(sill, bumper, trim, 0.45)
  band(bumper, bonnet, body, 0.73)
  band(bonnet, cowl, body)
  band(cowl, brow, pane)
  band(brow, roof, body)
  panel(roof.back(1), roof.shoulder(1), roof.shoulder(-1), roof.back(-1), body)
  panel(roof.shoulder(1), roof.nose(1), roof.nose(-1), roof.shoulder(-1), body)
  panel(sill.back(-1), sill.shoulder(-1), sill.shoulder(1), sill.back(1), trim)
  panel(sill.shoulder(-1), sill.nose(-1), sill.nose(1), sill.shoulder(1), trim)
  // The lips of the grille follow the rake of the nose.
  panel([2.4, 0.67, 0.4], [2.4, 0.67, -0.4], [2.35, 1.03, -0.485], [2.35, 1.03, 0.485], '#14181b')
  for (const y of [0.75, 0.845, 0.94]) k.box(2.412 - 0.14 * (y - 0.67), y, 0, 0.02, 0.02, y, '#696f72')
  k.box(2.394, 0.577, 0, 0.03, 0.118, 0.51, '#d6d6cb')
  k.box(2.36, 0.402, 0, 0.05, 0.09, 0.94, '#12151a')
  for (const s of [-1, 1]) {
    // Headlamp surround, silver lens and the narrow wiper at the base of the screen.
    const light = (x: number, y: number, h: number, w: number, tint: string) => {
      const z = 0.656 * s
      panel(
        [x, y, z + w],
        [x, y, z - w],
        [x - 0.14 * h, y + h, z - w],
        [x - 0.14 * h, y + h, z + w],
        tint,
        0.45
      )
    }
    light(2.387, 0.773, 0.24, 0.157, '#303840')
    light(2.386, 0.835, 0.139, 0.13, '#b7c9d3')
    k.rod(1.779, 1.241, 0.04 * s, 1.754, 1.27, 0.69 * s, 0.014, trim, 4)
    const side = (x: number, y: number): P3 => [x, y, s * (0.927 - 0.119 * (y - 1.23))]
    const a = side(0.54, 1.26),
      b = side(1.554, 1.26),
      c = side(1.003, 1.855),
      d = side(0.54, 1.855)
    if (s > 0) panel(a, b, c, d, pane, 0.35)
    else panel(b, a, d, c, pane, 0.35)
    k.box(1.31, 1.32, s * 0.938, 0.185, 0.143, 0.098, trim)
    k.box(-0.51, 0.655, s * 0.895, 3.48, 0.069, 0.028, '#404142')
    for (const x of [0.682, 0.24]) k.box(x, 1.068, s * 0.924, 0.172, 0.038, 0.025, '#373b3c')
    k.rod(0.462, 0.37, s * 0.869, 0.462, 1.23, s * 0.927, 0.009, '#797d7c', 4)
    k.rod(...side(0.462, 1.23), ...side(0.462, 1.89), 0.009, '#797d7c', 4)
    for (const x of [-1.6, 1.55]) {
      const hub = 0.33 + k.ground(x, s * 0.84) - level
      k.cyl(x, hub, s * 0.84, 0.33, 0.33, 0.22, '#222426', 12, Math.PI / 2)
      k.cyl(x, hub, s * 0.955, 0.19, 0.19, 0.02, '#979ea0', 10, Math.PI / 2)
      k.cyl(x, hub, s * 0.967, 0.109, 0.109, 0.011, '#535b60', 8, Math.PI / 2)
    }
    k.box(-2.36, 1, s * 0.8, 0.03, 0.4, 0.14, '#8d2926')
    k.box(-2.36, 1.55, s * 0.43, 0.02, 0.5, 0.62, pane)
  }
  k.box(-2.366, 0.8, 0, 0.025, 0.118, 0.51, '#d7b636')
}
