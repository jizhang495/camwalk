import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Point } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import type { Place } from '../placePainters'
import { pave, gravelUV } from '../placeParts'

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
