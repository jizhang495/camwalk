import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { entrance, exitDoor, hall, pipe, shutter, windowBay } from './coldhamsTrade'

// Rene Court. The museum is on the east of the short drive. Its mapped
// position n12673949098 puts the doors about 13.7 m along the west elevation.
// https://www.computinghistory.org.uk/pages/37731/How-To-Find-Us/
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/the-centre-for-computing-history
const yellow = 'enamel:#d9b034',
  iron = 'metal:#353b3c',
  trim = 'metal:#b1b7b8'
const blue = '#135594'

// Blue display surface, cream console and an early portable with a
// small monitor between drive bays. Generic exhibits, positions estimated.
function exhibition(k: Kit, w: number) {
  k.box(0, 0.211, -0.329, w - 0.015, 0.422, 0.349, blue)
  k.box(0, 0.445, -0.319, w - 0.04, 0.046, 0.412, '#3d97bb')
  for (const side of [-1, 1]) {
    const x = 0.25 * side * w
    const casework = side < 0 ? '#4c535f' : '#e3d2ad'
    k.box(x, 0.665, -0.377, 0.659, 0.392, 0.307, casework)
    k.box(x, 0.681, -0.208, side < 0 ? 0.25 : 0.474, 0.278, 0.04, '#17272a')
    k.box(x, 0.682, -0.181, side < 0 ? 0.194 : 0.421, 0.229, 0.02, 'glass:#263e40')
    if (side < 0) {
      for (const offset of [-0.213, 0.213]) {
        k.box(x + offset, 0.674, -0.21, 0.146, 0.173, 0.047, '#1c2028')
        k.box(x + offset, 0.707, -0.172, 0.108, 0.019, 0.044, '#9ea09a')
      }
    }
    k.box(x, 0.479, -0.193, 0.657, 0.049, 0.173, casework)
    for (const z of [-0.223, -0.187, -0.151]) k.box(x, 0.511, z, 0.493, 0.016, 0.024, '#383637')
  }
}

function entrancePanel(k: Kit) {
  k.box(13.7, 3.22, 0.117, 9.55, 1.22, 0.159, blue)
  k.sign(12.07, 3.23, 0.207, 5.98, 0.812, 'centre for computing history', 'transparent', '#ffffff', 0, {
    font: 'Arial,sans-serif',
    height: 0.696,
    border: false,
  })
  k.sign(16.81, 3.25, 0.208, 2.87, 0.55, 'Hello, World_', 'transparent', '#f6f4e9', 0, {
    font: 'monospace',
    height: 0.718,
    border: false,
  })
  for (const [j, colour] of ['#e19132', '#8cb74c', '#8ccccd'].entries())
    k.box(16.1 + j * 0.304, 2.886, 0.21, 0.266, 0.066, 0.056, colour)

  // Small illustrated notice, kept clear of both opening leaves.
  k.box(15.69, 1.54, 0.043, 1.016, 1.91, 0.086, blue)
  k.box(15.69, 1.83, 0.098, 0.659, 0.396, 0.05, '#e4e7dd')
  for (const s of [-1, 1]) {
    k.box(15.69 + s * 0.155, 1.836, 0.133, 0.104, 0.123, 0.029, '#273345')
    k.box(15.69 + s * 0.333, 1.367, 0.113, 0.117, 0.21, 0.063, yellow)
  }
  k.box(15.69, 1.413, 0.11, 0.472, 0.332, 0.064, yellow)
  for (const y of [0.819, 0.943, 1.067]) k.box(15.69, y, 0.094, 0.636, 0.037, 0.046, '#f6f4e9')
}

export default {
  id: 'w1368472891',
  name: 'The Centre for Computing History',
  view: [2139.2, -433.1, 2149.345, -427.42, 2.42],
  eaves: 4.3,
  roofRise: 3.1,
  wall: 'brick:#ac755d',
  roof: 'metal:#888e87',
  mass(k, site) {
    return hall(
      k,
      site,
      {
        eave: 5,
        section: [
          [0, 4.3],
          [5.63, 4.86],
          [11.38, 4.3],
          [18.31, 7.4],
          [24.78, 4.71],
          [31.41, 7.26],
          [38.4, 4.58],
        ],
        brick: 'brick:#ac755d',
        dado: 2.86,
        cladding: 'metal:#858882',
        flashing: iron,
        roof: 'metal:#888e87',
        rooflights: [3.16, 9, 19.22, 25.01],
      },
      (side, i) => {
        const { w } = side
        if (i === 5) {
          // Thin folded yellow edge of the low entrance range.
          k.box(w / 2, 3.59, 0.059, w - 0.09, 1.26, 0.093, yellow)
          for (let j = 1; j < 69; j++) {
            const u = (j * w) / 69
            if (u < 8.86 || u > 18.59) k.box(u, 3.584, 0.114, 0.044, 1.234, 0.036, '#b88b2d')
          }
          pipe(side, 0.27)
          windowBay(side, 4.34, 4.56, 0.98, 2.46, 4, iron)
          windowBay(side, 10.52, 3.96, 0.692, 2.476, 4, iron, exhibition)
          entrance(side, 13.7, 1.916, trim, true, 2.44)
          entrancePanel(k)
          windowBay(side, 18.22, 3.28, 0.772, 2.476, 3, iron, exhibition)
          windowBay(side, 23.46, 4.54, 0.93, 2.46, 4, iron)
          pipe(side, w - 0.28)
        } else if (i === 4) {
          pipe(side, 0.34)
          windowBay(side, 5.01, 5.56, 1.05, 2.56, 5, iron)
          exitDoor(side, 9.14, iron)
        } else if (i === 2) {
          // The second range starts beyond the notch. No extension
          // across the branch of Rene Court at its north end.
          windowBay(side, 3.98, 3.38, 3.27, 4.02, 3, trim)
          shutter(side, 10.36, 4.71, 3.98, 'metal:#60676a')
          exitDoor(side, 14.2, iron)
          pipe(side, w - 0.38)
        } else if (i === 3) {
          pipe(side, 0.31)
          windowBay(side, 3.27, 2.41, 1.41, 2.45, 2, iron)
        } else if (i === 1) {
          for (const x of [4.47, 15.62, 24.11]) windowBay(side, x, 3.81, 3.26, 4.12, 4, trim)
          pipe(side, 2.01)
          pipe(side, w - 0.42)
        } else if (i === 6) {
          // Keep clear of the facing trade units on the narrow rear lane.
          pipe(side, 0.37)
          windowBay(side, 5.27, 4.62, 1.17, 2.37, 4, iron)
          exitDoor(side, 14.19, iron)
          pipe(side, 24.77)
          windowBay(side, 31.32, 3.91, 3.36, 4.17, 4, trim)
        }
      }
    )
  },
} satisfies BuildingDetail
