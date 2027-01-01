import type { Kit } from '../kit'
import { louvres } from './alliaParts'
import { doors } from './scienceParkNorthParts'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'

const blue = 'metal:#273745',
  clad = 'ribbedMetal:#303742',
  wall = 'render:#ded8cd'
const w = 9.485,
  top = 9.929

// The replacement entrance sits under a projecting frame. Only the
// vestibule and lower stair are visible below the fixed blades.
export function hall(k: Kit) {
  for (const x of [0.241, w - 0.241]) {
    k.box(x, 4.884, -4.971, 0.483, 10.081, 10.009, clad)
    k.box(x, 4.932, 0.016, 0.499, 10.013, 0.244, blue)
  }
  k.box(w / 2, top - 0.189, -4.915, w, 0.378, 10.091, blue)
  k.box(w / 2, 3.069, -0.199, w, 0.493, 0.597, blue)
  louvres(k, 0.509, w - 0.509, 3.424, 8.518, 23, blue)
  for (let i = 1; i < 4; i++) k.box(0.491 + i * 2.122, 5.964, 0.427, 0.074, 5.216, 0.124, charcoal)
  k.at(0.515, 0.112, -0.214, 0, () => {
    glazing(k, w - 1.03, 8.894, 8, clear, charcoal)
    doors(k, w / 2 - 0.515, charcoal)
  })
  k.box(w / 2, 0.013, -2.963, w, 0.215, 5.963, 'flags:#9f9c93')
  k.box(w / 2, 4.418, -5.739, w, 8.871, 0.212, wall)
  k.box(w / 2, 4.051, -3.225, w, 0.264, 5.023, wall)
  k.box(w / 2, 8.886, -3.171, w, 0.212, 5.289, wall)
  k.box(5.892, 1.147, -5.62, 1.756, 2.332, 0.12, blue)
  k.box(6.302, 1.188, -5.492, 0.073, 0.811, 0.119, silver)
  // Carry the lower flight to the side landing behind the entrance screen.
  k.box(0.966, 1.649, -2.341, 1.014, 0.164, 1.287, blue)
  k.rod(4.013, 0.122, -1.761, 1.468, 1.598, -1.761, 0.089, blue, 4)
  for (let i = 0; i < 9; i++) {
    const x = 3.864 - 0.281 * i,
      y = 0.168 + 0.18 * i
    k.box(x, y, -2.341, 0.298, 0.189, 1.287, blue)
    k.box(x, y + 0.102, -2.341, 0.279, 0.041, 1.287, 'stone:#ababaa')
    if (i % 2 === 0) k.cyl(x, y + 0.604, -1.798, 0.024, 0.024, 1.078, silver, 6)
  }
  k.rod(3.864, 1.284, -1.798, 1.616, 2.724, -1.798, 0.036, blue, 7)
  k.rod(1.616, 2.724, -1.798, 0.479, 2.724, -1.798, 0.036, blue, 7)
}
