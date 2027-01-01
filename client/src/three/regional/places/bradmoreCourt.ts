import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { narrowRibbon } from '../narrowRibbon'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, lampColumn, pave, shrub } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import {
  bays,
  cabinet,
  fence,
  front,
  kerbs,
  lantern,
  mouths,
  posts,
  railDepth,
  way,
  west,
  yaw,
} from './plans/bradmoreCourt'

const enamel = 'enamel:#41615e'
const dark = 'enamel:#2d2a2a'

// Each rail dips between the taller ball-topped standards. The path
// to the intercom passes between the turns in the low wall.
function fenceLine(k: Kit, line: Vec2[]) {
  gardenWall(k, line, 0.359, 'stock:#d1c5a3:#8e806f:0.28', 'brick:#4a4843', railDepth)
  along(k, line, 2.536, (size, _i, last) =>
    rigid(k, k.ground(0, 0), () => {
      const low = 0.414
      const crown = (t: number) => 1.164 + 0.183 * (2 * t - 1) ** 2
      const at = (t: number) => (t - 0.5) * size
      k.box(0, low + 0.088, 0, size, 0.039, 0.039, enamel)
      const count = Math.max(7, Math.round(size / 0.142))
      for (let j = 0; j < count; j++) {
        const a = j / count,
          b = (j + 1) / count
        k.rod(at(a), crown(a), 0, at(b), crown(b), 0, 0.021, enamel, 4)
        if (!j) continue
        const top = crown(a) + 0.111
        k.box(at(a), (low + top) / 2, 0, 0.023, top - low, 0.023, enamel)
      }
      for (const edge of last ? [0, 1] : [0]) {
        k.box(at(edge), 0.893, 0, 0.066, 1.119, 0.066, enamel)
        k.cyl(at(edge), 1.465, 0, 0.047, 0.052, 0.049, enamel, 7)
      }
    })
  )
}

export default {
  ...narrowRibbon(kerbs, mouths),
  *paint(k) {
    const cut = mouths[way],
      edge = kerbs[way]
    const sides = { [-1]: kerbOf(edge[-1], cut[-1], []), 1: kerbOf(edge[1], cut[1], []) }
    kerbMarks(
      k,
      way,
      edge,
      [
        [-1, 4.48, 35.32],
        [1, 4.794, 12.19],
        [1, 20.793, 35.37],
      ],
      [],
      sides
    )
    yield
    gardenWall(k, west, 1.776, 'stock:#a9b4b0:#afae9a:0.62', 'stone:#948c7a', 0.231)
    // The climber spills over the coping with a taller spread at
    // Petersfield. Two stems trail down the wall close to the camera.
    for (let i = 0; i < 14; i++) {
      const [a, b] = front(19.62 + i * 0.61, 6.063 - i * 0.008)
      const leaves = foliage(['#7f913f', '#627439', '#788549', '#8b9950', '#4f6b33'][i % 5])
      const rise = 0.73 + 0.48 * Math.sin(0.57 * i) ** 2
      k.at(a, 0, b, yaw, () =>
        rigid(k, k.ground(0, 0), () => {
          leafyShrub(k, [0, 1.607, 0.077 * Math.sin(i)], 0.937, rise, leaves, {
            seed: i,
            size: 0.166,
            cards: 43,
          })
          if (i >= 8)
            leafyShrub(k, [-0.119, 2.159, -0.093], 1.129, 0.886 + 0.324 * Math.sin(i * 0.628), leaves, {
              seed: i + 0.37,
              size: 0.173,
              cards: 51,
            })
          if (i === 10 || i === 13)
            leafyShrub(k, [0.109, 1.147, -0.129], 0.49, 0.812, leaves, {
              seed: i + 0.63,
              size: 0.127,
              cards: 34,
            })
        })
      )
    }
    shrub(k, ...front(26.168, 5.814), 0.428, '#627445')
    stand(k, cabinet, yaw, () => {
      const paint = 'metal:#918984'
      k.box(0, 0.372, 0, 0.497, 0.914, 0.303, paint)
      k.box(0, 0.825, 0, 0.516, 0.036, 0.327, 'metal:#a69f94')
      for (let i = 0; i < 8; i++) {
        const y = 0.189 + i * 0.079
        k.box(0.251, y, 0, 0.012, 0.032, 0.202, dark)
        k.box(0.26, y + 0.022, 0, 0.031, 0.018, 0.218, paint)
      }
    })
    for (const p of posts)
      stand(k, p, yaw, () => {
        k.cyl(0, 0.373, 0, 0.057, 0.064, 0.972, dark, 9)
        k.cyl(0, 0.867, 0, 0.072, 0.072, 0.046, dark, 9)
        k.cyl(0, 0.905, 0, 0.02, 0.066, 0.039, dark, 9)
      })
    lampColumn(k, ...lantern, yaw, 5.141, 'metal:#9ca0a0')
    yield
    fenceLine(k, fence)
    fenceLine(k, bays)
    pave(
      k,
      [front(3.108, 0.122), front(4.864, 0.122), front(4.864, -3.724), front(3.108, -3.724)],
      -0.017,
      'flags:#a29f95'
    )
    hedge(k, [front(6.363, -0.815), front(14.784, -0.815)], 1.327, 0.778, '#748542')
    for (const x of [16.09, 17.462, 18.781, 20.03]) shrub(k, ...front(x, -0.917), 1.008, '#5a703e')
    yield
  },
} satisfies Place
