import type { Kit } from '../kit'
import { arc, edge, glass, panel, quad, steel } from '../regional/mathsCentreParts'
import { sheet } from '../regional/placeParts'

// w12861793. The southern brick opening is two floors high. Position the
// centre drum just inside the existing notch in drawnWalls. Access stays
// card controlled. The separate side door at right gives 0.95 m clear.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/betty-and-gordon-moore-library
const clear = 'plateGlass:#9eb5b6',
  shadow = 'metal:#353639',
  trim = 'metal:#8b8984',
  paper = '#e5e0d8',
  concrete = 'castConcrete:#bbb1a0',
  lettering = { font: 'Arial,sans-serif', weight: 500, border: false },
  drum = 13.714

function revolving(k: Kit) {
  const r = 1.123
  k.at(-0.534, 0, drum, 0, () => {
    k.cyl(0, 2.214, 0, r + 0.017, r + 0.017, 0.179, trim, 28)
    k.cyl(0, 2.12, 0, r, r, 0.022, '#d9d2bf', 28)
    k.cyl(0, 0.037, 0, r, r, 0.077, 'matte:#57585b', 28)
    k.cyl(0, 1.099, 0, 0.047, 0.047, 2.101, steel, 9)
    // Curved cheeks, with gaps for entering and leaving.
    for (const a of [-Math.PI / 2, Math.PI / 2]) {
      arc(k, r, a - 0.791, a + 0.791, 0.077, 2.127, clear, 0.194)
      for (const side of [-1, 1])
        k.at(0, 0, 0, a + side * 0.791, () => k.box(0, 1.087, r, 0.071, 2.086, 0.066, trim))
    }
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2 + 0.247, () => {
        k.at(0, 0, 0, -Math.PI / 2, () => quad(k, 0.027, r - 0.054, 0.135, 2.038, 0, clear))
        for (const y of [0.11, 2.071]) k.box(0, y, r * 0.5, 0.073, 0.083, r - 0.046, trim)
        k.box(0, 1.1, r - 0.058, 0.076, 2.037, 0.07, trim)
        k.box(0, 1.1, r - 0.011, 0.058, 2.037, 0.034, shadow)
        k.box(0.065, 0.953, r * 0.5, 0.05, 0.034, r - 0.048, edge)
      })
  })
}

function sideDoor(k: Kit) {
  k.at(1.442, 0, 15.031, -Math.atan2(0.918, 0.5), () => {
    quad(k, -0.521, 0.521, 0.042, 2.413, 0, clear)
    for (const s of [-1, 1]) k.box(s * 0.5, 1.249, 0, 0.05, 2.5, 0.097, trim)
    k.box(0, 0.057, 0.006, 0.955, 0.115, 0.068, trim)
    k.box(0, 2.408, 0.012, 0.955, 0.143, 0.078, trim)
    k.box(0, 2.221, 0.084, 0.495, 0.057, 0.078, edge)
    k.box(0.358, 1.086, 0.146, 0.027, 0.739, 0.031, edge)
    for (const y of [0.726, 1.445]) k.box(0.358, y, 0.077, 0.03, 0.032, 0.15, edge)
    // Blue automatic door symbol and the push pad on the inner face.
    quad(k, 0.076, 0.229, 1.063, 1.374, 0.018, paper)
    quad(k, 0.086, 0.219, 1.211, 1.362, 0.026, '#304a82')
    quad(k, 0.146, 0.159, 1.268, 1.345, 0.032, paper)
    quad(k, 0.146, 0.159, 1.236, 1.251, 0.032, paper)
    k.box(0.483, 1, -0.058, 0.093, 0.155, 0.044, steel)
  })
  k.box(1.85, 0.98, 15.474, 0.084, 0.16, 0.058, shadow)
  // The coloured notice board beside the reader. Leave off opening
  // hours and other transient notices.
  k.at(2.126, 1.524, 15.431, 0.15, () => {
    k.box(0, 0, 0, 0.626, 0.807, 0.054, edge)
    for (const [i, tint] of ['#9dbd64', '#dc8ea6', '#6d9fc5', '#daba84'].entries())
      k.box(i % 2 ? 0.151 : -0.151, i < 2 ? 0.197 : -0.197, 0.034, 0.302, 0.394, 0.024, tint)
    k.box(0, 0, 0.051, 0.298, 0.481, 0.017, paper)
    k.box(0, 0.17, 0.065, 0.279, 0.102, 0.018, '#284069')
    k.sign(0, 0.186, 0.077, 0.242, 0.031, 'BETTY AND GORDON', 'transparent', paper, 0, lettering)
    k.sign(0, 0.149, 0.077, 0.205, 0.031, 'MOORE LIBRARY', 'transparent', paper, 0, lettering)
    for (let j = 0; j < 6; j++) {
      const y = 0.068 - j * 0.034
      quad(k, -0.126, -0.052, y, y + 0.012, 0.067, '#555354')
      quad(k, -0.021, 0.081, y, y + 0.012, 0.067, '#555354')
    }
  })
}

function pot(k: Kit, x: number, z: number) {
  k.cyl(x, 0.411, z, 0.192, 0.121, 0.824, 'matte:#464446', 11)
  k.ball(x, 0.879, z, 0.213, 0.23, 0.213, 'foliage:#547344')
}

function inside(k: Kit) {
  // The inner portal, pillar, green carpet and lift are visible in the
  // Library's own entrance photograph. Depths and lighting are estimates.
  // https://moore.libraries.cam.ac.uk/joining-library
  k.box(0, 0.026, 11.67, 6.179, 0.052, 4.992, '#777468')
  k.box(0, 0.028, 5.349, 7.882, 0.055, 7.668, '#859358')
  k.box(0, 3.269, 7.412, 7.884, 0.145, 12.45, '#dcd6bd')
  for (const s of [-1, 1]) {
    k.box(s * 3.072, 1.581, 11.712, 0.119, 3.298, 4.969, paper)
    k.box(s * 2.398, 1.581, 14.129, 1.444, 3.298, 0.141, paper)
    k.box(s * 3.907, 1.581, 5.246, 0.103, 3.298, 7.871, '#cdc6ac')
    k.box(s * 2.627, 1.581, 9.258, 2.644, 3.298, 0.184, paper)
    k.cyl(s * 1.17, 1.611, 11.768, 0.187, 0.187, 3.128, concrete, 12)
    k.cyl(s * 1.17, 0.091, 11.768, 0.181, 0.177, 0.122, steel, 12)
    k.box(s * 2.181, 1.519, 9.364, 0.788, 0.67, 0.05, '#cfc7b1')
    for (let j = 0; j < 3; j++)
      k.box(s * 2.181, 1.683 - j * 0.172, 9.401, 0.58, 0.123, 0.024, j === 1 ? '#92b6bc' : paper)
    k.box(s * 0.876, 0.379, 9.211, 0.112, 0.681, 0.33, steel)
    k.box(s * 0.876, 1.024, 9.211, 0.013, 1.331, 0.299, clear)
    pot(k, s * 1.823, 3.837)
    for (const z of [4.367, 8.411, 10.744, 12.778])
      k.cyl(s * 0.746, 3.187, z, 0.093, 0.093, 0.039, 'light:#f3e6bf', 8)
  }
  // The stripes run down both jambs and over the soffit.
  const colours = [
    '#448daf',
    '#346585',
    '#ec87ac',
    '#dfa4b8',
    paper,
    '#d6d4ca',
    '#db91af',
    '#e387a4',
    '#4788a8',
    '#579dc2',
  ]
  for (let j = 0; j < colours.length; j++) {
    const x = 1.319 - j * 0.034,
      y = 2.677 - j * 0.034,
      z = 9.589 - j * 0.06
    for (const s of [-1, 1]) k.box(s * x, y / 2, z, 0.038, y, 0.101, colours[j])
    k.box(0, y, z, 2 * x + 0.038, 0.038, 0.101, colours[j])
  }
  k.box(0, 2.982, 9.237, 2.664, 0.61, 0.19, paper)
  k.box(0, 0.058, 9.053, 1.751, 0.022, 1.34, '#474444')
  k.box(0, 1.632, 1.251, 7.96, 3.246, 0.227, '#a7a892')
  k.box(0, 1.567, 2.286, 2.872, 3.148, 2.342, paper)
  k.box(0, 1.161, 3.478, 1.652, 2.246, 0.089, shadow)
  for (const s of [-1, 1]) k.box(s * 0.381, 1.136, 3.528, 0.744, 2.154, 0.045, edge)
  k.cyl(0, 1.625, 5.151, 0.203, 0.203, 3.202, concrete, 14)
}

function bookReturn(k: Kit) {
  // The book box is outside the revolving door on the left.
  // https://libguides.cam.ac.uk/maths/MooreLib
  k.at(-1.479, -0.094, 15.286, -0.07, () => {
    const bronze = 'metal:#736d5d'
    k.box(0, 0.508, 0, 0.511, 1.109, 0.481, bronze)
    k.box(0, 1.202, 0, 0.536, 0.574, 0.067, 'metal:#918c79', -0.979)
    k.box(0, 1.213, 0.06, 0.344, 0.052, 0.035, shadow, -0.979)
    k.box(0, 0.746, 0.246, 0.229, 0.382, 0.012, paper)
    for (const y of [0.654, 0.693, 0.732, 0.818, 0.857]) quad(k, -0.082, 0.082, y, y + 0.012, 0.256, '#686454')
    for (const x of [-0.253, 0.253]) k.tri([x, 1.047, -0.237], [x, 1.047, 0.237], [x, 1.371, -0.237], bronze)
  })
}

export function mooreEntrance(k: Kit, top: number) {
  k.at(0, 0.088, 0, 0, () => inside(k))
  k.at(0, 0.038, 0, 0, () => revolving(k))
  k.at(0, 0.054, 0, 0, () => sideDoor(k))
  k.at(0, 0.084, 0, 0, () => pot(k, 0.839, 14.733))
  // The apron falls a little towards the left pier.
  sheet(
    k,
    [
      [-2.11, -0.031, 17.039],
      [2.11, 0.093, 17.039],
      [2.11, 0.129, 13.491],
      [-2.11, 0.005, 13.491],
    ],
    'flags:#e1d9c9'
  )
  bookReturn(k)
  // Glazed double-height recess. The side lights return into the brick.
  k.at(0.89, 0, 14.143, -Math.atan2(0.858, 0.607), () => quad(k, -0.53, 0.53, 0.007, 2.44, 0, clear))
  quad(k, -1.692, 1.692, 2.338, top, drum, glass)
  for (const x of [-1.66, 0.571, 1.66])
    k.box(x, (top + 2.312) / 2, drum + 0.045, 0.054, top - 2.312, 0.074, shadow)
  for (const y of [2.358, 3.122, 4.034, 4.692, top - 0.028])
    k.box(0, y, drum + 0.051, 3.386, 0.049, 0.094, shadow)
  for (const s of [-1, 1]) {
    k.at(s * 1.689, 0, 14.598, (s * Math.PI) / 2, () => {
      quad(k, -0.885, 0.885, s > 0 ? 2.423 : 0, top, 0, glass)
      for (const y of [2.449, 3.122, 4.034, 4.692]) k.box(0, y, 0, 1.77, 0.056, 0.078, shadow)
    })
  }
  k.box(0, top + 0.04, 14.619, 3.386, 0.107, 1.842, panel)
  // Low wayfinding sign on the western side of the drum.
  k.at(0, 0, 0, -0.563, () => {
    for (const s of [-1, 1]) k.box(s * 1.553, 0.344, 15.602, 0.066, 1.223, 0.069, steel)
    k.box(0, 0.519, 15.609, 3.311, 0.702, 0.081, 'matte:#c8bba6')
    k.box(0, 0.882, 15.624, 3.392, 0.073, 0.135, edge)
    k.sign(
      -0.401,
      0.627,
      15.658,
      2.076,
      0.097,
      'Cambridge University Library',
      'transparent',
      '#373634',
      0,
      lettering
    )
    k.sign(
      -0.131,
      0.437,
      15.658,
      2.622,
      0.169,
      'Betty and Gordon Moore Library',
      'transparent',
      '#373634',
      0,
      lettering
    )
  })
}
