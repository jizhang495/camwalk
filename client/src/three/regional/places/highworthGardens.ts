import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import type { Point } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans, toLocal, toWorld, type HomePlan } from '../homePlan'
import type { Place } from '../placePainters'
import { pave, gravelUV } from '../placeParts'
import { porchPosts } from './plans/highworthGardens'

// Two of the steep side slopes at Highworth Avenue have a little
// three-light dormer over the garage or porch. Neither lifts the ridge.
// The cheeks close against the steep roof of the wing.
const trim = '#ebe8e1'
function dormer(k: Kit, span: number, high: number, deep: number, bars: boolean, seed: number) {
  const w = span / 2
  const side = '#745241'
  const left: Point = [-w, -0.2, 0]
  const right: Point = [w, -0.2, 0]
  k.tri(left, [-w, high, 0], [-w, high, -deep], side)
  k.tri(right, [w, high, -deep], [w, high, 0], side)
  k.box(0, -0.107, -0.024, span, 0.218, 0.055, side)
  k.box(0, -0.034, 0.022, span + 0.037, 0.065, 0.127, '#564e45')
  casement(k, 0, 0, span, high, 0, 3, bars ? 'bars' : 'plain', trim, seed)
  k.box(0, high + 0.051, -deep / 2 + 0.056, span + 0.17, 0.105, deep + 0.23, '#483f37')
}

function apron(
  k: Kit,
  { frame }: HomePlan,
  left: number,
  right: number,
  back: number,
  front: number,
  gravel: boolean
) {
  const q = (u: number, v: number) => toWorld(frame, [u, v])
  const ring: Vec2[] = [q(left, back), q(right, back), q(right, front), q(left, front)]
  pave(k, ring, -0.006, gravel ? 'aggregate:#d1b686' : 'herringbone:#a5816a', gravel ? gravelUV : undefined)
}

function facade(k: Kit, home: HomePlan, draw: () => void) {
  const { frame, datum } = home
  const [x, z] = toWorld(frame, [0, 0])
  rigid(k, datum, () => k.at(x, 0, z, Math.atan2(-frame.dz, frame.dx), draw))
}

// 35 Highworth Avenue. A recessed brick frontage under a long slate
// canopy with four dark uprights and short raking braces.
// https://www.rightmove.co.uk/house-prices/details/d3fc4d3f-2c82-4f4c-8d06-bb3cc6a3aabb
function cottage(k: Kit, home: HomePlan) {
  const brown = '#44352f'
  facade(k, home, () => {
    const z = 0.984
    k.box(home.wide / 2, 2.314, z, 7.888, 0.105, 0.156, brown)
    const inner = porchPosts.map((post) => toLocal(home.frame, post)[0])
    for (const u of inner) k.box(u, 1.021, z, 0.115, 2.58, 0.114, brown)
    for (const x of [0.204, ...inner, home.wide - 0.204])
      for (const s of [-1, 1]) {
        if (x + s * 0.43 < 0 || x + s * 0.43 > home.wide) continue
        k.box(x + s * 0.097, 1.922, z, 0.089, 0.427, 0.091, brown, 0, 0, -s * 0.524)
        k.box(x + s * 0.339, 2.185, z, 0.087, 0.406, 0.091, brown, 0, 0, -s * 1.023)
      }
  })
  apron(k, home, -0.896, 0.243, -0.036, -7.836, false)
  absolute(k, () => {
    const random = rng(home.seed)
    const tints = ['#688442', '#72864e', '#969e43', '#8c954c', '#7f9162']
    for (let i = 0; i < 78; i++) {
      const u = i % 2 ? 0.435 + random(2.784) : 4.887 + random(2.766)
      const v = -1.611 - random(5.701)
      const [x, z] = toWorld(home.frame, [u, v])
      const y = k.ground(x, z) - 0.06,
        h = 0.345 + random(0.446)
      for (let j = 0; j < 4; j++) {
        const a = 0.66 * i + j * 2.391,
          c = Math.cos(a),
          s = Math.sin(a)
        const tint = i % 11 === 0 && j === 2 ? '#b696aa' : tints[(i + j) % 5]
        leafCard(
          k,
          (u, v) => [x + c * v * 0.307 - s * u * 0.237, y + h * v, z + s * v * 0.307 + c * u * 0.237],
          tint,
          [0.51, 1.048]
        )
      }
    }
  })
}

// No. 45 has two low concrete aprons under the tall hedge. The growth
// overhangs the gate posts and the long fence beside the green doors.
function driveway(k: Kit, rear: HomePlan) {
  const random = rng(rear.seed)
  const tints = ['#758d3d', '#809a44', '#7b9346', '#68843b'].map(foliage)
  facade(k, rear, () => {
    for (const { kind, a, b, height } of rear.garden?.items ?? []) {
      if (kind !== 'hedge') continue
      const u = b[0] - a[0],
        v = b[1] - a[1]
      if (u > 1) k.box(a[0] + u / 2, 0.176, -a[1] - v / 2 + 0.176, u, 0.692, 0.174, '#bdb7a8', Math.atan2(v, u))
      const n = Math.ceil(Math.hypot(u, v) / 0.735)
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n
        leafyShrub(
          k,
          [a[0] + u * t, height - 0.664, -a[1] - v * t],
          1.049 + random(0.345),
          1.038 + random(0.548),
          tints[i % tints.length],
          { seed: rear.seed + i, sides: 5, cards: 15 }
        )
      }
    }
  })
}

export default {
  *paint(k) {
    // Twin folding garage doors and the low, gridded dormer on the
    // recessed half of No. 6.
    // https://www.rightmove.co.uk/house-prices/details/f3926ec1-9d23-4d9a-9362-a3d49de1123a
    const east = homePlans.get('w170756164')![0]
    facade(k, east, () => {
      k.at(-1.323, 4.206, -3.034, 0, () => dormer(k, 1.899, 1.023, 1.458, true, east.seed))
      k.box(-1.522, 1.061, -1.638, 0.058, 2.068, 0.045, trim)
      for (const s of [-1, 1]) {
        const x = -1.522 + s * 0.579
        casement(k, x, 1.393, 1.041, 0.651, -1.662, 3, 'plain', trim, east.seed)
        k.box(x, 1.712, -1.615, 1.032, 0.045, 0.035, trim)
      }
    })
    apron(k, east, -3.131, -0.259, 1.714, -3.813, true)
    yield
    cottage(k, homePlans.get('w28410577')![0])
    // No. 36 has a tiled strip above the bow. Its short timber
    // brackets spring from the wall under the eaves.
    // https://www.rightmove.co.uk/house-prices/details/be39ec0a-45f9-4da6-b6ce-5555eec64ccb
    const gable = homePlans.get('w166367538')![0]
    facade(k, gable, () => {
      const w = gable.wide
      k.box(w / 2, 3.678, 0.454, w + 0.753, 0.115, 1.121, '#975e45', 0.228)
      k.box(w / 2, 3.529, 0.973, w + 0.755, 0.158, 0.115, '#554939')
      for (const x of [0.852, w - 0.852]) {
        k.box(x, 3.135, 0.056, 0.108, 0.827, 0.12, '#3d332b')
        k.box(x, 3.207, 0.447, 0.113, 0.981, 0.1, '#49382e', 0.959)
      }
    })
    apron(k, gable, 1.663, 4.011, -1.457, -4.038, true)
    yield
    // Cheffins sale aerial of No. 45 places the gravel courtyard to the
    // left of the dormer, behind the green doors. A separate paved path
    // reaches the dark front door of No. 47.
    // https://www.onthemarket.com/details/15853540/
    const west = homePlans.get('w166367513')![0]
    facade(k, west, () => {
      k.at(-1.804, 4.024, -1.873, 0, () => dormer(k, 1.812, 1.106, 1.566, false, west.seed))
      for (const u of [-0.614, 0.503, 2.065, 3.754, 5.248]) {
        k.box(u, 0.482, 7.06, 0.31, 1.244, 0.319, 'stock:#cfbc9a')
        k.box(u, 1.144, 7.06, 0.344, 0.094, 0.344, '#e5ddce')
      }
    })
    apron(k, west, -3.35, -0.263, 0.263, -7.206, false)
    apron(k, west, -0.263, 5.303, -0.018, -2.839, false)
    const rear = homePlans.get('w166367512')![0]
    driveway(k, rear)
    apron(k, rear, -0.471, 3.45, -0.351, -12.289, true)
    apron(k, rear, -0.596, 9.155, -12.289, -19.932, true)
    apron(k, rear, 3.45, 4.865, -0.621, -6.726, true)
    const turn = homePlans.get('w166367535')![0]
    apron(k, turn, -11.394, -0.097, 0.696, -6.472, false)
    yield
    // An orange tiled brow sits above the thin black slab at No. 46.
    // https://www.rightmove.co.uk/house-prices/details/fdc541b3-4cf3-4441-a245-369acef2a5df
    const cut = homePlans.get('w166367536')![0]
    facade(k, cut, () => {
      for (let i = 0; i < 6; i++) {
        k.box(
          5.32,
          2.908 - 0.078 * i,
          0.057 + 0.132 * i,
          2.913,
          0.054,
          0.176,
          i % 2 ? '#a15537' : '#ad6343',
          0.492
        )
      }
    })
    absolute(k, () => {
      const random = rng(cut.seed)
      for (let i = 0; i < 64; i++) {
        const left = i < 42
        const u = left ? 0.724 + random(3.13) : 5.745 + random(0.881)
        const v = left ? -0.892 - random(0.623) : -0.354 - random(2.73)
        const [x, z] = toWorld(cut.frame, [u, v])
        const y = k.ground(x, z) - 0.074,
          high = 0.273 + random(left ? 0.416 : 0.939)
        for (let n = 0; n < 4; n++) {
          const angle = i * 0.329 + n * 2.18,
            c = Math.cos(angle),
            s = Math.sin(angle)
          leafCard(
            k,
            (u, v) => [x + c * 0.273 * v - s * 0.222 * u, y + high * v, z + s * 0.273 * v + c * 0.222 * u],
            left ? '#6e883f' : '#667749',
            [0.65, 1.163]
          )
        }
      }
    })
    yield
    // Gravel wraps around the first gable and meets the door on the
    // side of No. 55. Leave the angled exit short of the footway.
    // https://www.rightmove.co.uk/house-prices/details/0b72a1b4-2567-4933-8e0d-f1904e881888
    const twin = homePlans.get('w166367511')![0]
    apron(k, twin, -0.643, 10.161, -0.018, -4.271, true)
    apron(k, twin, 5.147, 10.168, 5.037, 0.018, true)
    const road = [
      [-0.643, -4.271],
      [10.161, -4.271],
      [5.299, -8.744],
      [-0.643, -8.744],
    ].map(([u, v]) => toWorld(twin.frame, [u, v]))
    pave(k, road, -0.006, 'aggregate:#cfb68d', gravelUV)
    yield
  },
} satisfies Place
