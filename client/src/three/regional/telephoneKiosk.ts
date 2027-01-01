import type { Kit } from '../kit'

/** The red telephone kiosk of the 1936 pattern, door towards the street. */
export function telephone(k: Kit, use: 'telephone' | 'defibrillator' = 'telephone') {
  const red = use === 'defibrillator' ? 'enamel:#d7393d' : 'enamel:#b3211c'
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
  if (use === 'defibrillator') return defibrillator(k, red)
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

// The Fen Ditton K6 has a blank panel on the side and a green label
// over its door. The yellow cabinet is visible through the margin glass.
// https://www.geograph.org.uk/photo/7350786
function defibrillator(k: Kit, red: string) {
  const gold = 'metal:#c5a061'
  const dark = 'metal:#403b32'
  k.box(0, 0.049, 0, 0.956, 0.137, 0.956, dark)
  // The cabinet sits to the right of the opening. Keep the door glass clear.
  k.box(0, 1.159, -0.39, 0.731, 1.816, 0.024, '#a1988b')
  k.at(0.379, -0.073, 0.106, -Math.PI / 2, () => {
    k.box(0, 1.494, 0.015, 0.571, 0.743, 0.085, dark)
    k.box(0, 1.542, 0.14, 0.457, 0.517, 0.186, '#e2aa23')
    k.box(-0.132, 1.505, 0.241, 0.082, 0.213, 0.026, '#686553')
    k.box(0.079, 1.518, 0.239, 0.194, 0.162, 0.028, '#cec279')
  })
  k.box(0.074, 0.697, 0.389, 0.139, 0.172, 0.006, '#d6cdb8')
  k.box(-0.306, 1.321, 0.462, 0.02, 0.116, 0.04, 'metal:#a7a499')
  for (const y of [1.259, 1.383]) k.box(-0.306, y, 0.449, 0.022, 0.019, 0.078, 'metal:#a7a499')
  k.box(0, 2.269, 0, 0.951, 0.253, 0.951, red)
  k.box(0, 2.197, 0, 0.966, 0.019, 0.966, red)

  // The low dome springs from a curved cornice on each face.
  const lip = (x: number) => 2.403 + 0.176 * (1 - (x / 0.476) ** 2)
  for (let side = 0; side < 4; side++)
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      const z = 0.476
      for (let j = 0; j < 8; j++) {
        const a = (j - 4) * 0.119,
          b = a + 0.119
        k.tri([a, 2.395, z], [b, 2.395, z], [b, lip(b), z], red)
        k.tri([a, 2.395, z], [b, lip(b), z], [a, lip(a), z], red)
        k.tri([a, lip(a), z], [b, lip(b), z], [0, 2.663, 0], red)
        k.rod(a, lip(a), z, b, lip(b), z, 0.016, red, 4)
      }
      k.box(0, 2.339, 0.48, 0.739, 0.171, 0.013, 'enamel:#8b2221')
      k.box(0, 2.339, 0.486, 0.706, 0.138, 0.009, '#ebe3d4')
      if (side === 0)
        k.sign(0, 2.339, 0.495, 0.668, 0.113, 'DEFIBRILLATOR', '#ebe3d4', '#348e71', 0, {
          border: false,
          height: 0.758,
          pixelsPerMetre: 541,
        })
      k.box(0, 2.463, 0.489, 0.083, 0.021, 0.018, gold)
      for (let j = -1; j <= 1; j++) {
        k.rod(j * 0.026, 2.471, 0.489, j * 0.046, 2.509, 0.489, 0.008, gold, 4)
        k.rod(j * 0.046, 2.509, 0.489, 0, 2.498, 0.489, 0.006, gold, 4)
      }
      k.box(0, 2.523, 0.488, 0.009, 0.045, 0.013, gold)
      k.box(0, 2.534, 0.488, 0.028, 0.009, 0.013, gold)
    })
}
