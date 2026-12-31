import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { leafCard } from '../../plants'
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
    // A tiled dormer and block-paved garage approach at No. 47.
    // https://www.rightmove.co.uk/house-prices/details/88179114-341e-4e88-b863-09f50cb01f41
    const west = homePlans.get('w166367513')![0]
    facade(k, west, () =>
      k.at(-2.982, 4.161, -2.169, 0, () => dormer(k, 2.039, 1.064, 2.095, false, west.seed))
    )
    apron(k, west, -7.272, -0.204, 0.05, -10.479, false)
    yield
  },
} satisfies Place
