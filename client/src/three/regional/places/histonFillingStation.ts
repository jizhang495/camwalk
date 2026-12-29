import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import { broadTree } from '../castleEndTrees'
import type { Place } from '../placePainters'
import { gravelUV, lampColumn, pave } from '../placeParts'
import { strip } from '../ruralParts'
import {
  at,
  boards,
  column,
  cup,
  depth,
  islandLength,
  islands,
  islandWidth,
  lamp,
  marker,
  origin,
  pump,
  pylon,
  tree,
  width,
  yaw,
} from './plans/histonFillingStation'

// Histon Road looking NNW. David Howard, 24 October 2021, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/7000149
// Plain lettering records the names in the photograph. Omit changing
// prices, opening hours, promotions and the artwork on the dispensers.
const pale = 'enamel:#e1dfd7',
  dark = 'enamel:#363738',
  steel = 'metal:#86888a',
  red = 'enamel:#bb3026',
  black = '#252529'
const font = { font: 'Arial,sans-serif', weight: 800, height: 0.8, border: false }

// A narrow white sill below the red panels and a separate white end panel
// on the south-east corner. The long returns break on vertical joints.
function fascia(k: Kit, w: number, count: number, name = false) {
  const end = name ? 2.06 : 0
  const pitch = (w - end) / count
  k.box(0, -0.424, 0, w, 0.828, 0.059, 'enamel:#999692')
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch - w / 2
    k.box(x, -0.293, 0.044, pitch - 0.017, 0.524, 0.049, red)
    k.box(x, -0.688, 0.044, pitch - 0.017, 0.255, 0.049, pale)
  }
  if (name) {
    const x = (w - end) / 2
    k.box(x, -0.423, 0.045, end - 0.017, 0.785, 0.05, pale)
    k.sign(x, -0.427, 0.078, 1.76, 0.629, 'ESSO', 'transparent', '#b62820', 0, font)
  }
  k.box(0, -0.014, 0.031, w, 0.031, 0.089, pale)
}

const soffit = -0.84
function canopy(k: Kit) {
  const x = width / 2,
    z = depth / 2
  k.box(x, -0.4, z, width, 0.794, depth, 'metal:#919599')
  k.box(x, -0.814, z, width - 0.02, 0.052, depth - 0.02, 'enamel:#78787a')
  k.at(x, 0, depth, 0, () => fascia(k, width, 5, true))
  k.at(x, 0, 0, Math.PI, () => fascia(k, width, 6))
  for (const side of [-1, 1]) k.at(x + side * x, 0, z, (side * Math.PI) / 2, () => fascia(k, depth, 7))
  // Flush fittings along each drive. The soffit stays in one plane.
  for (const u of [1.87, 7.04, 11.94])
    for (const v of [4.72, 11.7, 18.68]) {
      k.box(u, soffit - 0.016, v, 0.46, 0.04, 0.68, steel)
      k.box(u, soffit - 0.04, v, 0.386, 0.015, 0.586, 'enamel:#d7d5c8')
    }
}

// Flexible line from a grip up to the header. Round the bend at the
// bottom and let the two hoses hang slightly differently.
function nozzle(k: Kit, s: number) {
  const u = s * 0.445,
    grip = s > 0 ? 'enamel:#337856' : 'enamel:#434243'
  k.box(u, 1.066, 0.317, 0.178, 0.34, 0.05, '#181a19')
  k.box(u, 1.057, 0.382, 0.081, 0.218, 0.073, grip, -0.32)
  k.box(u, 1.186, 0.36, 0.108, 0.085, 0.079, grip)
  k.rod(u, 1.219, 0.351, u, 1.265, 0.306, 0.024, steel, 5)
  const y = 0.512 + s * 0.034
  k.rod(u, 0.968, 0.41, u, y, 0.459, 0.02, black, 5)
  const bend = (a: number): [number, number, number] => [
    u + s * 0.117 * (1 - Math.cos(a)),
    y - 0.117 * Math.sin(a),
    0.459,
  ]
  for (let i = 0; i < 5; i++)
    k.rod(...bend((i * Math.PI) / 5), ...bend(((i + 1) * Math.PI) / 5), 0.02, black, 5)
  k.rod(...bend(Math.PI), u + s * 0.22, 2.94, 0.328, 0.02, black, 5)
}

// The narrow ends face approaching traffic. Each side has its own meter
// and nozzle rack under the rolled ends of the red header.
function dispenser(k: Kit) {
  k.box(0, 0.205, 0, 0.74, 0.19, 1.71, dark)
  k.box(0, 0.566, 0, 0.67, 0.57, 1.64, pale)
  k.box(0, 1.274, 0, 0.6, 0.855, 1.58, dark)
  k.box(0, 1.714, 0, 0.694, 0.076, 1.66, pale)
  k.box(0, 3.091, 0, 0.752, 0.302, 1.62, red)
  k.box(0, 2.931, 0, 0.7, 0.035, 1.688, pale)
  for (const side of [-1, 1]) {
    k.cyl(0, 3.091, side * 0.81, 0.151, 0.151, 0.748, red, 12, 0, 0, Math.PI / 2)
    k.box(0, 1.841, side * 0.789, 0.412, 2.205, 0.115, pale)
    k.box(0, 1.524, side * 0.852, 0.405, 1.788, 0.019, red)
    k.box(0, 2.68, side * 0.852, 0.411, 0.494, 0.023, dark)
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      k.box(0, 1.461, 0.323, 1.426, 0.369, 0.048, steel)
      k.box(-0.22, 1.46, 0.354, 0.76, 0.264, 0.023, '#242c30')
      for (const y of [1.408, 1.517]) k.box(-0.22, y, 0.37, 0.68, 0.081, 0.016, 'glass:#91a397')
      k.box(0.4, 1.469, 0.354, 0.286, 0.26, 0.031, black)
      k.box(0.404, 1.428, 0.372, 0.209, 0.036, 0.019, steel)
      for (const s of [-1, 1]) nozzle(k, s)
    })
  }
}

function island(k: Kit, [u, v]: Vec2, roof: number) {
  // Drape the kerb. The pump and column each stand upright at their own
  // ground height, even where this end of the apron rises towards the road.
  const [x, z] = at(u, v)
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.026, 0, islandWidth, 0.18, islandLength, 'castConcrete:#a6a097')
      k.box(0, 0.116, 0, islandWidth - 0.077, 0.014, islandLength - 0.079, 'aggregate:#9e978e')
    })
  )
  const [px, pz] = at(u, v + pump)
  rigid(k, k.ground(px, pz), () => k.at(px, 0, pz, yaw, () => dispenser(k)))
  const [cx, cz] = at(u, v + column)
  const y = k.ground(cx, cz),
    h = roof + soffit - y
  rigid(k, y, () =>
    k.at(cx, 0, cz, yaw, () => {
      k.box(0, h / 2, 0, 0.43, h, 0.43, pale)
      k.box(0, 0.24, 0, 0.49, 0.257, 0.49, steel)
      k.box(0, h - 0.136, 0, 0.53, 0.274, 0.53, pale)
      k.box(0, h - 0.022, 0, 0.68, 0.046, 0.68, steel)
    })
  )
}

function totem(k: Kit) {
  const [x, z] = pylon
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.19, 0, 1.5, 0.5, 0.28, dark)
      k.box(0, 2.7, 0, 1.54, 4.635, 0.255, pale)
      for (const s of [-1, 1]) {
        k.box(s * 0.751, 2.518, 0, 0.062, 5.038, 0.296, steel)
        k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
          k.sign(0, 4.443, 0.136, 1.285, 0.56, 'Esso', 'transparent', '#324267', 0, font)
          for (const y of [3.585, 3.121]) k.box(0, y, 0.133, 1.387, 0.406, 0.023, black)
          k.box(-0.46, 3.595, 0.15, 0.31, 0.092, 0.016, 'enamel:#48794c')
          k.box(-0.46, 3.134, 0.15, 0.31, 0.092, 0.016, pale)
          k.sign(0, 2.651, 0.138, 1.386, 0.434, 'Londis', '#366234', '#f4edda', 0, font)
          for (const [i, shade] of ['#303f72', '#823832', '#dfded5'].entries())
            k.box(0, 2.164 - i * 0.481, 0.134, 1.38, 0.414, 0.024, 'enamel:' + shade)
        })
      }
    })
  )
}

// The two boards and cup-shaped stand are visible beside the entrance in
// 2021. Keep the legible words on the navy board, omitting opening hours.
function entranceBoards(k: Kit) {
  const [x, z] = cup
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.48, z, 0.348, 0.266, 1.04, 'enamel:#682733', 12)
    k.cyl(x, 1.012, z, 0.379, 0.382, 0.077, pale, 12)
    k.cyl(x, 1.097, z, 0.31, 0.351, 0.103, pale, 12)
  })
  boards.forEach(({ point: [x, z], angle, w, h }, i) => {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, angle, () => {
        k.box(0, 0.056, 0, w * 0.93, 0.194, 0.45, i ? dark : pale)
        for (const s of [-1, 1]) k.box(s * w * 0.33, 0.19, 0, 0.052, 0.138, 0.072, steel)
        k.box(0, (h + 0.23) / 2, 0, w, h - 0.23, 0.085, i ? dark : steel)
        k.box(0, (h + 0.23) / 2, 0.042, w - 0.084, h - 0.31, 0.015, i ? '#24364e' : '#455338')
        k.box(0, 0.33, 0.053, w - 0.09, 0.11, 0.01, i ? pale : '#693524')
        if (i) {
          k.sign(0, 1.498, 0.054, 0.68, 0.35, 'Off', 'transparent', '#efede9', 0, font)
          k.sign(0, 1.091, 0.054, 0.948, 0.342, 'Licence', 'transparent', '#efede9', 0, font)
          k.sign(0, 0.671, 0.054, 0.736, 0.345, 'Here', 'transparent', '#e7c35c', 0, font)
        } else {
          // The smaller poster has a green header and stacked panels.
          // Its copy is too small to resolve from the opposite pavement.
          k.box(0, 1.517, 0.053, 0.82, 0.246, 0.01, '#547648')
          k.box(-0.093, 1.264, 0.053, 0.642, 0.187, 0.01, '#9a5338')
          k.box(0, 0.696, 0.053, 0.813, 0.566, 0.01, '#46362f')
          for (const y of [1.385, 1.119, 0.969, 0.81, 0.552])
            k.box(-0.155, y, 0.061, 0.459, 0.029, 0.008, '#d6c8a0')
        }
      })
    )
  })
  const [u, v] = marker
  rigid(k, k.ground(u, v), () =>
    k.at(u, 0, v, yaw, () => {
      k.box(0, 0.369, 0, 0.24, 0.89, 0.22, 'enamel:#cab25b')
      k.box(0, 0.082, 0, 0.25, 0.172, 0.23, dark)
    })
  )
}

function entrance(k: Kit) {
  // The gravel wraps around the footway bend, clear of the west entrance.
  pave(
    k,
    [
      at(4.2, 33.24),
      at(6.1, 30.39),
      at(14.36, 30.94),
      at(16.95, 32.66),
      at(16.53, 34.75),
      at(14.42, 36.4),
      at(11.06, 36.64),
      at(5.65, 34.85),
    ],
    -0.024,
    'looseGravel:#a4967b',
    gravelUV
  )
  lampColumn(k, ...lamp, yaw + Math.PI / 2, 9.98)
  entranceBoards(k)
  // EA first returns peak at 8.96 m above the island. The October view
  // shows dark leaves continuing from the lower fork to the tips.
  const tints = ['#995873', '#874c61', '#9d5d64', '#793e55']
  broadTree(k, {
    at: tree,
    h: 8.96,
    r: 3.98,
    clear: 2.26,
    girth: 0.2,
    tints,
    bark: 'bark:#594b43',
    limbs: 16,
    sprays: 49,
    stems: 2,
    size: 0.61,
    tight: 0.73,
  })
  // Overlapping short sprays between the leaders leave small gaps for
  // the sky, also visible from the opposite side of Histon Road.
  const [x, z] = tree
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.103, z, 0.233, 0.386, 0.368, 'bark:#594b43', 9)
    const rand = rng(7000149)
    for (const [dx, y, dz, radius] of [
      [-0.21, 4.22, 0.13, 1.63],
      [-1.29, 5.19, 0.79, 1.84],
      [1.17, 5.31, -1.22, 1.76],
      [-0.85, 5.97, -1.07, 1.67],
      [0.83, 6.06, 0.87, 1.94],
      [-0.94, 6.95, 0.57, 1.58],
      [0.69, 7.17, -0.58, 1.55],
    ]) {
      for (let j = 0; j < 110; j++) {
        const a = j * 2.4 + rand(0.6),
          v = rand(2) - 1,
          r = radius * Math.cbrt(rand()),
          out = r * Math.sqrt(1 - v * v),
          cx = x + dx + out * Math.cos(a),
          cy = y + v * r * 0.91,
          cz = z + dz + out * Math.sin(a)
        const bearing = rand(2 * Math.PI),
          spin = rand(2 * Math.PI),
          c = Math.cos(bearing),
          s = Math.sin(bearing),
          size = 0.55 + rand(0.23),
          u = size * Math.cos(spin),
          w = size * Math.sin(spin)
        leafCard(
          k,
          (p, t) => {
            const along = u * (t - 0.44) - w * p * 0.36
            return [cx + c * along, cy + w * (t - 0.44) + u * p * 0.36, cz + s * along]
          },
          tints[j % tints.length],
          [0.57, 0.93]
        )
      }
    }
  })
}

export default {
  // Keep the mapped 3.6 m widths and mitres. The outer loop passes just
  // below footway w969940790 and the two aisles meeting its cross drives.
  ribbon(k, f, _index, section) {
    const { half } = section
    strip(k, section, -half, half, 'aggregate:#a59f98', f.id === 'w991563242' ? -0.025 : -0.018)
  },
  *paint(k) {
    // The EA roof stays near 24.6 m OD. Relative height above the apron
    // changes from about 6 m at the kiosk to 5.5 m at the southern lip.
    const roof = k.ground(...at(width / 2, depth / 2)) + 5.72
    rigid(k, roof, () => k.at(origin[0], 0, origin[1], yaw, () => canopy(k)))
    yield
    for (const p of islands) {
      island(k, p, roof)
      yield
    }
    totem(k)
    entrance(k)
  },
} satisfies Place
