import { terrain, type Kit } from '../../kit'
import { stripe } from '../madingleyRoad'
import { accessiblePairs } from '../orchardHotelBays'
import { parkedCar } from '../parking'
import { foliage, leafyShrub } from '../../plants'
import { column, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave, sheet, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, {
  cars,
  post,
  shelter,
  bays,
  deer,
  wing,
  end,
  endYaw,
  lamps,
  lights,
  limes,
  wingYaw,
} from './plans/orchardTravelodge'

// Kenny Hunter's bronze on the paired plinth appears in Olympian Homes'
// view and https://www.geograph.org.uk/photo/3869507. Rounded sections
// follow the back, breast and throat. The lily pads sit above the stone.
function stag(k: Kit) {
  const bronze = 'metal:#605957',
    dark = 'metal:#433f41',
    stone = 'castConcrete:#bcb098'
  for (const s of [-1, 1]) {
    const x = s * 0.274
    k.cyl(x, 0.045, 0, 0.483, 0.46, 0.232, stone, 20)
    k.cyl(x, 0.212 + s * 0.003, 0, 0.511, 0.512, 0.205, stone, 20)
  }
  k.cyl(-0.35, 0.319, 0, 0.198, 0.212, 0.048, dark, 17)
  k.cyl(-0.35, 0.341, 0, 0.158, 0.153, 0.012, stone, 17)
  for (const [x, z, r] of [
    [0.056, -0.129, 0.186],
    [0.077, 0.109, 0.162],
    [0.307, -0.029, 0.132],
  ])
    k.cyl(x, 0.322 + x * 0.024, z, r, r, 0.009, 'metal:#5c9486', 14)
  const sections = [
    [-0.439, 0.864, 0.021, 0.013],
    [-0.414, 0.862, 0.109, 0.091],
    [-0.349, 0.872, 0.148, 0.124],
    [-0.278, 0.865, 0.148, 0.124],
    [-0.087, 0.822, 0.133, 0.113],
    [0.054, 0.803, 0.153, 0.138],
    [0.143, 0.839, 0.163, 0.13],
    [0.225, 0.925, 0.124, 0.1],
    [0.284, 1.064, 0.089, 0.083],
    [0.297, 1.182, 0.091, 0.079],
    [0.322, 1.259, 0.109, 0.086],
    [0.386, 1.286, 0.084, 0.075],
    [0.494, 1.266, 0.054, 0.062],
    [0.574, 1.259, 0.04, 0.044],
    [0.587, 1.263, 0.009, 0.014],
  ]
  const rings = sections.map(([x, y, r, d], i) => {
    const a = sections[Math.max(0, i - 1)],
      b = sections[Math.min(i + 1, sections.length - 1)]
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0])
    return Array.from({ length: 12 }, (_, j): P3 => {
      const t = (j * Math.PI) / 6
      return [x - r * Math.sin(angle) * Math.cos(t), y + r * Math.cos(angle) * Math.cos(t), d * Math.sin(t)]
    })
  })
  for (let i = 1; i < rings.length; i++) {
    const a = rings[i - 1],
      b = rings[i]
    for (let j = 0; j < 12; j++) {
      const n = (j + 1) % 12
      k.tri(a[j], a[n], b[n], bronze)
      k.tri(a[j], b[n], b[j], bronze)
    }
  }
  for (const s of [-1, 1]) {
    const z = s * 0.083,
      ankle = s > 0 ? -0.462 : -0.236
    k.rod(-0.343, 0.878, z, -0.356, 0.653, z, 0.072, bronze, 8)
    k.rod(-0.356, 0.669, z, ankle, 0.482, z, 0.043, bronze, 8)
    k.rod(ankle, 0.489, z, ankle - 0.024, 0.311, z, 0.029, bronze, 7)
    k.rod(0.118, 0.797, z, 0.124 + 0.055 * s, 0.516, z, 0.039, bronze, 8)
    k.rod(0.124 + 0.055 * s, 0.519, z, 0.131 + 0.086 * s, 0.315, z, 0.026, dark, 7)
    k.rod(0.381, 1.314, s * 0.062, 0.384, 1.315, s * 0.082, 0.018, dark, 7)
    k.rod(0.299, 1.316, s * 0.038, 0.181, 1.526, s * 0.124, 0.024, bronze, 6)
    k.rod(0.239, 1.422, s * 0.086, 0.249, 1.522, s * 0.076, 0.011, bronze, 6)
    k.rod(0.206, 1.481, s * 0.108, 0.142, 1.498, s * 0.132, 0.014, bronze, 6)
    k.cyl(0.216, 1.31, s * 0.089, 0.014, 0.044, 0.15, bronze, 7, 0.272 * s, 0, 1.141)
  }
}

function planting(k: Kit) {
  for (const [i, p] of limes.entries())
    stand(k, p, endYaw, () => {
      k.cyl(0, 1.011, 0, 0.048, 0.083, 2.281, 'bark:#765841', 7)
      for (const s of [-1, 1]) {
        k.box(0.174 * s, 0.681, 0, 0.048, 1.474, 0.051, 'weatheredOak:#ad9a78')
        k.box(0.086 * s, 1.229, 0, 0.185, 0.052, 0.037, '#4f533b')
      }
      for (let j = 0; j < 4; j++) {
        const a = (j * Math.PI) / 2 + i
        const x = 0.536 * Math.sin(a),
          z = 0.528 * Math.cos(a)
        k.rod(0, 1.587, 0, x, 2.209, z, 0.037, 'bark:#725843', 6)
        leafyShrub(k, [x, 1.995 + 0.128 * Math.sin(j + i), z], 1.874, 1.398, foliage('#526739'), {
          seed: 3 * j + i,
          cards: 147,
          size: 0.284,
        })
      }
      leafyShrub(k, [0, 2.367, 0], 1.958, 1.123, foliage('#657635'), { seed: i, cards: 214, size: 0.288 })
    })
  for (const p of lights)
    stand(k, p, 0, () => {
      const grey = 'metal:#434c58'
      k.cyl(0, 0.329, 0, 0.097, 0.101, 0.851, grey, 9)
      k.cyl(0, 0.788, 0, 0.082, 0.082, 0.109, '#bab8a9', 9)
      k.cyl(0, 0.873, 0, 0.014, 0.103, 0.081, grey, 9)
      for (const s of [-1, 1]) k.box(s * 0.082, 0.787, 0, 0.026, 0.111, 0.04, grey)
    })
  for (const p of lamps) column(k, p, wingYaw, 6.048, 'metal:#405368')
}

// The two early views line up on a small shelter between parking and
// reception. Leave the front open and protect only its back screen.
function cover(k: Kit) {
  const steel = 'metal:#52595a'
  const roof = (i: number, z: number): P3 => {
    const x = i / 5 - 1
    return [x, 2.746 - 0.403 * x * x, z]
  }
  for (const z of [-1.716, 0, 1.716]) {
    k.box(-0.84, 1.176, z, 0.076, 2.564, 0.079, steel)
    k.rod(-0.84, 1.724, z, 0.353, 2.651, z, 0.041, steel, 6)
    for (let i = 0; i < 10; i++) k.rod(...roof(i, z), ...roof(i + 1, z), 0.031, steel, 6)
  }
  for (let i = 0; i < 10; i++)
    sheet(k, [roof(i, -1.786), roof(i + 1, -1.786), roof(i + 1, 1.786), roof(i, 1.786)], 'plateGlass:#8fa1a6')
  for (const x of [-0.999, 0.999]) k.box(x, 2.335, 0, 0.061, 0.062, 3.602, steel)
  k.box(-0.84, 0.161, 0, 0.079, 0.099, 3.459, steel)
  sheet(
    k,
    [
      [-0.84, 0.169, -1.71],
      [-0.84, 0.169, 1.71],
      [-0.84, 2.407, 1.71],
      [-0.84, 2.407, -1.71],
    ],
    'plateGlass:#b7c9c6'
  )
}

function apron(k: Kit) {
  // The western parking aisle runs along the outside edge. The bays
  // turn the corner with w207066386, leaving w140358723 open.
  pave(
    k,
    [
      end(-33.106, 16.83),
      end(-25.725, 17.119),
      bays(0, 0),
      bays(19.948, 0),
      bays(19.948, -6.811),
      bays(-4.23, -6.549),
    ],
    -0.014,
    'asphalt:#878588'
  )
  pave(
    k,
    [
      bays(0, 0),
      end(-25.487, -0.716),
      end(-21.192, 0.462),
      end(-17.994, 0.352),
      end(-18.052, -13.674),
      end(-14.808, -13.674),
      bays(19.949, 0),
    ],
    -0.012,
    'herringbone:#d5cebf'
  )
  accessiblePairs(k, 3, 6.012, (u, v) => bays(19.061 - u, -0.201 - v))
  terrain(k, () => {
    for (let i = 0; i <= 8; i++) {
      const z = i * 2.754 - 6.499
      stripe(k, [end(-30.808, z), end(-25.618, z)], 0, 0.081, 'marking:#d5d3c9')
    }
  })
  stand(k, shelter, endYaw, () => cover(k))
  column(k, post, endYaw, 8.151, 'metal:#93958b')
  for (const car of cars) parkedCar(k, car)
}

export default {
  *paint(k) {
    pave(
      k,
      [end(-18.052, 1.553), end(1.785, 1.553), end(1.785, -13.711), end(-15.924, -13.711), end(-18.04, -11.63)],
      -0.009,
      'herringbone:#d5cebf'
    )
    // The hotel path fans into the pavement before Chieftain Way
    // turns the corner. Retain the through crossing on w490878049.
    pave(
      k,
      [
        end(6.478, -1.606),
        end(8.421, -6.284),
        end(9.05, -18.316),
        wing(3.348, 2.984),
        wing(83.42, 2.716),
        wing(83.591, 6.291),
        wing(14.389, 8.573),
        end(13.449, -23.118),
        end(13.195, 2.036),
        end(9.016, 1.898),
      ],
      -0.014,
      'asphalt:#ae9686'
    )
    stand(k, deer, endYaw, () => stag(k))
    yield
    apron(k)
    yield
    planting(k)
    yield
    for (const [name, line, w, h] of plan.walls) {
      const gold = name === 'long' || name === 'east'
      thicket(k, line, w, h, {
        core: gold ? ['#988f3e', '#898737', '#788137'] : ['#637536', '#697235'],
        rough: 0.091,
        size: 0.365,
        sprays: 19,
      })
      yield
    }
  },
} satisfies Place
