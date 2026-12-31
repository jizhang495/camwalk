import type { Place } from '../placePainters'
import { gardenWall, pave, shrub } from '../placeParts'
import garden, { planting } from './plans/bartonFlats'

export default {
  *paint(k) {
    // Low brick returns. The raised pavement is outside these gardens.
    for (const [name, line, depth, h] of garden.walls) {
      const material =
        name === 'college' ? 'stock:#e3d2b8' : name === 'court' ? 'brick:#a58473' : 'render:#efebe3'
      gardenWall(k, line, h - 0.06, material, name === 'court' ? 'brick:#8d6e5d' : 'stone:#c6bcab', depth)
      yield
    }
    // Front walk at Maitland House with a short branch for each recessed pair
    // of doors. The other route leads round the corner to Cherwell Court.
    const path = 'asphalt:#b4a398'
    pave(
      k,
      [
        [-523.68, 835.41],
        [-521.71, 835.61],
        [-522.13, 839.84],
        [-524.16, 839.62],
      ],
      0.013,
      path
    )
    pave(
      k,
      [
        [-532.46, 838.77],
        [-498.01, 842.35],
        [-498.14, 843.82],
        [-532.59, 840.22],
      ],
      0.014,
      path
    )
    pave(
      k,
      [
        [-523.83, 841.13],
        [-520.39, 841.49],
        [-519.82, 844.83],
        [-519.92, 846.91],
        [-522.26, 846.62],
      ],
      0.014,
      path
    )
    pave(
      k,
      [
        [-509.19, 842.65],
        [-505.79, 843],
        [-508.31, 848.62],
        [-510.49, 848.32],
        [-510.37, 846.54],
      ],
      0.014,
      path
    )
    pave(
      k,
      [
        [-543.07, 848.27],
        [-543.24, 849.92],
        [-555.52, 848.62],
        [-555.28, 846.33],
        [-553.43, 846.53],
        [-553.49, 847.16],
      ],
      0.013,
      path
    )
    pave(
      k,
      [
        [-555.52, 848.62],
        [-554.04, 848.78],
        [-554.68, 855.61],
        [-557.05, 855.38],
        [-556.87, 853.96],
        [-555.97, 854.05],
      ],
      0.013,
      path
    )
    for (const plant of planting) {
      shrub(k, ...plant)
      yield
    }
  },
} satisfies Place
