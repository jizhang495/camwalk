import type { Kit } from './kit'
import { masonry, opening, panel, sheet, stroke, type Opening } from './blocks/botolphMasonry'
import { marketBlind } from './blocks/marketJoinery'
import { windowGlass } from './wallPanel'

// 18–19 Sidney Street, w1047150809. Hobson’s Passage at x=0, itsu at x=w.
// ad acta, https://www.geograph.org.uk/photo/3725784 and Hugh Venables,
// https://www.geograph.org.uk/photo/3363287 show the shop before the change
// of tenant. Keep the pale casing and dark columns, with the blinds rolled up.
// The frontage has a muted mix of rose and brown, much less red than
// the oriel next door. Keep the pale mortar distinct from the fired faces.
const brick = 'mixedStock:#fbe5f6:#b69f94:0.68'
const ashlar = 'portland:#e8dbc6'
const stone = 'honedStone:#cabb9f'
const worn = 'honedStone:#a09077'
const undercut = 'honedStone:#80715e'
const iron = 'enamel:#272429'
const black = '#26252a'
const sides = [-1, 1]
const face = 0.149

// The outer upstairs rooms show warm light through dark glass. The high
// windows reflect the sky, with a slight change across the meeting rails.
function glazing(k: Kit, o: Opening, tier: number, bay: number) {
  const { x, w, head, sill, depth } = o
  const z = -depth,
    h = head - sill,
    y = (head + sill) / 2
  if (tier === 0 && bay !== 2) {
    const lamp = x + (bay < 2 ? -0.194 : 0.176)
    const bright = bay === 1 || bay === 4
    const level = sill + (bright ? 1.16 : 1.58)
    marketBlind(k, x, sill, head, w, z - 0.025, bright ? '#846042' : '#5b4b43')
    panel(k, x, level + 0.221, z - 0.018, w, 0.052, '#473c34')
    panel(k, lamp - 0.09, y, z - 0.016, 0.044, h, '#48392b')
    panel(k, lamp, level + 0.097, z - 0.01, 0.164, 0.044, bright ? '!#f6bb73' : '#bb915a')
    panel(k, x, y, z, w, h, 'plateGlass:#849098')
    return
  }
  const colour = tier ? ['#819dbc', '#647b99', '#8fa8c3', '#7492b6', '#819cbe'][bay] : '#625348'
  for (const s of sides) {
    const bottom = s < 0 ? sill : y
    const left = x - w / 2,
      right = x + w / 2
    const tilt = 0.004 * ((bay % 3) - 1) + 0.006 * s
    const plane = z + (s > 0 ? 0.011 : 0)
    sheet(
      k,
      [left, bottom, plane],
      [right, bottom, plane],
      [right, bottom + h / 2, plane + tilt],
      [left, bottom + h / 2, plane + tilt],
      'glass:' + colour,
      s > 0 ? 0.72 : 0.5,
      s > 0 ? 1.03 : 0.8
    )
  }
}

// Fit the three tiers in separate reveals. The taller sashes have six
// lights in each half and black meeting rails. The attic has three over three.
function sash(k: Kit, o: Opening, tier: number, bay: number) {
  const { x, w, head, sill, depth } = o
  const h = head - sill,
    y = (head + sill) / 2,
    z = -depth
  const attic = tier === 2
  glazing(k, o, tier, bay)
  for (const s of sides) {
    panel(k, x + s * (w / 2 - 0.034), y, z + 0.034, 0.069, h, black)
    panel(k, x, y + s * (h / 2 - 0.038), z + 0.032, w - 0.116, 0.076, black)
    panel(k, x + (s * (w - 0.128)) / 6, y, z + 0.029, 0.025, h - 0.13, black)
    if (!attic) panel(k, x, y + (s * (h - 0.14)) / 4, z + 0.03, w - 0.11, 0.028, black)
    k.box(x + s * (w / 2 + 0.082), y, -0.023, 0.164, h, 0.14, stone)
    if (!attic) {
      // Rebated inner edge and the fine outer bead along each jamb.
      k.box(x + s * (w / 2 + 0.019), y, 0.042, 0.039, h, 0.047, worn)
      k.box(x + s * (w / 2 + 0.132), y, 0.049, 0.036, h, 0.045, stone)
    }
  }
  k.box(x, y, z + 0.043, w - 0.105, 0.069, 0.058, iron)
  if (tier || bay !== 2) {
    k.box(x, sill - 0.056, -0.009, 1.377, 0.112, 0.294, stone)
    k.box(x, sill - 0.107, 0.067, 1.278, 0.047, 0.109, worn)
  }
  const pediment = !tier && bay === 2
  const lintel = tier ? 0.167 : 0.255
  k.box(x, head + lintel / 2, 0.002, w + 0.328, lintel, 0.107, stone)
  if (attic) return
  k.box(x, head + lintel, 0.03, w + 0.425, 0.062, 0.186, stone)
  k.box(x, head + 0.069, 0.071, w + 0.298, 0.034, 0.081, worn)
  if (tier) {
    k.box(x, head + 0.289, -0.004, w + 0.327, 0.184, 0.088, ashlar)
    k.box(x, head + 0.195, 0.048, 0.208, 0.34, 0.114, stone)
    return
  }
  if (!pediment) {
    k.box(x, head + 0.127, 0.084, 0.217, 0.296, 0.113, stone)
    return
  }

  // A projecting pediment and carved scrolls frame the balcony door.
  const spring = head + 0.332
  k.box(x, spring - 0.048, 0.086, 1.946, 0.103, 0.295, stone)
  k.tri([x - 0.925, spring, 0.099], [x + 0.925, spring, 0.099], [x, spring + 0.526, 0.099], worn)
  for (const s of sides) {
    k.box(x + s * 0.462, spring + 0.26, 0.104, 1.168, 0.113, 0.265, stone, 0, 0, -s * 0.518)
    k.box(x + s * 0.37, spring + 0.158, 0.124, 0.847, 0.038, 0.077, stone, 0, 0, -s * 0.518)
    const u = x + s * 0.774
    k.box(u, head - 0.28, 0.069, 0.157, 0.862, 0.18, stone)
    k.cyl(u, head - 0.033, 0.152, 0.126, 0.126, 0.133, worn, 12, Math.PI / 2)
    k.cyl(u, head - 0.033, 0.223, 0.066, 0.066, 0.034, stone, 10, Math.PI / 2)
    for (let i = 0; i < 3; i++)
      k.box(u, head - 0.276 - i * 0.126, 0.17, 0.164 - 0.027 * i, 0.091, 0.096, stone, 0.28)
  }
  k.box(x + 0.791, 5.895, 0.103, 0.15, 0.201, 0.199, stone)
}

// A continuous cornice with a central, unlettered cartouche. The small
// modillions stop either side of the carving.
function cornice(k: Kit, w: number) {
  k.box(0, 12.754, -0.012, w, 1.304, 0.092, ashlar)
  // The modillions project out of a continuous shadow band, visible
  // even with the street side in shade.
  panel(k, 0, 13.125, 0.045, w, 0.382, '#756653', 0.94, 0.42)
  for (const [y, h, d] of [
    [12.062, 0.096, 0.148],
    [12.215, 0.089, 0.183],
    [12.484, 0.077, 0.208],
    [12.89, 0.102, 0.267],
    [13.378, 0.138, 0.453],
    [13.471, 0.057, 0.51],
  ])
    k.box(0, y, d / 2 - 0.081, w, h, d, stone)
  k.box(0, 13.307, 0.123, w, 0.062, 0.407, undercut)
  for (const s of sides) {
    for (let i = 0; i < 12; i++) {
      const x = s * (0.678 + i * 0.425)
      k.box(x, 13.191, 0.134, 0.152, 0.257, 0.309, stone)
      k.box(x, 13.244, 0.202, 0.181, 0.103, 0.304, stone)
    }
    k.box(s * 0.343, 12.336, 0.155, 0.096, 0.631, 0.156, worn, 0, 0, -s * 0.373)
    for (const y of [12.492, 12.734, 12.956])
      k.cyl(s * 0.411, y, 0.19, 0.099, 0.099, 0.151, worn, 12, Math.PI / 2)
  }
  k.ball(0, 12.599, 0.153, 0.434, 0.602, 0.144, worn)
  k.ball(0, 12.604, 0.236, 0.374, 0.536, 0.076, stone)
  k.box(0, 12.01, 0.137, 0.422, 0.107, 0.245, worn)
  k.box(0, 13.206, 0.157, 0.427, 0.162, 0.244, stone)
}

// 83.jpg shows a narrow recessed strip of glazing above the brick cap.
// The 1 m survey rises to about 17.3 m just behind the 16.3 m parapet.
// Finish only its front lip, leaving the surveyed roof and ridge in place.
function attic(k: Kit, w: number) {
  k.box(0, 16.357, 0.047, w, 0.127, 0.323, worn)
  const span = w - 1.82
  windowGlass(k, 0, 16.87, -0.327, span, 0.864, 6, false, 'glass:#9aafc2')
  for (let i = 0; i <= 12; i++)
    k.box((i / 12 - 0.5) * span, 16.874, -0.282, i % 3 ? 0.047 : 0.093, 0.882, 0.102, iron)
  for (const s of sides) k.box(s * (w / 2 - 0.513), 16.83, -0.474, 0.806, 0.971, 0.46, 'metal:#787d82')
  k.box(0, 17.322, -0.448, w - 0.125, 0.103, 0.55, 'metal:#b6b8b7')
}

// The 4× view looks up through the rail. Keep the original slab and bar
// pitch, closing both returns and tying the uprights to the lower rail.
function balcony(k: Kit) {
  k.box(0, 4.473, 0.392, 2.232, 0.138, 0.881, worn)
  k.box(0, 4.397, 0.381, 2.359, 0.069, 0.941, stone)
  k.box(0, 4.342, 0.461, 2.165, 0.045, 0.703, undercut)
  for (const y of [4.601, 5.221, 5.385]) {
    const h = y > 5.3 ? 0.077 : 0.043
    k.box(0, y, 0.832, 2.278, h, 0.055, iron)
    for (const s of sides) k.box(s * 1.104, y, 0.479, 0.051, h, 0.687, iron)
  }
  for (const s of sides) {
    for (const z of [0.212, 0.369, 0.526, 0.683, 0.832]) k.box(s * 1.104, 4.955, z, 0.041, 0.847, 0.041, iron)
    for (const u of [0.375, 1.101]) {
      k.box(s * u, 5.366, 0.831, 0.079, 0.264, 0.074, iron)
      k.ball(s * u, 5.523, 0.831, 0.057, 0.068, 0.057, iron)
    }
  }
  for (let j = 0; j < 14; j++) {
    const x = -1.053 + j * 0.162
    k.box(x, 4.952, 0.832, 0.029, 0.839, 0.033, iron)
    if (j % 2) continue
    for (const s of sides) k.box(x + 0.081, 4.912, 0.833, 0.024, 0.411, 0.029, iron, 0, 0, s * 0.413)
  }
}

function upper(k: Kit, w: number) {
  const holes: Opening[] = []
  for (let tier = 0; tier < 3; tier++)
    for (let bay = 0; bay < 5; bay++) {
      const door = tier === 0 && bay === 2
      holes.push(
        opening(
          (bay - 2) * w * 0.17,
          door ? 1.221 : 1.071,
          door ? 4.542 : [4.978, 9.187, 13.624][tier],
          door ? 7.898 : [7.692, 11.632, 14.941][tier],
          0.113
        )
      )
    }
  k.at(0, 0, face, 0, () => {
    masonry(k, w, 4.439, 16.328, brick, holes, '#b6a895')
    holes.forEach((o, i) => sash(k, o, Math.floor(i / 5), i % 5))
    cornice(k, w)
  })
  for (const s of sides) {
    const x = s * (w / 4 + 0.369)
    k.box(x, 4.679, 0.112, w / 2 - 0.741, 0.488, 0.123, ashlar)
    k.box(s * (w / 2 - 0.058), 10.335, 0.066, 0.116, 11.863, 0.164, brick)
    // The shallow floods sit on the casing, either side of the balcony.
    for (const u of [1.449, 3.285, 4.936]) {
      k.box(s * u, 4.508, 0.22, 0.168, 0.134, 0.084, iron, -0.31)
      k.box(s * u, 4.522, 0.272, 0.115, 0.062, 0.019, '#adaaa0', -0.31)
    }
  }
  balcony(k)
  attic(k, w)
  const corner = w / 2 - 0.543
  k.box(corner, 5.038, 0.171, 0.798, 0.379, 0.051, '#413e37')
  k.sign(corner, 5.127, 0.206, 0.767, 0.177, 'SIDNEY', '#eeeadd', '#29241f', 0, { height: 0.88 })
  k.sign(corner, 4.948, 0.206, 0.767, 0.177, 'STREET', '#eeeadd', '#29241f', 0, { height: 0.88 })
}

const cloth = ['#918575', '#55647c', '#cc885b', '#e6dacc', '#455040', '#a65c59']

// The backing wall runs just behind the cases. Keep stock and shelves
// between it and a single sheet of plate glass at 134 mm.
function rail(k: Kit, x: number, width: number, seed: number) {
  k.box(x, 2.153, 0.058, width, 0.038, 0.046, 'metal:#b8996a')
  for (const s of sides) k.box(x + s * (width / 2 - 0.016), 1.277, 0.048, 0.033, 1.753, 0.032, iron)
  for (let j = 0; j < 6; j++) {
    const u = x + ((j - 2.5) * width) / 6.8
    const h = 0.758 + ((5 * j + seed) % 4) * 0.114
    const tint = cloth[(j + seed) % cloth.length]
    panel(k, u, 2.094, 0.055, 0.013, 0.132, '#cab995')
    k.box(u, 1.999 - h / 2, 0.061, 0.136, h, 0.036, tint, 0, 0, (j - 2) * 0.021)
    stroke(k, u - 0.044, 1.907, u - 0.041, 2.034, 0.088, 0.024, '#e0cbb1')
  }
}

function display(k: Kit, x: number, w: number, side: number) {
  const left = side < 0
  marketBlind(k, x, 0.379, 3.478, w, 0.016, left ? '#52483c' : '#62554d')
  // Pale screens in the outer parts of the cases catch daylight. Leave
  // the transom and either side of the entrance open to the darker store.
  const screen = x + side * 0.768
  const width = left ? 1.518 : 1.264
  panel(k, screen, 1.526, 0.026, width, 2.27, left ? '#bcbac3' : '#898f8c', 0.71, 1.08)
  for (const s of sides) panel(k, screen + (s * width) / 2, 1.542, 0.031, 0.031, 2.288, '#372f28')
  k.box(x, 0.153, 0.075, w, 0.46, 0.187, 'enamel:#302e30')
  k.box(x, 0.114, 0.166, w, 0.048, 0.035, '#48413d')
  k.box(x, 0.287, 0.168, w, 0.022, 0.019, '#16151b')
  k.box(x, 0.373, 0.094, w, 0.052, 0.195, '#4c4240')
  panel(k, x, 0.421, 0.107, w - 0.112, 0.023, '!#d9a575')
  rail(k, x + side * 0.763, 1.209, left ? 5 : 1)

  // A jacket suspended by the shoulder seams. Alternate the hem and
  // neckline, with a folded stack at the foot of the brighter case.
  const centre = x - side * 0.651
  const y = left ? 2.117 : 2.224
  const jacket = left ? '#c4ceb6' : '#bd7458'
  k.box(centre, 2.396, 0.048, 1.204, 0.049, 0.063, iron)
  panel(k, centre, (2.393 + y) / 2, 0.056, 0.023, 2.397 - y, '#af9673')
  for (const s of sides) {
    stroke(k, centre, y, centre + s * 0.267, y - 0.095, 0.055, 0.038, '#a77842')
    k.box(centre + s * 0.25, y - 0.377, 0.062, 0.127, 0.582, 0.055, jacket, 0, 0, s * 0.195)
    k.box(centre + s * 0.123, y - 0.466, 0.05, 0.156, 0.806, 0.049, '#49536a')
    k.box(centre + s * 0.108, y - 0.439, 0.09, 0.167, 0.727, 0.037, jacket)
    stroke(
      k,
      centre + s * 0.081,
      y - 0.056,
      centre + s * 0.024,
      y - 0.282,
      0.116,
      0.05,
      left ? '#f3ead6' : '#e49977'
    )
  }
  for (let row = 0; row < 2; row++) {
    const level = 0.476 + row * 0.319
    k.box(centre, level, 0.069, 1.19, 0.047, 0.101, '#997454')
    for (const s of sides)
      for (let j = 0; j < 3; j++)
        k.box(
          centre + s * (0.281 + j * 0.009),
          level + 0.06 + 0.068 * j,
          0.069,
          0.478 - 0.023 * j,
          0.061,
          0.069,
          cloth[(row + j + s + 3) % cloth.length]
        )
  }
  k.box(x, 3.142, 0.058, w, 0.049, 0.072, black)
  for (let i = -2; i <= 2; i++) {
    const lamp = x + i * 0.547
    k.box(lamp, 3.005, 0.059, 0.104, 0.242, 0.069, iron, 0, 0, i * 0.092)
    panel(k, lamp + i * 0.011, 2.904, 0.099, 0.094, 0.051, '!#ffdf9f')
  }
  panel(k, x, 1.928, 0.134, w, 3.098, 'plateGlass:#a5b5be')
  k.box(x + side * 0.032, 1.942, 0.144, 0.047, 3.092, 0.052, iron)
  k.box(x, 2.733, 0.147, w, 0.073, 0.044, iron)
}

// Closed doors sit behind the outer cast-iron columns. The central sight
// line and flush threshold stay free of cases, steps and advertising.
function doors(k: Kit, half: number) {
  marketBlind(k, 0, 0.02, 3.478, half * 2, 0.013, '#382a22')
  k.box(0, 0.023, 0.068, half * 2, 0.091, 0.153, 'stone:#b1a89b')
  // Through the doors a low display table and another hanging rail
  // break the view into the darker racks. The threshold stays clear.
  panel(k, 0, 1.21, 0.021, 1.161, 2.241, '#76553d', 0.35, 0.83)
  panel(k, 0, 1.852, 0.025, 1.093, 0.036, '#9c774b')
  for (let i = 0; i < 7; i++) {
    const height = 0.55 + (i % 3) * 0.105
    const x = (i - 3) * 0.136
    panel(k, x, 1.808, 0.029, 0.015, 0.087, '#b59b73')
    panel(k, x, 1.77 - height / 2, 0.037, 0.109, height, cloth[(i + 4) % cloth.length], 0.38, 0.79)
  }
  k.box(0, 0.623, 0.041, 1.113, 0.074, 0.051, '#986145')
  for (let j = 0; j < 3; j++)
    panel(k, 0.18 - j * 0.012, 0.687 + j * 0.059, 0.047, 0.458 - j * 0.019, 0.051, cloth[j + 1])
  for (const side of sides) {
    const x = side * 1.012
    for (const u of [0.6, 1.416]) panel(k, side * u, 1.204, 0.056, 0.041, 2.253, '#714833')
    panel(k, side * 0.463, 0.345, 0.048, 0.044, 0.547, '#624433')
    for (let j = 0; j < 5; j++) {
      const y = 0.413 + j * 0.386
      panel(k, x, y, 0.046, 0.773, 0.041, '#584436')
      panel(k, x, y - 0.028, 0.04, 0.719, 0.019, j % 2 ? '#ac7846' : '!#d49d59')
      for (const s of sides) {
        const count = 2 + ((3 + side + j + s) % 3)
        for (let i = 0; i < count; i++)
          panel(
            k,
            x + s * (0.192 - i * 0.006),
            y + 0.061 + i * 0.061,
            0.038,
            0.337 - i * 0.017,
            0.056,
            cloth[(j + side + s + 2 + Math.floor(i / 2)) % cloth.length],
            0.7,
            1
          )
      }
    }
    k.box(side * 0.871, 1.323, 0.116, 0.083, 2.526, 0.083, iron)
    k.cyl(side * 0.102, 1.181, 0.161, 0.019, 0.019, 0.636, 'metal:#bea480', 8)
    for (const y of [0.89, 1.473]) k.box(side * 0.102, y, 0.135, 0.034, 0.033, 0.068, iron)
  }
  for (let j = 0; j < 3; j++) {
    panel(k, 0, 2.261 + j * 0.324, 0.027, 2.754, 0.061, '#201b1a')
    for (const s of sides) {
      const x = s * (0.501 + j * 0.319)
      panel(k, x, 2.211 + j * 0.324, 0.036, 0.122, 0.086, '#65513e')
      panel(k, x, 2.176 + j * 0.324, 0.044, 0.101, 0.049, '!#ffcf87')
    }
  }
  panel(k, 0, 1.769, 0.086, half * 2, 3.428, 'plateGlass:#a6b1ac')
  k.box(0, 1.345, 0.097, 0.073, 2.566, 0.05, iron)
  for (const y of [0.118, 2.569, 3.237]) k.box(0, y, 0.108, 2 * half, 0.103, 0.061, iron)
}

function shop(k: Kit, w: number) {
  const half = w * 0.139,
    outer = w / 2 - 0.615
  doors(k, half)
  for (const s of sides) {
    display(k, (s * (outer + half)) / 2, outer - half, s)
    const end = s * (w / 2 - 0.303)
    k.box(end, 1.786, 0.054, 0.605, 3.596, 0.186, 'render:#d3c8bb')
    k.box(end, 0.047, 0.061, 0.607, 0.241, 0.202, iron)
    k.box(s * outer, 1.735, 0.133, 0.137, 3.464, 0.095, iron)
    const x = s * half
    k.cyl(x, 1.726, 0.092, 0.101, 0.101, 3.457, iron, 12)
    k.box(x, 0.126, 0.073, 0.308, 0.313, 0.253, iron)
    k.box(x, 3.305, 0.088, 0.282, 0.297, 0.212, iron)
    for (const y of [0.302, 0.398, 3.066, 3.144]) k.box(x, y, 0.095, 0.247, 0.038, 0.211, iron)
  }
  k.box(0, 3.538, 0.077, 2 * outer + 0.126, 0.189, 0.213, iron)
  for (let i = -1; i <= 1; i++) k.box(i * 3.289, 3.442, 0.163, 3.153, 0.127, 0.197, '#25232a')
  k.box(0, 3.989, 0.064, w, 0.739, 0.196, 'render:#efe7dd')
  k.box(0, 4.392, 0.097, w, 0.118, 0.284, 'honedStone:#d4cabe')
  k.box(0, 4.327, 0.168, w, 0.028, 0.078, '#918477')
  k.sign(0, 3.973, 0.174, 5.078, 0.464, 'URBAN OUTFITTERS', 'transparent', '#282425', 0, {
    font: 'Arial, sans-serif',
    weight: 700,
    height: 0.776,
    tracking: 0.077,
    raised: true,
  })
}

export function sidney18(k: Kit, w: number) {
  k.at(w / 2, 0, 0, 0, () => {
    upper(k, w)
    shop(k, w)
  })
}
