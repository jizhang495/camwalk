import type { Kit } from '../kit'
import { panel } from './westCambridgeLabs'

const ebony = 'metal:#253036'
const aluminium = 'metal:#c7c8c6'

// Horizontal ribbons on the older laboratories. Project jambs and heads
// from the glass. A pair of panels between each mullion lets the dark
// hopper read separately without instancing a second frame.
export function stripLights(
  k: Kit,
  w: number,
  base: number,
  high: number,
  pitch: number,
  frame: string,
  glass: string
) {
  const width = w - 0.42
  const count = Math.max(1, Math.round(width / pitch))
  const y = base + high / 2
  panel(k, 0, y, 0.023, width, high, ebony)
  panel(k, 0, y - 0.16, 0.039, width - 0.1, high - 0.46, glass)
  panel(k, 0, base + high - 0.19, 0.037, width - 0.1, 0.27, 'glass:#42555d')
  for (let i = 0; i <= count; i++) k.box(width * (i / count - 0.5), y, 0.056, 0.065, high, 0.107, frame)
  k.box(0, base, 0.081, width + 0.12, 0.094, 0.185, frame)
  k.box(0, base + high, 0.133, width + 0.1, 0.097, 0.277, frame)
}

// AccessAble surveys record paired leaves at Needham and a revolving
// entrance with a separate automatic door at the two engineering buildings.
// Keep the lobby within the solid footprint, with just the metalwork forward.
export function laboratoryEntry(k: Kit, x: number, revolving: boolean) {
  k.at(x, 0, 0.14, 0, () => {
    k.box(0, 1.56, 0, 6.28, 3.12, 0.18, ebony)
    k.box(0, 3.2, 0.71, 6.66, 0.18, 1.65, aluminium)
    for (const side of [-1, 1]) {
      k.box(side * 3.02, 1.57, 0.105, 0.14, 3.14, 0.21, aluminium)
      panel(k, side * 2.03, 1.2, 0.117, 1.63, 2.33, 'glass:#48646b')
      k.box(side * 1.4, 1.19, 0.183, 0.052, 2.37, 0.068, aluminium)
      k.box(side * 1.62, 1.12, 0.211, 0.046, 0.53, 0.055, aluminium)
      k.box(side * 2.02, 1.37, 0.141, 1.55, 0.044, 0.029, aluminium)
    }
    panel(k, 0, 2.74, 0.109, 5.85, 0.52, 'glass:#5a727c')
    if (revolving) {
      // Faceted front of the drum with a narrow steel cornice.
      for (let i = -2; i <= 2; i++) {
        const t = i * 0.37
        k.at(1.4 * Math.sin(t), 0, 0.1 + 0.62 * (Math.cos(t) - 0.59), t * 0.52, () => {
          k.box(0, 1.22, 0, 0.52, 2.44, 0.038, 'glass:#324951')
          k.box(0, 2.38, 0.028, 0.55, 0.17, 0.11, aluminium)
          k.box(-0.237, 1.12, 0.043, 0.03, 2.24, 0.04, ebony)
        })
      }
    } else {
      for (const s of [-1, 1]) {
        panel(k, 0.525 * s, 1.2, 0.127, 0.96, 2.27, 'glass:#394f5a')
        k.box(0.12 * s, 1.08, 0.191, 0.038, 0.58, 0.049, aluminium)
      }
    }
    k.box(0, 2.43, 0.125, 5.97, 0.072, 0.13, aluminium)
    k.box(0, 0.052, 0.173, 6.06, 0.095, 0.24, aluminium)
  })
}
