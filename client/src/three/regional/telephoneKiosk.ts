import type { Kit } from '../kit'

const red = 'enamel:#b3211c'

/** The red telephone kiosk of the 1936 pattern, door towards the street. */
export function telephone(k: Kit) {
  const [w, h] = [0.92, 2.12]
  k.box(0, 0.08, 0, w + 0.02, 0.2, w + 0.02, 'enamel:#8f1d1a')
  for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(s * 0.41, h / 2 + 0.08, t * 0.41, 0.1, h, 0.1, red)
  for (let side = 0; side < 4; side++)
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      const z = 0.42
      if (side === 2) {
        k.box(0, h / 2 + 0.1, z, 0.74, h - 0.1, 0.03, red)
        return
      }
      k.box(0, 1.2, z - 0.02, 0.74, 1.78, 0.012, 'plateGlass:#b7c4c6')
      k.box(0, 0.26, z, 0.74, 0.2, 0.04, red)
      k.box(0, 2.1, z, 0.74, 0.08, 0.04, red)
      for (const u of [-0.22, 0.22]) k.box(u, 1.2, z, 0.022, 1.74, 0.034, red)
      for (let i = 1; i < 8; i++) k.box(0, 0.35 + i * 0.218, z, 0.74, 0.022, 0.034, red)
      for (const u of [-0.35, 0.35]) k.box(u, 1.2, z, 0.05, 1.78, 0.045, red)
    })
  k.box(0, 1.3, -0.33, 0.5, 0.8, 0.12, '#2b2d2f')
  k.box(0, h + 0.2, 0, w + 0.03, 0.26, w + 0.03, red)
  for (let side = 0; side < 4; side++)
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      k.box(0, h + 0.2, 0.478, 0.66, 0.15, 0.012, '#ece6d4')
      k.sign(0, h + 0.2, 0.486, 0.62, 0.12, 'TELEPHONE', '#ece6d4', '#1c1c1c', 0, {
        border: false,
        height: 0.8,
        font: 'Georgia, serif',
        pixelsPerMetre: 500,
      })
    })
  // Shallow dome in three steps.
  k.box(0, h + 0.36, 0, w + 0.08, 0.06, w + 0.08, red)
  k.cyl(0, h + 0.44, 0, 0.5, 0.63, 0.1, red, 4, 0, Math.PI / 4)
  k.cyl(0, h + 0.52, 0, 0.26, 0.5, 0.07, red, 4, 0, Math.PI / 4)
}
