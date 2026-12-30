import type { Kit } from '../kit'
import type { Plot } from '../regional/fitzroyParts'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { mannequin } from './shopDisplays'

const ivory = '#f3eadb',
  walnut = '#71452f',
  graphite = '#27272a',
  brass = 'metal:#ca9c54',
  nickel = 'metal:#bbc0bc',
  sides = [-1, 1]

// Estimated shop depths, measured from the inside edge of the existing sills.
// Both the recessed leaf and its adjoining cases look into this same room.
function room(
  k: Kit,
  p: Plot,
  [l, r, door, head]: [number, number, number, number],
  depth: number,
  wall: string,
  floor: string,
  furnish: (height: number) => void
) {
  const level = p.grade(door) + 0.05
  k.at((l + r) / 2, level, -0.36, 0, () => {
    lining(k, r - l, head - level, depth, wall, floor)
    furnish(head - level)
  })
}

// 5A. The rear wall of the repair shop has to stop short of the diagonal
// along Burleigh Place. Brass and steel key blanks on a dark pegboard.
export function timpson(k: Kit, p: Plot) {
  room(k, p, [1.9, 4.75, 2.45, 2.78], 3.3, '#d1b58e', '#947d67', () => {
    const wine = '#752331'
    // Service lettering low on the door glass, clear of the handle.
    k.sign(-0.876, 0.562, -0.027, 0.728, 0.271, 'DRY CLEANING', ivory, wine)
    k.box(0, 1.53, -3.22, 2.4, 1.24, 0.08, '#463b37')
    k.sign(0, 2.025, -3.17, 2.39, 0.23, 'KEY CUTTING', wine, ivory)
    for (const y of [1.81, 1.53, 1.25]) {
      k.box(0, y, -3.16, 2.25, 0.02, 0.05, nickel)
      for (let i = 0; i < 12; i++) {
        const x = (i - 5.5) * 0.19,
          metal = i % 4 === 2 ? nickel : brass
        k.cyl(x, y - 0.031, -3.12, 0.043, 0.043, 0.036, metal, 8, Math.PI / 2)
        k.box(x, y - 0.13, -3.121, 0.027, 0.132, 0.02, metal)
        k.box(x + 0.018, y - 0.174, -3.121, 0.035, 0.033, 0.019, metal)
      }
    }
    k.at(0.27, 0, -2.04, 0, () => counter(k, 1.97, wine, '#c89f6a'))
    k.box(-0.29, 1.04, -2.1, 0.5, 0.2, 0.3, graphite)
    k.cyl(-0.29, 1.14, -1.934, 0.084, 0.084, 0.045, nickel, 12, Math.PI / 2)
    // The left wall remains visible through the door. A slim rail of
    // leather belts and buckles stays out of the counter queue.
    k.box(-1.279, 1.917, -1.81, 0.046, 0.044, 1.48, nickel)
    for (const z of [-1.09, -2.53]) k.box(-1.336, 1.917, z, 0.125, 0.045, 0.041, nickel)
    for (let i = 0; i < 8; i++) {
      const z = -1.21 - i * 0.17,
        length = 1.062 + (i % 3) * 0.09
      k.box(-1.28, 1.916 - length / 2, z, 0.026, length, 0.073, [graphite, '#713f2e', '#ae7642'][i % 3])
      k.box(-1.264, 1.793, z, 0.016, 0.076, 0.086, i % 2 ? nickel : brass)
    }
    // Upper shelf of repairs and a lower row of polish tins and brushes.
    for (const x of [-0.18, 1.23]) k.box(x, 0.58, -0.29, 0.043, 1.16, 0.35, walnut)
    for (const y of [0.62, 1.14]) {
      k.box(0.525, y, -0.29, 1.42, 0.04, 0.35, '#c89f6a')
      for (const [i, colour] of ['#693624', graphite, '#b9703c'].entries()) {
        const x = 0.06 + i * 0.46
        if (y > 1) {
          k.box(x, y + 0.036, -0.28, 0.303, 0.032, 0.127, '#362a24')
          k.box(x - 0.054, y + 0.092, -0.28, 0.193, 0.092, 0.132, colour)
          k.ball(x + 0.073, y + 0.082, -0.28, 0.087, 0.045, 0.067, colour)
          k.box(x - 0.092, y + 0.159, -0.28, 0.126, i === 1 ? 0.23 : 0.111, 0.134, colour)
          k.box(x - 0.007, y + 0.152, -0.28, 0.093, 0.054, 0.13, colour, 0, 0, -0.498)
          k.box(x - 0.103, y + (i === 1 ? 0.277 : 0.219), -0.28, 0.073, 0.009, 0.091, '#331f18')
        } else {
          for (let j = 0; j < i + 2; j++) {
            const v = y + 0.047 + j * 0.057
            k.cyl(x - 0.094, v, -0.273, 0.068, 0.068, 0.054, colour, 8)
            k.cyl(x - 0.094, v + 0.023, -0.273, 0.071, 0.071, 0.012, brass, 8)
          }
          k.box(x + 0.089, y + 0.049, -0.28, 0.144, 0.058, 0.121, '#3e2d23')
          k.box(x + 0.089, y + 0.094, -0.28, 0.155, 0.032, 0.129, '#c89f6a')
        }
        k.box(x, y, -0.108, 0.102, 0.052, 0.009, ivory)
      }
    }
  })
}

// 6A. A single room behind the brick pier separating door and window.
export function moscarelli(k: Kit, p: Plot) {
  room(k, p, [5.2, 9.85, 5.72, 2.85], 4.85, '#ecdaba', '#bc926d', (h) => {
    const sage = '#426251'
    k.box(-1.025, h / 2, -0.15, 0.5, h, 0.04, '#ecdaba')
    k.at(-0.78, 0, -3.52, 0, () => counter(k, 2.68, sage, '#eed8b5'))
    k.sign(-0.69, 1.99, -4.795, 2.39, 0.41, 'Moscarelli', sage, ivory)
    // Shelves of coffee above a sage dado. Leave the tables
    // clear of the case so the two halves read as one room from the door.
    k.box(2.267, 0.477, -2.408, 0.034, 0.954, 4.715, sage)
    k.box(2.24, 0.955, -2.408, 0.076, 0.052, 4.715, walnut)
    for (const z of [-0.96, -2.94]) {
      k.box(1.59, h - 0.264, z, 0.014, 0.528, 0.014, graphite)
      k.cyl(1.59, h - 0.55, z, 0.055, 0.055, 0.093, brass, 8)
      k.ball(1.59, h - 0.704, z, 0.139, 0.142, 0.139, 'light:#ffebc5')
      k.box(2.167, 1.41, z, 0.23, 0.042, 1.24, walnut)
      for (let i = 0; i < 6; i++) {
        const v = z + (i - 2.5) * 0.193,
          colour = i < 2 ? '#ad5533' : i < 4 ? '#d1aa7e' : sage
        k.box(2.145, 1.568, v, 0.122, 0.274, 0.166, colour)
        k.box(2.078, 1.576, v, 0.014, 0.096, 0.112, ivory)
        k.box(2.149, 1.706, v, 0.066, 0.024, 0.176, walnut)
      }
    }
    // A tall menu faces the door over the espresso counter.
    k.box(-2.258, 1.61, -1.67, 0.046, 1.167, 1.34, walnut)
    k.at(-2.224, 1.61, -1.67, Math.PI / 2, () => {
      k.box(0, 0, 0, 1.259, 1.086, 0.03, '#233732')
      k.sign(0, 0.292, 0.024, 1.03, 0.245, 'Caffè', 'transparent', ivory, 0, { border: false })
      for (let i = 0; i < 4; i++) {
        const y = 0.032 - i * 0.125
        k.box(-0.217, y, 0.021, 0.402 + 0.046 * (i % 3), 0.02, 0.01, ivory)
        k.box(0.381, y, 0.021, 0.14, 0.022, 0.01, '#deaf6d')
      }
    })
    // Espresso machine, portafilters and cup stacks.
    k.box(-1.42, 1.15, -3.59, 0.69, 0.42, 0.39, nickel)
    k.box(-1.42, 1.105, -3.386, 0.56, 0.235, 0.034, graphite)
    for (const x of [-1.6, -1.31]) {
      k.box(x, 1.19, -3.292, 0.035, 0.034, 0.176, graphite)
      k.cyl(x, 1.459, -3.49, 0.065, 0.05, 0.198, ivory, 8)
    }
    for (const z of [-0.96, -2.94]) k.at(1.59, 0, z, Math.PI / 2, () => bistro(k, walnut, sage))
    // Illuminated pastry stand. Low trays of filled focaccia beneath rolls.
    k.box(0.13, 0.346, -0.49, 1.47, 0.692, 0.67, sage)
    for (const x of [-0.576, 0.836]) k.box(x, 1.02, -0.5, 0.03, 0.66, 0.57, brass)
    k.box(0.13, 1.348, -0.5, 1.49, 0.046, 0.62, walnut)
    k.box(0.13, 1.317, -0.26, 1.33, 0.015, 0.041, 'light:#ffefcd')
    for (const y of [0.705, 1.013]) {
      k.box(0.13, y, -0.49, 1.37, 0.028, 0.56, ivory)
      for (let i = 0; i < 4; i++) {
        const x = -0.36 + 0.325 * i
        k.box(x, y + 0.039, -0.229, 0.131, 0.063, 0.014, '#423b32', -0.19)
        k.box(x, y + 0.041, -0.22, 0.092, 0.012, 0.006, ivory, -0.19)
        if (y < 1) {
          k.box(x, y + 0.076, -0.43, 0.238, 0.124, 0.22, '#ca8746')
          k.box(x, y + 0.066, -0.43, 0.258, 0.03, 0.24, i % 2 ? '#54732d' : '#a8392f')
          k.box(x, y + 0.091, -0.43, 0.244, 0.021, 0.234, '#f2cf92', 0, i * 0.03)
        } else if (i % 2) {
          k.cyl(x, y + 0.067, -0.43, 0.089, 0.059, 0.106, walnut, 8)
          k.ball(x, y + 0.124, -0.43, 0.096, 0.062, 0.093, '#bc733a')
        } else {
          k.ball(x, y + 0.067, -0.43, 0.132, 0.057, 0.08, '#ce873e')
          k.ball(x, y + 0.087, -0.43, 0.069, 0.065, 0.09, '#e9aa55')
        }
      }
    }
    k.box(0.13, 1.015, -0.195, 1.447, 0.62, 0.008, 'plateGlass:#c5d8d5')
    // The coffee grinder sits near the post where both street views catch it.
    k.box(0.602, 1.492, -0.5, 0.199, 0.242, 0.227, graphite)
    k.cyl(0.602, 1.728, -0.5, 0.121, 0.076, 0.23, '#6a412c', 10)
    k.cyl(0.602, 1.852, -0.5, 0.126, 0.126, 0.018, graphite, 10)
    k.cyl(0.602, 1.447, -0.353, 0.047, 0.047, 0.071, nickel, 10, Math.PI / 2)
  })
}

// 8. Two tables end-on to the window and a breakfast bar across the rear.
export function arena(k: Kit, p: Plot) {
  room(k, p, [0.25, 3.1, 0.95, 2.95], 6, '#d9b281', '#725947', (h) => {
    for (const z of [-1, -3]) {
      k.at(0.62, 0, z, Math.PI / 2, () => bistro(k, '#a97551', '#864037'))
      for (const s of sides) {
        const x = 0.775 + s * 0.046
        k.cyl(x, 0.838, z, 0.033, 0.037, 0.176, s === 1 ? '#b93728' : '#d3a832', 8)
        k.cyl(x, 0.947, z, 0.01, 0.024, 0.042, ivory, 8)
      }
      k.box(0.62, h - 0.273, z, 0.016, 0.546, 0.016, graphite)
      k.cyl(0.62, h - 0.62, z, 0.064, 0.205, 0.19, '#98372d', 10)
      k.cyl(0.62, h - 0.718, z, 0.16, 0.16, 0.012, 'light:#fff1bc', 10)
    }
    // Timber panels along the two tables and a cake dome at
    // the near end of the breakfast bar.
    for (const s of sides) {
      k.box(1.352 * s, 0.496, -2.32, 0.059, 0.984, 4.47, '#863c2e')
      k.box(1.322 * s, 1.001, -2.32, 0.064, 0.053, 4.49, walnut)
    }
    k.at(0, 0, -4.65, 0, () => counter(k, 2.48, walnut, '#dcc599'))
    k.cyl(0.126, 0.977, -4.555, 0.035, 0.072, 0.074, nickel, 8)
    k.cyl(0.126, 1.03, -4.555, 0.166, 0.166, 0.032, ivory, 10)
    k.cyl(0.126, 1.119, -4.555, 0.141, 0.141, 0.146, walnut, 10)
    k.cyl(0.126, 1.139, -4.555, 0.144, 0.144, 0.021, ivory, 10)
    k.cyl(0.126, 1.207, -4.555, 0.143, 0.143, 0.03, '#ba7c43', 10)
    k.cyl(0.126, 1.149, -4.555, 0.161, 0.161, 0.211, 'plateGlass:#b7ced1', 10)
    k.cyl(0.126, 1.273, -4.555, 0.024, 0.024, 0.038, nickel, 8)
    k.box(0, 1.76, -5.9, 2.32, 1.08, 0.12, walnut)
    k.box(0, 1.76, -5.83, 2.23, 0.99, 0.016, '#30443f')
    k.sign(0, 2.007, -5.81, 1.92, 0.32, 'CAFÉ ARENA', 'transparent', ivory)
    k.sign(0, 1.655, -5.81, 1.95, 0.17, 'Breakfast  •  Sandwiches', 'transparent', '#ebcf86')
    k.box(-0.55, 1.012, -4.65, 0.76, 0.144, 0.44, nickel)
    k.box(-0.55, 1.122, -4.72, 0.74, 0.08, 0.39, graphite, -0.14)
  })
}

// 9. A central gangway between closely spaced tables. The awning shades
// the room so the red lanterns sit just below the window transom.
export function oriental(k: Kit, p: Plot) {
  room(k, p, [3.35, 8.1, 5.6, 2.95], 5.4, '#dabe96', '#976d51', (h) => {
    const red = '#ad2924'
    // The 2021 view shows notices on the glass and a dark timber dado.
    for (const s of sides) {
      k.box(s * 2.315, 0.518, -2.679, 0.04, 1.036, 5.358, '#462f26')
      k.box(s * 2.296, 1.039, -2.679, 0.053, 0.028, 5.358, walnut)
      const centre = s < 0 ? -2.002 : 1.944
      k.box(centre, 1.278, 0.283, 0.365, 0.561, 0.009, ivory)
      k.box(centre, 1.47, 0.291, 0.34, 0.099, 0.004, red)
      for (let i = 0; i < 3; i++) {
        const y = 1.358 - i * 0.13
        k.cyl(centre - 0.091, y, 0.29, 0.053, 0.053, 0.006, i % 2 ? '#b86c36' : '#805844', 8, Math.PI / 2)
        k.box(centre + 0.067, y, 0.291, 0.144, 0.027, 0.006, walnut)
      }
      const x = s * 1.443
      for (const z of [-0.69, -1.87, -3.05]) {
        k.at(x, 0, z, 0, () => bistro(k, '#49352c', red))
        k.cyl(x - 0.124, 0.837, z, 0.146, 0.146, 0.174, '#d6a45e', 12)
        k.cyl(x - 0.124, 0.903, z, 0.151, 0.151, 0.02, walnut, 12)
        k.cyl(x + 0.12, 0.824, z - 0.16, 0.044, 0.044, 0.148, graphite, 8)
        for (const dx of sides)
          k.box(x + 0.12 + dx * 0.017, 0.94, z - 0.16, 0.012, 0.172, 0.012, walnut, 0, 0, -dx * 0.12)
      }
      for (const z of [-0.69, -3.05]) {
        k.box(x, (h + 2.25) / 2, z, 0.014, h - 2.25, 0.014, graphite)
        k.ball(x, 2.035, z, 0.231, 0.264, 0.231, red)
        for (const t of sides) k.cyl(x, 2.035 + t * 0.238, z, 0.11, 0.11, 0.054, brass, 10)
        k.cyl(x, 1.7, z, 0.02, 0.029, 0.15, '#ebba52', 8)
      }
    }
    k.at(0, 0, -4.28, 0, () => counter(k, 2.57, '#512d20', '#c1966b'))
    k.sign(0, 1.91, -5.35, 2.3, 0.38, 'CAFÉ ORIENTAL', red, ivory)
    for (const x of [-1.81, 1.81]) {
      k.box(x, 1.53, -5.33, 0.5, 1.4, 0.033, ivory)
      for (const y of [0.83, 2.23]) k.box(x, y, -5.31, 0.62, 0.045, 0.04, graphite)
      k.cyl(x, 1.76, -5.303, 0.14, 0.14, 0.012, red, 12, Math.PI / 2)
    }
  })
}

// 10. Coats and bags in the left window, toys and gifts on the right.
// Mr Ignavy, October 2021, https://www.geograph.org.uk/photo/7036345
export function heartFoundation(k: Kit, p: Plot) {
  room(k, p, [8.45, 14, 11.2, 2.8], 5.8, '#e9d7ba', '#ba9976', () => {
    const red = '#bc232e',
      coats = ['#526271', '#833744', '#d7c6a3', '#43564a', graphite, '#8a5441']
    k.at(0, 0, -4.46, 0, () => counter(k, 2.16, red, ivory))
    k.sign(0, 1.86, -5.745, 1.82, 0.29, 'Donations', red, ivory)
    for (const s of sides) {
      k.at(1.89 * s, 0, -2.57, -s * 0.28, () => {
        for (const end of sides) k.box(end * 0.725, 0.887, 0, 0.033, 1.774, 0.04, nickel)
        k.box(0, 1.761, 0, 1.48, 0.028, 0.037, nickel)
        for (let i = 0; i < 10; i++) {
          const x = (i - 4.5) * 0.139,
            height = 0.81 + 0.077 * (i % 4)
          k.box(x, 1.68, 0, 0.018, 0.16, 0.016, nickel)
          k.box(x, 1.61 - height / 2, 0, 0.122, height, 0.45, coats[(i + s + 1) % 6])
        }
      })
    }
    k.box(-1.69, 0.196, -0.48, 1.73, 0.392, 0.78, ivory)
    k.at(-1.48, 0, -0.71, 0, () => mannequin(k, 0, '#384b44', true, 0.392))
    k.box(-2.13, 1.273, -0.7, 0.034, 1.768, 0.028, nickel)
    for (const [i, colour] of [graphite, '#783b2b', '#323d4a'].entries()) {
      const y = 1.87 - i * 0.502
      k.box(-2.13, y + 0.278, -0.61, 0.02, 0.025, 0.229, nickel)
      k.box(-2.13, y, -0.52, 0.422, 0.293, 0.219, colour)
      for (const s of sides) k.box(-2.13 + s * 0.093, y + 0.206, -0.52, 0.023, 0.132, 0.028, colour)
      k.box(-2.13, y + 0.274, -0.52, 0.209, 0.022, 0.028, colour)
      k.box(-2.13, y + 0.02, -0.405, 0.067, 0.038, 0.012, brass)
    }
    k.sign(-1.68, 0.856, 0.293, 1.27, 0.22, 'Donate your items today', red, ivory)
    const toys = ['#e9ac73', '#ae724d', '#d68b99', '#b3ab97']
    for (const x of [0.86, 2.51]) k.box(x, 0.844, -0.41, 0.034, 1.69, 0.408, nickel)
    for (const y of [0.51, 0.9, 1.29, 1.68]) k.box(1.685, y, -0.41, 1.65, 0.034, 0.41, ivory)
    for (let i = 0; i < 5; i++) {
      const x = 1.04 + i * 0.32,
        colour = toys[i % 4]
      for (const y of [0.527, 0.917, 1.697]) {
        const body = [red, '#00868e', '#cf925c', '#614c89', '#5a9a52'][i]
        k.box(x, y + 0.122, -0.37, 0.283, 0.244, 0.197, body)
        k.box(x, y + 0.11, -0.267, 0.218, 0.132, 0.011, colour)
      }
      // Seated soft toys with a lighter muzzle between rounded ears.
      k.ball(x, 1.404, -0.376, 0.108, 0.102, 0.104, colour)
      k.ball(x, 1.547, -0.366, 0.108, 0.093, 0.091, colour)
      for (const s of sides) k.ball(x + s * 0.086, 1.614, -0.374, 0.041, 0.043, 0.034, colour)
      k.ball(x, 1.515, -0.284, 0.059, 0.043, 0.031, ivory)
    }
  })
}

// 13–14. Stop at the separate blue door, leaving the upstairs access apart.
export function coral(k: Kit, p: Plot) {
  room(k, p, [0.75, 5.95, 1.35, 2.6], 5, '#a2afba', '#444759', () => {
    const navy = '#162648',
      blue = '#1a4299'
    k.at(-1.25, 0, -3.82, 0, () => counter(k, 2.13, blue, ivory))
    // Two side-wall schedules, a clock, and the rear bank of racing screens.
    for (const s of sides) {
      k.at(2.512 * s, 0, -1.994, (-s * Math.PI) / 2, () => {
        k.box(0, 1.368, 0, 2.712, 1.076, 0.078, navy)
        for (const x of [-0.976, -0.327, 0.327, 0.976]) {
          k.box(x, 1.356, 0.048, 0.587, 0.912, 0.014, '#e1dccc')
          k.box(x, 1.748, 0.059, 0.553, 0.092, 0.009, blue)
          for (const y of [1.566, 1.363, 1.16]) k.box(x, y, 0.059, 0.52, 0.073, 0.009, '#95a5a8')
        }
        k.box(0, 0.814, 0.143, 2.75, 0.047, 0.35, '#bb9875')
      })
    }
    k.at(2.472, 2.156, -1.373, -Math.PI / 2, () => {
      k.cyl(0, 0, 0, 0.214, 0.214, 0.097, navy, 16, Math.PI / 2)
      k.cyl(0, 0, 0.052, 0.191, 0.191, 0.012, ivory, 16, Math.PI / 2)
      k.rod(0, 0, 0.065, 0.072, 0.073, 0.065, 0.013, graphite, 6)
      k.rod(0, 0, 0.065, -0.142, 0.053, 0.065, 0.009, graphite, 6)
    })
    for (const y of [1.285, 1.961]) {
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 1.192
        k.box(x, y, -4.88, 1.175, 0.658, 0.137, graphite)
        k.box(x, y, -4.805, 1.095, 0.59, 0.018, navy)
        k.box(x, y + 0.227, -4.79, 1.067, 0.086, 0.012, i % 2 ? '#47785e' : '#3a69b4')
        for (let j = 0; j < 4; j++) {
          const v = y + 0.105 - j * 0.108
          k.box(x - 0.447, v, -4.79, 0.097, 0.067, 0.012, ['#dfb43d', '#a44741', ivory, '#7dab9b'][j])
          k.box(x - 0.119, v, -4.79, 0.38 + 0.087 * ((i + j) % 3), 0.027, 0.012, '#b9ccd7')
          k.box(x + 0.401, v, -4.79, 0.154, 0.035, 0.012, '#efcc6a')
        }
      }
    }
    for (const x of [-0.67, 0.42, 1.51]) {
      k.at(x, 0, -1.97, -0.23, () => {
        k.box(0, 0.082, 0, 0.759, 0.164, 0.591, graphite)
        k.box(0, 0.591, -0.052, 0.528, 0.861, 0.401, blue)
        k.box(0, 1.024, 0.103, 0.707, 0.085, 0.48, graphite)
        k.box(0, 1.348, -0.041, 0.695, 0.64, 0.153, navy, -0.2)
        k.box(0, 1.35, 0.04, 0.62, 0.499, 0.016, '#cfdbde', -0.2)
        k.box(0, 1.539, 0.014, 0.62, 0.108, 0.015, blue, -0.2)
        for (let i = 0; i < 3; i++) {
          const y = 1.41 - i * 0.103,
            z = 0.043 + i * 0.021
          k.box(-0.094, y, z, 0.343, 0.038, 0.012, '#667e94', -0.2)
          k.box(0.193, y, z, 0.14, 0.066, 0.012, i === 1 ? '#edbc31' : '#568265', -0.2)
        }
        k.box(0, 0.911, 0.157, 0.239, 0.043, 0.024, graphite)
        k.box(0, 0.869, 0.184, 0.173, 0.076, 0.012, ivory, -0.45)
      })
    }
    k.box(0.545, 0.967, -0.326, 3.49, 0.071, 0.415, '#bb9875')
    // Shallow upright racks for betting slips, with pencils between stacks.
    for (const x of [-0.506, 1.548]) {
      k.cyl(x, 1.075, -0.34, 0.056, 0.048, 0.146, blue, 8)
      for (const s of sides) k.box(x + 0.02 * s, 1.171, -0.34, 0.012, 0.179, 0.012, '#e0b84e', 0, 0, -0.16 * s)
    }
    for (const s of sides) k.box(0.545 + s * 1.562, 0.467, -0.326, 0.091, 0.934, 0.394, navy)
    for (const x of [-0.85, -0.17, 0.51, 1.19, 1.87]) {
      k.box(x, 1.055, -0.258, 0.272, 0.105, 0.231, navy)
      k.box(x, 1.14, -0.284, 0.236, 0.213, 0.042, ivory, -0.286)
      k.box(x, 1.196, -0.275, 0.222, 0.026, 0.012, blue, -0.286)
    }
  })
}

// 15. A single sales floor behind both parts of the frontage. The long
// left window holds electronics and the shorter right one instruments.
export function converters(k: Kit, p: Plot) {
  room(k, p, [8, 14, 11.5, 2.7], 5.6, '#d2d1c8', '#7f7f79', () => {
    const yellow = '#ebbd29'
    k.at(0, 0, -4.25, 0, () => counter(k, 3.21, graphite, yellow))
    k.sign(0, 1.851, -5.542, 2.66, 0.47, 'Cash Converters', yellow, graphite)
    for (const s of sides)
      k.at(2.68 * s, 0, -3.2, (-s * Math.PI) / 2, () =>
        shelves(k, 2.88, graphite, ['#5f7083', '#afa295', '#756f69', ivory], 3)
      )
    for (const [i, x] of [-2.24, -0.8].entries()) {
      k.box(x, 0.315, -0.467, 1.37, 0.63, 0.64, graphite)
      for (const s of sides) k.box(x + s * 0.664, 1.144, -0.519, 0.037, 1.029, 0.46, nickel)
      for (const y of [0.64, 1.14, 1.64]) k.box(x, y, -0.465, 1.343, 0.04, 0.6, yellow)
      for (const y of [0.66, 1.16]) {
        if (i === 0) {
          k.box(x, y + 0.191, -0.601, 0.579, 0.371, 0.031, graphite, -0.18)
          k.box(x, y + 0.192, -0.582, 0.537, 0.325, 0.008, '#67899b', -0.18)
          k.box(x, y + 0.016, -0.394, 0.579, 0.032, 0.356, nickel)
          for (const s of sides) {
            k.box(x + s * 0.474, y + 0.146, -0.458, 0.181, 0.292, 0.203, graphite)
            k.cyl(x + s * 0.474, y + 0.128, -0.35, 0.07, 0.07, 0.029, nickel, 10, Math.PI / 2)
          }
        } else {
          if (y < 1) {
            // Compact camera and two SLRs with protruding lens barrels.
            for (let j = 0; j < 3; j++) {
              const u = x + (j - 1) * 0.393
              k.box(u, y + 0.083, -0.523, 0.306, 0.166, 0.134, j === 0 ? nickel : graphite)
              k.box(u + 0.109, y + 0.093, -0.467, 0.083, 0.159, 0.102, graphite)
              k.box(u - 0.012, y + 0.191, -0.517, 0.11, 0.05, 0.11, graphite)
              k.cyl(u - 0.021, y + 0.083, -0.389, 0.076, 0.076, 0.146, graphite, 10, Math.PI / 2)
              k.cyl(u - 0.021, y + 0.083, -0.318, 0.069, 0.069, 0.021, nickel, 10, Math.PI / 2)
              k.cyl(u - 0.021, y + 0.083, -0.306, 0.056, 0.056, 0.013, 'glass:#436480', 10, Math.PI / 2)
            }
            continue
          }
          for (let j = 0; j < 5; j++) {
            const u = x + (j - 2) * 0.241
            k.box(u, y + 0.04, -0.448, 0.159, 0.08, 0.18, ivory)
            k.box(u, y + 0.185, -0.45, 0.115, 0.222, 0.024, graphite, -0.198)
            k.box(u, y + 0.185, -0.435, 0.096, 0.188, 0.009, ['#698da4', '#8f739b', '#418183'][j % 3], -0.198)
            k.box(u, y + 0.04, -0.353, 0.109, 0.039, 0.01, yellow)
          }
        }
      }
    }
    k.box(2.104, 0.286, -0.41, 1.536, 0.572, 0.64, graphite)
    for (const [i, paint] of ['#a5302b', '#c3864d', '#254453'].entries()) {
      const x = 1.593 + i * 0.511
      k.ball(x, 0.789, -0.43, 0.211, 0.225, 0.082, paint)
      k.ball(x, 1.009, -0.43, 0.169, 0.165, 0.079, paint)
      k.cyl(x, 0.953, -0.345, 0.072, 0.072, 0.02, graphite, 12, Math.PI / 2)
      k.box(x, 1.416, -0.377, 0.073, 0.702, 0.057, walnut)
      k.box(x, 1.836, -0.378, 0.121, 0.174, 0.053, paint)
      for (const y of [1.79, 1.84, 1.89]) k.box(x, y, -0.378, 0.169, 0.018, 0.022, nickel)
      k.box(x, 1.247, -0.332, 0.139, 0.094, 0.005, ivory, 0, 0, -0.24)
      k.box(x, 1.33, -0.34, 0.025, 1.024, 0.009, nickel)
      k.box(x, 0.805, -0.347, 0.155, 0.038, 0.022, graphite)
    }
  })
}

// 16. A manicure station beside the window, looking through to the three
// lit polish arches and padded chairs shown by cloud9nailsandbeauty.co.uk.
export function cloudNine(k: Kit, p: Plot) {
  room(k, p, [0.35, p.w - 0.35, 2.9, 2.65], 5, '#e0c3b7', '#cbbeb2', () => {
    const blush = '#bd8d85',
      lamp = 'light:#fff4d9',
      colours = ['#c48c6c', '#e98b8f', '#aa1644', '#832e4c', '#57416a', '#354660']
    // Small colour samples face the pavement, below the sight line to the
    // chairs and the lit arches. Keep the glass door to the right clear.
    k.box(-0.592, 0.473, 0.122, 1.676, 0.026, 0.23, ivory)
    for (const x of [-1.346, 0.162]) k.box(x, 0.326, 0.122, 0.03, 0.268, 0.18, brass)
    for (let i = 0; i < 12; i++) {
      const x = -1.313 + 0.131 * i
      k.cyl(x, 0.543, 0.122, 0.044, 0.044, 0.114, colours[Math.floor(i / 2)], 8)
      k.cyl(x, 0.646, 0.122, 0.021, 0.021, 0.092, brass, 8)
    }
    // A gilt-edged strip mirror with task lights over the two stations.
    k.at(-1.594, 1.645, -1.569, Math.PI / 2, () => {
      k.box(0, 0, 0, 2.641, 1.02, 0.054, brass)
      k.box(0, 0, 0.035, 2.58, 0.962, 0.018, 'glass:#c2d0cf')
      for (const s of sides) k.box(1.275 * s, 0, 0.049, 0.022, 0.951, 0.014, lamp)
      k.box(0, -0.526, 0.077, 2.694, 0.045, 0.2, ivory)
    })
    for (const x of [-1.015, 0, 1.015]) {
      for (const [r, z, colour] of [
        [0.454, -4.94, lamp],
        [0.411, -4.915, '#b48171'],
      ] as const) {
        k.cyl(x, 1.768, z, r, r, 0.018, colour, 18, Math.PI / 2)
        k.box(x, 1.096, z + 0.002, 2 * r, 1.344, 0.019, colour)
      }
      for (let row = 0; row < 4; row++) {
        const y = 0.942 + row * 0.241
        k.box(x, y, -4.82, 0.811, 0.036, 0.16, ivory)
        for (let i = 0; i < 6; i++) {
          const u = x + (i - 2.5) * 0.126
          k.box(u, y + 0.059, -4.82, 0.078, 0.082, 0.059, colours[(row + i) % 6])
          k.box(u, y + 0.137, -4.82, 0.035, 0.074, 0.033, graphite)
        }
      }
      k.box(x, 0.207, -4.214, 0.862, 0.414, 0.806, ivory)
      k.box(x, 0.507, -4.196, 0.682, 0.186, 0.593, '#c49f87')
      k.box(x, 0.908, -4.494, 0.685, 0.809, 0.147, '#d2b297', -0.136)
      for (const s of sides) k.box(x + s * 0.355, 0.596, -4.191, 0.128, 0.342, 0.528, '#e0c4af')
    }
    // Display the treatment list along the open side of the room.
    k.at(1.601, 1.533, -1.46, -Math.PI / 2, () => {
      k.box(0, 0, 0, 0.895, 0.954, 0.048, brass)
      k.box(0, 0, 0.027, 0.847, 0.9, 0.02, ivory)
      for (const [i, treatment] of ['Manicure', 'Pedicure', 'Gel Nails'].entries()) {
        k.sign(0, 0.257 - i * 0.251, 0.046, 0.727, 0.158, treatment, 'transparent', graphite, 0, {
          border: false,
        })
      }
    })
    for (const z of [-0.72, -2.49]) {
      const x = -0.574
      k.box(x, 0.737, z, 0.67, 0.074, 1.16, ivory)
      k.box(x, 0.35, z - 0.34, 0.567, 0.7, 0.379, ivory)
      k.box(x, 0.35, z + 0.48, 0.567, 0.7, 0.04, brass)
      for (const s of sides) {
        const u = x + s * 0.648
        k.cyl(u, 0.037, z, 0.209, 0.228, 0.074, brass, 10)
        k.cyl(u, 0.237, z, 0.038, 0.038, 0.326, brass, 8)
        k.box(u, 0.461, z, 0.48, 0.122, 0.494, blush)
        k.box(u + s * 0.211, 0.665, z, 0.113, 0.375, 0.495, blush, 0, 0, -s * 0.15)
      }
      k.box(x, 0.833, z + 0.055, 0.227, 0.118, 0.331, blush)
      k.box(x, 0.902, z + 0.055, 0.222, 0.021, 0.314, ivory)
      // Polish, pump dispenser and the fan of swatches on the table.
      for (let i = 0; i < 3; i++) {
        k.box(x + 0.087 * i, 0.816, z + 0.434, 0.054, 0.084, 0.055, colours[i + 1])
        k.box(x + 0.087 * i, 0.886, z + 0.434, 0.024, 0.056, 0.023, graphite)
      }
      k.cyl(x - 0.174, 0.871, z - 0.377, 0.047, 0.047, 0.194, ivory, 8)
      k.box(x - 0.151, 0.979, z - 0.377, 0.095, 0.024, 0.021, brass)
      for (let i = 0; i < 5; i++)
        k.box(
          x + 0.209,
          0.778 + i * 0.004,
          z - 0.104 + i * 0.026,
          0.143,
          0.006,
          0.031,
          colours[i],
          0,
          -0.71 + 0.293 * i
        )
      k.box(x, 0.944, z - 0.373, 0.035, 0.34, 0.035, brass)
      k.rod(x, 1.114, z - 0.373, x, 1.249, z - 0.12, 0.016, brass, 6)
      k.box(x, 1.246, z, 0.073, 0.044, 0.273, ivory)
      k.box(x, 1.22, z, 0.053, 0.012, 0.243, lamp)
    }
  })
}
